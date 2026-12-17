"use client";
import React, { useState } from "react";
import NextImage from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { WorkTestimonial } from "@/lib/works";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function Stars({ rating }: { rating?: number }) {
  const value = Math.max(1, Math.min(5, Math.round(rating ?? 5)));

  return (
    <span
      aria-label={`${value} out of 5 stars`}
      className="flex items-center gap-0.5"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`size-4 ${
            index < value
              ? "fill-brand-primary text-brand-primary"
              : "text-foreground/20"
          }`}
        />
      ))}
    </span>
  );
}

export default function ClientVoices({
  heading,
  accentText,
  testimonials = [],
}: {
  heading: string;
  accentText?: string;
  testimonials?: WorkTestimonial[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(testimonials) || testimonials.length === 0) return null;

  const safeIndex = Math.min(activeIndex, testimonials.length - 1);
  const active = testimonials[safeIndex];

  const goPrev = () =>
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  const goNext = () =>
    setActiveIndex((index) => (index + 1) % testimonials.length);

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      {/* Top divider and soft brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[46rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/20 via-brand-primary/10 to-brand-gradient-to/20 blur-3xl"
      />
      {/* Faded dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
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

        {/* No cards: client index on the left, big spotlight quote on the right */}
        <div className="mx-auto mt-8 grid max-w-5xl items-start gap-8 md:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* Desktop client switcher */}
          <div className="hidden lg:col-span-5 lg:block">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
              Choose a voice
            </p>
            <div
              aria-label="Client testimonials"
              className="mt-4 border-t border-foreground/10"
              role="tablist"
            >
              {testimonials.map((testimonial, index) => {
                const isActive = index === safeIndex;

                return (
                  <button
                    key={`${testimonial.authorName}-${index}`}
                    aria-selected={isActive}
                    className={`group relative flex w-full items-center gap-3 border-b border-foreground/10 py-3.5 pl-4 text-left transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-90"
                    }`}
                    role="tab"
                    type="button"
                    onClick={() => setActiveIndex(index)}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-brand-gradient-from to-brand-gradient-to transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-200 ${
                        isActive
                          ? "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white"
                          : "bg-foreground/[0.06] text-muted-foreground ring-1 ring-foreground/10"
                      }`}
                    >
                      {getInitials(testimonial.authorName)}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block truncate text-sm font-bold ${
                          isActive ? "text-foreground" : "text-foreground/85"
                        }`}
                      >
                        {testimonial.authorName}
                      </span>
                      {testimonial.authorRole && (
                        <span className="block truncate text-xs text-muted-foreground">
                          {testimonial.authorRole}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spotlight quote */}
          <div className="relative lg:col-span-7" aria-live="polite">
            {/* Soft radial glow behind the quote */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 -top-10 size-48 rounded-full bg-brand-primary/15 blur-3xl"
            />

            <Quote
              aria-hidden="true"
              className="relative size-10 fill-brand-primary/20 text-brand-primary md:size-12"
            />

            <blockquote
              key={safeIndex}
              className="relative mt-5 text-xl font-medium leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed md:text-[1.7rem] md:leading-[1.5]"
            >
              “{active.quote}”
            </blockquote>

            <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-5">
              <div className="flex items-center gap-3">
                {active.imageUrl ? (
                  <NextImage
                    alt={active.authorName}
                    className="size-11 shrink-0 rounded-full object-cover ring-2 ring-brand-primary/30"
                    height={44}
                    src={active.imageUrl}
                    width={44}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-sm font-bold text-white"
                  >
                    {getInitials(active.authorName)}
                  </span>
                )}
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-foreground">
                    {active.authorName}
                  </div>
                  {active.authorRole && (
                    <div className="truncate text-xs text-muted-foreground">
                      {active.authorRole}
                    </div>
                  )}
                </div>
              </div>

              <Stars rating={active.rating} />
            </div>

            {/* Controls */}
            <div className="relative mt-6 flex items-center gap-3">
              <button
                aria-label="Previous testimonial"
                className="flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-all duration-300 hover:border-brand-primary/50 hover:bg-brand-primary/[0.08] hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-95"
                type="button"
                onClick={goPrev}
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                aria-label="Next testimonial"
                className="flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-all duration-300 hover:border-brand-primary/50 hover:bg-brand-primary/[0.08] hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary active:scale-95"
                type="button"
                onClick={goNext}
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
              <span className="ml-2 font-mono text-xs tracking-[0.2em] text-muted-foreground">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
