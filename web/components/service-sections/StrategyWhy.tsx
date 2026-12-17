"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceWhyData } from "@/lib/serviceFallbacks";

export default function StrategyWhy({
  heading,
  accent,
  paragraph1,
  paragraph2,
  stats,
  features,
  lang = "en",
}: ServiceWhyData & { lang?: "en" | "am" }) {
  const isAmharic = lang === "am";

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_top_left,black_0%,transparent_65%)]"
      />

      <div className="relative container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/25 bg-brand-primary/[0.07] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-primary"
            initial={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <Sparkles aria-hidden="true" className="size-3.5" />
            {isAmharic ? "ለምን ይሰራል" : "Why it works"}
          </motion.span>
          <SectionHeading
            className={`mt-4 text-heading uppercase ${isAmharic ? "font-amharicHeading" : ""}`}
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

        {(paragraph1 || paragraph2) && (
          <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:mt-14 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            {paragraph1 && (
              <motion.div
                className="text-lg font-semibold leading-relaxed text-foreground md:text-xl"
                initial={{ opacity: 0, y: 18 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <span className="mr-2 inline-block bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text font-mono text-2xl font-black text-transparent">
                  “
                </span>
                {paragraph1}
              </motion.div>
            )}
            {paragraph2 && (
              <motion.p
                className={`text-base leading-relaxed text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody text-lg" : ""}`}
                initial={{ opacity: 0, y: 18 }}
                transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                {paragraph2}
              </motion.p>
            )}
          </div>
        )}

        {features && features.length > 0 && (
          <div className="mx-auto mt-12 max-w-4xl border-t border-foreground/10 md:mt-16">
            {features.map((feature, index) => (
              <motion.div
                key={`${feature.title}-${index}`}
                className="group relative flex items-start gap-5 border-b border-foreground/10 py-6 transition-colors duration-300 md:gap-8 md:py-8"
                initial={{ opacity: 0, y: 16 }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-primary/[0.08] via-brand-primary/[0.02] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative pl-1 font-mono text-3xl font-black leading-none tabular-nums md:pl-3 md:text-4xl">
                  <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <div className="relative min-w-0">
                  <h3
                    className={`text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-brand-primary md:text-xl ${isAmharic ? "font-amharicHeading" : ""}`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed text-muted-foreground md:text-base ${isAmharic ? "font-amharicBody" : ""}`}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {stats && stats.length > 0 && (
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-y-8 border-t border-foreground/10 pt-8 sm:grid-cols-4 sm:gap-y-0 md:mt-16">
            {stats.map((stat, index) => (
              <motion.div
                key={`${stat.label}-${index}`}
                className={`px-4 text-center ${
                  index > 0 ? "sm:border-l sm:border-foreground/10" : ""
                }`}
                initial={{ opacity: 0, y: 16 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div
                  className={`bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text font-mono text-3xl font-black leading-none text-transparent md:text-5xl ${isAmharic ? "font-amharicHeading" : ""}`}
                >
                  {stat.value}
                </div>
                <div className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-wide text-muted-foreground md:text-xs">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
