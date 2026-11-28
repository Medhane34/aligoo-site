# Heading Level Keyboard Shortcuts (Studio)

A reference for adding **Ctrl/Cmd-style keyboard shortcuts that set heading levels** inside the
Sanity Studio Portable Text editor, and for porting the setup into another Sanity project.
Written from the working implementation in this repo; file paths below refer to this codebase.

---

## 1. What it is

A Studio-only plugin that registers six keyboard behaviours on the article body editor. Pressing
the shortcut applies a heading style to every selected block; pressing it again on a block that
already has that style takes it back to Normal text.

```
studio/plugins/pte/heading-shortcuts.tsx     → the whole feature (~50 lines)
studio/sanity.config.ts                      → mounts it on the body editor
studio/schemaTypes/objects/blockContent.ts   → the style menu the shortcuts map onto
web/components/PortableTextRenderer.tsx      → renders h5/h6 on the site (levels 5–6 are new)
```

There is no schema field, no document change and no data migration: the shortcut only changes
`style` on the block the editor is already typing in. Existing documents are untouched.

| Shortcut | Applies |
| --- | --- |
| `Ctrl + Cmd + 1` | `h1` |
| `Ctrl + Cmd + 2` | `h2` |
| `Ctrl + Cmd + 3` | `h3` |
| `Ctrl + Cmd + 4` | `h4` |
| `Ctrl + Cmd + 5` | `h5` |
| `Ctrl + Cmd + 6` | `h6` |

On this machine the combo is **Ctrl + Cmd** because MacBook keyboards label the Option key
`⌥ option`, not `Alt`, and Option+digit is also rewritten by macOS into punctuation (`¡`, `™`, …).
Requiring both `ctrlKey` and `metaKey` — and rejecting `altKey`/`shiftKey` — makes the shortcut
behave identically on an external UK/ANSI keyboard, on a MacBook, and on a Windows PC where only
Ctrl exists (there it simply never fires; see §4.6 to swap the modifier rule).

---

## 2. Why it exists

| Goal | Decision | Reason |
| --- | --- | --- |
| Shortcuts must live in the editor, not the browser | `defineBehavior` + `raise({ type: 'style.toggle' })` | The editor already owns `style.toggle`; dispatching its own event keeps undo history, selection and marks intact instead of patching the value by hand |
| Works on the block you are in **and** on a selection | Behaviour applies to the current selection | Editors sweep a paragraph to turn it into H2 far more often than they place a caret |
| Cmd/Ctrl + digit must not fight browser shortcuts | Ctrl **and** Cmd, no Alt, no Shift | Browser tab switching is `Cmd+1–9`; combining Ctrl with Cmd leaves the plain Cmd shortcuts intact and is not a stock editor binding, so the chord is hard to hit by accident |
| The chord must survive macOS key rewriting | Match `event.code` (`Digit1`, `Numpad1`), not `event.key` | With modifiers held, macOS reports `key` as `¡`/`™`/`£`; `code` is the physical key and stays stable across layouts |
| Six levels must actually exist in the editor | Explicit `styles` list on the block member | The menu (and therefore `style.toggle`) can only apply styles the schema declares, with labels editors recognise |
| Six levels must look different on the site | `h5` / `h6` renderers added | Without them levels 5–6 fell back to default `@portabletext/react` markup and were visually identical to body text |
| Re-running the plugin must not double-register | Behaviours registered in `useEffect` with an unregister cleanup | Sanity remounts the PTE component on document switch; leaked behaviours would fire twice |
| One copy of the editor package | `@portabletext/editor` pinned to `7.10.16` in `studio/package.json` | Behaviours need the editor's React context. A second copy of the package gives a separate context, `useEditor()` cannot reach the mounted editor, and the shortcuts silently never register |

---

## 3. Features

**The plugin** (`studio/plugins/pte/heading-shortcuts.tsx`)
- `HEADING_STYLES` is the single mapping table: index `0` → `h1`, … index `5` → `h6`.
- Each level builds one `defineBehavior({ on: 'keyboard.keydown', … })` with a `guard` and a single
  action; the guard reads `event.originEvent`, the native `KeyboardEvent`.
- Guard: `if (!ctrlKey || !metaKey || altKey || shiftKey) return false` — returning `false` lets the
  event fall through to normal editor handling, so typing digits still types digits.
- Guard then matches `code === 'Digit' + n || code === 'Numpad' + n`, which also covers the numeric
  keypad and layouts where the digit needs Shift (AZERTY), because the physical code is unchanged.
