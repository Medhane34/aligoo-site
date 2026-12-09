"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import ButtonAtom from "@/components/atoms/ButtonAtom";
import HeadingAtom from "@/components/atoms/HeadingAtom";
import type { Lang, WebCareContent } from "@/content/webCare";

import { AccentHeading, Reveal, SectionHead } from "./shared";

export default function WebCareClosing({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const team = content.team;
  const guarantee = content.guarantee;
  const faq = content.faq;
  const finalCta = content.finalCta;

  return (
    <>
      <section className="bg-background-light py-16 dark:bg-background-dark md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <SectionHead
                eyebrow={team.eyebrow}
                heading={team.heading}
                intro={team.intro}
              />
              <p className="mt-6 text-sm font-semibold text-text-light dark:text-text-dark">
                {team.line}
              </p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-3">
              {team.members.map((member, index) => (
                <Reveal delay={index * 0.06} key={member.role}>
                  <div className="h-full rounded-2xl border border-neutral-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-orange-500 text-sm font-black text-white">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
                      {member.role}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {member.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-6">
            <p className="text-[11px] uppercase tracking-wider text-neutral-400">
              {team.placeholder}
            </p>
          </Reveal>

          <Reveal className="mt-14">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03] md:p-8">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
                <span aria-hidden className="h-px w-6 bg-brand-primary/60" />
                {guarantee.eyebrow}
              </p>
              <AccentHeading heading={guarantee.heading} size="sm" />
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {guarantee.intro}
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {guarantee.items.map((item) => (
                  <li
                    className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300"
                    key={item}
                  >
                    <span className="mt-0.5 text-emerald-500">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-white py-16 dark:border-white/10 dark:bg-white/[0.02] md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <SectionHead
                eyebrow={faq.eyebrow}
                heading={faq.heading}
                intro={faq.intro}
              />
              <Link className="mt-6 inline-block" href={`/${lang}/contact`}>
                <ButtonAtom size="md" variant="outline">
                  {faq.cta}
                </ButtonAtom>
              </Link>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 dark:divide-white/10 dark:border-white/10">
                {faq.items.map((item) => (
                  <details className="group" key={item.question}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-text-light transition-colors hover:bg-neutral-50 dark:text-text-dark dark:hover:bg-white/5">
                      {item.question}
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="px-5 pb-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-primary py-16 text-white md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.22),transparent_55%)]"
        />
        <Reveal className="container relative mx-auto px-4 text-center">
          <HeadingAtom
            align="center"
            className="mx-auto max-w-3xl text-white"
            size="md"
            title={finalCta.heading}
            variant="default"
          />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            {finalCta.body}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              className="w-full sm:w-auto"
              href={`/${lang}/contact?plan=professional`}
            >
              <ButtonAtom fullWidth size="lg" variant="secondary">
                {finalCta.primary}
              </ButtonAtom>
            </Link>
            <Link className="w-full sm:w-auto" href={`/${lang}/contact`}>
              <ButtonAtom fullWidth size="lg" variant="ghost">
                <span className="text-white">{finalCta.secondary}</span>
              </ButtonAtom>
            </Link>
          </div>
          <p className="mt-5 text-xs text-white/80">{finalCta.note}</p>
        </Reveal>
      </section>
    </>
  );
}
