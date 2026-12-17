"use client";

import React, { forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tv, type VariantProps } from "tailwind-variants";
import { AlertCircle } from "lucide-react";

const textareaStyles = tv({
  base: "w-full bg-foreground/[0.04] border border-foreground/15 text-foreground placeholder:text-muted-foreground rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition-all disabled:opacity-50 disabled:pointer-events-none resize-none dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder:text-white/30",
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

interface TextareaAtomProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size">,
    VariantProps<typeof textareaStyles> {
  label?: string;
  error?: string;
  containerClassName?: string;
}

const TextareaAtom = forwardRef<HTMLTextAreaElement, TextareaAtomProps>(
  (
    {
      label,
      error,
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
          <textarea
            ref={ref}
            className={textareaStyles({
              size,
              hasError: isError,
              variant,
              className,
            })}
            {...props}
          />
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

TextareaAtom.displayName = "TextareaAtom";

export default TextareaAtom;
