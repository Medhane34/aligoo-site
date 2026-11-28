import { tv } from "tailwind-variants";

export const table = tv({
  slots: {
    root: "not-prose my-10 w-full",
    shell:
      "relative w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5 dark:border-neutral-800 dark:bg-neutral-900/60",
    bar: "mb-3 flex items-start justify-between gap-3",
    captionWrap: "min-w-0",
    caption:
      "text-sm font-semibold leading-snug text-inherit break-words sm:text-base",
    source: "mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400",
    copyStatus: "text-xs font-semibold leading-5 text-[#FF595E] tabular-nums",
    copyButton:
      "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-gray-400 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E] focus-visible:ring-offset-2 sm:h-9 sm:w-9 dark:border-neutral-700 dark:text-gray-300 dark:hover:text-white dark:focus-visible:ring-offset-neutral-900",
    scrollFrame: "relative",
    scroller: "w-full overflow-x-auto overscroll-x-contain",
    fadeLeft:
      "pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/10 to-transparent dark:from-black/40",
    fadeRight:
      "pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black/10 to-transparent dark:from-black/40",
    table: "w-full border-separate border-spacing-0 text-left",
    th: "min-w-[6.5rem] border-b border-gray-200 bg-gray-50/80 px-3 py-2.5 align-bottom text-[11px] font-bold uppercase tracking-wide text-gray-600 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-gray-300",
    td: "border-b border-gray-100 px-3 py-3 align-top text-sm leading-relaxed text-gray-700 dark:border-neutral-800 dark:text-gray-300",
    row: "transition-colors even:bg-gray-50/40 hover:bg-gray-50/80 dark:even:bg-neutral-800/20 dark:hover:bg-neutral-800/50",
    firstCol: "font-semibold text-inherit",
    numeric: "text-right tabular-nums",
    cell: "block [&_a]:font-semibold [&_a]:text-[#FF595E] [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-gray-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[13px] dark:[&_code]:bg-neutral-800",
    empty: "text-gray-400 dark:text-gray-600",
    hint: "mt-2 text-xs font-medium text-gray-500 sm:hidden dark:text-gray-400",
  },
  variants: {
    // "card" boxes the table; "inline" drops the box so the table reads as
    // part of the article, mirroring the checklist block.
    layout: {
      card: {},
      inline: {
        root: "my-8",
        shell:
          "rounded-none border-0 bg-transparent p-0 shadow-none dark:bg-transparent",
        th: "border-gray-300 bg-transparent dark:border-neutral-700 dark:bg-transparent",
        td: "border-gray-200/80 dark:border-neutral-800",
        row: "even:bg-transparent hover:bg-gray-50/70 dark:even:bg-transparent dark:hover:bg-neutral-800/40",
      },
    },
    // Long tables scroll inside the card so the header can stay pinned.
    sticky: {
      true: {
        scroller: "max-h-[70vh] overflow-y-auto",
        th: "sticky top-0 z-10 bg-white dark:bg-neutral-900",
      },
      false: {},
    },
    highlighted: {
      true: {
        row: "bg-[#FF595E]/10 hover:bg-[#FF595E]/15 dark:bg-[#FF595E]/15 dark:hover:bg-[#FF595E]/20",
      },
      false: {},
    },
  },
  defaultVariants: {
    highlighted: false,
    layout: "card",
    sticky: false,
  },
});
