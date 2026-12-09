"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import ButtonAtom from "@/components/atoms/ButtonAtom";
import type { Lang, WebCareContent } from "@/content/webCare";

import { AccentHeading, Reveal } from "./shared";

export default function WebCareHero({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.hero;
  const trust = content.trust;
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-background-light pb-16 pt-32 dark:bg-background-dark sm:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-64 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl"
      />

      <div className="container relative mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-neutral-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-neutral-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {copy.eyebrow}
            </p>

            <AccentHeading
              align="left"
              className={
                lang === "am"
                  ? "font-amharicBody leading-[1.25] sm:text-5xl lg:text-6xl"
                  : "sm:text-5xl lg:text-6xl"
              }
              heading={`${copy.title} ${copy.titleAccent}`}
              size="lg"
            />

            <p
              className={`mt-6 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg ${
                lang === "am" ? "font-amharicBody" : ""
              }`}
            >
              {copy.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="w-full sm:w-auto" href="#pricing">
                <ButtonAtom fullWidth shimmer size="lg" variant="primary">
                  {copy.primaryCta}
                </ButtonAtom>
              </Link>
              <Link className="w-full sm:w-auto" href={`/${lang}/contact`}>
                <ButtonAtom fullWidth size="lg" variant="outline">
                  {copy.secondaryCta}
                </ButtonAtom>
              </Link>
            </div>

            <p className="mt-5 text-xs text-neutral-500 dark:text-neutral-400">
              {copy.note}
            </p>
          </div>

          <motion.div
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            className="relative"
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          >
            <div className="rounded-3xl border border-neutral-200 bg-white/90 p-6 shadow-xl shadow-neutral-900/5 backdrop-blur dark:border-white/10 dark:bg-white/[0.04] md:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-light dark:text-text-dark">
                      {copy.cardTitle}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {copy.cardStatus}
                    </p>
                  </div>
                </div>
                <span className="rounded-md bg-neutral-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-500 dark:bg-white/10 dark:text-neutral-400">
                  {lang === "am" ? "ሕያው" : "Live"}
                </span>
              </div>

              <div className="divide-y divide-neutral-100 dark:divide-white/10">
                {copy.cardRows.map((row) => (
                  <div
                    className="flex items-center justify-between gap-4 py-3.5"
                    key={row.label}
                  >
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {row.label}
                    </span>
                    <span className="text-sm font-bold text-text-light dark:text-text-dark">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div aria-hidden className="mt-5 flex h-12 items-end gap-1.5">
                {[35, 55, 42, 68, 60, 78, 70, 88, 76, 92, 84, 96].map(
                  (height, index) => (
                    <div
                      className="flex-1 rounded-t bg-gradient-to-t from-brand-primary/30 to-brand-primary"
                      key={index}
                      style={{ height: `${height}%` }}
                    />
                  ),
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <Reveal className="mt-16">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 dark:border-white/10 dark:bg-white/10 md:grid-cols-4">
            {trust.map((item) => (
              <div
                className="bg-white px-5 py-6 dark:bg-white/[0.04]"
                key={item.label}
              >
                <p className="text-2xl font-black text-neutral-900 dark:text-white">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-neutral-500 dark:text-neutral-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
