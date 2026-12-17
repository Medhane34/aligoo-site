"use client";

import { motion } from "framer-motion";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceProcessData } from "@/lib/serviceFallbacks";

export default function CampaignTimeline({
  heading,
  accent,
  steps,
  footnoteHeading,
  footnoteText,
  lang = "en",
}: ServiceProcessData & { lang?: "en" | "am" }) {
  const isAmharic = lang === "am";

  if (!steps || steps.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />

      <div className="relative container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            className={`text-heading uppercase ${isAmharic ? "font-amharicHeading" : ""}`}
          >
            {heading}
          </SectionHeading>
          {accent && (
            <div className="pb-2 pt-2 sm:pb-4">
              <AccentText
                className={`normal-case ${isAmharic ? "font-amharicBody text-xl md:text-2xl" : ""}`}
              >
                {accent}
              </AccentText>
            </div>
          )}
        </div>

        {/* Alternating timeline */}
        <div className="relative mx-auto mt-12 max-w-4xl md:mt-16">
          {/* Center/mobile line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-brand-gradient-from via-brand-primary/50 to-brand-gradient-to md:left-1/2 md:-ml-px"
          />

          <ol className="space-y-10 md:space-y-14">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li
                  key={`${step.title}-${index}`}
                  className={`relative pl-14 md:flex md:pl-0 ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Dot */}
                  <span className="absolute left-0 top-0 z-10 flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to font-mono text-xs font-extrabold text-white shadow-[0_10px_25px_-8px_rgba(255,89,94,0.8)] ring-4 ring-background-light dark:ring-background-dark md:left-1/2 md:-ml-5">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <motion.div
                    className={`md:w-1/2 ${
                      isLeft
                        ? "md:pr-14 md:text-right"
                        : "md:pl-14 md:text-left"
                    }`}
                    initial={{ opacity: 0, x: isLeft ? -24 : 24, y: 12 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">
                      {isAmharic
                        ? `ደረጃ ${String(index + 1).padStart(2, "0")}`
                        : `Step ${String(index + 1).padStart(2, "0")}`}
                    </span>
                    <h3
                      className={`mt-1 text-xl font-extrabold leading-tight text-foreground md:text-2xl ${isAmharic ? "font-amharicHeading" : ""}`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-base leading-relaxed text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody text-lg" : ""}`}
                    >
                      {step.description}
                    </p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>

        {(footnoteHeading || footnoteText) && (
          <motion.div
            className="mx-auto mt-14 max-w-2xl rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.08] via-transparent to-brand-gradient-to/[0.06] p-7 text-center md:mt-18 md:p-9"
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {footnoteHeading && (
              <h3
                className={`text-xl font-extrabold text-foreground md:text-2xl ${isAmharic ? "font-amharicHeading" : ""}`}
              >
                {footnoteHeading}
              </h3>
            )}
            {footnoteText && (
              <p
                className={`mt-2 text-base leading-relaxed text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody" : ""}`}
              >
                {footnoteText}
              </p>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
