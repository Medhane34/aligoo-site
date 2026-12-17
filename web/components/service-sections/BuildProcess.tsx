"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Hammer } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceProcessData } from "@/lib/serviceFallbacks";

export default function BuildProcess({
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

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 size-80 rounded-full bg-gradient-to-tr from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-14">
          {/* Sticky framed image */}
          <div className="md:sticky md:top-28 md:self-start">
            <motion.div
              className="relative overflow-hidden rounded-[2rem] border border-foreground/10"
              initial={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              {imageSrc ? (
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    alt={imageAlt || heading}
                    className="object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    src={imageSrc}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-brand-gradient-from via-brand-primary to-brand-gradient-to p-8 text-center text-white">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]"
                  />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={safeIndex}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative"
                      exit={{ opacity: 0, scale: 0.96 }}
                      initial={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="font-mono text-6xl font-black leading-none">
                        {String(safeIndex + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-3 text-lg font-bold">{active.title}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-foreground/10 bg-background-light/80 px-5 py-4 backdrop-blur dark:bg-background-dark/80">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
                  <Hammer aria-hidden="true" className="size-3.5" />
                  {isAmharic
                    ? `እርምጃ ${safeIndex + 1} ከ${steps.length}`
                    : `Step ${safeIndex + 1} of ${steps.length}`}
                </span>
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
              </div>
            </motion.div>
          </div>

          {/* Heading + clickable numbered steps */}
          <div>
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

            <div className="mt-8 flex flex-col gap-3">
              {steps.map((step, index) => {
                const isActive = index === safeIndex;
                return (
                  <motion.div
                    key={`${step.title}-${index}`}
                    initial={{ opacity: 0, y: 14 }}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    <button
                      aria-expanded={isActive}
                      className={`relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:gap-5 md:px-5 ${
                        isActive
                          ? "border-brand-primary/30 bg-gradient-to-r from-brand-primary/[0.09] via-transparent to-brand-gradient-to/[0.06] shadow-[0_14px_35px_-22px_rgba(255,89,94,0.8)]"
                          : "border-foreground/10 hover:border-brand-primary/30"
                      }`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                    >
                      {isActive && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-brand-gradient-from to-brand-gradient-to"
                          layoutId="build-process-active"
                        />
                      )}
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-extrabold transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_8px_20px_-6px_rgba(255,89,94,0.8)]"
                            : "bg-foreground/[0.06] text-muted-foreground"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-base font-bold transition-colors duration-300 md:text-lg ${
                            isActive ? "text-foreground" : "text-foreground/80"
                          } ${isAmharic ? "font-amharicHeading" : ""}`}
                        >
                          {step.title}
                        </span>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.span
                              animate={{ height: "auto", opacity: 1 }}
                              className="block overflow-hidden"
                              exit={{ height: 0, opacity: 0 }}
                              initial={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                            >
                              <span
                                className={`mt-1.5 block text-sm leading-relaxed text-muted-foreground md:text-base ${isAmharic ? "font-amharicBody" : ""}`}
                              >
                                {step.description}
                              </span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
