"use client";

import Image from "next/image";

import Container from "@/components/ui/Container";
import type {
  FacebookAdCaseStudyData,
  FacebookAdCaseStudyUi,
} from "@/content/facebookAdCaseStudy";
import {
  DotPattern,
  Eyebrow,
  Paragraphs,
  Reveal,
  SplitHeading,
} from "../web/shared";

export default function FacebookCaseStudyOverview({
  data,
  ui,
}: {
  data: FacebookAdCaseStudyData;
  ui: FacebookAdCaseStudyUi;
}) {
  const { overview } = data.content;

  if (!overview.title && !overview.description && !overview.imageUrl) {
    return null;
  }

  return (
    <section
      className="scroll-mt-32 bg-background-light py-16 text-text-light dark:bg-background-dark sm:py-24"
      id="overview"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{ui.sections.overviewEyebrow}</Eyebrow>
            <SplitHeading
              className="text-3xl sm:text-4xl lg:text-[2.75rem]"
              text={overview.title}
            />
            <Paragraphs className="mt-5 space-y-4" text={overview.description} />

            {data.content.services.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {data.content.services.map((service) => (
                  <span
                    className="rounded-full border border-brand-primary/20 bg-brand-primary/[0.06] px-3 py-1.5 text-xs font-semibold text-brand-primary"
                    key={service}
                  >
                    {service}
                  </span>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal className="relative" delay={0.1}>
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-brand-gradient-from/25 via-brand-primary/10 to-brand-gradient-to/25 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.08] via-background-light/80 to-brand-gradient-to/[0.1] p-2.5 dark:via-background-dark/90">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-neutral-950/5 dark:bg-white/[0.04]">
                {overview.imageUrl ? (
                  <Image
                    alt={overview.imageAlt || overview.title}
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    src={overview.imageUrl}
                  />
                ) : (
                  <div className="relative flex h-full flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-brand-primary/15 via-background-light to-brand-gradient-to/15 p-8 text-center dark:via-background-dark">
                    <DotPattern />
                    <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-xl font-black text-white shadow-lg shadow-brand-primary/30">
                      {(data.content.clientName || data.content.title || "A")
                        .charAt(0)
                        .toUpperCase()}
                    </span>
                    <p className="relative text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                      {ui.previewFallback}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {(data.content.clientName || data.content.industry) && (
              <div className="absolute -bottom-4 left-5 inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-background-light px-4 py-2 text-xs font-bold text-foreground shadow-lg shadow-brand-primary/10 dark:bg-neutral-900">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                />
                {[data.content.clientName, data.content.industry]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
