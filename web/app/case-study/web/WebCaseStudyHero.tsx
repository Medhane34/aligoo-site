"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Globe,
  Layers,
  Lock,
  MousePointerClick,
  Sparkles,
} from "lucide-react";

import Container from "@/components/ui/Container";
import type { Lang, WebCaseStudyData, WebCaseStudyUi } from "@/content/webCaseStudy";
import { splitLastWord } from "./shared";

function safeHostname(url?: string) {
  if (!url) return undefined;

  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

export default function WebCaseStudyHero({
  data,
  lang,
  ui,
}: {
  data: WebCaseStudyData;
  lang: Lang;
  ui: WebCaseStudyUi;
}) {
  const c = data.content;
  const reduce = useReducedMotion();
  const preview = data.liveSitePreview;
  const host = safeHostname(data.liveSiteUrl);
  const address = preview?.browserLabel || host || ui.preview.addressFallback;
  const heroImage = data.mainImage || preview?.screenshotUrl;
  const { lead, accent } = splitLastWord(c.title);
  const topStat = c.results.stats[0];
  const hasPreview = Boolean(
    (data.liveSiteUrl && preview?.useLiveFrame !== false) ||
      preview?.screenshotUrl,
  );
  const hasOverview = Boolean(
    c.overview.title || c.overview.description || c.overview.imageUrl,
  );
  const primaryHref = hasPreview
    ? "#live-preview"
    : hasOverview
      ? "#overview"
      : null;

  const fadeUp = (delay = 0) => ({
    initial: reduce ? undefined : { opacity: 0, y: 18 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: "easeOut" as const, delay },
  });

  return (
    <section className="relative overflow-hidden bg-background-light pb-16 pt-28 dark:bg-background-dark sm:pt-32 lg:pb-24 lg:pt-36">
      {/* Brand glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-brand-primary/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-56 h-96 w-96 rounded-full bg-brand-gradient-to/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />

      <Container className="relative">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400"
          {...fadeUp(0)}
        >
          <Link
            className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-primary"
            href={`/${lang}/works`}
          >
            <ArrowLeft aria-hidden size={14} />
            {ui.breadcrumbWork}
          </Link>
          <span aria-hidden className="text-brand-primary/50">
            /
          </span>
          <span className="truncate text-neutral-700 dark:text-neutral-300">
            {c.clientName || ui.webDesignLabel}
          </span>
        </motion.nav>

        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          {/* Copy */}
          <div>
            <motion.div {...fadeUp(0.02)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-primary/[0.07] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
                />
                {c.clientName || ui.webDesignLabel}
              </span>
            </motion.div>

            <motion.h1
              className="mt-6 text-3xl leading-[1.08] font-black tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]"
              {...fadeUp(0.06)}
            >
              {lead ? (
                <>
                  {lead}{" "}
                  <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                    {accent}
                  </span>
                </>
              ) : (
                <span className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent">
                  {accent}
                </span>
              )}
            </motion.h1>

            {c.excerpt && (
              <motion.p
                className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg"
                {...fadeUp(0.1)}
              >
                {c.excerpt}
              </motion.p>
            )}

            {/* Meta chips */}
            <motion.div
              className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-neutral-600 dark:text-neutral-300"
              {...fadeUp(0.14)}
            >
              {c.duration && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-background-light/70 px-3 py-1.5 dark:bg-white/[0.04]">
                  <Clock aria-hidden className="text-brand-primary" size={13} />
                  {c.duration}
                </span>
              )}
              {c.services.length > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-background-light/70 px-3 py-1.5 dark:bg-white/[0.04]">
                  <Layers aria-hidden className="text-brand-primary" size={13} />
                  {c.services.join(" · ")}
                </span>
              )}
              {data.liveSiteUrl && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-background-light/70 px-3 py-1.5 transition-colors hover:border-brand-primary/40 hover:text-brand-primary dark:bg-white/[0.04]"
                  href={data.liveSiteUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Globe aria-hidden className="text-brand-primary" size={13} />
                  {host || ui.preview.liveSite}
                </a>
              )}
            </motion.div>

            {/* Actions */}
            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              {...fadeUp(0.18)}
            >
              {primaryHref && (
                <a
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_34px_-10px_rgba(255,89,94,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-10px_rgba(255,89,94,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
                  href={primaryHref}
                >
                  <MousePointerClick aria-hidden size={16} />
                  {ui.browseSite}
                </a>
              )}
              {data.liveSiteUrl && (
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/15 px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-brand-primary/40 hover:bg-brand-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  href={data.liveSiteUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {ui.visitLiveSite}
                  <ArrowUpRight aria-hidden size={16} />
                </a>
              )}
            </motion.div>
          </div>

          {/* Browser preview */}
          <motion.div
            className="relative"
            initial={reduce ? undefined : { opacity: 0, y: 26 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
          >
            <div
              aria-hidden
              className="absolute -inset-5 rounded-[2.6rem] bg-gradient-to-tr from-brand-gradient-from/35 via-brand-primary/10 to-brand-gradient-to/35 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-primary/20 bg-white shadow-[0_40px_90px_-32px_rgba(255,89,94,0.5)] dark:bg-neutral-950">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-black/5 bg-neutral-950 px-4 py-3 dark:border-white/10">
                <span aria-hidden className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="size-2.5 rounded-full bg-[#28C840]" />
                </span>
                <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] text-gray-300">
                  <Lock
                    aria-hidden
                    className="size-3 shrink-0 text-brand-primary"
                  />
                  <span className="truncate">{address}</span>
                </span>
                {data.liveSiteUrl && (
                  <span className="hidden items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400 sm:inline-flex">
                    <Sparkles aria-hidden className="size-3" />
                    {ui.liveLabel}
                  </span>
                )}
              </div>

              {/* Screenshot */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-brand-primary/10 via-background-light to-brand-gradient-to/10">
                {heroImage ? (
                  <Image
                    alt={data.mainImageAlt || c.title}
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    src={heroImage}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white">
                      <Globe aria-hidden size={22} />
                    </span>
                    <span className="text-sm font-semibold text-neutral-600 dark:text-neutral-300">
                      {ui.previewFallback}
                    </span>
                  </div>
                )}
              </div>

              {/* Footer strip */}
              <div className="flex items-center justify-between gap-3 border-t border-black/5 bg-background-light/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="truncate text-[11px] font-semibold text-neutral-500 dark:text-neutral-400">
                  {c.services.join(" · ") || ui.webDesignLabel}
                </span>
                {hasPreview && (
                  <a
                    aria-label={ui.scrollHint}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-foreground/[0.06] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-600 transition-colors hover:bg-brand-primary/10 hover:text-brand-primary dark:text-neutral-300"
                    href="#live-preview"
                  >
                    {ui.scrollHint}
                    <span aria-hidden>↓</span>
                  </a>
                )}
              </div>
            </div>

            {topStat && (
              <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-brand-primary/20 bg-background-light/95 px-4 py-3 shadow-xl shadow-brand-primary/10 backdrop-blur sm:block dark:bg-neutral-900/95">
                <p className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-2xl font-black leading-none text-transparent">
                  {topStat.value}
                </p>
                <p className="mt-1 max-w-[150px] text-[10px] font-semibold uppercase leading-snug tracking-wide text-neutral-500 dark:text-neutral-400">
                  {topStat.label}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
