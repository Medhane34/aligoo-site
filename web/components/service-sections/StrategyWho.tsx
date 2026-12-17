"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceWhoData } from "@/lib/serviceFallbacks";

export default function StrategyWho({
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
  const hasFitPanels = Boolean(forYou && forYou.length > 0);

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-gradient-to-tr from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="max-w-3xl">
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

        {hasFitPanels ? (
          <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
            <motion.div
              className="relative overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.08] via-transparent to-brand-gradient-to/[0.06] p-7 md:p-9"
              initial={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                <Check aria-hidden="true" className="size-3.5" />
                {isAmharic ? "ተስማሚ ነው" : "A great fit"}
              </span>
              <ul className="mt-6 space-y-4">
                {forYou!.map((item, i) => (
                  <li
                    key={`${item}-${i}`}
                    className={`flex items-start gap-3 text-base leading-relaxed text-foreground md:text-lg ${isAmharic ? "font-amharicBody" : ""}`}
                  >
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white">
                      <Check aria-hidden="true" className="size-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] p-7 md:p-9"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 0.08, duration: 0.45 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <X aria-hidden="true" className="size-3.5" />
                {isAmharic ? "ተስማሚ አይደለም" : "Not the right fit"}
              </span>
              <ul className="mt-6 space-y-4">
                {(notForYou ?? []).map((item, i) => (
                  <li
                    key={`${item}-${i}`}
                    className={`flex items-start gap-3 text-base leading-relaxed text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody" : ""}`}
                  >
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-foreground/20 text-muted-foreground">
                      <X aria-hidden="true" className="size-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              {introText && (
                <p
                  className={`text-2xl font-extrabold leading-snug text-foreground md:text-3xl ${isAmharic ? "font-amharicHeading" : ""}`}
                >
                  {introText}
                </p>
              )}
              {outroText && (
                <p
                  className={`mt-4 bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-base font-semibold text-transparent md:text-lg ${isAmharic ? "font-amharicBody" : ""}`}
                >
                  {outroText}
                </p>
              )}
            </motion.div>

            <div className="border-t border-foreground/10">
              {phrases.map((phrase, index) => (
                <motion.div
                  key={`${phrase}-${index}`}
                  className="group flex items-start gap-4 border-b border-foreground/10 py-4 transition-colors duration-300 md:gap-6 md:py-5"
                  initial={{ opacity: 0, y: 14 }}
                  transition={{ delay: index * 0.06, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <span className="mt-0.5 font-mono text-sm font-black tabular-nums">
                    <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <p
                    className={`text-base leading-relaxed text-foreground transition-transform duration-300 group-hover:translate-x-1 md:text-lg ${isAmharic ? "font-amharicBody text-lg" : ""}`}
                  >
                    {phrase}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
