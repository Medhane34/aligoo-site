import { useEffect } from 'react'
import { useEditor } from '@portabletext/editor'
import { defineBehavior, raise } from '@portabletext/editor/behaviors'
import type { PortableTextPluginsProps } from 'sanity'

/**
 * Ctrl + Cmd + 1–6 toggles the selected blocks between that heading level and
 * Normal text. Both modifiers are required, so the shortcut is unaffected by
 * keyboard layouts that label Option as Alt (or have no Alt at all).
 * `event.code` is used instead of `event.key` because modifier keys rewrite
 * `key` on macOS while `code` stays the physical digit.
 */
const HEADING_STYLES = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const

const headingShortcutBehaviors = HEADING_STYLES.map((style, index) =>
  defineBehavior({
    on: 'keyboard.keydown',
    guard: ({ event }) => {
      const { altKey, ctrlKey, metaKey, shiftKey, code } = event.originEvent
      if (!ctrlKey || !metaKey || altKey || shiftKey) return false

      const digit = index + 1
      return code === `Digit${digit}` || code === `Numpad${digit}`
    },
    actions: [() => [raise({ type: 'style.toggle', style })]],
  }),
)

function HeadingShortcutPlugin() {
  const editor = useEditor()

  useEffect(() => {
    const unregister = headingShortcutBehaviors.map((behavior) =>
      editor.registerBehavior({ behavior }),
    )

    return () => {
      unregister.forEach((stop) => stop())
    }
  }, [editor])

  return null
}

export function PortableTextPlugins(props: PortableTextPluginsProps) {
  return (
    <>
      {props.renderDefault(props)}
      <HeadingShortcutPlugin />
    </>
  )
}