- Action: `raise({ type: 'style.toggle', style })` — toggling, not setting, so `Ctrl+Cmd+2` twice
  returns the block to Normal text.
- `PortableTextPlugins` is the mount point: it renders `props.renderDefault(props)` (the stock
  markdown / paste-link / typography / table plugins) and then the internal `<HeadingShortcutPlugin />`.
- `HeadingShortcutPlugin` is a `null`-rendering component that calls `useEditor()` and registers all
  six behaviours once, returning their unregister functions as effect cleanup.

**Wiring**
- `sanity.config.ts` passes it through `form.components.portableText.plugins` **inside the
  `production` workspace only**. The `automation` workspace shares `schemaTypes` but has no article
  body editor that needs the shortcuts, and Behaviour definitions are per-workspace UI.
- `blockContent.ts` declares the style menu explicitly (`Normal text`, `Heading 1`–`Heading 6`,
  `Quote`) so the labels match the shortcuts and Normal text is always offered beside the headings.

**Site**
- `PortableTextRenderer.tsx` renders `h5` (`text-base`) and `h6` (`text-sm`) with `text-heading`,
  `scroll-mt-28`, and `getHeadingId(value)` so both levels get anchor ids and appear in the TOC
  generator like `h1`–`h4`.

**Not included (deliberate)**
- No shortcut for Quote or for Normal text; `style.toggle` back to Normal covers the reset case.
- No shortcut in the `automation` workspace.
- No custom UI: the stock style dropdown keeps working exactly as before.

---

## 4. How to add it to another project

### 4.1 Dependency

Install the editor package the studio already resolves, and **pin it** to the version your `sanity`
release depends on:

```bash
cd studio
pnpm why @portabletext/editor                    # 1. the version sanity already resolves
pnpm add @portabletext/editor@<that version>     # 2. install exactly that version
pnpm why @portabletext/editor                    # 3. must still show ONE version, ONE path
```

Use the number from step 1 (`7.10.16` in this repo). Do not use `latest` and do not add `^`: a caret
range lets pnpm install a second copy next to Sanity's, and `useEditor()` then fails or returns an
editor that never renders, because the plugin sees a different context than the one the toolbar is
bound to.

### 4.2 Copy the file

```
studio/plugins/pte/heading-shortcuts.tsx
```

It has no other imports beyond `react`, `@portabletext/editor`, `@portabletext/editor/behaviors`
and the `PortableTextPluginsProps` type from `sanity`. Nothing in it is project-specific.

### 4.3 Mount it

`form.components.portableText.plugins` accepts a component that receives `PortableTextPluginsProps`
and must call `props.renderDefault(props)` — that call is what keeps Markdown paste, link paste,
smart typography and the table plugin working:

```ts
// sanity.config.ts
import { PortableTextPlugins } from './plugins/pte/heading-shortcuts'

export default defineConfig({
  // …
  form: {
    components: {
      portableText: {
        plugins: PortableTextPlugins,
      },
    },
  },
})
```

With an array config (`defineConfig([workspaceA, workspaceB])`), `form` is per workspace: add the
block to the one that edits articles. This repo mounts it under `production` only — the `automation`
workspace shares `schemaTypes` but has no article body editor, so the plugin would be dead weight.

### 4.4 Declare the styles the shortcuts target

Every style a behaviour dispatches must exist in the block schema, or `style.toggle` is a no-op:

```ts
// schemaTypes/objects/blockContent.ts
defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Normal text', value: 'normal' },
    { title: 'Heading 1', value: 'h1' },
    { title: 'Heading 2', value: 'h2' },
    { title: 'Heading 3', value: 'h3' },
    { title: 'Heading 4', value: 'h4' },
    { title: 'Heading 5', value: 'h5' },
    { title: 'Heading 6', value: 'h6' },
    { title: 'Quote', value: 'blockquote' },
  ],
})
```

### 4.5 Render the levels on the site

`@portabletext/react` renders `h1`–`h6` blocks by default, but unstyled and with no anchor ids.
Add all six to match your `h1`–`h4` treatment, otherwise levels 5–6 look like body text:

```tsx
// PortableTextRenderer.tsx — components.block
h5: ({ children, value }) => (
  <h5 className="text-heading text-base font-semibold my-2 scroll-mt-28" id={getHeadingId(value)}>
    {children}
  </h5>
),
h6: ({ children, value }) => (
  <h6 className="text-heading text-sm font-semibold my-2 scroll-mt-28" id={getHeadingId(value)}>
    {children}
  </h6>
),
```

