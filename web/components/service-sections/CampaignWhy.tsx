"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceWhyData } from "@/lib/serviceFallbacks";

export default function CampaignWhy({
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
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[46rem] max-w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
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

        {(paragraph1 || paragraph2) && (
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:mt-14 md:grid-cols-2 md:gap-0">
            {paragraph1 && (
              <motion.div
                className="md:pr-10"
                initial={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <p
                  className={`text-lg font-semibold leading-relaxed text-foreground md:text-xl ${isAmharic ? "font-amharicBody text-xl" : ""}`}
                >
                  {paragraph1}
                </p>
              </motion.div>
            )}
            {paragraph2 && (
              <motion.div
                className="relative md:border-l md:border-foreground/10 md:pl-10"
                initial={{ opacity: 0, x: 18 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-px top-0 hidden h-full w-[2px] bg-gradient-to-b from-brand-gradient-from via-brand-primary/60 to-transparent md:block"
                />
                <p
                  className={`text-base leading-relaxed text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody text-lg" : ""}`}
                >
                  {paragraph2}
                </p>
              </motion.div>
            )}
          </div>
        )}

        {features && features.length > 0 && (
          <div className="mx-auto mt-12 max-w-4xl border-t border-foreground/10">
            {features.map((feature, index) => (
              <motion.div
                key={`${feature.title}-${index}`}
                className="flex items-start gap-5 border-b border-foreground/10 py-5"
                initial={{ opacity: 0, y: 14 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <span className="font-mono text-2xl font-black leading-none">
                  <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {stats && stats.length > 0 && (
          <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to px-6 py-8 shadow-[0_26px_65px_-24px_rgba(255,89,94,0.75)] sm:px-10 md:mt-16 md:rounded-[2.5rem] md:py-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border border-white/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-10 size-56 rounded-full border border-white/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,black,transparent_85%)]"
            />
            <div className="relative mb-6 flex items-center gap-2">
              <TrendingUp aria-hidden="true" className="size-4 text-white/85" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/85">
                {isAmharic ? "በቁጥር" : "By the numbers"}
              </span>
            </div>
            <div className="relative grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-y-0">
              {stats.map((stat, index) => (
                <motion.div
                  key={`${stat.label}-${index}`}
                  className={`px-4 text-center sm:text-left ${
                    index > 0 ? "sm:border-l sm:border-white/25" : "sm:pl-0"
                  }`}
                  initial={{ opacity: 0, y: 14 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div
                    className={`text-3xl font-extrabold leading-none text-white md:text-5xl ${isAmharic ? "font-amharicHeading" : ""}`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-wide text-white/85">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
