# Interactive Checklist Block

A reference for porting the reader-facing checklist block into another Sanity + Next.js project.
Written from the working implementation in this repo; file paths below refer to this codebase.

---

## 1. What it is

A Portable Text object (`checklistBlock`) that renders an interactive checklist inside an article
body. Readers tick items off, see a progress ring and bar, and can copy the list as Markdown.

Nothing about a reader's ticks is stored. Sanity stores the *content*; the browser stores the
*state* in `sessionStorage` for the length of the tab session.

```
studio/schemaTypes/blocks/checklistBlock.ts      → content model (editor side)
web/lib/BlogPost.tsx                             → GROQ projection (bilingual + shape)
web/types/BlogPost.ts                            → ChecklistBlockValue / ChecklistItem types
web/components/PortableTextRenderer.tsx          → block → component wiring
web/components/blog/checklist/                   → the whole feature (6 files, ~600 lines)
```

---

## 2. Why it exists

| Goal | Decision | Reason |
| --- | --- | --- |
| Reader progress must not need a backend | State in `sessionStorage`, keyed by post + block | Zero requests per tick, no accounts, no GDPR surface for checkbox data |
| Content must feel native to the article | Two layouts: `card` and `inline` | A long post may hold several checklists; repeating the same boxed card looks broken |
| Long lists must stay scannable | Optional section name per item, rendered as numbered groups | The 20-item Christmas-style checklist is unreadable as a flat list |
| Bilingual site | `_en` / `_am` fields, resolved in GROQ | Matches the rest of the content model; no translation logic in components |
| Analytics must not be creepy | Only aggregate events (impression, start, milestones, complete, reset, copy) | No per-checkbox events, no per-reader tracking |
| Content edits must not corrupt progress | Items keyed by Sanity `_key`, stale keys pruned on load | Renaming text keeps progress; deleting an item drops only that item |
| Existing content must keep rendering | `layout` defaults to `card` | The block shipped before inline layout existed |

---

## 3. Features

**Content model**
- Optional heading (required in practice — the block renders `null` without one) and description.
- 1–30 items, each with text, an optional hint line, and an optional section name.
- Optional completion message shown when every item is ticked.
- Optional `checklistId` for stable analytics (defaults to the block `_key`).
- Editor validation: hard errors on empty/blank items and out-of-range counts; a *warning* (not an
  error) when a checklist has more than 8 items and no sections.
- Studio previews show `Section · hint` per item and `12 items · sections · inline` per block.

**Layouts**
- `card` (default): bordered, rounded, white/neutral-900 panel with shadow.
- `inline`: same DOM, card chrome removed (no border, background, padding or shadow), larger
  heading, thinner progress track, no row hover/focus fill, no footer rule. The checklist reads as
  body content.
- One `tailwind-variants` recipe covers both; the component only passes `layout` down.

**Grouping**
- Each item may carry a section name. Consecutive items with the same name render under one
  `<h4>` heading with an accent ordinal (`1.`), a hairline rule and a per-section `checked/total`.
- Item numbering restarts inside every section; the progress ring/bar stays global.
- Untitled items render as an ordinary unheaded run, so grouped and ungrouped items can mix in one
  block, and a mid-list untitled break correctly starts a new numbered section afterwards.

**Reader experience**
- Progress ring (SVG, 52px) + linear progress bar, both driven by one percentage.
- Resume notice with "Start over" when ticks are restored from the session.
- Reset with a 6-second Undo window.
- Copy the checklist as Markdown (`- [x] Task`, `### Section` headings, then the page URL).
- Full keyboard support: native checkboxes (visually hidden), `label` click target, visible focus
  ring, `progressbar` role with `aria-valuenow`/`aria-valuetext`, `aria-labelledby` per section,
  `aria-live` completion announcement, `sr-only` status line.
- Dark mode and `motion-reduce` respected throughout.

**Analytics (aggregate only)**
`checklist_impression` (block ≥25% visible for 1s), `checklist_start` (first tick),
`checklist_progress` (25/50/75 milestones), `checklist_complete`, `checklist_reset`, `checklist_copy`.
Payload: `event_category: "checklist"`, `event_label`/`checklist_id`, `article_slug`, `item_count`,
plus `progress_percent` / `milestone` / `checked_count` where relevant.

---

## 4. How to add it to another project

### 4.1 Dependencies

- `sanity` (schema), `@portabletext/react`, `tailwind-variants`, `lucide-react`
- `next-sanity` only for `stegaClean` (see 4.5 — optional outside Visual Editing)
- Tailwind CSS v4 or v3; the recipe uses standard utilities plus two arbitrary brand colors
  (`#FF595E`, `#E64F54`). Swap those for your own tokens.

