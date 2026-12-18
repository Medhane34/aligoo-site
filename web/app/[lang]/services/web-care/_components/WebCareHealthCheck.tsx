"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import ButtonAtom from "@/components/atoms/ButtonAtom";
import type { Lang, WebCareContent } from "@/content/webCare";

import { Reveal, ServiceSectionHead } from "./shared";

export default function WebCareHealthCheck({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.healthCheck;
  const isAmharic = lang === "am";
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
    <section className="relative overflow-hidden border-t border-foreground/10 bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/12 via-brand-primary/8 to-brand-gradient-to/12 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <ServiceSectionHead
              eyebrow={copy.eyebrow}
              heading={copy.heading}
              intro={copy.intro}
              isAmharic={isAmharic}
            />
            <p className="mt-6 max-w-md text-xs text-muted-foreground">
              {copy.disclaimer}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.07] via-background-light/80 to-brand-gradient-to/[0.07] p-5 shadow-[0_26px_65px_-30px_rgba(255,89,94,0.4)] dark:via-background-dark/90 sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent"
              />

              <div className="relative mb-6 flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {copy.progressLabel} {answered}/{copy.questions.length}
                </span>
                <div className="h-1.5 w-32 overflow-hidden rounded-full bg-foreground/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to transition-all duration-300"
                    style={{
                      width: `${(answered / copy.questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="relative space-y-5">
                {copy.questions.map((question, questionIndex) => (
                  <fieldset key={question.question}>
                    <legend
                      className={`mb-2 text-sm font-semibold text-foreground ${
                        isAmharic ? "font-amharicHeading" : ""
                      }`}
                    >
                      {questionIndex + 1}. {question.question}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {question.options.map((option) => {
                        const selected =
                          answers[questionIndex] === option.score;

                        return (
                          <button
                            aria-pressed={selected}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                              selected
                                ? "border-transparent bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_8px_20px_-8px_rgba(255,89,94,0.8)]"
                                : "border-foreground/10 bg-white/60 text-muted-foreground hover:border-brand-primary/40 hover:text-brand-primary dark:bg-white/[0.03]"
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
                className={`relative mt-7 rounded-2xl border p-5 transition-colors ${
                  complete
                    ? "border-brand-primary/40 bg-brand-primary/5"
                    : "border-foreground/10 bg-white/60 dark:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {copy.resultLabel}
                    </p>
                    <p className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-3xl font-black text-transparent">
                      {complete ? score : "—"}
                      <span className="ml-1 text-sm font-semibold text-muted-foreground [-webkit-text-fill-color:currentColor]">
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
                    <p
                      className={`mt-3 text-sm font-bold text-foreground ${
                        isAmharic ? "font-amharicHeading" : ""
                      }`}
                    >
                      {band.title} · {band.range}
                    </p>
                    <p
                      className={`mt-1 text-sm leading-relaxed text-muted-foreground ${
                        isAmharic ? "font-amharicBody" : ""
                      }`}
                    >
                      {band.body}
                    </p>
                    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <Link
                        className="w-full sm:w-auto"
                        href={`/${lang}/contact?topic=site-health`}
                      >
                        <ButtonAtom fullWidth size="sm" variant="primary">
                          {copy.resultCta}
                        </ButtonAtom>
                      </Link>
                      <button
                        className="text-xs font-semibold text-muted-foreground underline-offset-4 hover:underline"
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
