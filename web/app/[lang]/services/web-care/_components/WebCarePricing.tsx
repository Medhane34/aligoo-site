"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus } from "lucide-react";

import ButtonAtom from "@/components/atoms/ButtonAtom";
import type { Lang, WebCareContent } from "@/content/webCare";

import { Reveal, ServiceSectionHead } from "./shared";

const format = (value: number) => new Intl.NumberFormat("en-US").format(value);

export default function WebCarePricing({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.pricing;
  const isAmharic = lang === "am";
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [openGroup, setOpenGroup] = useState<number>(0);

  return (
    <section
      className="relative scroll-mt-24 overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24"
      id="pricing"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,black_0%,transparent_65%)]"
      />

      <div className="relative container mx-auto px-4">
        <Reveal>
          <ServiceSectionHead
            align="center"
            eyebrow={copy.eyebrow}
            heading={copy.heading}
            intro={copy.intro}
            isAmharic={isAmharic}
          />
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-3">
          <div
            aria-label="Billing period"
            className="inline-flex rounded-full border border-foreground/10 bg-foreground/[0.03] p-1"
            role="group"
          >
            {(["monthly", "annual"] as const).map((option) => {
              const isActive = billing === option;

              return (
                <button
                  aria-pressed={isActive}
                  className={`relative rounded-full px-5 py-2 text-sm font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                    isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  key={option}
                  onClick={() => setBilling(option)}
                  type="button"
                >
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to shadow-[0_8px_20px_-8px_rgba(255,89,94,0.8)]"
                      layoutId="webcare-billing-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative">
                    {option === "monthly" ? copy.monthlyLabel : copy.annualLabel}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground">{copy.annualNote}</p>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {copy.plans.map((plan, index) => {
            const price = billing === "monthly" ? plan.monthly : plan.annual;
            const suffix =
              billing === "monthly" ? copy.monthlyLabel : copy.annualLabel;

            return (
              <Reveal className="h-full" delay={index * 0.07} key={plan.key}>
                <div
                  className={`relative h-full rounded-[2rem] ${
                    plan.featured
                      ? "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to p-[1.5px] shadow-[0_30px_80px_-30px_rgba(255,89,94,0.5)]"
                      : "border border-foreground/10"
                  }`}
                >
                  <div
                    className={`relative flex h-full flex-col p-6 sm:p-7 ${
                      plan.featured
                        ? "rounded-[calc(2rem-1.5px)] bg-background-light dark:bg-background-dark"
                        : "rounded-[2rem] bg-white/60 dark:bg-white/[0.02]"
                    }`}
                  >
                    {plan.featured ? (
                      <div className="pointer-events-none absolute inset-x-0 -top-3.5 flex justify-center">
                        <span className="whitespace-nowrap rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-primary/30 ring-4 ring-background-light dark:ring-background-dark">
                          {copy.featuredLabel}
                        </span>
                      </div>
                    ) : null}

                    <div>
                      <h3 className="text-lg font-black leading-snug text-foreground">
                        {plan.name}
                      </h3>
                      <p
                        className={`text-sm text-muted-foreground ${
                          isAmharic ? "font-amharicBody" : ""
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex items-end gap-2">
                        <motion.span
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-4xl font-black tracking-tight text-transparent"
                          initial={{ opacity: 0, y: 6 }}
                          key={`${plan.key}-${billing}`}
                          transition={{ duration: 0.2 }}
                        >
                          {format(price)}
                        </motion.span>
                        <span className="pb-1.5 text-sm font-semibold text-muted-foreground">
                          ETB / {suffix}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {plan.perDay}
                      </p>
                    </div>

                    <p className="mt-5 text-sm font-semibold leading-snug text-foreground">
                      {plan.promise}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {plan.bestFor}
                    </p>

                    <ul className="mt-6 flex-1 space-y-2.5 border-t border-foreground/10 pt-6">
                      {plan.features.map((feature) => (
                        <li
                          className={`flex items-start gap-2.5 text-sm text-foreground/80 ${
                            isAmharic ? "font-amharicBody" : ""
                          }`}
                          key={feature}
                        >
                          <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white">
                            <Check
                              aria-hidden="true"
                              className="size-2.5"
                              strokeWidth={3}
                            />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      className="mt-6 block"
                      href={`/${lang}/contact?plan=${plan.key}`}
                    >
                      <ButtonAtom
                        fullWidth
                        size="md"
                        variant={plan.featured ? "primary" : "outline"}
                      >
                        {copy.cta}
                      </ButtonAtom>
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-6">
          <div className="rounded-[1.75rem] border border-foreground/10 bg-white/60 p-5 dark:bg-white/[0.03]">
            <p className="text-sm font-semibold text-foreground">
              {copy.onboardingNote}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {copy.billingNote}
            </p>
          </div>
        </Reveal>

        {/* Full comparison — numbered accordion like the service FAQ */}
        <div className="mt-16">
          <Reveal>
            <ServiceSectionHead
              eyebrow={copy.eyebrow}
              heading={copy.compareHeading}
              intro={copy.compareNote}
              isAmharic={isAmharic}
            />
          </Reveal>

          <div className="mt-8 border-t border-foreground/10">
            {copy.comparison.map((group, index) => {
              const isOpen = openGroup === index;

              return (
                <Reveal delay={Math.min(index * 0.04, 0.2)} key={group.group}>
                  <div className="border-b border-foreground/10">
                    <button
                      aria-expanded={isOpen}
                      className="group flex w-full items-center gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:gap-6"
                      onClick={() => setOpenGroup(isOpen ? -1 : index)}
                      type="button"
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
                        {group.group}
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
                          <div className="overflow-x-auto pb-5">
                            <div className="min-w-[36rem]">
                              <div className="grid grid-cols-4 gap-4 px-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                                <span />
                                {copy.columnTitles.map((title, titleIndex) => (
                                  <span
                                    className={
                                      titleIndex === 1 ? "text-brand-primary" : ""
                                    }
                                    key={title}
                                  >
                                    {title}
                                  </span>
                                ))}
                              </div>
                              {group.rows.map((row) => (
                                <div
                                  className="grid grid-cols-4 gap-4 rounded-xl px-4 py-3 text-sm transition-colors duration-200 hover:bg-brand-primary/[0.04]"
                                  key={row.label}
                                >
                                  <span
                                    className={`font-medium text-foreground ${
                                      isAmharic ? "font-amharicBody" : ""
                                    }`}
                                  >
                                    {row.label}
                                  </span>
                                  {row.values.map((value, valueIndex) => (
                                    <span
                                      className={
                                        valueIndex === 1
                                          ? "font-semibold text-foreground"
                                          : "text-muted-foreground"
                                      }
                                      key={`${row.label}-${valueIndex}`}
                                    >
                                      {value}
                                    </span>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WebCareLimits({
  content,
  lang,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const rules = content.rules;
  const addons = content.addons;
  const isAmharic = lang === "am";

  return (
    <section className="relative overflow-hidden border-t border-foreground/10 bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-gradient-to-bl from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <Reveal>
          <ServiceSectionHead
            eyebrow={rules.eyebrow}
            heading={rules.heading}
            intro={rules.intro}
            isAmharic={isAmharic}
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rules.items.map((item, index) => (
            <Reveal delay={Math.min(index * 0.04, 0.2)} key={item.title}>
              <div className="group relative h-full border-l-2 border-foreground/10 pl-4 transition-colors duration-300 hover:border-brand-primary">
                <span className="font-mono text-xs font-black">
                  <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <h3
                  className={`mt-1 text-base font-bold text-foreground ${
                    isAmharic ? "font-amharicHeading" : ""
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-1 text-sm leading-relaxed text-muted-foreground ${
                    isAmharic ? "font-amharicBody" : ""
                  }`}
                >
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <Reveal>
            <ServiceSectionHead
              eyebrow={addons.eyebrow}
              heading={addons.heading}
              intro={addons.intro}
              isAmharic={isAmharic}
            />
          </Reveal>

          <Reveal className="mt-8 overflow-hidden rounded-[1.75rem] border border-foreground/10">
            {addons.items.map((item) => (
              <div
                className="group flex items-center justify-between gap-4 border-t border-foreground/10 px-5 py-4 transition-colors duration-200 first:border-t-0 hover:bg-brand-primary/[0.04]"
                key={item.title}
              >
                <span
                  className={`text-sm font-medium text-foreground ${
                    isAmharic ? "font-amharicBody" : ""
                  }`}
                >
                  {item.title}
                </span>
                <span className="whitespace-nowrap bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-sm font-bold text-transparent">
                  {item.price}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
