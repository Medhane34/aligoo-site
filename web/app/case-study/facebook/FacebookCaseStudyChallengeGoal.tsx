"use client";

import { CircleAlert, Target } from "lucide-react";

import Container from "@/components/ui/Container";
import type {
  FacebookAdCaseStudyContent,
  FacebookAdCaseStudyUi,
} from "@/content/facebookAdCaseStudy";
import {
  DotPattern,
  Eyebrow,
  Paragraphs,
  Reveal,
  SplitHeading,
} from "../web/shared";

export default function FacebookCaseStudyChallengeGoal({
  challenge,
  goal,
  ui,
}: {
  challenge: FacebookAdCaseStudyContent["challenge"];
  goal: FacebookAdCaseStudyContent["goal"];
  ui: FacebookAdCaseStudyUi;
}) {
  const showChallenge = Boolean(challenge.title || challenge.body);
  const showGoal = Boolean(goal.title || goal.body);

  if (!showChallenge && !showGoal) return null;

  return (
    <section
      className="scroll-mt-32 bg-background-light py-16 text-text-light dark:bg-background-dark sm:py-24"
      id="challenge"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-10">
          {showChallenge && (
            <Reveal>
              <article className="group relative overflow-hidden rounded-[2rem] border border-brand-primary/15 bg-background-light/70 p-7 shadow-[0_26px_70px_-34px_rgba(255,89,94,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/35 dark:bg-white/[0.03] sm:p-9">
                <DotPattern />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-brand-primary/10 blur-3xl"
                />
                <div className="relative">
                  <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-lg shadow-brand-primary/30">
                    <CircleAlert aria-hidden size={22} />
                  </span>
                  <Eyebrow>{ui.sections.challengeEyebrow}</Eyebrow>
                  {challenge.title && (
                    <SplitHeading
                      className="text-2xl sm:text-3xl"
                      text={challenge.title}
                    />
                  )}
                  <Paragraphs
                    className="mt-4 space-y-3"
                    text={challenge.body}
                  />
                </div>
              </article>
            </Reveal>
          )}

          {showGoal && (
            <Reveal delay={0.1}>
              <article
                className="group relative scroll-mt-32 overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.09] via-background-light/70 to-brand-gradient-to/[0.12] p-7 shadow-[0_30px_80px_-30px_rgba(255,89,94,0.4)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 dark:from-brand-primary/[0.14] dark:via-background-dark/90 dark:to-brand-gradient-to/[0.12] sm:p-9 lg:mt-16"
                id="goal"
              >
                <DotPattern />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-20 -right-20 size-56 rounded-full bg-brand-gradient-to/20 blur-3xl"
                />
                <div className="relative">
                  <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-lg shadow-brand-primary/30">
                    <Target aria-hidden size={22} />
                  </span>
                  <Eyebrow>{ui.sections.goalEyebrow}</Eyebrow>
                  {goal.title && (
                    <SplitHeading
                      className="text-2xl sm:text-3xl"
                      text={goal.title}
                    />
                  )}
                  <Paragraphs className="mt-4 space-y-3" text={goal.body} />
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
