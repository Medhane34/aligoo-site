"use client";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import NextImage from "next/image";
import { ArrowUpRight, Lock, Sparkles } from "lucide-react";

import { Paragraph } from "@/components/ui/typography";
import type { FeaturedStat } from "@/lib/works";

export interface FeaturedCaseStudyProps {
  title?: string;
  accentText?: string;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  slug?: string;
  clientName?: string;
  serviceName?: string;
  stats?: FeaturedStat[];
  lang?: "en" | "am";
}

export default function FeaturedCaseStudy({
  title,
  accentText,
  excerpt,
  imageUrl,
  imageAlt,
  slug,
  clientName,
  serviceName,
  stats = [],
  lang = "en",
}: FeaturedCaseStudyProps) {
  const shouldReduceMotion = useReducedMotion();
  const caseStudyHref = `/${lang}/case-study/${slug}`;
  const displayService = serviceName?.replace(/[-_]+/g, " ").trim();
  const addressBar = `aligoo-digital.agency/case-study/${slug ?? ""}`;

  const reveal = (delay = 0) => ({
    initial: { y: shouldReduceMotion ? 0 : 18 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.5,
      delay: shouldReduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
    viewport: { once: true },
    whileInView: { y: 0 },
  });

  return (
    <section className="relative z-10 px-4 py-16 text-text-light dark:text-text-dark md:py-24">
      <div className="container mx-auto">
        <motion.div className="relative" {...reveal()}>
          {/* Outer brand glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-r from-brand-gradient-from/25 via-brand-primary/10 to-brand-gradient-to/25 blur-3xl"
          />

          {/* Showcase panel */}
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.09] via-background-light/70 to-brand-gradient-to/[0.12] p-5 shadow-[0_30px_80px_-30px_rgba(255,89,94,0.4)] backdrop-blur-sm sm:p-8 lg:p-12 dark:from-brand-primary/[0.14] dark:via-background-dark/90 dark:to-brand-gradient-to/[0.12] md:rounded-[2.5rem]">
            {/* Top gradient hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent"
            />
            {/* Soft glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand-gradient-to/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-brand-gradient-from/20 blur-3xl"
            />
            {/* Faded dot pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_75%)]"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              {/* Left: browser-frame visual */}
              <motion.div {...reveal(0.1)}>
                <Link
                  aria-label={`Read the ${title ?? "featured"} case study`}
                  className="group relative block"
                  href={caseStudyHref}
                >
                  {/* Image glow */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-[1.8rem] bg-gradient-to-br from-brand-gradient-from/50 to-brand-gradient-to/40 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl md:rounded-3xl">
                    {/* Browser chrome */}
                    <div className="flex items-center gap-2 border-b border-white/10 bg-neutral-950/95 px-4 py-3">
                      <span aria-hidden="true" className="flex gap-1.5">
                        <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                        <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                        <span className="size-2.5 rounded-full bg-[#28C840]" />
                      </span>
                      <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] text-gray-300">
                        <Lock
                          aria-hidden="true"
                          className="size-3 shrink-0 text-brand-primary"
                        />
                        <span className="truncate">{addressBar}</span>
                      </span>
                    </div>

                    {/* Screenshot */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden">
                      <NextImage
                        fill
                        alt={imageAlt || "Featured case study"}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        src={imageUrl || ""}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                      />

                      {/* Featured badge */}
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(255,89,94,0.45)]">
                        <Sparkles aria-hidden="true" className="size-3.5" />
                        Featured
                      </span>

                      {/* Hover arrow */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-white text-neutral-900 shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-brand-gradient-from group-hover:to-brand-gradient-to group-hover:text-white md:size-12"
                      >
                        <ArrowUpRight className="size-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* Right: copy and actions */}
              <div>
                <motion.div
                  className="flex flex-wrap items-center gap-2.5"
                  {...reveal(0.15)}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-primary/[0.08] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                    />
                    <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                      {accentText?.trim() || "Our Recent Featured Project"}
                    </span>
                  </span>

                  {clientName && (
                    <span className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                      {clientName}
                    </span>
                  )}
                  {displayService && (
                    <span className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                      {displayService}
                    </span>
                  )}
                </motion.div>

                <motion.h2
                  className="mt-5 text-heading font-bold leading-tight text-foreground md:text-4xl"
                  {...reveal(0.2)}
                >
                  {title}
                </motion.h2>

                <motion.div className="mt-4" {...reveal(0.25)}>
                  <Paragraph className="text-body leading-relaxed">
                    {excerpt || "No excerpt available."}
                  </Paragraph>
                </motion.div>

                {stats.length > 0 && (
                  <motion.dl
                    className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3"
                    {...reveal(0.3)}
                  >
                    {stats.map((stat, index) => (
                      <div
                        key={`${stat.label}-${index}`}
                        className="relative overflow-hidden rounded-2xl border border-brand-primary/20 bg-background-light/60 p-3 backdrop-blur-sm sm:p-4 dark:bg-white/[0.04]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/60 to-transparent"
                        />
                        <dt className="sr-only">{stat.label}</dt>
                        <dd className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-xl font-extrabold leading-none text-transparent sm:text-2xl">
                          {stat.value}
                        </dd>
                        <dd className="mt-2 text-[11px] font-medium uppercase leading-snug tracking-wide text-muted-foreground">
                          {stat.label}
                        </dd>
                      </div>
                    ))}
                  </motion.dl>
                )}

                <motion.div
                  className="mt-8 flex flex-wrap items-center gap-3"
                  {...reveal(0.35)}
                >
                  <Link
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(255,89,94,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-8px_rgba(255,89,94,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
                    href={caseStudyHref}
                  >
                    Read Case Study
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                  <Link
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-brand-primary/40 hover:bg-brand-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    href="#our-work-section"
                  >
                    Explore all work
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
