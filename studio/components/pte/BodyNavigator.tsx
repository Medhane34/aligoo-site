import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Box, Button, Card, Flex, Stack, Text, Tooltip, useToast } from '@sanity/ui'
import { ChevronLeftIcon, ChevronRightIcon, ClipboardIcon, CopyIcon, TrashIcon } from '@sanity/icons'
import { PatchEvent, insert, set } from 'sanity'
import type { Path } from 'sanity'
import { useDocumentPane } from 'sanity/structure'
import {
  type AnyBlock,
  type BodySection,
  type ClipEntry,
  blocksToPlainText,
  buildSections,
  clearClipboard,
  formatCopiedAt,
  prepareForInsert,
  readClipboard,
  stripKeys,
  writeClipboard,
  writeSystemClipboard,
} from './blockClipboard'

/** Outline depth — h1–h6 exist in the schema, but h5/h6 are rare in articles. */
const MAX_OUTLINE_LEVEL = 4
const COLLAPSED_STORAGE_KEY = 'aligoo:pte-navigator-collapsed'
/** Wide enough that a real heading fits on one readable line. */
const PANEL_WIDTH = 320
/** Room kept above a jumped-to heading for the sticky editor toolbar. */
const SCROLL_OFFSET = 96

type PanelTab = 'outline' | 'blocks'

export interface BodyNavigatorProps {
  value: AnyBlock[] | undefined
  onChange: (patch: any) => void
  /** Path of the body field in the document — blocks are focused by path. */
  fieldPath: Path
  /** The body field wrapper — used to find block elements by their `_key`. */
  scopeRef: React.RefObject<HTMLElement | null>
  /** Block the cursor was last in; a paste lands after it. */
  cursorKeyRef: React.RefObject<string | null>
}