If your TOC builder only walks `h1`–`h4`, extend it too, or those sections become unreachable from
the table of contents.

### 4.6 Adapt the knobs

- **Different modifiers** — one line in the guard:

  ```ts
  // Ctrl + Cmd (current, macOS-friendly, no Alt)
  if (!ctrlKey || !metaKey || altKey || shiftKey) return false

  // Cmd on Apple / Ctrl elsewhere, no Alt
  if (altKey || shiftKey || !(ctrlKey || metaKey)) return false

  // Cmd + Shift (avoids every browser tab shortcut)
  if (!metaKey || !shiftKey || ctrlKey || altKey) return false
  ```

- **Different key map** — reorder or replace `HEADING_STYLES`. The digit is always `index + 1`, so
  `['h2', 'h3', 'h4']` gives 1→H2, 2→H3, 3→H4 and drops the rest.
- **Different key range** — the guard is the only place that knows about digits. To use letters,
  swap the code comparison for `code === \`KeyH\`` and drop the `index + 1` arithmetic.
- **Toggle vs add** — `raise({ type: 'style.toggle', style })` toggles back to Normal text. The editor
  also exposes `style.add` / `style.remove`; `style.add` is the idempotent version (pressing the key
  on an existing H2 leaves it as H2). `style.set` does not exist in 7.x — a typo there is a silent
  no-op, so verify the event name against the installed package before shipping a new mapping.

### 4.7 Verify

```bash
cd studio
pnpm exec tsc --noEmit          # expect no errors from plugins/pte/*
pnpm exec eslint plugins/pte/heading-shortcuts.tsx
pnpm dev                        # restart the dev server; behaviours are in the bundle
```

Then in the Studio, on a post body:

1. Click into a paragraph and press `Ctrl+Cmd+2` → the block becomes Heading 2.
2. Press it again → back to Normal text.
3. Select three mixed blocks and press `Ctrl+Cmd+3` → all three become Heading 3, one undo step.
4. With text selected, press `Ctrl+Cmd+1` → H1, and a single undo restores the previous styles.
5. Type `Ctrl+Cmd+7` and `Ctrl+1` → nothing changes (not mapped, browser shortcut left alone).
6. Check the style dropdown still shows every level and still applies them.

---

## 5. Gotchas

- **A second copy of `@portabletext/editor` breaks it silently.** No error, no shortcut: the plugin
  registers against a different editor context than the one on screen. `pnpm why` is the first thing
  to check, and the reason the dependency is pinned exactly.
- **Match `code`, never `key`.** `event.key` with any modifier on macOS returns `¡`, `™`, `£`, `€`,
  `∞`, `§` for the digits, so a `key`-based guard never fires on a Mac.
- **`actions` takes an array of action-set functions**, not a behaviour action:

  ```ts
  actions: [() => [raise({ type: 'style.toggle', style })]]   // correct
  actions: [raise({ type: 'style.toggle', style })]           // type error
  ```

- **Guard must return `false`, not throw or consume, for every other key.** A truthy guard swallows
  the keystroke, which breaks typing in the editor. Test ordinary typing after installing.
- **Unregister in the effect cleanup.** The PTE component remounts when the document changes; without
  the cleanup, each document switch stacks another set of six behaviours on the same editor.
- **`props.renderDefault(props)` is mandatory.** Returning only `<HeadingShortcutPlugin />` disables
  Markdown paste, link paste, typography and table behaviours — easy to miss because the editor still
  looks fine.
- **Browser chords win before the editor sees the key.** If a level feels dead on one browser, check
  that browser's own shortcuts first (Safari's bookmark-bar pair is a known offender on `Ctrl+Cmd+1`
  / `Ctrl+Cmd+2` in older versions) rather than the behaviour code. Switching to `Ctrl+Cmd+Shift` or
  moving the map to `Ctrl+1–6` is a one-line change in the guard.
- **The shortcut is editor-only.** It does nothing in Studio document forms, in the Presentation
  pane, or on the Next.js site; headings there are still changed in the style dropdown or in code.
- **Behaviours do not change validation.** Heading levels remain unvalidated free choice, so a
  shortcut can produce an H6 straight after an H1. If heading order matters for SEO/a11y, that is a
  schema rule or an editor habit, not something this plugin enforces.
