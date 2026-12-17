// components/CTAStable.tsx
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { localizeStrategyHref } from "@/lib/link";

export interface CTABottomSectionProps {
  heading: string;
  subheading: string;
  primaryButtonText: string;
  primaryButtonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  lang?: "en" | "am";
}

const labels = {
  en: { badge: "Let's talk" },
  am: { badge: "እንነጋገር" },
};

function normalizeHref(
  raw: string,
  lang: "en" | "am",
): { href: string; external: boolean } {
  const value = (raw || "").trim();

  if (!value) {
    return { href: localizeStrategyHref("", lang), external: false };
  }

  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);

      if (
        /(^|\.)aligoo-digital\.agency$/i.test(url.hostname) ||
        /(^|\.)aligoo-site\.vercel\.app$/i.test(url.hostname)
      ) {
        const path = `${url.pathname}${url.search}${url.hash}`;
        const href = path.startsWith("/") ? path : `/${path}`;

        return {
          href: href.startsWith("/strategy-session")
            ? localizeStrategyHref(href, lang)
            : href,
          external: false,
        };
      }
    } catch {
      // Keep the original value below.
    }

    return { href: value, external: true };
  }

  return {
    href: value.startsWith("/strategy-session")
      ? localizeStrategyHref(value, lang)
      : value,
    external: false,
  };
}

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const textVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};
const buttonVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

export default function CTABottomSection({
  heading,
  subheading,
  primaryButtonText,
  primaryButtonUrl,
  secondaryButtonText,
  secondaryButtonUrl,
  lang = "en",
}: CTABottomSectionProps) {
  const text = labels[lang] ?? labels.en;
  const primary = normalizeHref(primaryButtonUrl, lang);
  const secondary = normalizeHref(secondaryButtonUrl, lang);

  const primaryClasses =
    "group/cta inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-primary shadow-lg transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:w-auto";
  const secondaryClasses =
    "inline-flex w-full items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:w-auto";

  return (
    <motion.section
      className="bg-background-light dark:bg-background-dark py-12 md:py-16 lg:py-20"
      initial="hidden"
      variants={sectionVariants}
      viewport={{ once: true }}
      whileInView="visible"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to p-8 text-white shadow-[0_30px_80px_-30px_rgba(255,89,94,0.55)] md:p-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-white/10 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-black/10 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:justify-between md:gap-10 md:text-left">
            <motion.div
              className="flex max-w-xl flex-col items-center space-y-3 md:items-start"
              variants={textVariants}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                <Sparkles aria-hidden="true" className="size-3.5" />
                {text.badge}
              </span>
              <h2 className="text-3xl font-black leading-tight tracking-tight text-white md:text-4xl">
                {heading}
              </h2>
              {subheading && (
                <p className="text-base leading-relaxed text-white/85">
                  {subheading}
                </p>
              )}
            </motion.div>

            <motion.div
              className="flex w-full flex-col items-center gap-3 sm:flex-row md:w-auto"
              variants={buttonVariants}
            >
              {primary.external ? (
                <a
                  className={primaryClasses}
                  href={primary.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>{primaryButtonText}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                  />
                </a>
              ) : (
                <Link className={primaryClasses} href={primary.href}>
                  <span>{primaryButtonText}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                  />
                </Link>
              )}

              {secondary.external ? (
                <a
                  className={secondaryClasses}
                  href={secondary.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {secondaryButtonText}
                </a>
              ) : (
                <Link className={secondaryClasses} href={secondary.href}>
                  {secondaryButtonText}
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
