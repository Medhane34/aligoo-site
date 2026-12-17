// components/service-sections/FaqSection.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, HelpCircle, Plus } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import { localizeStrategyHref } from "@/lib/link";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  subheading: string;
  ctaText?: string;
  ctaHref?: string;
  faqs: FaqItem[];
  lang?: "en" | "am";
}

export default function FaqSection({
  eyebrow = "You've Got Questions",
  heading = "Let's Clear Things Up",
  subheading = "No fluff, no vague answers. Just honest responses to the most common questions we get.",
  ctaText = "Got more questions? Ask us",
  ctaHref = "/strategy-session",
  faqs,
  lang = "en",
}: FaqSectionProps) {
  const isAmharic = lang === "am";
  const [openIndex, setOpenIndex] = useState<number>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-16 text-text-light dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/12 via-brand-primary/8 to-brand-gradient-to/12 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: heading block */}
          <motion.div
            className="lg:sticky lg:top-28 lg:self-start"
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {eyebrow && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/25 bg-brand-primary/[0.07] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                <HelpCircle aria-hidden="true" className="size-3.5" />
                {eyebrow}
              </span>
            )}
            <SectionHeading
              className={`mt-4 text-heading uppercase ${isAmharic ? "font-amharicHeading" : ""}`}
            >
              {heading}
            </SectionHeading>
            {subheading && (
              <div className="pb-2 pt-2 sm:pb-4">
                <AccentText
                  className={`normal-case ${isAmharic ? "font-amharicBody text-xl md:text-2xl" : ""}`}
                >
                  {subheading}
                </AccentText>
              </div>
            )}
            {ctaText && (
              <Link
                className="group mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(255,89,94,0.8)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
                href={localizeStrategyHref(ctaHref || "/strategy-session", lang)}
              >
                {ctaText}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            )}
          </motion.div>

          {/* Right: accordion */}
          <div className="border-t border-foreground/10">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={`${faq.question}-${index}`}
                  className="border-b border-foreground/10"
                  initial={{ opacity: 0, y: 14 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <button
                    aria-expanded={isOpen}
                    className="group flex w-full items-start gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:gap-6"
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span
                      className={`font-mono text-sm font-black tabular-nums transition-colors duration-300 ${
                        isOpen
                          ? "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent"
                          : "text-muted-foreground/70"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`min-w-0 flex-1 text-base font-bold leading-snug transition-colors duration-300 md:text-lg ${
                        isOpen
                          ? "text-brand-primary"
                          : "text-foreground group-hover:text-brand-primary"
                      } ${isAmharic ? "font-amharicHeading" : ""}`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-transparent bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white"
                          : "border-foreground/15 text-muted-foreground group-hover:border-brand-primary/40 group-hover:text-brand-primary"
                      }`}
                    >
                      <Plus aria-hidden="true" className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        animate={{ height: "auto", opacity: 1 }}
                        className="overflow-hidden"
                        exit={{ height: 0, opacity: 0 }}
                        initial={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <p
                          className={`pb-5 pl-8 pr-10 text-sm leading-relaxed text-muted-foreground md:pl-10 md:text-base ${isAmharic ? "font-amharicBody" : ""}`}
                        >
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
