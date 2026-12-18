"use client";

import { Check } from "lucide-react";

import FaqSection from "@/components/service-sections/FaqSection";
import WorksCtaBand from "@/components/work-section/WorksCtaBand";
import type { Lang, WebCareContent } from "@/content/webCare";

import { Reveal, ServiceSectionHead } from "./shared";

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
  const isAmharic = lang === "am";

  return (
    <>
      {/* Team */}
      <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-20 size-72 rounded-full bg-gradient-to-tr from-brand-gradient-from/15 to-brand-gradient-to/10 blur-3xl"
        />

        <div className="relative container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <ServiceSectionHead
                eyebrow={team.eyebrow}
                heading={team.heading}
                intro={team.intro}
                isAmharic={isAmharic}
              />
              <p
                className={`mt-6 border-l-4 border-brand-primary pl-4 text-base font-semibold text-foreground ${
                  isAmharic ? "font-amharicBody" : ""
                }`}
              >
                {team.line}
              </p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-3">
              {team.members.map((member, index) => (
                <Reveal delay={index * 0.06} key={member.role}>
                  <div className="group relative h-full overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-white/70 p-5 transition-colors duration-300 hover:border-brand-primary/35 dark:bg-white/[0.03]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-sm font-black text-white shadow-[0_10px_25px_-8px_rgba(255,89,94,0.7)]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h3
                      className={`text-sm font-bold text-foreground ${
                        isAmharic ? "font-amharicHeading" : ""
                      }`}
                    >
                      {member.role}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed text-muted-foreground ${
                        isAmharic ? "font-amharicBody" : ""
                      }`}
                    >
                      {member.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="relative overflow-hidden border-t border-foreground/10 bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
        <div className="relative container mx-auto px-4">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.07] via-background-light/80 to-brand-gradient-to/[0.07] p-6 shadow-[0_26px_65px_-30px_rgba(255,89,94,0.4)] dark:via-background-dark/90 md:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent"
              />
              <ServiceSectionHead
                eyebrow={guarantee.eyebrow}
                heading={guarantee.heading}
                intro={guarantee.intro}
                isAmharic={isAmharic}
              />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {guarantee.items.map((item) => (
                  <li
                    className={`flex items-start gap-2.5 text-sm text-foreground/80 ${
                      isAmharic ? "font-amharicBody" : ""
                    }`}
                    key={item}
                  >
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white">
                      <Check
                        aria-hidden="true"
                        className="size-2.5"
                        strokeWidth={3}
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ — shared service FAQ section */}
      <FaqSection
        ctaHref={`/${lang}/contact`}
        ctaText={faq.cta}
        eyebrow={faq.eyebrow}
        faqs={faq.items}
        heading={faq.heading}
        lang={lang}
        subheading={faq.intro}
      />

      {/* Final CTA — shared service CTA band */}
      <WorksCtaBand
        badge={isAmharic ? "እንነጋገር" : "Let's talk"}
        heading={finalCta.heading}
        lang={lang}
        note={finalCta.note}
        primaryButtonText={finalCta.primary}
        primaryButtonUrl={`/${lang}/contact?plan=professional`}
        secondaryButtonText={finalCta.secondary}
        secondaryButtonUrl={`/${lang}/contact`}
        subheading={finalCta.body}
      />
    </>
  );
}
