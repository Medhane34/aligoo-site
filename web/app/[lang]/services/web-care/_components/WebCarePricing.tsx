"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

import ButtonAtom from "@/components/atoms/ButtonAtom";
import type { Lang, WebCareContent } from "@/content/webCare";

import { DraftBadge, Reveal, SectionHead } from "./shared";

const format = (value: number) => new Intl.NumberFormat("en-US").format(value);

export default function WebCarePricing({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.pricing;
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <section
      className="scroll-mt-24 bg-background-light py-16 dark:bg-background-dark md:py-24"
      id="pricing"
    >
      <div className="container mx-auto px-4">
        <Reveal>
          <SectionHead
            align="center"
            eyebrow={copy.eyebrow}
            heading={copy.heading}
            intro={copy.intro}
          />
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1 dark:border-white/10 dark:bg-white/5">
            {(["monthly", "annual"] as const).map((option) => (
              <button
                aria-pressed={billing === option}
                className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                  billing === option
                    ? "bg-brand-primary text-white"
                    : "text-neutral-600 hover:text-text-light dark:text-neutral-300 dark:hover:text-white"
                }`}
                key={option}
                onClick={() => setBilling(option)}
                type="button"
              >
                {option === "monthly" ? copy.monthlyLabel : copy.annualLabel}
              </button>
            ))}
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {copy.annualNote}
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {copy.plans.map((plan, index) => {
            const price = billing === "monthly" ? plan.monthly : plan.annual;
            const suffix =
              billing === "monthly" ? copy.monthlyLabel : copy.annualLabel;

            return (
              <Reveal className="h-full" delay={index * 0.07} key={plan.key}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl border bg-white p-6 dark:bg-white/[0.03] ${
                    plan.featured
                      ? "border-brand-primary shadow-xl shadow-brand-primary/15"
                      : "border-neutral-200 dark:border-white/10"
                  }`}
                >
                  {plan.featured ? (
                    <div className="pointer-events-none absolute inset-x-0 -top-3.5 flex justify-center">
                      <span className="whitespace-nowrap rounded-full bg-brand-primary px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-primary/30 ring-4 ring-background-light dark:ring-background-dark">
                        {copy.featuredLabel}
                      </span>
                    </div>
                  ) : null}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-black leading-snug text-text-light dark:text-text-dark">
                        {plan.name}
                      </h3>
                      <p
                        className={`text-sm text-neutral-500 dark:text-neutral-400 ${
                          lang === "am" ? "font-amharicBody" : ""
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </div>
                    <DraftBadge label={copy.draftLabel} />
                  </div>

                  <div className="mt-6">
                    <div className="flex items-end gap-2">
                      <motion.span
                        className="text-4xl font-black tracking-tight text-text-light dark:text-text-dark"
                        key={`${plan.key}-${billing}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {format(price)}
                      </motion.span>
                      <span className="pb-1.5 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                        ETB / {suffix}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                      {plan.perDay}
                    </p>
                  </div>

                  <p className="mt-5 text-sm font-semibold leading-snug text-text-light dark:text-text-dark">
                    {plan.promise}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    {plan.bestFor}
                  </p>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-neutral-100 pt-6 dark:border-white/10">
                    {plan.features.map((feature) => (
                      <li
                        className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300"
                        key={feature}
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                          strokeWidth={3}
                        />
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
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-6">
          <div className="rounded-2xl border border-amber-500/30 bg-amber-50 p-5 dark:bg-amber-500/10">
            <div className="flex flex-wrap items-center gap-3">
              <DraftBadge label={copy.draftLabel} />
              <p className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                {copy.draftNote}
              </p>
            </div>
            <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
              {copy.billingNote} {copy.onboardingNote}
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <SectionHead
            eyebrow={copy.eyebrow}
            heading={copy.compareHeading}
            intro={copy.compareNote}
          />

          <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10">
            <div className="hidden grid-cols-4 gap-4 bg-neutral-100 px-5 py-4 text-sm font-bold text-text-light dark:bg-white/10 dark:text-text-dark md:grid">
              <span />
              {copy.columnTitles.map((title) => (
                <span key={title}>{title}</span>
              ))}
            </div>

            {copy.comparison.map((group) => (
              <details
                className="group border-t border-neutral-200 first:border-t-0 dark:border-white/10"
                key={group.group}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-white px-5 py-4 font-bold text-text-light transition-colors hover:bg-neutral-50 dark:bg-transparent dark:text-text-dark dark:hover:bg-white/5">
                  {group.group}
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                </summary>

                <div className="bg-white dark:bg-transparent">
                  {group.rows.map((row) => (
                    <div
                      className="grid gap-1 border-t border-neutral-100 px-5 py-3 text-sm dark:border-white/5 md:grid-cols-4 md:gap-4"
                      key={row.label}
                    >
                      <span className="font-medium text-neutral-600 dark:text-neutral-300">
                        {row.label}
                      </span>
                      {row.values.map((value, valueIndex) => (
                        <span
                          className={
                            valueIndex === 1
                              ? "font-semibold text-text-light dark:text-text-dark"
                              : "text-neutral-600 dark:text-neutral-300"
                          }
                          key={`${row.label}-${valueIndex}`}
                        >
                          <span className="mr-1 text-[10px] uppercase tracking-wider text-neutral-400 md:hidden">
                            {copy.columnTitles[valueIndex]}
                          </span>
                          {value}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WebCareLimits({
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const rules = content.rules;
  const addons = content.addons;

  return (
    <section className="border-y border-neutral-200 bg-white py-16 dark:border-white/10 dark:bg-white/[0.02] md:py-24">
      <div className="container mx-auto px-4">
        <Reveal>
          <SectionHead
            eyebrow={rules.eyebrow}
            heading={rules.heading}
            intro={rules.intro}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rules.items.map((item, index) => (
            <Reveal delay={index * 0.04} key={item.title}>
              <div className="h-full rounded-2xl border border-neutral-200 bg-background-light p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <SectionHead
            eyebrow={addons.eyebrow}
            heading={addons.heading}
            intro={addons.intro}
          />

          <div className="mt-8 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 dark:divide-white/10 dark:border-white/10">
            {addons.items.map((item) => (
              <div
                className="flex items-center justify-between gap-4 px-5 py-4"
                key={item.title}
              >
                <span className="text-sm font-medium text-text-light dark:text-text-dark">
                  {item.title}
                </span>
                <span className="whitespace-nowrap text-sm font-bold text-brand-primary">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
            {addons.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
