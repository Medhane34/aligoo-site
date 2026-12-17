"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { AboutJourneyData } from "@/lib/aboutFallbacks";

export default function AboutJourney({
  heading,
  accentText,
  milestones = [],
  lang = "en",
}: AboutJourneyData & { lang?: "en" | "am" }) {
  const isAmharic = lang === "am";
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(milestones) || milestones.length === 0) return null;

  const safeIndex = Math.min(activeIndex, milestones.length - 1);
  const active = milestones[safeIndex];

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Top divider and brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 size-80 max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/20 via-brand-primary/10 to-brand-gradient-to/20 blur-3xl"
      />
      {/* Faded dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
      />

      <div className="relative container mx-auto px-4">
        <div className="text-center">
          <SectionHeading
            className={`text-heading uppercase ${
              isAmharic ? "font-amharicHeading" : ""
            }`}
          >
            {heading}
          </SectionHeading>
          {accentText && (
            <div className="text-heading pb-2 sm:pb-4">
              <AccentText
                className={`normal-case ${
                  isAmharic ? "font-amharicBody text-xl md:text-2xl" : ""
                }`}
              >
                {accentText}
              </AccentText>
            </div>
          )}
        </div>

        {/* Year selector, connected by a gradient line */}
        <div className="relative mx-auto mt-10 max-w-4xl md:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-[2px] bg-gradient-to-r from-brand-gradient-from via-brand-primary/50 to-brand-gradient-to md:block"
          />

          <div
            aria-label="Choose a milestone year"
            className="flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:pb-0"
            role="tablist"
          >
            {milestones.map((milestone, index) => {
              const isActive = index === safeIndex;

              return (
                <button
                  key={`${milestone.year}-${index}`}
                  aria-selected={isActive}
                  className="group relative flex min-w-[5.5rem] flex-col items-center gap-2 rounded-2xl px-3 py-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:min-w-0"
                  role="tab"
                  type="button"
                  onClick={() => setActiveIndex(index)}
                >
                  <span
                    className={`relative z-10 flex size-8 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-transparent bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to shadow-[0_8px_20px_-6px_rgba(255,89,94,0.8)]"
                        : "border-foreground/20 bg-background-light group-hover:border-brand-primary/50 dark:bg-background-dark"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-white" : "bg-foreground/30"
                      }`}
                    />
                  </span>
                  <span
                    className={`font-mono text-sm font-extrabold tabular-nums transition-colors duration-300 md:text-lg ${
                      isActive
                        ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {milestone.year}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active milestone panel */}
        <div className="relative mx-auto mt-6 max-w-4xl md:mt-8" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.year}-${safeIndex}`}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-gradient-to-br from-brand-primary/[0.09] via-transparent to-brand-gradient-to/[0.07] p-7 md:p-10"
              exit={{ opacity: 0, y: -12 }}
              initial={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-10 select-none bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text font-mono text-[7rem] font-black leading-none text-transparent opacity-20 md:text-[10rem]"
              >
                {active.year}
              </span>

              <div className="relative flex flex-col gap-3 md:flex-row md:items-start md:gap-6">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_10px_25px_-8px_rgba(255,89,94,0.7)]">
                  <Sparkles aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-bold tracking-[0.2em] text-brand-primary">
                    {active.year}
                  </p>
                  <h3
                    className={`mt-1 text-2xl font-extrabold leading-tight text-foreground md:text-3xl ${
                      isAmharic ? "font-amharicHeading" : ""
                    }`}
                  >
                    {active.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg ${
                      isAmharic ? "font-amharicBody text-lg" : ""
                    }`}
                  >
                    {active.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
