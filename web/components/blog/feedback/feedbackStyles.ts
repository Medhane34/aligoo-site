import { tv } from "tailwind-variants";

/**
 * Same brand palette and surface treatment as the inline checklist, so the two
 * reader blocks look like they came from the same design.
 */
export const feedback = tv({
  slots: {
    root: "not-prose my-10 w-full",
    card: "relative w-full overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 dark:border-neutral-800 dark:bg-neutral-900/60",
    heading: "text-lg font-bold leading-snug sm:text-xl",
    count: "mt-2 text-sm text-gray-600 dark:text-gray-300",
    actions: "mt-4 flex flex-wrap items-center gap-2",
    button:
      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-neutral-900",
    error: "mt-3 text-sm font-medium text-red-600 dark:text-red-400",
    form: "mt-5 border-t border-gray-100 pt-5 dark:border-neutral-800",
    formTitle: "text-sm font-bold",
    formHint: "mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400",
    reasons: "mt-3 grid gap-2 sm:grid-cols-2",
    reason:
      "flex cursor-pointer items-start gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm leading-snug transition-colors hover:border-gray-300 has-[:checked]:border-[#FF595E] has-[:checked]:bg-[#FF595E]/5 dark:border-neutral-700 dark:hover:border-neutral-600 dark:has-[:checked]:bg-[#FF595E]/10",
    checkbox:
      "mt-0.5 h-4 w-4 shrink-0 accent-[#FF595E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E]",
    labelWrap: "mt-4 block text-sm font-medium",
    textarea:
      "mt-2 min-h-24 w-full resize-y rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm leading-relaxed placeholder:text-gray-400 focus-visible:border-[#FF595E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E]/30 dark:border-neutral-700 dark:bg-neutral-950/40",
    footer: "mt-4 flex flex-wrap items-center gap-3",
    note: "mt-3 text-xs text-gray-500 dark:text-gray-400",
    thanks: "mt-3 text-sm font-semibold text-[#FF595E]",
  },
  variants: {
    variant: {
      /** Unselected choice button. */
      default:
        "border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:text-gray-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-gray-200 dark:hover:border-neutral-600",
      /** The choice the reader made. */
      selected:
        "border-[#FF595E] bg-[#FF595E]/10 text-[#E64F54] dark:border-[#FF595E] dark:bg-[#FF595E]/15 dark:text-[#FF8A8D]",
      primary: "border-[#FF595E] bg-[#FF595E] text-white hover:bg-[#E64F54]",
      ghost:
        "border-transparent bg-transparent text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white",
    },
  },
  defaultVariants: { variant: "default" },
});
