"use client";

import { motion, useReducedMotion } from "framer-motion";

import type { Lang, WebCareContent } from "@/content/webCare";

import { AccentHeading, Reveal, SectionHead } from "./shared";

export default function WebCareStory({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const onboarding = content.onboarding;
  const threeAm = content.threeAm;
  const fit = content.fit;
  const compare = content.compare;
  const reduce = useReducedMotion();

  return (
    <>
      <section className="bg-background-light py-16 dark:bg-background-dark md:py-20">
        <div className="container mx-auto px-4">
          <Reveal>
            <SectionHead
              eyebrow={onboarding.eyebrow}
              heading={onboarding.heading}
              intro={onboarding.intro}
            />
          </Reveal>

          <ol className="mt-10 grid gap-3 md:grid-cols-5">
            {onboarding.steps.map((step, index) => (
              <Reveal delay={index * 0.05} key={step.day}>
                <li className="relative h-full rounded-2xl border border-neutral-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="text-xs font-black uppercase tracking-wider text-brand-primary">
                    {step.day}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-text-light dark:text-text-dark">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {step.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-neutral-950 py-16 text-white md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,89,94,0.18),transparent_60%)]"
        />
        <div className="container relative mx-auto grid gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              <span aria-hidden className="h-px w-6 bg-brand-primary/60" />
              {threeAm.eyebrow}
            </p>
            <AccentHeading
              className={`text-white ${
                lang === "am" ? "font-amharicBody leading-[1.3]" : ""
              }`}
              heading={threeAm.heading}
              size="md"
            />
            <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300">
              {threeAm.intro}
            </p>
            <p className="mt-8 border-l-4 border-brand-primary pl-4 text-lg font-semibold text-white">
              {threeAm.punchline}
            </p>
          </div>

          <ol className="relative space-y-8 border-l border-white/15 pl-8">
            {threeAm.steps.map((step, index) => (
              <motion.li
                className="relative"
                initial={reduce ? undefined : { opacity: 0, x: 16 }}
                key={step.time}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.4 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              >
                <span className="absolute -left-[2.28rem] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-primary bg-neutral-950">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                </span>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
                  {step.time}
                </p>
                <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white py-16 dark:border-white/10 dark:bg-white/[0.02] md:py-20">
        <div className="container mx-auto px-4">
          <Reveal>
            <SectionHead
              eyebrow={fit.eyebrow}
              heading={fit.heading}
              intro={fit.intro}
            />
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 dark:border-emerald-500/20 dark:bg-emerald-500/5">
                <h3 className="text-base font-bold text-emerald-900 dark:text-emerald-300">
                  {fit.forTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {fit.forItems.map((item) => (
                    <li
                      className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300"
                      key={item}
                    >
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl border border-neutral-200 bg-background-light p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-base font-bold text-neutral-700 dark:text-neutral-300">
                  {fit.notForTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {fit.notForItems.map((item) => (
                    <li
                      className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-400"
                      key={item}
                    >
                      <span className="mt-0.5 text-neutral-400">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-6">
            <p className="text-sm font-semibold text-text-light dark:text-text-dark">
              {fit.closing}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background-light py-16 dark:bg-background-dark md:py-20">
        <div className="container mx-auto px-4">
          <Reveal>
            <SectionHead
              eyebrow={compare.eyebrow}
              heading={compare.heading}
              intro={compare.intro}
            />
          </Reveal>

          <Reveal className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10">
              <div className="grid grid-cols-3 gap-2 bg-neutral-100 px-5 py-3 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:bg-white/10 dark:text-neutral-300">
                <span />
                <span>{compare.youTitle}</span>
                <span className="text-brand-primary">{compare.usTitle}</span>
              </div>
              {compare.rows.map((row) => (
                <div
                  className="grid grid-cols-3 gap-2 border-t border-neutral-200 px-5 py-3.5 text-sm dark:border-white/10"
                  key={row.task}
                >
                  <span className="font-medium text-text-light dark:text-text-dark">
                    {row.task}
                  </span>
                  <span className="text-neutral-500 dark:text-neutral-400">
                    {row.you}
                  </span>
                  <span className="font-semibold text-text-light dark:text-text-dark">
                    {row.us}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
