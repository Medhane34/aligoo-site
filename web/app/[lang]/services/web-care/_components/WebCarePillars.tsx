"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Globe, RefreshCw, ShieldCheck, Zap } from "lucide-react";

import type { Lang, WebCareContent } from "@/content/webCare";

import { Reveal, ServiceSectionHead } from "./shared";

const ICONS = [Globe, ShieldCheck, RefreshCw, Zap, BarChart3];

export default function WebCarePillars({
  content,
  lang,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.problem;
  const pillars = content.pillars;
  const isAmharic = lang === "am";
  const reduce = useReducedMotion();

  return (
    <>
      {/* The problem — service "why" layout */}
      <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_bottom_right,black_0%,transparent_60%)]"
        />

        <div className="relative container mx-auto px-4">
          <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-16">
            <Reveal className="md:sticky md:top-28 md:self-start">
              <ServiceSectionHead
                eyebrow={copy.eyebrow}
                heading={copy.heading}
                isAmharic={isAmharic}
              />
              <span
                aria-hidden="true"
                className="mt-4 block h-1 w-20 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />
              {copy.intro && (
                <p
                  className={`mt-5 text-lg font-semibold leading-relaxed text-foreground md:text-xl ${
                    isAmharic ? "font-amharicBody" : ""
                  }`}
                >
                  {copy.intro}
                </p>
              )}
            </Reveal>

            <div>
              <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {copy.cards.map((card, index) => (
                  <Reveal delay={index * 0.05} key={card.title}>
                    <div className="group relative h-full border-l-2 border-foreground/10 pl-4 transition-colors duration-300 hover:border-brand-primary">
                      <span className="font-mono text-xs font-black">
                        <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <h3
                        className={`mt-1 text-base font-bold text-foreground md:text-lg ${
                          isAmharic ? "font-amharicHeading" : ""
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-1 text-sm leading-relaxed text-muted-foreground ${
                          isAmharic ? "font-amharicBody" : ""
                        }`}
                      >
                        {card.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-10">
                <p
                  className={`border-l-4 border-brand-primary pl-4 text-lg font-semibold leading-relaxed text-foreground ${
                    isAmharic ? "font-amharicBody" : ""
                  }`}
                >
                  {copy.closing}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-gradient-to-bl from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
        />

        <div className="relative container mx-auto px-4">
          <Reveal>
            <ServiceSectionHead
              align="center"
              eyebrow={pillars.eyebrow}
              heading={pillars.heading}
              intro={pillars.intro}
              isAmharic={isAmharic}
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {pillars.items.map((item, index) => {
              const Icon = ICONS[index % ICONS.length];
              const wide = index >= 3;

              return (
                <Reveal
                  className={wide ? "lg:col-span-3" : "lg:col-span-2"}
                  delay={Math.min(index * 0.05, 0.2)}
                  key={item.title}
                >
                  <motion.article
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-white/70 p-6 transition-colors duration-300 hover:border-brand-primary/35 dark:bg-white/[0.03]"
                    whileHover={reduce ? undefined : { y: -4 }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/[0.06] via-transparent to-brand-gradient-to/[0.05] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <span className="relative mb-5 flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_10px_25px_-8px_rgba(255,89,94,0.7)]">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3
                      className={`relative text-lg font-bold text-foreground ${
                        isAmharic ? "font-amharicHeading" : ""
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`relative mt-2 text-sm leading-relaxed text-muted-foreground ${
                        isAmharic ? "font-amharicBody" : ""
                      }`}
                    >
                      {item.body}
                    </p>
                    <ul className="relative mt-5 space-y-2 border-t border-foreground/10 pt-4">
                      {item.points.map((point) => (
                        <li
                          className={`flex items-start gap-2.5 text-sm text-foreground/80 ${
                            isAmharic ? "font-amharicBody" : ""
                          }`}
                          key={point}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
