import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import type { WorksClosingCtaData } from "@/lib/worksFallbacks";
import { localizeStrategyHref } from "@/lib/link";

export default function WorksCtaBand({
  badge,
  heading,
  subheading,
  primaryButtonText,
  primaryButtonUrl,
  secondaryButtonText,
  secondaryButtonUrl,
  note,
  lang = "en",
}: WorksClosingCtaData & { lang?: "en" | "am" }) {
  const primaryHref = localizeStrategyHref(primaryButtonUrl, lang);
  const secondaryHref = localizeStrategyHref(secondaryButtonUrl, lang);
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to text-white">
      {/* Decorative rings */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border border-white/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-16 size-72 rounded-full border border-white/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/3 size-48 rounded-full bg-white/10 blur-2xl"
      />
      {/* Faded dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_75%)]"
      />

      <div className="relative container mx-auto flex flex-col items-center gap-8 px-4 py-14 text-center md:flex-row md:items-center md:justify-between md:gap-12 md:py-20 md:text-left">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white ring-1 ring-white/25">
            <Sparkles aria-hidden="true" className="size-3.5" />
            {badge}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-3 text-base leading-relaxed text-white/85">
              {subheading}
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-center gap-3 md:items-end">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Link
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-gradient-from shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-gradient-from"
              href={primaryHref}
            >
              {primaryButtonText}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            {secondaryButtonText && (
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                href={secondaryHref}
              >
                {secondaryButtonText}
              </Link>
            )}
          </div>
          {note && <p className="text-xs text-white/75">{note}</p>}
        </div>
      </div>
    </section>
  );
}
