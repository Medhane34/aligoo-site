"use client";

import type { MarkdownTableValue, TableLayout } from "@/types/BlogPost";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { stegaClean } from "next-sanity";

import { parseMarkdownTable } from "./parseMarkdownTable";
import { table } from "./tableStyles";
import { useTableCopy } from "./useTableCopy";

/** Data rows above which the table gets a sticky header. */
const STICKY_ROW_THRESHOLD = 6;
const NUMERIC_CELL = /^[\s\d$€£¥%.,+\-()]+$/;

/** Visible text only: links keep their label, emphasis markers are dropped. */
function toPlainText(markdown: string) {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`{1,3}([^`]+)`{1,3}/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Quotes cells containing a tab, newline or quote so spreadsheets keep columns. */
function escapeCell(value: string) {
  return /[\t\n"]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function CellMarkdown({ value }: { value: string }) {
  return (
    <ReactMarkdown
      components={{
        a: ({ children, href }) => (
          <a href={href} rel="noopener noreferrer" target="_blank">
            {children}
          </a>
        ),
        p: ({ children }) => <>{children}</>,
      }}
      remarkPlugins={[remarkGfm]}
    >
      {value}
    </ReactMarkdown>
  );
}

export default function TableBlock({ value }: { value: MarkdownTableValue }) {
  const layout: TableLayout =
    stegaClean(value?.layout ?? "") === "inline" ? "inline" : "card";
  const markdown = stegaClean(value?.markdown ?? "");
  const caption = stegaClean(value?.caption ?? "");
  const source = stegaClean(value?.source ?? "");
  const highlightRow = Math.max(0, Number(value?.highlightRow) || 0);

  const parsed = useMemo(() => parseMarkdownTable(markdown), [markdown]);
  const sticky = (parsed?.rows.length ?? 0) > STICKY_ROW_THRESHOLD;
  const styles = table({ layout, sticky });

  const buildTsv = useCallback(() => {
    if (!parsed) return "";

    return [parsed.headers, ...parsed.rows]
      .map((row) => row.map((cell) => escapeCell(toPlainText(cell))).join("\t"))
      .join("\n");
  }, [parsed]);

  const { copy, state: copyState } = useTableCopy(buildTsv);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [scrolled, setScrolled] = useState(false);

  const syncEdges = useCallback(() => {
    const node = scrollerRef.current;

    if (!node) return;

    setEdges({
      left: node.scrollLeft > 1,
      right: node.scrollLeft + node.clientWidth < node.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    syncEdges();
    window.addEventListener("resize", syncEdges);

    return () => window.removeEventListener("resize", syncEdges);
  }, [markdown, syncEdges]);

  const numericColumns = useMemo(() => {
    if (!parsed) return [];

    return parsed.headers.map((_, column) => {
      const cells = parsed.rows
        .map((row) => row[column] ?? "")
        .filter((cell) => cell.trim());

      return (
        cells.length > 0 &&
        cells.every((cell) => NUMERIC_CELL.test(cell) && /\d/.test(cell))
      );
    });
  }, [parsed]);

  if (!markdown.trim()) return null;

  // Not a table after all: keep the raw Markdown readable instead of dropping it.
  if (!parsed) {
    return (
      <section className={styles.root()}>
        <div className={styles.shell()}>
          <div className="prose prose-sm max-w-none md:prose-lg">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {markdown}
            </ReactMarkdown>
          </div>
        </div>
      </section>
    );
  }

  const alignClass = (column: number) => {
    const alignment = parsed.alignments[column] ?? null;

    if (alignment === "center") return "text-center";
    if (alignment === "right") return "text-right";
    if (alignment === "left") return "";

    return numericColumns[column] ? styles.numeric() : "";
  };

  return (
    <figure className={styles.root()}>
      <div className={styles.shell()}>
        <div className={styles.bar()}>
          <div className={styles.captionWrap()}>
            {caption ? (
              <figcaption className={styles.caption()}>{caption}</figcaption>
            ) : null}
            {source ? <p className={styles.source()}>{source}</p> : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span
              aria-live="polite"
              className={styles.copyStatus()}
              role="status"
            >
              {copyState === "copied"
                ? "Table copied!"
                : copyState === "error"
                  ? "Copy failed"
                  : ""}
            </span>
            <button
              aria-label="Copy table as tab-separated values"
              className={styles.copyButton()}
              title="Copy table"
              type="button"
              onClick={copy}
            >
              {copyState === "copied" ? (
                <Check aria-hidden size={15} strokeWidth={3} />
              ) : (
                <Copy aria-hidden size={15} />
              )}
            </button>
          </div>
        </div>

        <div className={styles.scrollFrame()}>
          <div
            ref={scrollerRef}
            className={styles.scroller()}
            onScroll={() => {
              syncEdges();
              setScrolled(true);
            }}
          >
            <table className={styles.table()}>
              <thead>
                <tr>
                  {parsed.headers.map((header, column) => (
                    <th
                      key={`${column}-${header}`}
                      className={`${styles.th()} ${alignClass(column)}`}
                      scope="col"
                    >
                      {header ? <CellMarkdown value={header} /> : null}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parsed.rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className={styles.row({
                      highlighted: highlightRow === rowIndex + 1,
                    })}
                  >
                    {parsed.headers.map((_, column) => {
                      const cell = row[column] ?? "";

                      return (
                        <td
                          key={column}
                          className={`${styles.td()} ${alignClass(column)} ${
                            column === 0 ? styles.firstCol() : ""
                          }`}
                        >
                          {cell.trim() ? (
                            <span className={styles.cell()}>
                              <CellMarkdown value={cell} />
                            </span>
                          ) : (
                            <span className={styles.empty()}>—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {edges.left ? (
            <div aria-hidden="true" className={styles.fadeLeft()} />
          ) : null}
          {edges.right ? (
            <div aria-hidden="true" className={styles.fadeRight()} />
          ) : null}
        </div>

        {edges.right && !scrolled ? (
          <p className={styles.hint()}>Scroll for more →</p>
        ) : null}
      </div>
    </figure>
  );
}
