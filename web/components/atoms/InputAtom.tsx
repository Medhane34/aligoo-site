"use client";

import React, { forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tv, type VariantProps } from "tailwind-variants";
import { AlertCircle } from "lucide-react";

const inputStyles = tv({
  base: "w-full bg-foreground/[0.04] border border-foreground/15 text-foreground placeholder:text-muted-foreground rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition-all disabled:opacity-50 disabled:pointer-events-none dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder:text-white/30",
  variants: {
    size: {
      sm: "px-3 py-2 text-sm",
      md: "px-4 py-3 text-base",
      lg: "px-5 py-4 text-lg",
    },
    hasError: {
      true: "border-red-500 focus:ring-red-500/20 bg-red-500/5",
      false:
        "hover:bg-foreground/[0.06] hover:border-foreground/25 dark:hover:bg-white/10 dark:hover:border-white/20",
    },
    variant: {
      default: "",
      glass: "backdrop-blur-md",
    },
  },
  defaultVariants: {
    size: "md",
    hasError: false,
    variant: "glass",
  },
});

interface InputAtomProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputStyles> {
  label?: string;
  error?: string;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  containerClassName?: string;
}

const InputAtom = forwardRef<HTMLInputElement, InputAtomProps>(
  (
    {
      label,
      error,
      startContent,
      endContent,
      size,
      hasError,
      variant,
      className,
      containerClassName,
      ...props
    },
    ref,
  ) => {
    const isError = !!error || hasError;

    return (
      <div
        className={`flex flex-col gap-1.5 w-full ${containerClassName || ""}`}
      >
        {label && (
          <label className="text-sm font-medium text-foreground/80 dark:text-white/80 ml-1">
            {label}
          </label>
        )}

        <div className="relative group">
          {startContent && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground dark:text-white/50 pointer-events-none z-10 transition-colors group-hover:text-foreground/70 dark:group-hover:text-white/70">
              {startContent}
            </div>
          )}

          <input
            ref={ref}
            className={inputStyles({
              size,
              hasError: isError,
              variant,
              className: `${className} ${startContent ? "pl-10" : ""} ${endContent ? "pr-10" : ""}`,
            })}
            {...props}
          />

          {endContent && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground dark:text-white/50 pointer-events-none z-10">
              {endContent}
            </div>
          )}
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-1.5 text-red-500 dark:text-red-400 text-xs ml-1"
              exit={{ opacity: 0, y: -5 }}
              initial={{ opacity: 0, y: -5 }}
            >
              <AlertCircle size={12} />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  },
);

InputAtom.displayName = "InputAtom";

export default InputAtom;
