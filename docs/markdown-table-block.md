# Markdown Table Block

A reference for porting the reader-facing table block into another Sanity + Next.js project.
Written from the working implementation in this repo; file paths below refer to this codebase.

---

## 1. What it is

A Portable Text object (`markdownTable`) that renders a styled, copyable data table inside an
article body. Editors keep writing the table as GFM Markdown; the block parses it and takes over
the presentation — caption bar, layout, alignment, row highlight, sticky header, horizontal
scroll on mobile, and a copy button that puts the table on the clipboard as TSV.

Markdown stays the source of truth. There is no structured `rows[]` field to migrate, and the
raw Markdown remains readable in the CMS, in Git exports and in any renderer that ignores the block.

```
studio/schemaTypes/blocks/markdownTable.ts      → content model (editor side)
web/lib/BlogPost.tsx                            → GROQ projection (bilingual caption)
web/types/BlogPost.ts                           → TableLayout / MarkdownTableValue types
web/components/PortableTextRenderer.tsx         → block → component wiring
web/components/blog/table/                      → the whole feature (4 files, ~330 lines)
```

---

## 2. Why it exists

| Goal | Decision | Reason |
| --- | --- | --- |
| Readers must be able to reuse the data | Copy button emitting TSV | Plain-text copy of a rendered table collapses every column into one cell in Sheets/Excel |
| Tables must feel part of the article | Two layouts: `card` and `inline` | Some posts are already full of boxed blocks; a boxed table there looks like an ad |
| Existing content must keep rendering | Markdown kept as the source; `layout` defaults to `card` | No migration, no re-entry, untouched documents render exactly as before |
| Editors should not hand-write HTML | GFM parser inside the block | Headers, alignment and cells come from the Markdown the editor already types |
| Long tables must stay readable while scrolling | Sticky header above ~6 data rows | Pinning every 3-row table is visual noise; the threshold keeps it for real data tables |
| One row is often the point | `highlightRow` on the row object | A totals row or the recommended option needs emphasis without a second markup syntax |
| Bilingual site | `caption_en` / `caption_am`, resolved in GROQ | Matches the rest of the content model; components never choose a language |

---

## 3. Features

**Content model**
- `markdown`: required GFM table text, with the header and `---` separator rows.
- `caption_en` / `caption_am`: optional free-text caption above the table, on the same line as the
  copy button. Amharic validation warns (does not error) when English text exists and Amharic is blank.
- `source`: optional attribution line under the caption.
- `layout`: radio, `card` (default) or `inline`.
- `highlightRow`: optional 1-based **data** row index — the header is not counted, so `4` is the
  fourth body row. Empty means no highlight.
- Studio preview: `caption || "Markdown table"` with `columns · rows · layout`.

**Layouts**
- `card` (default): rounded bordered panel, white/neutral-900 surface, header on a tinted band.
- `inline`: same DOM with the box removed — no border, background, padding or shadow — and zebra
  banding cancelled (`even:bg-transparent`) so the table does not stripe against the article.
- One `tailwind-variants` recipe (`table`) covers both; the component only passes `layout` down.

**Rendering**
- A dependency-free GFM parser (`parseMarkdownTable`) splits the source into `headers`, `rows` and
  per-column `alignments`. It respects `\|` escapes, keeps pipes inside inline code spans, and
  returns `null` for anything that is not a table.
- Cells render through `ReactMarkdown` with `p` mapped to a fragment, so bold, links and inline
  code survive while the block keeps per-cell control (highlight, alignment, first-column weight).
- Alignment: explicit `:---` / `:---:` / `---:` wins; otherwise a column whose cells are all
  numeric is right-aligned with `tabular-nums`.
- The first column is semibold, and an empty cell renders a muted `—` so gaps are visible.
- Wide tables scroll horizontally with edge fades and a one-time `Scroll for more →` hint on mobile.
- Sticky header: tables with more than `STICKY_ROW_THRESHOLD` (6) data rows get
  `max-h-[70vh] overflow-y-auto` on the scroller and `sticky top-0` on the header row.
- A document that is not a valid table falls back to rendering the raw Markdown in `prose`
  instead of disappearing.

**Copy to clipboard**
- Button at the top right of the caption bar, `aria-label="Copy table as tab-separated values"`.
- Copies the **whole** table — headers plus every row — as TSV, built from the parsed grid, not
  from the DOM, so scroll position and the lazy parts of the layout are irrelevant.
- Cell text is reduced to visible text first: `[label](url)` → `label`, images → alt text,
  emphasis/`~~` markers dropped, whitespace collapsed. Markdown syntax never reaches the clipboard.
- Cells containing a tab, newline or quote are quoted with `"` and inner quotes doubled, so
  multi-line content still lands in one spreadsheet cell.
- `navigator.clipboard.writeText` with a hidden-`textarea` + `execCommand` fallback for `http://`
  origins and older Safari.
- Feedback: the copy icon becomes a check and an `aria-live="polite"` status shows
  `Table copied!` (or `Copy failed`) for 2 seconds, then returns to idle.

**Reader experience**
- `figure` / `figcaption` structure; `scope="col"` on header cells; `aria-hidden` on the fades.
- 44px touch target on mobile, 36px from `sm` up; visible `#FF595E` focus ring.
- Dark mode and `motion-reduce` respected throughout.

---

## 4. How to add it to another project

### 4.1 Dependencies