### 4.2 Copy the files

```
components/blog/checklist/
  ChecklistBlock.tsx      orchestration: sections, layout, progress, copy, reset/undo
  ChecklistItem.tsx       one row: hidden checkbox, numbered/checked marker, text, hint
  ProgressRing.tsx        SVG ring
  checklistStyles.ts      tailwind-variants recipe (slots + layout/checked variants)
  useChecklistState.ts    sessionStorage persistence, toggle/reset/undo
  useChecklistTracking.ts IntersectionObserver + milestone analytics
```

Plus the schema from `studio/schemaTypes/blocks/checklistBlock.ts` and the two type additions from
`web/types/BlogPost.ts` (`ChecklistItem`, `ChecklistLayout`, `ChecklistBlockValue`).

### 4.3 Register the schema

`schemaTypes/index.ts`:

```ts
import checklistBlock from "./blocks/checklistBlock";
export const schemaTypes = [/* … */ checklistBlock];
```

and allow it in the body array (`blockContent.ts`):

```ts
defineArrayMember({ type: "checklistBlock" }),
```

### 4.4 Project it in GROQ

In the post detail query, resolve the language fields and keep the item shape flat — this is what
lets the component ignore the CMS entirely:

```groq
_type == "checklistBlock" => {
  ...,
  "heading": coalesce(${langField("heading")}, ${fallbackField("heading")}),
  "description": coalesce(${langField("description")}, ${fallbackField("description")}),
  "completionMessage": coalesce(${langField("completionMessage")}, ${fallbackField("completionMessage")}),
  "items": items[]{
    _key,
    "text": coalesce(${langField("text")}, ${fallbackField("text")}),
    "detail": coalesce(${langField("detail")}, ${fallbackField("detail")}),
    "group": coalesce(${langField("group")}, ${fallbackField("group")})
  }
}
```

`...` carries `layout`, `checklistId` and `_key` through unchanged. If you have no bilingual
fields, replace each `coalesce(...)` with the plain field name.

### 4.5 Render it

```tsx
// PortableTextRenderer.tsx
import ChecklistBlock from "@/components/blog/checklist/ChecklistBlock";

const components = {
  types: {
    checklistBlock: ({ value }) => <ChecklistBlock value={value} />,
  },
};
```

`stegaClean` is applied to every CMS string and to `_key`. It is a no-op unless Sanity Visual
Editing / Presentation overlays strings with invisible characters. If you do not use those tools,
delete the `stegaClean(...)` wrappers and use the values directly.

### 4.6 Adapt the two knobs you are most likely to change

- **Brand color**: `#FF595E` / `#E64F54` appear in `checklistStyles.ts`, `ProgressRing.tsx` and the
  focus ring in `ChecklistItem.tsx`. Replace them with one accent token.
- **Storage key**: `useChecklistState` is called with `checklist:${slug}:${blockKey}`. Keep the
  block key in it — two checklists on one post must not share state.

### 4.7 State rules worth preserving if you rewrite it

- Persist **only** keys that still exist in the current item list; prune the rest on load.
- Write nothing until hydration has finished, so an empty first render cannot wipe saved progress.
- `sessionStorage`, not `localStorage`: progress should not follow a reader across days.
- Wrap storage access in `try/catch` — private mode and quota errors must not break the checklist.

### 4.8 Verify

```bash
pnpm exec tsc --noEmit          # in web
pnpm exec eslint <changed paths>
```

Then in Studio: add the block, set `layout` to inline, give four consecutive items the same section
name plus one item with no section, and check numbering, per-section counts, the unheaded run, and
the copied Markdown.

---

## 5. Gotchas

- **Consecutive-only grouping.** Sections are runs, not a dictionary. Interleaving two section names
  produces two separate groups; that is intentional so the DOM order always matches the editor list.
- **`group` is per item, not a nested array.** This kept older documents valid and keeps `_key`s
  stable across edits; the cost is that section names can be mistyped into near-duplicates. Editors
  see the section name in the item preview for exactly that reason.
- **Progress is computed from `itemKeys.length`**, so removing an item in the CMS lowers the total
  and can complete a checklist a reader had not finished. The pruned key is simply dropped.
- **Copy uses `navigator.clipboard` with a `textarea` fallback.** Both paths matter on older Safari
  and on `http://` origins.
- **Block is client-only** (`"use client"`), so it is shipped in the client bundle. It has no server
  data dependency beyond the values passed in.
