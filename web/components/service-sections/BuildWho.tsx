"use client";

import { motion } from "framer-motion";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceWhoData } from "@/lib/serviceFallbacks";

export default function BuildWho({
  heading,
  accent,
  introText,
  phrases,
  outroText,
  forYou,
  notForYou,
  lang = "en",
}: ServiceWhoData & { lang?: "en" | "am" }) {
  const isAmharic = lang === "am";
  const items =
    forYou && forYou.length > 0
      ? forYou
      : [
          ...(phrases ?? []),
          ...((notForYou ?? []).filter(Boolean) as string[]),
        ];

  if (items.length === 0 && !introText && !outroText) return null;

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 size-80 translate-x-1/3 rounded-full bg-gradient-to-bl from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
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
          {introText && (
            <p
              className={`mt-5 text-lg font-semibold leading-relaxed text-foreground md:text-xl ${isAmharic ? "font-amharicBody text-xl" : ""}`}
            >
              {introText}
            </p>
          )}
        </div>

        <div className="mx-auto mt-10 max-w-4xl border-t border-foreground/10 md:mt-14">
          {items.map((phrase, index) => (
            <motion.div
              key={`${phrase}-${index}`}
              className="group relative flex items-start gap-5 border-b border-foreground/10 py-6 transition-colors duration-300 md:gap-8 md:py-7"
              initial={{ opacity: 0, y: 16 }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-brand-primary/[0.05] to-brand-primary/[0.08] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="relative pt-1 font-mono text-2xl font-black leading-none tabular-nums md:text-3xl">
                <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <p
                className={`relative text-lg font-semibold leading-relaxed text-foreground transition-transform duration-300 group-hover:translate-x-1 md:text-2xl ${isAmharic ? "font-amharicBody text-xl md:text-2xl" : ""}`}
              >
                {phrase}
              </p>
            </motion.div>
          ))}
        </div>

        {outroText && (
          <motion.p
            className={`mx-auto mt-8 max-w-3xl bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-center text-xl font-extrabold text-transparent md:text-2xl ${isAmharic ? "font-amharicHeading" : ""}`}
            initial={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {outroText}
          </motion.p>
        )}
      </div>
    </section>
  );
}
