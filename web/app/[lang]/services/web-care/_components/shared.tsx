"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import HeadingAtom from "@/components/atoms/HeadingAtom";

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
      initial={{ opacity: 0, y: 24 }}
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
 * The line break before the accent word only shows on md and up.
 */
function splitHeading(heading: string) {
  const clean = heading.trim();
  const at = clean.lastIndexOf(" ");

  if (at === -1) return { lead: "", accent: clean };

  return { lead: clean.slice(0, at), accent: clean.slice(at + 1) };
}

export function AccentHeading({
  heading,
  size = "md",
  align = "left",
  className = "",
}: {
  heading: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  align?: "left" | "center" | "right";
  className?: string;
}) {
  const { lead, accent } = splitHeading(heading);

  if (!lead) {
    return (
      <HeadingAtom
        align={align}
        className={className}
        size={size}
        title={accent}
        variant="gradient"
      />
    );
  }

  return (
    <HeadingAtom
      align={align}
      className={className}
      highlight={accent}
      size={size}
      title={lead}
      variant="split"
    />
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
      <span aria-hidden className="h-px w-6 bg-brand-primary/60" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  heading,
  intro,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={
          align === "center"
            ? "flex flex-col items-center [&>p]:justify-center"
            : ""
        }
      >
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <AccentHeading align={align} heading={heading} size="md" />
      {intro ? (
        <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300 md:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function DraftBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
      {label}
    </span>
  );
}