- `sanity` (schema), `@portabletext/react`, `tailwind-variants`, `lucide-react`
- `react-markdown` + `remark-gfm` for cell inline Markdown
- `next-sanity` only for `stegaClean` (see 4.5 — optional outside Visual Editing)
- Tailwind CSS v4 or v3; the recipe uses standard utilities plus two arbitrary brand colors
  (`#FF595E` for the accent and focus ring). Swap those for your own tokens.

### 4.2 Copy the files

```
components/blog/table/
  TableBlock.tsx          layout selection, grid rendering, TSV build, scroll edges, copy UI
  parseMarkdownTable.ts   GFM → { headers, rows, alignments } (no dependencies)
  tableStyles.ts          tailwind-variants recipe (slots + layout/sticky/highlighted variants)
  useTableCopy.ts         clipboard write with fallback and 2s feedback state
```

Plus the schema from `studio/schemaTypes/blocks/markdownTable.ts` and the two type additions from
`web/types/BlogPost.ts` (`TableLayout`, `MarkdownTableValue`).

### 4.3 Register the schema

`schemaTypes/index.ts`:

```ts
import markdownTable from "./blocks/markdownTable";
export const schemaTypes = [/* … */ markdownTable];
```

and allow it in the body array (`blockContent.ts`):

```ts
defineArrayMember({ type: "markdownTable" }),
```

Most projects already allow `markdownTable` if they used the old plain block — replace that
registration rather than adding a second one.

### 4.4 Project it in GROQ

Only the caption is bilingual, so the projection is small:

```groq
_type == "markdownTable" => {
  ...,
  "caption": coalesce(${langField("caption")}, ${fallbackField("caption")})
}
```

`...` carries `markdown`, `source`, `layout`, `highlightRow` and `_key` through unchanged. With one
language, drop the `coalesce` and select `caption` directly. If you rename the field to plain
`caption` in the schema, this projection becomes unnecessary.

### 4.5 Render it

```tsx
// PortableTextRenderer.tsx
import TableBlock from "@/components/blog/table/TableBlock";

const components = {
  types: {
    markdownTable: ({ value }) => <TableBlock value={value} />,
  },
};
```

`stegaClean` is applied to `layout`, `markdown`, `caption` and `source`. It is a no-op unless Sanity
Visual Editing / Presentation overlays strings with invisible characters — and it matters most
here, because those characters would otherwise be copied to the reader's clipboard. If you do not
use those tools, delete the wrappers.

### 4.6 Adapt the knobs you are most likely to change

- **Brand color**: `#FF595E` (plus `hover:bg-[#FF595E]/15` for the highlight) lives in
  `tableStyles.ts`; the cell-link color in `styles.cell` uses the same accent. Replace with one token.
- **Sticky threshold**: `STICKY_ROW_THRESHOLD` in `TableBlock.tsx` (currently 6 data rows).
- **Card vs inline default**: `initialValue` on `layout` in the schema. Changing it does not
  rewrite existing documents — documents without the field still fall back to `card` in the component.
- **`max-h-[70vh]`**: raise it for taller desktop reading, lower it if you want more pinned context.

### 4.7 Rules worth preserving if you rewrite it

- Build the TSV from the parsed grid, never from `innerText`: hidden or scrolled-off content, the
  `—` placeholder and the header treatment would all leak into the clipboard.
- Strip Markdown before escaping, and escape **after** stripping. Reversing the order leaves `\"`
  sequences in the sheet.
- Keep `scope="col"` and the real `<table>`/`<thead>`/`<tbody>` elements. Screen readers lose the
  header association if the table is rebuilt from `div`s for styling.
- Do not put `overflow-hidden` on any ancestor between the scroller and the `th`; it silently
  breaks `position: sticky`. The scroller must be the element that both clips and scrolls.

### 4.8 Verify

```bash
pnpm exec tsc --noEmit          # in web
pnpm exec eslint <changed paths>
```

Then in Studio: create a table with a caption, 7 data rows and `highlightRow` set to the last one,
and check in the browser that the header pins while scrolling, the highlighted row is the right one,
and pasting the copy button into a spreadsheet gives the expected cells (no pipes, no Markdown).

---

## 5. Gotchas

- **Highlight index is data-row based and 1-based.** `highlightRow: 1` is the first row *under* the
  header. Editors who count the header are one row off, which is why the field description says so.
- **Sticky header requires vertical scrolling inside the card.** In `card` layout long tables scroll
  in a `max-h-[70vh]` frame; in `inline` layout they behave the same, but a table shorter than the
  frame has nothing to pin and looks static — expected, not broken.
- **The horizontal fade and the sticky header share one scroller.** Changing `overflow-x` to
  `overflow-hidden` or moving the table into a nested wrapper will break sticky positioning.
- **Numeric alignment is inferred only when nothing explicit exists.** A single `—` or a
  `$1,200 (est.)` in the column flips it back to left; use `---:` to force right alignment.
- **Copy is client-only.** The block is `"use client"` and ships in the client bundle; it has no
  server data dependency beyond the values passed in, and works with JavaScript disabled only as a
  static table (no copy button behaviour).
- **`capture`-style clipboard restrictions still apply.** In a cross-origin iframe without
  `clipboard-write`, the clipboard API rejects and the fallback runs; the button reports
  `Copy failed` rather than lying about success.
- **Raw Markdown fallback is intentional.** A mis-typed separator row renders the source inside the
  card instead of an empty block, which makes editor mistakes visible on the page.
