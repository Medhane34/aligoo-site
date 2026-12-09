"use client";

import { motion, useReducedMotion } from "framer-motion";

import type { Lang, WebCareContent } from "@/content/webCare";

import { Reveal, SectionHead } from "./shared";

const icons = ["🌐", "🛡️", "🔄", "⚡", "📊"];

export default function WebCarePillars({
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.problem;
  const pillars = content.pillars;
  const reduce = useReducedMotion();

  return (
    <>
      <section className="bg-background-light py-16 dark:bg-background-dark md:py-20">
        <div className="container mx-auto px-4">
          <Reveal>
            <SectionHead
              eyebrow={copy.eyebrow}
              heading={copy.heading}
              intro={copy.intro}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {copy.cards.map((card, index) => (
              <Reveal delay={index * 0.06} key={card.title}>
                <div className="h-full rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-brand-primary/40 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-sm font-black text-brand-primary">
                    0{index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-text-light dark:text-text-dark">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {card.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <p className="border-l-4 border-brand-primary pl-4 text-base font-semibold text-text-light dark:text-text-dark">
              {copy.closing}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white py-16 dark:border-white/10 dark:bg-white/[0.02] md:py-20">
        <div className="container mx-auto px-4">
          <Reveal>
            <SectionHead
              eyebrow={pillars.eyebrow}
              heading={pillars.heading}
              intro={pillars.intro}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.items.map((item, index) => (
              <Reveal delay={index * 0.05} key={item.title}>
                <motion.div
                  className="h-full rounded-2xl border border-neutral-200 bg-background-light p-6 transition-colors hover:border-brand-primary/40 dark:border-white/10 dark:bg-white/[0.03]"
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-xl" aria-hidden>
                      {icons[index] ?? "✦"}
                    </span>
                    <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {item.body}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {item.points.map((point) => (
                      <li
                        className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                        key={point}
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
