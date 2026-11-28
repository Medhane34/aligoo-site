# Studio editor tools: body outline & reusable sections

Two tools that live inside the article body field (`blockContent`):
an outline you can click to jump around a long post, and a clipboard that
copies a whole section (heading + its blocks) as plain text, while keeping the
blocks ready to paste into another body or language.

Both are implemented as one custom input component, so any field that uses the
`blockContent` type gets them for free — `body_en`, `body_am`, case-study bodies.

## What it is

| Tool | Where | What it does |
| --- | --- | --- |
| **Outline** | Right of the body, tab `Outline` | Lists every `h1`–`h4` in the body; click one to scroll to it. The heading of the section you are reading is highlighted as you scroll. |
| **Sections** | Right of the body, tab `Sections` | Lists the article's sections (and an `Intro` entry when text sits before the first heading). Copying one puts its **plain text** on the OS clipboard and its blocks in the internal clipboard, so `Paste` can insert the whole section into any body. |

Why a custom clipboard: Sanity's own editor clipboard only carries text/HTML,
so pasting a checklist or table into another document silently turns it into
plain text. Nothing in the Sanity plugin ecosystem does this for object blocks.

## Features

- **Outline** — heading text read live from the field value (updates as you type), indentation by heading level, active-heading highlighting, one-click jump with a comfortable offset under the editor toolbar, empty state when a body has no headings.
- **Copy a section** — the section runs from its heading to the next heading of the same or a higher level, so an H2 keeps its H3 children. Output is plain text, not JSON: `#`/`##` prefixes for headings, `-` for list items, `>` for quotes, table captions + markdown, checklist items as `- item — detail`.
- **Paste** — inserts the copied section's blocks after the block your cursor was last in, otherwise at the end of the body. The first new block is scrolled into view and every pasted block is a normal block afterwards (edit / drag / delete all work).
- **Bilingual by design** — copied blocks keep their `_en` and `_am` fields, so pasting into `body_am` gives you the English text as reference and you translate in place.
- **Clipboard survives reloads** — it is stored in `localStorage`, so copy → open another post → paste works even after a refresh.
- **Collapsible panel** — the `»`/`«` button hides it; the preference is remembered per browser.

## How to build

```
studio/components/pte/
  blockClipboard.ts   localStorage entry, section split, plain-text writer, key helpers
  BodyNavigator.tsx   the panel: tabs, outline, section list, copy/paste, scrolling
  BodyInput.tsx        wrapper that renders the normal editor + the panel
studio/schemaTypes/objects/blockContent.ts   components: { input: BodyInput }
```

How the moving parts work:

1. **Jumping to a heading.** The outline focuses the block **by document path**
   (`[...fieldPath, { _key }]` through `useDocumentPane().onFocus`), the same
   mechanism Sanity uses for its own "jump to field" links. A path works even when
   the block is not mounted, which is why long articles — where the editor only
   renders part of the array — no longer fail with "could not find that heading".
   After focusing, the block element (`data-block-key="<_key>"`, falling back to a
   text match on `[data-block-type="text"]`) is scrolled into view with
   `scroll-margin-top: 96px` so the heading does not hide under the sticky toolbar;
   that scroll is retried at 200 ms and 600 ms because the element mounts late.
2. **Section data.** `buildSections()` walks `props.value` once: every `h1`–`h4`
   starts a section that ends at the next heading of the same or a higher level;
   blocks before the first heading become the `Intro` section.
3. **Active heading.** A scroll listener on the nearest scrollable ancestor
   (Sanity's document pane), throttled with `requestAnimationFrame`; the last
   heading whose top is above the 140px line wins. Re-registers when the set of
   heading keys changes, and runs once more 250 ms after a change because the
   editor mounts blocks asynchronously.
4. **Copy.** `stripKeys()` deep-copies the section and removes every `_key`,
   because a copy that kept them would collide with the blocks it came from;
   `blocksToPlainText()` renders the readable text that goes to the OS clipboard.
5. **Paste.** `prepareForInsert()` deep-copies again and gives every array
   member (and each top-level block) a fresh `_key`, then the blocks are inserted
   with one patch: `insert(blocks, 'after', [index])`, or `set(blocks)` when the
   body is empty.
6. **Storage.** One entry under `aligoo:pte-block-clipboard`
   (`{ blocks, title, copiedAt }`), dropped on read after 30 days.

## Table of Contents inspector

The Studio also uses [`sanity-plugin-table-of-contents`](https://www.sanity.io/plugins/plugin-table-of-contents)
for a document-level TOC in the inspector bar (Separate from our in-field panel).
It is registered in `sanity.config.ts`:

```ts
tableOfContentsPlugin({
  fieldNames: ['body_en', 'body_am', 'body', 'content'],
  documentTypes: ['post'],
})
```

## Gotchas

- **`localStorage` is per browser, per origin.** Copy on your laptop, paste on
  your phone does not work; the plain text on the OS clipboard does.
- **The copied section is a template, not a link.** Editing the pasted blocks
  never changes the original, and vice versa. There is no "update all copies".
- **The paste target follows the cursor or the last outline jump.** If neither
  happened, a paste lands at the end of the body — drag it with the block handle
  if that is not where you wanted it.
- **Keys are regenerated on paste, references are not.** An image keeps pointing
  at the same asset; a `relatedItems` reference keeps pointing at the same post,
  which may not make sense in the new article.
- **Plain text is English-first.** The section text is built from `_en` fields
  (`heading_en`, `text_en`, `caption_en`), matching how the site's default
  content is authored. Translate after pasting.
- **The panel only appears on `blockContent` fields.** Fields declared inline as
  `type: 'array', of: [{type: 'block'}]` (the legacy `post new` type in
  `schemaTypes/post.ts`) do not get it. Use `blockContent` for new fields.
- **`fieldNames` matches field names exactly.** The post body is bilingual, so
  the names are `body_en` / `body_am` — listing `'body'` alone (the README
  example) matches no field and the inspector renders empty. Add any new body
  field name there too, or it silently will not be listed.
- **Panel width.** It takes 320px so headings stay readable; on a narrow screen
  collapse it with `»` while writing, or expand the field (`⤢`) which gives the
  panel more room.
- **`components: { input: BodyInput as any }`** is deliberate: Sanity types an
  array input's component more narrowly than the Portable Text props it actually
  receives at runtime.

## Verification

1. `cd studio && pnpm exec tsc --noEmit` — clean apart from the pre-existing
   `scripts/sync-post-titles.ts` import error.
2. `cd studio && pnpm exec sanity build` — exits 0.
3. Outline: click a heading far down the article → the block gets focus and the
   editor scrolls so the heading sits just under the toolbar; scrolling highlights
   the current section. No "could not find that heading" toast, regardless of
   whether the body is expanded.
4. Table of Contents inspector (right-hand inspector menu, next to the document
   actions): open a post with `h2`/`h3` blocks → entries are listed for both
   `body_en` and `body_am`; clicking one focuses that block.
5. Sections: copy an `h2` → paste into a text editor, you get plain text without
   JSON; press `Paste` in the Amharic body → the whole section arrives after the
   cursor with its own keys and stays editable.
