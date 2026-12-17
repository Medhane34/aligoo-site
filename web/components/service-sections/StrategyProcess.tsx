"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Route } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceProcessData } from "@/lib/serviceFallbacks";

export default function StrategyProcess({
  heading,
  accent,
  steps,
  imageSrc,
  imageAlt,
  lang = "en",
}: ServiceProcessData & { lang?: "en" | "am" }) {
  const isAmharic = lang === "am";
  const [activeIndex, setActiveIndex] = useState(0);

  if (!steps || steps.length === 0) return null;

  const safeIndex = Math.min(activeIndex, steps.length - 1);
  const active = steps[safeIndex];
  const go = (next: number) =>
    setActiveIndex((next + steps.length) % steps.length);

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 size-80 max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/20 via-brand-primary/10 to-brand-gradient-to/20 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="text-center">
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

        {/* Number rail connected by a gradient line */}
        <div className="relative mx-auto mt-10 max-w-4xl md:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-[2px] bg-gradient-to-r from-brand-gradient-from via-brand-primary/50 to-brand-gradient-to md:block"
          />
          <div
            aria-label="Choose a process step"
            className="flex gap-3 overflow-x-auto pb-2 md:grid md:overflow-visible md:pb-0"
            role="tablist"
            style={{
              gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
            }}
          >
            {steps.map((step, index) => {
              const isActive = index === safeIndex;
              return (
                <button
                  key={`${step.title}-${index}`}
                  aria-selected={isActive}
                  className="group relative flex min-w-[5.5rem] flex-col items-center gap-2 rounded-2xl px-3 py-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:min-w-0"
                  role="tab"
                  type="button"
                  onClick={() => setActiveIndex(index)}
                >
                  <span
                    className={`relative z-10 flex size-11 items-center justify-center rounded-full border-2 font-mono text-sm font-extrabold transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-transparent bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_8px_20px_-6px_rgba(255,89,94,0.8)]"
                        : "border-foreground/20 bg-background-light text-muted-foreground group-hover:border-brand-primary/50 dark:bg-background-dark"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`line-clamp-2 max-w-[9rem] text-xs font-semibold leading-snug transition-colors duration-300 md:text-sm ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active step panel */}
        <div
          aria-live="polite"
          className="relative mx-auto mt-6 max-w-4xl md:mt-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.title}-${safeIndex}`}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-gradient-to-br from-brand-primary/[0.09] via-transparent to-brand-gradient-to/[0.07] p-7 md:p-10"
              exit={{ opacity: 0, y: -12 }}
              initial={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-10 select-none bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text font-mono text-[7rem] font-black leading-none text-transparent opacity-20 md:text-[10rem]"
              >
                {String(safeIndex + 1).padStart(2, "0")}
              </span>

              <div
                className={`relative grid gap-6 ${
                  imageSrc ? "md:grid-cols-[1.1fr_0.9fr] md:items-center" : ""
                }`}
              >
                <div className="relative flex flex-col gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_10px_25px_-8px_rgba(255,89,94,0.7)]">
                    <Route aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-brand-primary">
                      {isAmharic
                        ? `እርምጃ ${safeIndex + 1}`
                        : `Step ${safeIndex + 1}`}
                    </p>
                    <h3
                      className={`mt-1 text-2xl font-extrabold leading-tight text-foreground md:text-3xl ${isAmharic ? "font-amharicHeading" : ""}`}
                    >
                      {active.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody text-lg" : ""}`}
                    >
                      {active.description}
                    </p>
                  </div>
                </div>

                {imageSrc && (
                  <div className="relative h-44 overflow-hidden rounded-2xl border border-foreground/10 md:h-56">
                    <Image
                      alt={imageAlt || active.title}
                      className="object-cover"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      src={imageSrc}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                    />
                  </div>
                )}
              </div>

              <div className="relative mt-6 flex items-center justify-between gap-4">
                <div className="flex gap-1" aria-hidden="true">
                  {steps.map((step, index) => (
                    <span
                      key={`${step.title}-dot-${index}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === safeIndex
                          ? "w-6 bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                          : "w-1.5 bg-foreground/15"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    aria-label={isAmharic ? "ቀዳሚ እርምጃ" : "Previous step"}
                    className="flex size-9 items-center justify-center rounded-full border border-foreground/15 text-foreground Transition-colors transition-colors hover:border-transparent hover:bg-gradient-to-br hover:from-brand-gradient-from hover:to-brand-gradient-to hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    type="button"
                    onClick={() => go(safeIndex - 1)}
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </button>
                  <button
                    aria-label={isAmharic ? "ቀጣይ እርምጃ" : "Next step"}
                    className="flex size-9 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors hover:border-transparent hover:bg-gradient-to-br hover:from-brand-gradient-from hover:to-brand-gradient-to hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    type="button"
                    onClick={() => go(safeIndex + 1)}
                  >
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
