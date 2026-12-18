"use client";

import Image from "next/image";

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

export default function FacebookCaseStudyStrategy({
  strategy,
  ui,
}: {
  strategy: FacebookAdCaseStudyContent["strategy"];
  ui: FacebookAdCaseStudyUi;
}) {
  if (!strategy.heading && !strategy.intro && strategy.blocks.length === 0) {
    return null;
  }

  return (
    <section
      className="scroll-mt-32 bg-background-light py-16 text-text-light dark:bg-background-dark sm:py-24"
      id="strategy"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>{ui.sections.strategyEyebrow}</Eyebrow>
          </div>
          {strategy.heading && (
            <SplitHeading
              align="center"
              className="text-3xl sm:text-4xl lg:text-[2.75rem]"
              text={strategy.heading}
            />
          )}
          {strategy.intro && (
            <Paragraphs
              className="mx-auto mt-5 max-w-2xl space-y-3"
              text={strategy.intro}
            />
          )}
        </Reveal>

        <div className="mt-14 space-y-16 lg:space-y-24">
          {strategy.blocks.map((block, index) => {
            const reversed = index % 2 === 1;

            return (
              <div
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
                key={`${block.heading}-${index}`}
              >
                <Reveal
                  className={reversed ? "lg:order-2" : ""}
                  delay={0.05}
                >
                  <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-4xl font-black leading-none text-transparent sm:text-5xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-2xl font-black leading-tight tracking-tight text-foreground sm:text-3xl">
                    {block.heading}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-4 block h-1 w-14 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                  />
                  <Paragraphs className="mt-4 space-y-3" text={block.body} />
                </Reveal>

                <Reveal
                  className={`relative ${reversed ? "lg:order-1" : ""}`}
                  delay={0.1}
                >
                  <div
                    aria-hidden
                    className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-brand-gradient-from/25 to-brand-gradient-to/25 blur-2xl"
                  />
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.08] via-background-light to-brand-gradient-to/[0.1] p-2 shadow-[0_26px_70px_-30px_rgba(255,89,94,0.45)] dark:via-background-dark">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.15rem] bg-gradient-to-br from-brand-primary/15 to-brand-gradient-to/15">
                      {block.imageUrl ? (
                        <Image
                          alt={block.imageAlt || block.heading}
                          className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                          fill
                          sizes="(max-width: 1024px) 100vw, 560px"
                          src={block.imageUrl}
                        />
                      ) : (
                        <div className="relative flex h-full flex-col items-center justify-center gap-2 p-8 text-center">
                          <DotPattern />
                          <span className="relative flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-sm font-black text-white shadow-lg shadow-brand-primary/30">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="relative text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                            {ui.previewFallback}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
