"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ClipboardCheck, X } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { Lang, WebCareContent } from "@/content/webCare";

import { Reveal, ServiceSectionHead } from "./shared";

export default function WebCareStory({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const onboarding = content.onboarding;
  const threeAm = content.threeAm;
  const fit = content.fit;
  const compare = content.compare;
  const isAmharic = lang === "am";

  const [activeIndex, setActiveIndex] = useState(0);
  const [fitTab, setFitTab] = useState<"fit" | "not">("fit");

  const steps = onboarding.steps;
  const safeIndex = Math.min(activeIndex, Math.max(steps.length - 1, 0));
  const activeStep = steps[safeIndex];

  const fitTabs = [
    { id: "fit" as const, label: fit.forTitle },
    { id: "not" as const, label: fit.notForTitle },
  ];
  const fitList = fitTab === "fit" ? fit.forItems : fit.notForItems;

  return (
    <>
      {/* First 30 days — clickable steps with a sticky visual, like the service process section */}
      <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-1/3 size-80 rounded-full bg-gradient-to-tr from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
        />

        <div className="relative container mx-auto px-4">
          <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-14">
            <div className="md:sticky md:top-28 md:self-start">
              <Reveal>
                <div className="relative overflow-hidden rounded-[2rem] border border-foreground/10">
                  <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-brand-gradient-from via-brand-primary to-brand-gradient-to p-8 text-center text-white">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]"
                    />
                    <AnimatePresence mode="wait">
                      <motion.div
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative"
                        exit={{ opacity: 0, scale: 0.96 }}
                        initial={{ opacity: 0, scale: 0.96 }}
                        key={safeIndex}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="font-mono text-6xl font-black leading-none">
                          {String(safeIndex + 1).padStart(2, "0")}
                        </span>
                        <p
                          className={`mt-3 text-lg font-bold ${
                            isAmharic ? "font-amharicHeading" : ""
                          }`}
                        >
                          {activeStep?.day} · {activeStep?.title}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-foreground/10 bg-background-light/80 px-5 py-4 backdrop-blur dark:bg-background-dark/80">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
                      <ClipboardCheck aria-hidden="true" className="size-3.5" />
                      {isAmharic
                        ? `እርምጃ ${safeIndex + 1} ከ${steps.length}`
                        : `Step ${safeIndex + 1} of ${steps.length}`}
                    </span>
                    <div aria-hidden="true" className="flex gap-1">
                      {steps.map((step, index) => (
                        <span
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            index === safeIndex
                              ? "w-6 bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                              : "w-1.5 bg-foreground/15"
                          }`}
                          key={`${step.day}-dot-${index}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <ServiceSectionHead
                  eyebrow={onboarding.eyebrow}
                  heading={onboarding.heading}
                  intro={onboarding.intro}
                  isAmharic={isAmharic}
                />
              </Reveal>

              <div className="mt-8 flex flex-col gap-3">
                {steps.map((step, index) => {
                  const isActive = index === safeIndex;

                  return (
                    <Reveal delay={index * 0.05} key={`${step.day}-${index}`}>
                      <button
                        aria-expanded={isActive}
                        className={`relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:gap-5 md:px-5 ${
                          isActive
                            ? "border-brand-primary/30 bg-gradient-to-r from-brand-primary/[0.09] via-transparent to-brand-gradient-to/[0.06] shadow-[0_14px_35px_-22px_rgba(255,89,94,0.8)]"
                            : "border-foreground/10 hover:border-brand-primary/30"
                        }`}
                        onClick={() => setActiveIndex(index)}
                        type="button"
                      >
                        {isActive && (
                          <motion.span
                            aria-hidden="true"
                            className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-brand-gradient-from to-brand-gradient-to"
                            layoutId="webcare-onboarding-active"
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
                          <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                            {step.day}
                          </span>
                          <span
                            className={`mt-0.5 block text-base font-bold transition-colors duration-300 md:text-lg ${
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
                                  className={`mt-1.5 block text-sm leading-relaxed text-muted-foreground md:text-base ${
                                    isAmharic ? "font-amharicBody" : ""
                                  }`}
                                >
                                  {step.body}
                                </span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 AM test */}
      <section className="relative overflow-hidden bg-neutral-950 py-16 text-white md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,89,94,0.18),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_bottom_left,black_0%,transparent_65%)]"
        />

        <div className="relative container mx-auto grid gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                />
                {threeAm.eyebrow}
              </span>
              <SectionHeading
                className={`mt-4 text-heading uppercase text-white ${
                  isAmharic ? "font-amharicHeading" : ""
                }`}
              >
                {threeAm.heading.trim().split(" ").slice(0, -1).join(" ")}
              </SectionHeading>
              <div className="pb-1 pt-2">
                <AccentText
                  className={`normal-case ${
                    isAmharic ? "font-amharicBody text-xl md:text-2xl" : ""
                  }`}
                >
                  {threeAm.heading.trim().split(" ").slice(-1)[0]}
                </AccentText>
              </div>
              <p
                className={`mt-4 max-w-md text-base leading-relaxed text-neutral-300 ${
                  isAmharic ? "font-amharicBody" : ""
                }`}
              >
                {threeAm.intro}
              </p>
              <p
                className={`mt-8 border-l-4 border-brand-primary pl-4 text-lg font-semibold text-white ${
                  isAmharic ? "font-amharicBody" : ""
                }`}
              >
                {threeAm.punchline}
              </p>
            </Reveal>
          </div>

          <ol className="relative space-y-8 border-l border-white/15 pl-8">
            {threeAm.steps.map((step, index) => (
              <motion.li
                className="relative"
                initial={{ opacity: 0, x: 16 }}
                key={step.time}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.4 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <span className="absolute -left-[2.28rem] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-primary bg-neutral-950">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to" />
                </span>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
                  {step.time}
                </p>
                <h3
                  className={`mt-1 text-lg font-bold ${
                    isAmharic ? "font-amharicHeading" : ""
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-1 text-sm leading-relaxed text-neutral-300 ${
                    isAmharic ? "font-amharicBody" : ""
                  }`}
                >
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fit — tab panel like the campaign service pages */}
      <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-gradient-to-bl from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
        />

        <div className="relative container mx-auto px-4">
          <Reveal>
            <ServiceSectionHead
              align="center"
              eyebrow={fit.eyebrow}
              heading={fit.heading}
              intro={fit.intro}
              isAmharic={isAmharic}
            />
          </Reveal>

          <div className="mx-auto mt-10 max-w-3xl md:mt-12">
            <div
              aria-label="Fit check"
              className="mx-auto flex w-fit gap-1 rounded-full border border-foreground/10 bg-foreground/[0.03] p-1"
              role="tablist"
            >
              {fitTabs.map((tab) => {
                const isActive = fitTab === tab.id;

                return (
                  <button
                    aria-selected={isActive}
                    className={`relative rounded-full px-5 py-2 text-sm font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                      isActive
                        ? "text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    key={tab.id}
                    onClick={() => setFitTab(tab.id)}
                    role="tab"
                    type="button"
                  >
                    {isActive && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to shadow-[0_8px_20px_-8px_rgba(255,89,94,0.8)]"
                        layoutId="webcare-fit-tab"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      />
                    )}
                    <span className="relative">{tab.label}</span>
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
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                  exit={{ opacity: 0, y: -8 }}
                  initial={{ opacity: 0, y: 10 }}
                  key={fitTab}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  {fitList.map((item, index) => (
                    <li
                      className={`flex items-start gap-3 text-base leading-relaxed md:text-lg ${
                        isAmharic ? "font-amharicBody" : ""
                      } ${fitTab === "fit" ? "text-foreground" : "text-muted-foreground"}`}
                      key={`${item}-${index}`}
                    >
                      <span
                        className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full ${
                          fitTab === "fit"
                            ? "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white"
                            : "border border-foreground/20 text-muted-foreground"
                        }`}
                      >
                        {fitTab === "fit" ? (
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

            <Reveal className="mt-8 text-center">
              <p
                className={`bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-lg font-extrabold text-transparent md:text-xl ${
                  isAmharic ? "font-amharicHeading" : ""
                }`}
              >
                {fit.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Time cost comparison */}
      <section className="relative overflow-hidden border-t border-foreground/10 bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
        <div className="relative container mx-auto px-4">
          <Reveal>
            <ServiceSectionHead
              eyebrow={compare.eyebrow}
              heading={compare.heading}
              intro={compare.intro}
              isAmharic={isAmharic}
            />
          </Reveal>

          <Reveal className="mt-8 overflow-hidden rounded-[1.75rem] border border-foreground/10">
            <div className="grid grid-cols-3 gap-2 border-b border-foreground/10 bg-foreground/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <span />
              <span>{compare.youTitle}</span>
              <span className="text-brand-primary">{compare.usTitle}</span>
            </div>
            {compare.rows.map((row) => (
              <div
                className="grid grid-cols-3 gap-2 border-t border-foreground/10 px-5 py-3.5 text-sm transition-colors duration-200 first:border-t-0 hover:bg-brand-primary/[0.04]"
                key={row.task}
              >
                <span className="font-medium text-foreground">{row.task}</span>
                <span className="text-muted-foreground">{row.you}</span>
                <span className="font-semibold text-foreground">{row.us}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
