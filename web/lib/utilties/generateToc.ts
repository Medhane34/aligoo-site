export type TocItem = {
  id: string;
  text: string;
  level: number;
};

export type BuiltToc = {
  toc: TocItem[];
  /** block._key -> final anchor id, shared with the renderer */
  idByKey: Record<string, string>;
};

const HEADING_STYLE = /^h[1-6]$/;

/** Flatten Portable Text children (spans, bold, links, nested arrays) to text. */
function flattenText(node: unknown): string {
  if (!node) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(flattenText).join("");
  if (typeof node !== "object") return "";

  const value = node as { text?: unknown; children?: unknown };

  if (typeof value.text === "string") return value.text;
  if (Array.isArray(value.children)) return value.children.map(flattenText).join("");

  return "";
}

/** Full heading text: all spans joined, whitespace collapsed and trimmed. */
export function extractBlockText(block: unknown): string {
  const children = (block as { children?: unknown } | null)?.children;

  return flattenText(children).replace(/\s+/g, " ").trim();
}

/**
 * Canonical slug: accents stripped, lowercased, non-alphanumerics to "-".
 * Non-Latin headings (for example Amharic) have no ASCII letters, so they
 * fall back to "section" and get a numeric suffix when repeated.
 */
export function slugify(text: string): string {
  const slug = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "section";
}

/** Id for one heading block. Duplicates are handled by buildToc. */
export function getHeadingId(block: any): string {
  return slugify(extractBlockText(block));
}

export function buildToc(blocks: unknown): BuiltToc {
  const toc: TocItem[] = [];
  const idByKey: Record<string, string> = {};
  const used = new Map<string, number>();

  if (!Array.isArray(blocks)) return { toc, idByKey };

  blocks.forEach((block: any) => {
    if (!block || block._type !== "block") return;
    if (typeof block.style !== "string" || !HEADING_STYLE.test(block.style)) return;

    const text = extractBlockText(block);

    if (!text) return;

    const base = slugify(text);
    const seen = used.get(base) ?? 0;
    const id = seen === 0 ? base : `${base}-${seen + 1}`;

    used.set(base, seen + 1);

    toc.push({ id, text, level: Number(block.style[1]) });

    if (block._key) idByKey[block._key] = id;
  });

  return { toc, idByKey };
}

export function generateToc(blocks: any[]): TocItem[] {
  return buildToc(blocks).toc;
}
