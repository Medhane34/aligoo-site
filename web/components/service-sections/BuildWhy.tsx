"use client";

import { motion } from "framer-motion";
import { CalendarDays, Rocket, Target, TrendingUp } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceWhyData } from "@/lib/serviceFallbacks";

const statIcons = [TrendingUp, Target, CalendarDays, Rocket];

export default function BuildWhy({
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
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_bottom_right,black_0%,transparent_60%)]"
      />

      <div className="relative container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-16">
          <motion.div
            className="md:sticky md:top-28 md:self-start"
            initial={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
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
            <span
              aria-hidden="true"
              className="mt-4 block h-1 w-20 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
            />
          </motion.div>

          <div>
            {paragraph1 && (
              <motion.p
                className={`text-lg font-semibold leading-relaxed text-foreground md:text-xl ${isAmharic ? "font-amharicBody text-xl" : ""}`}
                initial={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                {paragraph1}
              </motion.p>
            )}
            {paragraph2 && (
              <motion.p
                className={`mt-5 text-base leading-relaxed text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody text-lg" : ""}`}
                initial={{ opacity: 0, y: 16 }}
                transition={{ delay: 0.08, duration: 0.45 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                {paragraph2}
              </motion.p>
            )}

            {features && features.length > 0 && (
              <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <motion.div
                    key={`${feature.title}-${index}`}
                    className="group relative border-l-2 border-foreground/10 pl-4 transition-colors duration-300 hover:border-brand-primary"
                    initial={{ opacity: 0, y: 14 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    <span className="font-mono text-xs font-black">
                      <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <h3
                      className={`mt-1 text-base font-bold text-foreground md:text-lg ${isAmharic ? "font-amharicHeading" : ""}`}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm leading-relaxed text-muted-foreground ${isAmharic ? "font-amharicBody" : ""}`}
                    >
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {stats && stats.length > 0 && (
          <div className="relative mt-14 grid grid-cols-2 gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to px-6 py-8 shadow-[0_26px_65px_-24px_rgba(255,89,94,0.7)] sm:px-10 md:mt-20 md:grid-cols-4 md:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,black,transparent_85%)]"
            />
            {stats.map((stat, index) => {
              const Icon = statIcons[index % statIcons.length];
              return (
                <motion.div
                  key={`${stat.label}-${index}`}
                  className={`relative text-center md:text-left ${
                    index > 0 ? "md:border-l md:border-white/25 md:pl-6" : ""
                  }`}
                  initial={{ opacity: 0, y: 14 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-center gap-2 md:justify-start">
                    <Icon aria-hidden="true" className="size-5 text-white/80" />
                    <span className="text-3xl font-extrabold leading-none text-white md:text-4xl lg:text-5xl">
                      {stat.value}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-wide text-white/85">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
