"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import ButtonAtom from "@/components/atoms/ButtonAtom";
import type { Lang, WebCareContent } from "@/content/webCare";

import { Reveal, SectionHead } from "./shared";

export default function WebCareHealthCheck({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.healthCheck;
  const [answers, setAnswers] = useState<(number | null)[]>(
    copy.questions.map(() => null),
  );

  const answered = answers.filter((answer) => answer !== null).length;
  const complete = answered === copy.questions.length;

  const score = useMemo(() => {
    const max = copy.questions.reduce(
      (total, question) =>
        total + Math.max(...question.options.map((option) => option.score)),
      0,
    );
    const earned = answers.reduce<number>(
      (total, answer) => total + (answer ?? 0),
      0,
    );
    return max === 0 ? 0 : Math.round((earned / max) * 100);
  }, [answers, copy.questions]);

  const band = useMemo(() => {
    if (score <= 39) return copy.bands[0];
    if (score <= 69) return copy.bands[1];
    return copy.bands[2];
  }, [copy.bands, score]);

  const reset = () => setAnswers(copy.questions.map(() => null));

  return (
    <section className="border-y border-neutral-200 bg-white py-16 dark:border-white/10 dark:bg-white/[0.02] md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <SectionHead
              eyebrow={copy.eyebrow}
              heading={copy.heading}
              intro={copy.intro}
            />
            <p className="mt-6 max-w-md text-xs text-neutral-500 dark:text-neutral-400">
              {copy.disclaimer}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-neutral-200 bg-background-light p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {copy.progressLabel} {answered}/{copy.questions.length}
                </span>
                <div className="h-1.5 w-32 overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-brand-primary transition-all duration-300"
                    style={{
                      width: `${(answered / copy.questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-5">
                {copy.questions.map((question, questionIndex) => (
                  <fieldset key={question.question}>
                    <legend className="mb-2 text-sm font-semibold text-text-light dark:text-text-dark">
                      {questionIndex + 1}. {question.question}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {question.options.map((option) => {
                        const selected =
                          answers[questionIndex] === option.score;

                        return (
                          <button
                            aria-pressed={selected}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              selected
                                ? "border-brand-primary bg-brand-primary text-white"
                                : "border-neutral-200 bg-white text-neutral-600 hover:border-brand-primary/50 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300"
                            }`}
                            key={option.label}
                            onClick={() =>
                              setAnswers((current) => {
                                const next = [...current];
                                next[questionIndex] = option.score;
                                return next;
                              })
                            }
                            type="button"
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>

              <div
                aria-live="polite"
                className={`mt-7 rounded-2xl border p-5 transition-colors ${
                  complete
                    ? "border-brand-primary/40 bg-brand-primary/5"
                    : "border-neutral-200 bg-white dark:border-white/10 dark:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {copy.resultLabel}
                    </p>
                    <p className="text-3xl font-black text-text-light dark:text-text-dark">
                      {complete ? score : "—"}
                      <span className="ml-1 text-sm font-semibold text-neutral-400">
                        / 100
                      </span>
                    </p>
                  </div>
                  {complete ? (
                    <span className="max-w-[55%] text-right text-xs font-bold text-brand-primary">
                      {band.plan}
                    </span>
                  ) : null}
                </div>

                {complete ? (
                  <>
                    <p className="mt-3 text-sm font-bold text-text-light dark:text-text-dark">
                      {band.title} · {band.range}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {band.body}
                    </p>
                    <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                      <Link
                        className="w-full sm:w-auto"
                        href={`/${lang}/contact?topic=site-health`}
                      >
                        <ButtonAtom fullWidth size="sm" variant="primary">
                          {copy.resultCta}
                        </ButtonAtom>
                      </Link>
                      <button
                        className="text-xs font-semibold text-neutral-500 underline-offset-4 hover:underline dark:text-neutral-400"
                        onClick={reset}
                        type="button"
                      >
                        {copy.restart}
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