const readCollapsed = (): boolean => {
  try {
    return localStorage.getItem(COLLAPSED_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

const storeCollapsed = (collapsed: boolean) => {
  try {
    localStorage.setItem(COLLAPSED_STORAGE_KEY, collapsed ? '1' : '0')
  } catch {
    // preference is a nicety; ignore storage failures
  }
}

const cssEscape = (value: string): string => {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value)
  return value.replace(/["\\]/g, '\\$&')
}

const normalizeText = (value: string | null | undefined): string =>
  (value ?? '').replace(/\s+/g, ' ').trim()

/**
 * Finds the element of a block by its `_key`. Searches the field first, then
 * the whole document, because the editor can render outside the field wrapper
 * (expanded/fullscreen editing).
 */
const findBlockElement = (root: HTMLElement | null, key: string | null): HTMLElement | null => {
  if (!key) return null
  const selector = `[data-block-key="${cssEscape(key)}"]`
  return (
    root?.querySelector<HTMLElement>(selector) ??
    (typeof document !== 'undefined' ? document.querySelector<HTMLElement>(selector) : null)
  )
}

/**
 * Fallback for when the keys in the field value and the rendered DOM disagree
 * (Sanity regenerates keys in some patch/undo flows): match the heading text
 * against rendered text blocks instead.
 */
const findBlockByText = (root: HTMLElement | null, text: string): HTMLElement | null => {
  const wanted = normalizeText(text)
  if (!root || !wanted) return null

  const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-block-type="text"]'))
  let startsWith: HTMLElement | null = null

  for (const node of nodes) {
    const actual = normalizeText(node.textContent)
    if (actual === wanted) return node
    if (!startsWith && actual.startsWith(wanted.slice(0, 40))) startsWith = node
  }

  return startsWith
}

const scrollToElement = (element: HTMLElement) => {
  element.style.scrollMarginTop = `${SCROLL_OFFSET}px`
  element.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' })
}

const truncate = (value: string, length: number): string =>
  value.length > length ? `${value.slice(0, length - 1)}…` : value

const blockCountLabel = (count: number): string => `${count} ${count === 1 ? 'block' : 'blocks'}`

/**
 * Renders the outline + reusable-section clipboard beside a Portable Text body.
 *
 * Blocks are located in the editor DOM through the `data-block-key` attribute
 * the Portable Text editor puts on every block element, so jumping to a
 * heading never needs access to the editor instance.
 */
export function BodyNavigator({
  value,
  onChange,
  fieldPath,
  scopeRef,
  cursorKeyRef,
}: BodyNavigatorProps) {
  const toast = useToast()
  // The document pane can reveal a path even when the block is not mounted
  // (long articles render lazily), which a DOM query alone cannot do.
  const { onFocus, onPathOpen } = useDocumentPane()
  const [tab, setTab] = useState<PanelTab>('outline')
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [clip, setClip] = useState<ClipEntry | null>(null)

  const blocks = useMemo(() => (Array.isArray(value) ? value : []), [value])

  const sections = useMemo(() => buildSections(blocks, MAX_OUTLINE_LEVEL), [blocks])
  const outline = useMemo(() => sections.filter((section) => section.level > 0), [sections])

  const outlineKeySignature = outline.map((item) => item.key).join('|')

  // The clipboard lives in localStorage, so refresh it whenever the panel is
  // shown and when the window regains focus (copy in another tab/document).
  useEffect(() => {
    setClip(readClipboard())

    const refresh = () => setClip(readClipboard())
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [])

  useEffect(() => {
    if (collapsed) return

    const root = scopeRef.current
    if (!root) return

    let frame = 0

    const computeActive = () => {
      frame = 0
      const element = scopeRef.current
      if (!element) return

      let current: string | null = null
      for (const item of outline) {
        const blockElement = findBlockElement(element, item.key)
        if (!blockElement) continue
        // 140px ≈ toolbar + a comfortable read-in point below the top edge.
        if (blockElement.getBoundingClientRect().top <= 140) current = item.key
        else break
      }

      setActiveKey(current ?? outline[0]?.key ?? null)
    }

    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(computeActive)
    }

    let scrollParent: HTMLElement | Window = window
    let walker = root.parentElement
    while (walker) {
      const { overflowY } = window.getComputedStyle(walker)
      if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') {
        scrollParent = walker
        break
      }
      walker = walker.parentElement
    }

    scrollParent.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()

    // PTE mounts blocks asynchronously after a value change.
    const settle = setTimeout(schedule, 250)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      clearTimeout(settle)
      scrollParent.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
    // outlineKeySignature re-registers when headings appear/disappear
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapsed, outlineKeySignature, scopeRef])

  const jumpTo = useCallback(
    (section: BodySection) => {
      setActiveKey(section.key)
      // Jumping counts as "placing the cursor": a paste lands in this section.
      if (section.key) cursorKeyRef.current = section.key

      const scrollToHeading = (): boolean => {
        const root = scopeRef.current
        const element = findBlockElement(root, section.key) ?? findBlockByText(root, section.title)
        if (!element) return false
        scrollToElement(element)
        return true
      }

      // Focus by path first: it expands/unmounts-in-progress blocks that a DOM
      // lookup cannot see in a long article.
      let focused = false
      if (section.key) {
        const path: Path = [...fieldPath, { _key: section.key }]
        try {
          onFocus(path)
          onPathOpen?.(path)
          focused = true
        } catch {
          // No document pane (e.g. a bare form) — the DOM fallback still runs.
        }
      }

      if (scrollToHeading()) return

      if (focused) {
        // The focused block mounts a frame or two later; nudge it into view.
        setTimeout(scrollToHeading, 200)
        setTimeout(scrollToHeading, 600)
      }
    },
    [cursorKeyRef, fieldPath, onFocus, onPathOpen, scopeRef],
  )

  const copySection = useCallback(
    (section: BodySection) => {
      const entry: ClipEntry = {
        // Keys are stripped: paste regenerates them, otherwise the copy would
        // collide with the blocks it was copied from.
        blocks: section.blocks.map(stripKeys),
        title: section.title,
        copiedAt: Date.now(),
      }

      if (!writeClipboard(entry)) {
        toast.push({
          status: 'error',
          title: 'Could not copy the section',
          description: 'This browser is blocking local storage for the Studio.',
        })
        return
      }

      setClip(entry)
      writeSystemClipboard(blocksToPlainText(entry.blocks))

      toast.push({
        status: 'success',
        title: `Copied “${truncate(section.title, 42)}”`,
        description: `Plain text on the clipboard · ${blockCountLabel(entry.blocks.length)} ready to paste here.`,
      })
    },
    [toast],
  )

  const pasteBlocks = useCallback(() => {
    const entry = readClipboard()
    if (!entry) {
      setClip(null)
      toast.push({ status: 'warning', title: 'Nothing to paste', description: 'Copy a section first.' })
      return
    }

    const fresh = entry.blocks.map(prepareForInsert)
    const list = Array.isArray(value) ? value : []
    const cursorKey = cursorKeyRef.current
    const cursorIndex = cursorKey ? list.findIndex((item) => item._key === cursorKey) : -1

    if (cursorIndex >= 0) {
      onChange(PatchEvent.from(insert(fresh, 'after', [cursorIndex])))
    } else if (list.length > 0) {
      onChange(PatchEvent.from(insert(fresh, 'after', [list.length - 1])))
    } else {
      onChange(PatchEvent.from(set(fresh)))
    }

    toast.push({
      status: 'success',
      title: `Pasted “${truncate(entry.title, 42)}”`,
      description: `${blockCountLabel(fresh.length)} inserted. Translate in place for the Amharic body.`,
    })

    // Bring the first pasted block into view once the editor has rendered it.
    setTimeout(() => {
      const element = findBlockElement(scopeRef.current, (fresh[0]?._key as string) ?? null)
      if (element) scrollToElement(element)
    }, 250)
  }, [cursorKeyRef, onChange, scopeRef, toast, value])

  const forgetClipboard = useCallback(() => {
    clearClipboard()
    setClip(null)
    toast.push({ status: 'success', title: 'Block clipboard cleared' })
  }, [toast])

  if (collapsed) {
    return (
      <Box style={{ position: 'sticky', top: 0, flex: '0 0 auto' }}>
        <Tooltip content="Open body outline & sections" placement="left">
          <Button
            mode="ghost"
            icon={ChevronLeftIcon}
            padding={3}
            onClick={() => {
              setCollapsed(false)
              storeCollapsed(false)
            }}
            aria-label="Open body outline and sections"
          />
        </Tooltip>
      </Box>
    )
  }

  return (
    <Card
      border
      radius={2}
      padding={3}
      style={{
        position: 'sticky',
        top: 0,
        flex: `0 0 ${PANEL_WIDTH}px`,
        width: PANEL_WIDTH,
        maxHeight: 'calc(100vh - 200px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        overflow: 'hidden',
      }}
    >
      <Flex align="center" justify="space-between" gap={2}>
        <Flex gap={1}>
          <Button
            mode={tab === 'outline' ? 'default' : 'bleed'}
            fontSize={1}
            padding={3}
            text="Outline"
            onClick={() => setTab('outline')}
          />
          <Button
            mode={tab === 'blocks' ? 'default' : 'bleed'}
            fontSize={1}
            padding={3}
            text={clip ? 'Sections •' : 'Sections'}
            onClick={() => setTab('blocks')}
          />
        </Flex>
        <Tooltip content="Hide panel" placement="left">
          <Button
            mode="bleed"
            icon={ChevronRightIcon}
            padding={3}
            onClick={() => {
              setCollapsed(true)
              storeCollapsed(true)
            }}
            aria-label="Hide body outline panel"
          />
        </Tooltip>
      </Flex>

      {tab === 'outline' ? (
        <Box style={{ overflowY: 'auto', flex: '1 1 auto' }}>
          {outline.length === 0 ? (
            <Box padding={2}>
              <Text size={1} muted>
                No headings yet. Add an H1–H4 block and it shows up here.
              </Text>
            </Box>
          ) : (
            <Stack space={2}>
              {outline.map((item) => {
                const active = activeKey === item.key
                return (
                  <Button
                    key={item.key ?? `${item.index}`}
                    mode={active ? 'default' : 'bleed'}
                    tone={active ? 'primary' : 'default'}
                    justify="flex-start"
                    fontSize={1}
                    padding={3}
                    text={item.title}
                    title={item.title}
                    onClick={() => jumpTo(item)}
                    style={{ paddingLeft: 12 + Math.max(0, item.level - 1) * 14 }}
                  />
                )
              })}
            </Stack>
          )}
        </Box>
      ) : (
        <Box style={{ overflowY: 'auto', flex: '1 1 auto' }}>
          <Stack space={3}>
            <Card border radius={2} padding={3} tone={clip ? 'primary' : 'transparent'}>
              {clip ? (
                <Stack space={3}>
                  <Stack space={2}>
                    <Text size={1} weight="semibold">
                      {clip.title}
                    </Text>
                    <Text size={1} muted>
                      {blockCountLabel(clip.blocks.length)} · copied {formatCopiedAt(clip.copiedAt)}
                    </Text>
                  </Stack>
                  <Flex gap={2}>
                    <Button
                      mode="default"
                      tone="primary"
                      fontSize={1}
                      padding={3}
                      icon={ClipboardIcon}
                      text="Paste"
                      onClick={pasteBlocks}
                    />
                    <Tooltip content="Clear clipboard" placement="top">
                      <Button
                        mode="bleed"
                        fontSize={1}
                        padding={3}
                        icon={TrashIcon}
                        onClick={forgetClipboard}
                        aria-label="Clear block clipboard"
                      />
                    </Tooltip>
                  </Flex>
                  <Text size={1} muted>
                    Paste inserts the whole section after the block your cursor is in, otherwise at
                    the end of this body.
                  </Text>
                </Stack>
              ) : (
                <Text size={1} muted>
                  Copy a section below, then paste it into any body — another post, or the Amharic
                  body of this one.
                </Text>
              )}
            </Card>

            <Stack space={2}>
              <Text size={1} weight="semibold">
                Copy a section
              </Text>
              <Text size={1} muted>
                Copies the heading and everything under it as plain text, and keeps the blocks ready
                to paste.
              </Text>
            </Stack>

            {sections.length === 0 ? (
              <Text size={1} muted>
                This body has no blocks yet.
              </Text>
            ) : (
              <Stack space={2}>
                {sections.map((section) => (
                  <Button
                    key={section.key ?? 'intro'}
                    mode="bleed"
                    justify="flex-start"
                    fontSize={1}
                    padding={3}
                    icon={CopyIcon}
                    text={section.title}
                    title={`Copy “${section.title}” (${blockCountLabel(section.blocks.length)})`}
                    onClick={() => copySection(section)}
                    style={{ paddingLeft: 12 + Math.max(0, section.level - 1) * 14 }}
                  />
                ))}
              </Stack>
            )}
          </Stack>
        </Box>
      )}
    </Card>
  )
}
