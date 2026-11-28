import { tv } from "tailwind-variants";

export const promotion = tv({
  slots: {
    root: "not-prose my-10 w-full",
    card: "relative overflow-hidden rounded-2xl border shadow-sm",
    body: "flex flex-col gap-3",
    heading: "font-bold leading-tight text-inherit",
    description:
      "text-sm leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line",
    button:
      "inline-flex items-center justify-center gap-2 rounded-full bg-[#FF595E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E64F54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF595E] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-900",
    media: "relative w-full overflow-hidden rounded-2xl",
  },
  variants: {
    size: {
      compact: {
        root: "my-8",
        card: "mx-auto max-w-sm p-4",
        media: "mx-auto max-w-sm",
        heading: "text-base",
      },
      medium: {
        root: "my-10",
        card: "mx-auto max-w-lg p-5 sm:p-6",
        media: "mx-auto max-w-lg",
        heading: "text-lg",
      },
      large: {
        root: "my-12",
        card: "mx-auto max-w-2xl p-6 sm:p-8",
        media: "mx-auto max-w-2xl",
        heading: "text-xl md:text-2xl",
      },
      fullWidth: {
        root: "my-12",
        card: "w-full max-w-none rounded-none p-6 sm:rounded-2xl sm:p-8 -mx-4 sm:mx-0",
        media: "w-full max-w-none rounded-none -mx-4 sm:mx-0 sm:rounded-2xl",
        heading: "text-xl md:text-2xl",
      },
    },
    tone: {
      brand: {
        card: "border-[#FF595E]/30 bg-[#FF595E]/5",
      },
      dark: {
        card: "border-white/10 bg-neutral-900 shadow-lg",
        heading: "text-white",
        description: "text-gray-300",
      },
      plain: {
        card: "border-gray-200 bg-white dark:border-neutral-800 dark:bg-neutral-900/60",
      },
    },
  },
  defaultVariants: {
    size: "medium",
    tone: "brand",
  },
});
