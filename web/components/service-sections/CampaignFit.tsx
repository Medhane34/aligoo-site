"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { ServiceWhoData } from "@/lib/serviceFallbacks";

export default function CampaignFit({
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
  const hasFitTabs = Boolean(
    (forYou && forYou.length > 0) || (notForYou && notForYou.length > 0),
  );
  const [tab, setTab] = useState<"fit" | "not">("fit");

  const tabs = [
    { id: "fit" as const, label: isAmharic ? "ተስማሚ ነው" : "A great fit" },
    { id: "not" as const, label: isAmharic ? "አይመስልም" : "Not for you" },
  ];
  const list = tab === "fit" ? (forYou ?? []) : (notForYou ?? []);

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-gradient-to-bl from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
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

        {(introText || phrases.length > 0) && !hasFitTabs && (
          <div className="mx-auto mt-10 max-w-3xl text-center md:mt-12">
            <motion.p
              className="inline text-xl font-semibold leading-relaxed text-foreground md:text-2xl"
              initial="hidden"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
              viewport={{ once: true, amount: 0.2 }}
              whileInView="visible"
            >
              {introText && <span>{introText} </span>}
              {phrases.map((phrase, index) => (
                <motion.span
                  key={`${phrase}-${index}`}
                  className={`inline ${isAmharic ? "font-amharicBody" : ""}`}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: "easeOut" },
                    },
                  }}
                >
                  <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text font-bold text-transparent">
                    {phrase}
                  </span>
                  {index < phrases.length - 1 ? " " : ""}
                </motion.span>
              ))}
            </motion.p>
            {outroText && (
              <p
                className={`mt-5 text-base font-semibold text-muted-foreground md:text-lg ${isAmharic ? "font-amharicBody" : ""}`}
              >
                {outroText}
              </p>
            )}
          </div>
        )}

        {hasFitTabs && (
          <div className="mx-auto mt-10 max-w-3xl md:mt-14">
            <div
              aria-label="Fit check"
              className="mx-auto flex w-fit gap-1 rounded-full border border-foreground/10 bg-foreground/[0.03] p-1"
              role="tablist"
            >
              {tabs.map((t) => {
                const isActive = tab === t.id;
                return (
                  <button
                    key={t.id}
                    aria-selected={isActive}
                    className={`relative rounded-full px-5 py-2 text-sm font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                      isActive
                        ? "text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    role="tab"
                    type="button"
                    onClick={() => setTab(t.id)}
                  >
                    {isActive && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to shadow-[0_8px_20px_-8px_rgba(255,89,94,0.8)]"
                        layoutId="campaign-fit-tab"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              aria-live="polite"
              className="relative mt-6 overflow-hidden rounded-[2rem] border border-foreground/10 bg-gradient-to-br from-brand-primary/[0.07] via-transparent to-brand-gradient-to/[0.05] p-7 md:p-9"
            >
              <AnimatePresence mode="wait">
                <motion.ul
                  key={tab}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                  exit={{ opacity: 0, y: -8 }}
                  initial={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  {list.map((item, index) => (
                    <li
                      key={`${item}-${index}`}
                      className={`flex items-start gap-3 text-base leading-relaxed md:text-lg ${isAmharic ? "font-amharicBody" : ""} ${
                        tab === "fit"
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full ${
                          tab === "fit"
                            ? "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white"
                            : "border border-foreground/20 text-muted-foreground"
                        }`}
                      >
                        {tab === "fit" ? (
                          <Check aria-hidden="true" className="size-3" />
                        ) : (
                          <X aria-hidden="true" className="size-3" />
                        )}
                      </span>
                      {item}
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
