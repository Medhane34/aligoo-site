import { useCallback, useRef } from 'react'
import type { PortableTextInputProps } from 'sanity'
import { BodyNavigator } from './BodyNavigator'
import type { AnyBlock } from './blockClipboard'

/**
 * Default input for the `blockContent` type: the normal Portable Text editor
 * with an outline / block-clipboard panel pinned beside it.
 *
 * Registering it on the type (rather than per document) means every body —
 * `body_en`, `body_am`, case studies — gets the panel automatically.
 */
export function BodyInput(props: PortableTextInputProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null)
  const cursorKeyRef = useRef<string | null>(null)

  /**
   * Remembers the block the cursor is in so a pasted block lands there.
   * React's `onFocus` is backed by `focusin`, so it fires for descendants.
   */
  const trackCursor = useCallback((event: React.FocusEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null
    const blockElement = target?.closest?.('[data-block-key]') as HTMLElement | null
    const key = blockElement?.dataset?.blockKey
    if (key) cursorKeyRef.current = key
  }, [])

  return (
    <div
      ref={scopeRef}
      onFocus={trackCursor}
      style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}
    >
      <div style={{ flex: '1 1 auto', minWidth: 0 }}>{props.renderDefault(props)}</div>
      <BodyNavigator
        value={props.value as unknown as AnyBlock[] | undefined}
        onChange={props.onChange}
        fieldPath={props.path}
        scopeRef={scopeRef}
        cursorKeyRef={cursorKeyRef}
      />
    </div>
  )
}
