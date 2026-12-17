// app/about/ValuesSection.tsx
"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

import {
  SectionHeading,
  AccentText,
} from "@/components/ui/typography";

export interface ValueCard {
  emoji: string;
  title: string;
  description: string;
  bgColor: string;
  textColor?: string;
}

export interface ValuesSectionProps {
  sectionHeading: string;
  accentText: string;
  buttonText?: string;
  buttonUrl?: string;
  values: ValueCard[];
  lang: "en" | "am";
}

export default function ValuesSection({
  sectionHeading,
  accentText,
  buttonText,
  buttonUrl,
  values,
  lang,
}: ValuesSectionProps) {
  const isAmharic = lang === "am";
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(values) || values.length === 0) return null;

  const safeActive = Math.min(activeIndex, values.length - 1);

  // Fallback URL if buttonUrl is null/undefined
  const safeButtonUrl =
    buttonUrl || "https://aligoo-digital.agency/strategy-session";

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Top divider and soft brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 size-80 rounded-full bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/5 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading, accent, CTA */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              className={`text-heading uppercase ${
                isAmharic ? "font-amharicHeading" : ""
              }`}
            >
              {sectionHeading}
            </SectionHeading>
            {accentText && (
              <AccentText
                className={`mt-3 normal-case ${
                  isAmharic ? "font-amharicBody text-xl md:text-2xl leading-relaxed" : ""
                }`}
              >
                {accentText}
              </AccentText>
            )}

            {buttonText && (
              <div className="mt-8">
                <Link
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-light"
                  href={safeButtonUrl}
                >
                  {buttonText.trim()}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            )}
          </div>

          {/* Right: interactive value accordion, no cards */}
          <div className="lg:col-span-7">
            <div className="border-t border-foreground/10">
              {values.map((value, index) => {
                const isActive = index === safeActive;

                return (
                  <div
                    key={`${value.title}-${index}`}
                    className="relative border-b border-foreground/10"
                  >
                    {isActive && (
                      <>
                        <motion.span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-primary/[0.09] via-brand-primary/[0.03] to-transparent"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.25 }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 top-0 h-full w-[3px] rounded-r-full bg-gradient-to-b from-brand-gradient-from to-brand-gradient-to"
                        />
                      </>
                    )}

                    <button
                      aria-expanded={isActive}
                      className="relative flex w-full items-center gap-3 py-5 text-left md:gap-4 md:py-6"
                      type="button"
                      onClick={() =>
                        setActiveIndex(isActive ? -1 : index)
                      }
                    >
                      <span
                        aria-hidden="true"
                        className="w-7 shrink-0 font-mono text-sm font-extrabold tabular-nums text-transparent md:text-base"
                      >
                        <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xl md:text-2xl"
                      >
                        {value.emoji}
                      </span>
                      <span
                        className={`min-w-0 flex-1 text-lg font-bold transition-colors duration-300 md:text-2xl ${
                          isActive
                            ? "text-foreground"
                            : "text-foreground/70"
                        } ${isAmharic ? "font-amharicHeading" : ""}`}
                      >
                        {value.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "rotate-45 border-transparent bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white"
                            : "border-foreground/15 text-muted-foreground"
                        }`}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="content"
                          animate={{ height: "auto", opacity: 1 }}
                          className="overflow-hidden"
                          exit={{ height: 0, opacity: 0 }}
                          initial={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <p
                            className={`relative pb-6 pl-10 pr-4 text-sm leading-relaxed text-muted-foreground md:pl-11 md:text-base ${
                              isAmharic
                                ? "font-amharicBody text-base md:text-lg"
                                : ""
                            }`}
                          >
                            {value.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
