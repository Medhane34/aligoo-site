// app/about/IntroSection.tsx
"use client";

import { motion } from "framer-motion";
import { CalendarDays, Rocket, Sparkles, Target } from "lucide-react";

export interface AboutIntroSectionProps {
  mainHeading: string;
  introText: string;
  founded: string;
  focus: string;
  campaignsLaunched: string;
  momentsProudOf: string;
  lang: "en" | "am";
}

export default function AboutIntroSection({
  mainHeading,
  introText,
  founded,
  focus,
  campaignsLaunched,
  momentsProudOf,
  lang,
}: AboutIntroSectionProps) {
  const isAmharic = lang === "am";

  const labels = isAmharic
    ? {
        eyebrow: "እኛ ማን ነን",
        moments: "የምንኮራባቸው ጊዜያት",
        founded: "ተመሠረተ",
        focus: "ትኩረት",
        campaigns: "የተጀመሩ ዘመቻዎች",
      }
    : {
        eyebrow: "Who we are",
        moments: "Moments we're proud of",
        founded: "Founded",
        focus: "Focus",
        campaigns: "Campaigns launched",
      };

  const stats = [
    { icon: CalendarDays, label: labels.founded, value: founded },
    { icon: Target, label: labels.focus, value: focus },
    { icon: Rocket, label: labels.campaigns, value: campaignsLaunched },
  ].filter((item) => Boolean(item.value && item.value.trim()));

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-gradient-to-br from-brand-gradient-to/15 to-brand-gradient-from/5 blur-3xl"
      />
      {/* Faded dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top_left,black_0%,transparent_65%)]"
      />

      <div className="relative container mx-auto px-4">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: heading */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-primary/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />
              {labels.eyebrow}
            </span>

            <h2
              className={`mt-5 text-4xl font-black leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl ${
                isAmharic ? "font-amharicHeading leading-snug" : ""
              }`}
            >
              {mainHeading}
            </h2>

            <span
              aria-hidden="true"
              className="mt-6 block h-1.5 w-28 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
            />
          </motion.div>

          {/* Right: intro + moments */}
          <motion.div
            className="space-y-6 lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <p
              className={`text-base leading-relaxed text-foreground/80 md:text-lg ${
                isAmharic ? "font-amharicBody text-lg md:text-xl" : ""
              }`}
            >
              {introText}
            </p>

            {momentsProudOf && (
              <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-gradient-to-br from-brand-primary/[0.08] via-transparent to-brand-gradient-to/[0.08] p-6">
                <div className="flex items-center gap-2">
                  <Sparkles
                    aria-hidden="true"
                    className="size-4 text-brand-primary"
                  />
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.18em] text-brand-primary ${
                      isAmharic ? "font-amharicBody text-sm" : ""
                    }`}
                  >
                    {labels.moments}
                  </span>
                </div>
                <p
                  className={`mt-3 text-sm leading-relaxed text-foreground/80 md:text-base ${
                    isAmharic ? "font-amharicBody text-base md:text-lg" : ""
                  }`}
                >
                  {momentsProudOf}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Flat gradient stats band, no inner cards */}
        {stats.length > 0 && (
          <motion.div
            className="relative mt-12 overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to px-6 py-8 shadow-[0_26px_65px_-24px_rgba(255,89,94,0.75)] sm:px-10 md:mt-16 md:rounded-[2.5rem] md:py-10"
            initial={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {/* Decorative rings */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border border-white/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-10 size-56 rounded-full border border-white/15"
            />
            {/* Faded dot pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,black,transparent_85%)]"
            />

            <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    className={`flex items-start gap-4 border-white/20 first:border-t-0 first:pt-0 sm:border-t-0 sm:pt-0 ${
                      index > 0
                        ? "border-t pt-6 sm:border-l sm:border-t-0 sm:pl-6 md:pl-8"
                        : ""
                    }`}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    whileHover={{ y: -4 }}
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-[11px] font-bold uppercase tracking-[0.18em] text-white/85 ${
                          isAmharic ? "font-amharicBody text-xs" : ""
                        }`}
                      >
                        {stat.label}
                      </div>
                      <div
                        className={`mt-1.5 text-base font-bold leading-snug text-white md:text-lg ${
                          isAmharic ? "font-amharicBody" : ""
                        }`}
                      >
                        {stat.value}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
