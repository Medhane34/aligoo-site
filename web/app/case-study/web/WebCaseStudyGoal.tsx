"use client";

import { Target } from "lucide-react";

import Container from "@/components/ui/Container";
import type { WebCaseStudyUi } from "@/content/webCaseStudy";
import type { WebCaseStudyContent } from "@/content/webCaseStudy";
import { DotPattern, Eyebrow, Paragraphs, Reveal, SplitHeading } from "./shared";

export default function WebCaseStudyGoal({
  goal,
  ui,
}: {
  goal: WebCaseStudyContent["goal"];
  ui: WebCaseStudyUi;
}) {
  if (!goal.title && !goal.body) return null;

  return (
    <section className="scroll-mt-32 py-8 sm:py-12" id="goal">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.09] via-background-light/70 to-brand-gradient-to/[0.12] p-7 shadow-[0_30px_80px_-30px_rgba(255,89,94,0.35)] backdrop-blur-sm sm:p-10 lg:p-14 dark:from-brand-primary/[0.14] dark:via-background-dark/90 dark:to-brand-gradient-to/[0.12] md:rounded-[2.5rem]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand-gradient-to/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-brand-gradient-from/20 blur-3xl"
            />
            <DotPattern />

            <div className="relative grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-lg shadow-brand-primary/30 lg:size-16">
                <Target aria-hidden size={26} />
              </div>

              <div>
                <Eyebrow>{ui.sections.goalEyebrow}</Eyebrow>
                <SplitHeading
                  className="text-2xl sm:text-3xl lg:text-4xl"
                  text={goal.title}
                />
                <Paragraphs className="mt-4 space-y-3" text={goal.body} />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
