"use client";

import Link from "next/link";
import { ArrowUpRight, Code2, Quote, Star, Users } from "lucide-react";

import Container from "@/components/ui/Container";
import type {
  Lang,
  WebCaseStudyContent,
  WebCaseStudyData,
  WebCaseStudyUi,
} from "@/content/webCaseStudy";
import { DotPattern, Eyebrow, Reveal, SplitHeading } from "./shared";

export function WebCaseStudyTestimonial({
  testimonial,
  ui,
}: {
  testimonial?: WebCaseStudyContent["testimonial"];
  ui: WebCaseStudyUi;
}) {
  if (!testimonial?.quote || !testimonial.authorName) return null;

  const rating = Math.max(0, Math.min(5, Math.round(testimonial.rating ?? 5)));
  const label = ui.ratingLabel.replace("{rating}", String(rating));

  return (
    <section className="scroll-mt-32 py-8 sm:py-12" id="testimonial">
      <Container>
        <Reveal className="mx-auto max-w-4xl">
          <div className="rounded-[2rem] bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to p-[1.5px] shadow-[0_30px_80px_-36px_rgba(255,89,94,0.6)]">
            <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-background-light px-6 py-10 text-center dark:bg-background-dark sm:px-12 sm:py-12">
              <DotPattern />
              <div className="relative">
                <div className="mb-4 flex justify-center">
                  <Eyebrow>{ui.sections.testimonialEyebrow}</Eyebrow>
                </div>

                <div
                  aria-label={label}
                  className="mb-5 flex justify-center gap-1"
                  role="img"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      aria-hidden
                      className={
                        index < rating
                          ? "fill-brand-primary text-brand-primary"
                          : "text-foreground/15"
                      }
                      key={index}
                      size={17}
                    />
                  ))}
                </div>

                <Quote
                  aria-hidden
                  className="mx-auto mb-3 text-brand-primary/30"
                  size={34}
                />

                <blockquote className="text-xl font-semibold leading-relaxed tracking-tight text-foreground sm:text-2xl">
                  “{testimonial.quote}”
                </blockquote>

                <div className="mt-7 flex flex-col items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-lg font-black text-white shadow-lg shadow-brand-primary/30">
                    {testimonial.authorName.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {testimonial.authorName}
                    </p>
                    {testimonial.authorPosition && (
                      <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                        {testimonial.authorPosition}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function WebCaseStudyCredits({
  data,
  ui,
}: {
  data: WebCaseStudyData;
  ui: WebCaseStudyUi;
}) {
  const { teamMembers, techStack } = data;

  if (teamMembers.length === 0 && techStack.length === 0) return null;

  return (
    <section
      className="scroll-mt-32 bg-background-light py-16 text-text-light dark:bg-background-dark sm:py-24"
      id="team"
    >
      <Container>
        <Reveal>
          <Eyebrow>{ui.sections.teamEyebrow}</Eyebrow>
        </Reveal>

        <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {teamMembers.length > 0 && (
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-lg shadow-brand-primary/25">
                  <Users aria-hidden size={18} />
                </span>
                <h2 className="text-2xl font-black tracking-tight text-foreground">
                  {ui.sections.teamHeading}
                </h2>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {teamMembers.map((member, index) => (
                  <div
                    className="group flex items-center gap-3 rounded-2xl border border-brand-primary/15 bg-background-light/70 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_16px_40px_-24px_rgba(255,89,94,0.5)] dark:bg-white/[0.04]"
                    key={`${member.name}-${index}`}
                  >
                    {member.image ? (
                      <span className="relative size-11 shrink-0 overflow-hidden rounded-full border border-brand-primary/20">
                        <img
                          alt={member.name}
                          className="size-full object-cover"
                          src={member.image}
                        />
                      </span>
                    ) : (
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-sm font-black text-white">
                        {member.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-foreground">
                        {member.name}
                      </p>
                      {member.role && (
                        <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                          {member.role}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {techStack.length > 0 && (
            <Reveal delay={0.08}>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-lg shadow-brand-primary/25">
                  <Code2 aria-hidden size={18} />
                </span>
                <h2 className="text-2xl font-black tracking-tight text-foreground">
                  {ui.sections.stackHeading}
                </h2>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <span
                    className="rounded-full border border-brand-primary/20 bg-background-light/70 px-4 py-2 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-brand-primary/[0.06] hover:text-brand-primary dark:bg-white/[0.04]"
                    key={tech}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}

export function WebCaseStudyCta({
  lang,
  ui,
}: {
  lang: Lang;
  ui: WebCaseStudyUi;
}) {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-gradient-from via-brand-primary to-brand-gradient-to px-6 py-12 text-center text-white shadow-[0_34px_90px_-36px_rgba(255,89,94,0.8)] sm:px-12 sm:py-16 md:rounded-[2.5rem]">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-20 -top-24 size-64 rounded-full bg-white/15 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-20 size-64 rounded-full bg-black/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                {ui.cta.eyebrow}
              </p>
              <h2 className="mt-3 text-center text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {ui.cta.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                {ui.cta.body}
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-neutral-900 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
                  href={`/${lang}/strategy-session`}
                >
                  {ui.cta.primary}
                  <ArrowUpRight aria-hidden size={16} />
                </Link>
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  href={`/${lang}/contact`}
                >
                  {ui.cta.secondary}
                </Link>
              </div>
              <p className="mt-4 text-xs text-white/80">{ui.cta.note}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
