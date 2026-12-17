import React from "react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { WorksProcessData } from "@/lib/worksFallbacks";

export default function WorkProcess({
  heading,
  accentText,
  steps,
}: WorksProcessData) {
  if (!steps || steps.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[52rem] max-w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/[0.07] blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="text-center">
          <SectionHeading className="text-heading uppercase">
            {heading}
          </SectionHeading>
          {accentText && (
            <div className="text-heading pb-2 sm:pb-4">
              <AccentText className="normal-case">{accentText}</AccentText>
            </div>
          )}
        </div>

        <div className="relative mt-10 md:mt-16">
          {/* Desktop timeline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden h-[2px] bg-gradient-to-r from-brand-gradient-from via-brand-primary/60 to-brand-gradient-to md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-4 hidden h-8 bg-gradient-to-r from-brand-gradient-from/30 to-brand-gradient-to/30 blur-xl md:block"
          />

          <ol className="grid gap-8 md:grid-cols-4 md:gap-5">
            {steps.map((step, index) => (
              <li
                key={`${step.title}-${index}`}
                className="group relative flex gap-4 md:flex-col md:items-center md:text-center"
              >
                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-7 top-14 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-brand-primary/40 to-transparent md:hidden"
                  />
                )}

                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-lg font-extrabold text-white shadow-[0_10px_25px_-6px_rgba(255,89,94,0.6)] ring-4 ring-background-light transition-transform duration-300 group-hover:scale-110 dark:ring-background-dark">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="md:pt-2">
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
