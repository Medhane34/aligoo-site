export type TableAlignment = "center" | "left" | "right" | null;

export type ParsedMarkdownTable = {
  alignments: TableAlignment[];
  headers: string[];
  rows: string[][];
};

// | --- | :---: | ---: |
const DELIMITER_ROW = /^\s*\|?\s*:?-{1,}:?\s*(\|\s*:?-{1,}:?\s*)*\|?\s*$/;

/**
 * Splits one GFM table row into cells. Unescaped `\|` becomes a literal pipe,
 * and pipes inside inline code spans stay in the cell.
 */
function splitRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells: string[] = [];
  let current = "";
  let inCode = false;

  for (let index = 0; index < trimmed.length; index += 1) {
    const char = trimmed[index];

    if (char === "\\" && trimmed[index + 1] === "|") {
      current += "|";
      index += 1;
      continue;
    }

    if (char === "`") inCode = !inCode;

    if (char === "|" && !inCode) {
      cells.push(current.trim());
      current = "";
      continue;
    }

    current += char;
  }

  cells.push(current.trim());

  return cells;
}

function parseAlignment(cell: string): TableAlignment {
  const value = cell.trim();
  const left = value.startsWith(":");
  const right = value.endsWith(":");

  if (left && right) return "center";
  if (right) return "right";
  if (left) return "left";

  return null;
}

/**
 * Reads a GFM Markdown table into a grid so the block can render its own card,
 * highlight a row and build tab-separated clipboard output.
 * Returns null when the Markdown is not a table, so callers can fall back.
 */
export function parseMarkdownTable(
  markdown: string,
): ParsedMarkdownTable | null {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const start = lines.findIndex((line) => line.includes("|"));

  if (start === -1) return null;

  const delimiterLine = lines[start + 1];

  if (!delimiterLine || !DELIMITER_ROW.test(delimiterLine)) return null;

  const headers = splitRow(lines[start]);
  const delimiter = splitRow(delimiterLine);

  if (headers.length === 0 || delimiter.length !== headers.length) return null;

  const rows: string[][] = [];

  for (let index = start + 2; index < lines.length; index += 1) {
    const line = lines[index];

    if (!line.trim() || !line.includes("|")) break;

    const cells = splitRow(line);

    rows.push(headers.map((_, column) => cells[column] ?? ""));
  }

  if (rows.length === 0) return null;

  return { alignments: delimiter.map(parseAlignment), headers, rows };
}
