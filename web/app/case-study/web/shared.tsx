"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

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
      initial={{ opacity: 0, y: 22 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      viewport={{ once, amount: 0.2 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

export function splitLastWord(text: string) {
  const clean = text.trim();

  if (!clean) return { lead: "", accent: "" };

  const at = clean.lastIndexOf(" ");

  if (at === -1) return { lead: "", accent: clean };

  return { lead: clean.slice(0, at), accent: clean.slice(at + 1) };
}

export function SplitHeading({
  text,
  as: Tag = "h2",
  align = "left",
  className = "",
  id,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  const { lead, accent } = splitLastWord(text);

  return (
    <Tag
      className={`font-black leading-tight tracking-tight text-foreground ${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
      id={id}
    >
      {lead ? (
        <>
          {lead}{" "}
          <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
            {accent}
          </span>
        </>
      ) : (
        <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
          {accent}
        </span>
      )}
    </Tag>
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

export function Paragraphs({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const paragraphs = text
    .split(/\n{2,}/)
    .flatMap((part) => part.split("\n"))
    .map((part) => part.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300 md:text-lg"
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export function DotPattern() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_75%)]"
    />
  );
}
