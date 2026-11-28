/**
 * Block clipboard for the Portable Text body editor.
 *
 * Sanity has no native copy/paste for custom object blocks: the editor
 * clipboard only carries text/HTML, so a checklist or table pasted into
 * another document silently degrades to text. This module keeps the blocks of
 * one copied section in localStorage, which makes copy → switch document →
 * paste (including body_en → body_am) survive a Studio reload.
 *
 * The same copy also writes the section out as plain text, so the clipboard is
 * useful outside the Studio (another tool, an email, a translation service)
 * without dragging JSON along.
 */

export const CLIPBOARD_STORAGE_KEY = 'aligoo:pte-block-clipboard'

/** Blocks older than this are dropped on read so stale copies don't surprise. */
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 30

export type AnyBlock = { _type: string; _key?: string } & Record<string, any>

export interface ClipEntry {
  /** The section's blocks, with every `_key` removed — keys are regenerated on paste. */
  blocks: AnyBlock[]
  /** Heading of the copied section, shown in the paste card. */
  title: string
  copiedAt: number
}

/** One heading and everything under it, up to the next heading of the same level. */
export interface BodySection {
  /** `_key` of the heading block — the anchor the outline scrolls to. `null` for the intro. */
  key: string | null
  level: number
  title: string
  /** Index of the heading block in the body. */
  index: number
  /** The heading block plus everything in the section, in document order. */
  blocks: AnyBlock[]
  /** How many blocks sit under the heading (everything except the heading itself). */
  bodyCount: number
}

const TYPE_LABELS: Record<string, string> = {
  markdownTable: 'Table',
  checklistBlock: 'Checklist',
  promotionBlock: 'Promotion',
  youtubeVideo: 'Video',
  tip: 'Tip',
  image: 'Image',
  block: 'Text',
}

const PROMOTION_TYPE_LABELS: Record<string, string> = {
  image: 'Image promotion',
  cta: 'CTA card',
  related: 'Related articles',
  leadMagnet: 'Lead magnet',
}

const isPlainObject = (value: unknown): value is Record<string, any> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const textOf = (value: unknown): string => (typeof value === 'string' ? value.trim() : '')

/** Plain text of a text block's spans, used for outline rows and labels. */
export function blockToPlainText(block: AnyBlock | undefined): string {
  if (!block || !Array.isArray(block.children)) return ''
  return block.children
    .map((child: any) => (typeof child?.text === 'string' ? child.text : ''))
    .join('')
    .trim()
}

export function blockTypeLabel(type: string): string {
  return TYPE_LABELS[type] ?? 'Block'
}

/** Heading level of a text block (1–6), or 0 when it is body text. */
export function headingLevel(block: AnyBlock | undefined): number {
  if (!block || block._type !== 'block' || typeof block.style !== 'string') return 0
  const match = /^h([1-6])$/.exec(block.style)
  return match ? Number(match[1]) : 0
}

/** Title used in the section list and in the paste card. */
export function describeBlock(block: AnyBlock | undefined): string {
  if (!block) return 'Block'

  switch (block._type) {
    case 'markdownTable':
      return textOf(block.caption_en) || 'Markdown table'
    case 'checklistBlock': {
      const heading = textOf(block.heading_en) || 'Interactive checklist'
      const count = Array.isArray(block.items) ? block.items.length : 0
      return count ? `${heading} · ${count} ${count === 1 ? 'item' : 'items'}` : heading
    }
    case 'promotionBlock': {
      const heading = textOf(block.heading_en)
      const promotion = PROMOTION_TYPE_LABELS[block.promotionType] ?? 'Promotion'
      return heading || promotion
    }
    case 'youtubeVideo':
      return textOf(block.caption) || textOf(block.url) || 'YouTube video'
    case 'tip':
      return textOf(block.title) || 'Tip'
    case 'image':
      return textOf(block.alt) || textOf(block.caption) || 'Image'
    case 'block': {
      const level = headingLevel(block)
      const text = blockToPlainText(block).slice(0, 80)
      if (level) return `H${level} · ${text || 'Untitled heading'}`
      return text || 'Empty paragraph'
    }
    default:
      return blockTypeLabel(block._type)
  }
}

