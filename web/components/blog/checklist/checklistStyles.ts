import { tv } from "tailwind-variants";

export const checklist = tv({
  slots: {
    root: "not-prose my-10 w-full",
    card: "relative w-full overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 dark:border-neutral-800 dark:bg-neutral-900/60",
    header: "flex items-start gap-3 sm:gap-4",
    heading:
      "text-lg font-bold leading-snug text-inherit sm:text-xl break-words",
    meta: "mt-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500 tabular-nums dark:text-gray-400",
    description:
      "mt-3 text-sm leading-relaxed text-gray-600 whitespace-pre-line dark:text-gray-300",
    resume:
      "mt-3 rounded-lg bg-[#FF595E]/5 px-3 py-2 text-xs leading-relaxed text-gray-600 dark:bg-[#FF595E]/10 dark:text-gray-300",
    resumeButton:
      "rounded font-semibold text-[#FF595E] underline underline-offset-2 transition-colors hover:text-[#E64F54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900",
    track:
      "mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-neutral-800",
    fill: "h-full w-full origin-left rounded-full bg-[#FF595E] transition-transform duration-500 ease-out motion-reduce:transition-none",
    groups: "mt-6 space-y-7",
    group: "",
    groupHeader:
      "flex items-baseline justify-between gap-3 border-b border-gray-100 pb-2 dark:border-neutral-800",
    groupTitle:
      "flex min-w-0 items-baseline gap-2 text-[15px] font-bold leading-snug text-inherit break-words sm:text-base",
    groupNumber: "shrink-0 text-xs font-extrabold tabular-nums text-[#FF595E]",
    groupCount:
      "shrink-0 text-[11px] font-semibold tabular-nums text-gray-500 dark:text-gray-400",
    list: "mt-5 list-none space-y-1 p-0",
    groupList: "mt-2 list-none space-y-1 p-0",
    item: "flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-gray-50 focus-within:bg-gray-50 dark:hover:bg-neutral-800/60 dark:focus-within:bg-neutral-800/60",
    marker:
      "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold tabular-nums transition-colors",
    text: "text-sm leading-relaxed sm:text-[15px]",
    detail:
      "mt-1 block text-xs leading-relaxed text-gray-500 dark:text-gray-400",
    completion: "mt-4 min-h-6 text-sm font-semibold leading-6 text-[#FF595E]",
    footer:
      "mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-gray-100 pt-4 dark:border-neutral-800",
    action:
      "inline-flex items-center gap-1.5 rounded-full border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-700 dark:text-gray-300 dark:hover:text-white dark:focus-visible:ring-offset-neutral-900",
    undo: "flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400",
    undoButton:
      "rounded font-semibold text-[#FF595E] underline underline-offset-2 transition-colors hover:text-[#E64F54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900",
  },
  variants: {
    // "card" keeps the highlighted box; "inline" removes box, border and
    // background so the checklist reads as part of the article itself.
    layout: {
      card: {},
      inline: {
        root: "my-8",
        card: "rounded-none border-0 bg-transparent p-0 shadow-none sm:p-0 dark:border-0 dark:bg-transparent",
        heading: "text-xl sm:text-2xl",
        track: "mt-4 h-1.5",
        groupHeader: "border-gray-200/80 dark:border-neutral-700/70",
        item: "rounded-none px-0 hover:bg-transparent focus-within:bg-transparent dark:hover:bg-transparent dark:focus-within:bg-transparent",
        footer: "mt-3 border-t-0 pt-2 dark:border-t-0",
      },
    },
    checked: {
      true: {
        marker: "border-[#FF595E] bg-[#FF595E] text-white",
        text: "text-gray-500 line-through decoration-gray-400/70 dark:text-gray-400",
      },
      false: {
        marker:
          "border-gray-300 bg-white text-gray-500 dark:border-neutral-600 dark:bg-neutral-900 dark:text-gray-400",
        text: "text-inherit",
      },
    },
  },
  defaultVariants: {
    layout: "card",
    checked: false,
  },
});
