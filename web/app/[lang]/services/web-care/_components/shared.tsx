"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { AccentText, SectionHeading } from "@/components/ui/typography";

export function Reveal({
  children,
  className = "",
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      viewport={{ once, amount: 0.2 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Splits a heading on its last space, so the last word gets the brand gradient.
 * This matches the heading pattern used on the other service pages.
 */
export function splitHeading(heading: string) {
  const clean = heading.trim();
  const at = clean.lastIndexOf(" ");

  if (at === -1) return { lead: "", accent: clean };

  return { lead: clean.slice(0, at), accent: clean.slice(at + 1) };
}

/**
 * Shared service-page section heading: eyebrow pill, uppercase lead heading,
 * gradient accent line, and optional intro copy.
 */
export function ServiceSectionHead({
  eyebrow,
  heading,
  intro,
  align = "left",
  tone = "default",
  isAmharic = false,
  className = "",
}: {
  eyebrow?: string;
  heading: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "default" | "dark";
  isAmharic?: boolean;
  className?: string;
}) {
  const { lead, accent } = splitHeading(heading);

  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/25 bg-brand-primary/[0.07] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
          />
          {eyebrow}
        </span>
      )}
      <SectionHeading
        className={`mt-4 text-heading uppercase ${
          tone === "dark" ? "text-white" : ""
        } ${isAmharic ? "font-amharicHeading" : ""}`}
      >
        {lead || accent}
      </SectionHeading>
      {lead && accent ? (
        <div className="pb-1 pt-2">
          <AccentText
            className={`normal-case ${
              isAmharic ? "font-amharicBody text-xl md:text-2xl" : ""
            }`}
          >
            {accent}
          </AccentText>
        </div>
      ) : null}
      {intro ? (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            tone === "dark"
              ? "text-neutral-300"
              : "text-muted-foreground"
          } ${isAmharic ? "font-amharicBody" : ""}`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