/**
 * Readable plain text for one block, for the section copy.
 * Text blocks keep their heading level and list/quote marker so the copied
 * article keeps its structure when pasted into Markdown-aware tools.
 */
export function plainTextOfBlock(block: AnyBlock | undefined): string {
  if (!block) return ''

  switch (block._type) {
    case 'block': {
      const text = blockToPlainText(block)
      if (!text) return ''
      const level = headingLevel(block)
      if (level) return `${'#'.repeat(level)} ${text}`
      if (block.style === 'blockquote') return `> ${text}`
      if (typeof block.listItem === 'string' && block.listItem) return `- ${text}`
      return text
    }
    case 'markdownTable':
      return [textOf(block.caption_en), textOf(block.markdown)].filter(Boolean).join('\n\n')
    case 'checklistBlock': {
      const lines: string[] = []
      const heading = textOf(block.heading_en)
      const description = textOf(block.description_en)
      if (heading) lines.push(heading)
      if (description) lines.push(description)

      if (Array.isArray(block.items)) {
        for (const item of block.items) {
          const text = textOf(item?.text_en)
          if (!text) continue
          const detail = textOf(item?.detail_en)
          lines.push(`- ${text}${detail ? ` — ${detail}` : ''}`)
        }
      }

      return lines.join('\n')
    }
    case 'promotionBlock':
      return [textOf(block.heading_en), textOf(block.description_en), textOf(block.buttonText_en)]
        .filter(Boolean)
        .join('\n\n')
    case 'youtubeVideo':
      return [textOf(block.caption), textOf(block.url)].filter(Boolean).join('\n')
    case 'tip':
      return [textOf(block.title), textOf(block.body_en) || textOf(block.text_en)]
        .filter(Boolean)
        .join('\n\n')
    case 'image':
      return [textOf(block.alt), textOf(block.caption)].filter(Boolean).join(' — ')
    default:
      return describeBlock(block)
  }
}

/** The whole section as plain text: heading, blank line, body blocks. */
export function blocksToPlainText(blocks: AnyBlock[]): string {
  return blocks
    .map((block) => plainTextOfBlock(block))
    .filter(Boolean)
    .join('\n\n')
}

/**
 * Split a body into sections: one per heading, plus an "Intro" section for
 * anything written before the first heading.
 *
 * A section runs until the next heading of the same or a higher level, so an
 * H2 keeps its H3 children instead of stopping at the first one.
 */
export function buildSections(blocks: AnyBlock[], maxLevel = 4): BodySection[] {
  const headings: { index: number; level: number; title: string }[] = []

  blocks.forEach((block, index) => {
    const level = headingLevel(block)
    if (!level || level > maxLevel) return
    headings.push({ index, level, title: blockToPlainText(block) || 'Untitled heading' })
  })

  const sections: BodySection[] = []
  const firstHeading = headings[0]

  if (!firstHeading || firstHeading.index > 0) {
    const end = firstHeading ? firstHeading.index : blocks.length
    const introBlocks = blocks.slice(0, end)
    if (introBlocks.length > 0) {
      sections.push({
        key: null,
        level: 0,
        title: 'Intro — before the first heading',
        index: 0,
        blocks: introBlocks,
        bodyCount: introBlocks.length,
      })
    }
  }

  headings.forEach((heading, position) => {
    let end = blocks.length
    for (let next = position + 1; next < headings.length; next += 1) {
      if (headings[next].level <= heading.level) {
        end = headings[next].index
        break
      }
    }

    sections.push({
      key: blocks[heading.index]?._key ?? null,
      level: heading.level,
      title: heading.title,
      index: heading.index,
      blocks: blocks.slice(heading.index, end),
      bodyCount: end - heading.index - 1,
    })
  })

  return sections
}

