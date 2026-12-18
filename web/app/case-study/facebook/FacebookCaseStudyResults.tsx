"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { TrendingUp } from "lucide-react";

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

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  const match = value.match(/^(\D*)([\d.,]+)(.*)$/);
  const numericToken = match?.[2] ?? "";
  const numeric = parseFloat(numericToken.replace(/,/g, ""));
  const prefix = match?.[1] ?? "";
  const suffix = match?.[3] ?? "";
  const decimals = numericToken.includes(".")
    ? numericToken.split(".")[1]?.length ?? 0
    : 0;
  const hasComma = numericToken.includes(",");

  useEffect(() => {
    if (!inView || reduce || Number.isNaN(numeric)) return;

    let frame = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numeric * eased;
      const formatted = hasComma
        ? current.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
        : current.toFixed(decimals);

      setDisplay(`${prefix}${formatted}${suffix}`);

      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, numeric, prefix, suffix, decimals, hasComma]);

  if (Number.isNaN(numeric)) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref}>{reduce || !inView ? value : display}</span>
  );
}

export default function FacebookCaseStudyResults({
  results,
  ui,
}: {
  results: FacebookAdCaseStudyContent["results"];
  ui: FacebookAdCaseStudyUi;
}) {
  if (!results.heading && !results.body && results.stats.length === 0) {
    return null;
  }

  return (
    <section className="scroll-mt-32 py-8 sm:py-12" id="results">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.08] via-background-light/70 to-brand-gradient-to/[0.12] p-7 shadow-[0_30px_80px_-30px_rgba(255,89,94,0.35)] sm:p-10 lg:p-14 dark:from-brand-primary/[0.14] dark:via-background-dark/90 md:rounded-[2.5rem]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand-gradient-to/20 blur-3xl"
          />
          <DotPattern />

          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:items-center">
            <Reveal>
              <Eyebrow>{ui.sections.resultsEyebrow}</Eyebrow>
              {results.heading && (
                <SplitHeading
                  className="text-3xl sm:text-4xl"
                  text={results.heading}
                />
              )}
              <Paragraphs className="mt-4 space-y-3" text={results.body} />
            </Reveal>

            {results.stats.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {results.stats.map((stat, index) => (
                  <Reveal delay={index * 0.08} key={`${stat.label}-${index}`}>
                    <motion.div
                      className="group relative overflow-hidden rounded-2xl border border-brand-primary/15 bg-background-light/70 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_16px_40px_-22px_rgba(255,89,94,0.55)] sm:p-5 dark:bg-white/[0.04]"
                      whileHover={{ scale: 1.01 }}
                    >
                      <div
                        aria-hidden
                        className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/60 to-transparent"
                      />
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-4xl font-black leading-none tracking-tight text-transparent sm:text-5xl">
                            <Counter value={stat.value} />
                          </p>
                          <p className="mt-2 text-sm font-bold text-foreground sm:text-base">
                            {stat.label}
                          </p>
                          {stat.description && (
                            <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                              {stat.description}
                            </p>
                          )}
                        </div>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-gradient-from group-hover:to-brand-gradient-to group-hover:text-white">
                          <TrendingUp aria-hidden size={15} />
                        </span>
                      </div>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