/** Stable-ish unique key; the shape Sanity itself uses for array members. */
export function randomKey(): string {
  const cryptoApi = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined
  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
    return cryptoApi.randomUUID().replace(/-/g, '').slice(0, 12)
  }
  return `${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`
}

/** Deep copy with every `_key` stripped, ready to be stored. */
export function stripKeys(block: AnyBlock): AnyBlock {
  const walk = (node: any): any => {
    if (Array.isArray(node)) return node.map(walk)
    if (!isPlainObject(node)) return node

    const next: Record<string, any> = {}
    for (const [key, value] of Object.entries(node)) {
      if (key === '_key') continue
      next[key] = walk(value)
    }
    return next
  }

  return walk(block) as AnyBlock
}

/**
 * Deep copy with fresh `_key`s. Every array member needs its own key or Sanity
 * rejects the insert with a duplicate-key error; only array members and the
 * top-level block get one, which is what the editor expects.
 */
export function prepareForInsert(block: AnyBlock): AnyBlock {
  const walk = (node: any): any => {
    if (Array.isArray(node)) {
      return node.map((item) => {
        const next = walk(item)
        if (isPlainObject(next) && typeof next._key !== 'string') {
          return { ...next, _key: randomKey() }
        }
        return next
      })
    }
    if (!isPlainObject(node)) return node

    const next: Record<string, any> = {}
    for (const [key, value] of Object.entries(node)) next[key] = walk(value)
    return next
  }

  const fresh = walk(block) as AnyBlock
  if (typeof fresh._key !== 'string') fresh._key = randomKey()
  return fresh
}

const isEntry = (value: unknown): value is ClipEntry =>
  isPlainObject(value) &&
  Array.isArray(value.blocks) &&
  value.blocks.length > 0 &&
  value.blocks.every((block) => isPlainObject(block) && typeof block._type === 'string') &&
  typeof value.copiedAt === 'number'

export function readClipboard(): ClipEntry | null {
  if (typeof localStorage === 'undefined') return null

  try {
    const raw = localStorage.getItem(CLIPBOARD_STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (!isEntry(parsed)) return null
    if (Date.now() - parsed.copiedAt > MAX_AGE_MS) {
      localStorage.removeItem(CLIPBOARD_STORAGE_KEY)
      return null
    }

    return parsed
  } catch {
    return null
  }
}

export function writeClipboard(entry: ClipEntry): boolean {
  if (typeof localStorage === 'undefined') return false

  try {
    localStorage.setItem(CLIPBOARD_STORAGE_KEY, JSON.stringify(entry))
    return true
  } catch {
    return false
  }
}

export function clearClipboard(): void {
  if (typeof localStorage === 'undefined') return

  try {
    localStorage.removeItem(CLIPBOARD_STORAGE_KEY)
  } catch {
    // ignore — nothing to clear if storage is unavailable
  }
}

/**
 * Best-effort mirror to the OS clipboard, so the section text can be carried
 * to another app or machine. Never awaited by callers: the browser may refuse
 * (insecure origin, no permission) and localStorage is the source of truth.
 */
export function writeSystemClipboard(text: string): void {
  const clipboard = typeof navigator !== 'undefined' ? navigator.clipboard : undefined
  if (!clipboard || typeof clipboard.writeText !== 'function') return

  clipboard.writeText(text).catch(() => {
    // ignored on purpose — localStorage already holds the blocks
  })
}

/** "just now" / "3 min ago" / "yesterday" for the paste card. */
export function formatCopiedAt(timestamp: number): string {
  const seconds = Math.max(0, Math.round((Date.now() - timestamp) / 1000))
  if (seconds < 60) return 'just now'

  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`

  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} h ago`

  const days = Math.round(hours / 24)
  return days === 1 ? 'yesterday' : `${days} days ago`
}
