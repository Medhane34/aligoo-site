// components/sections/WhyUsSection.tsx
"use client";
import React, { useId, useState } from "react";
import Link from "next/link";
import { LazyMotion, domAnimation, m } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Clock,
  Globe,
  Palette,
  Rocket,
  Settings,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

import BadgeAtom from "@/components/atoms/BadgeAtom";
import HeadingAtom from "@/components/atoms/HeadingAtom";
import { WhyUsSectionData } from "@/lib/homepage";

interface Props extends WhyUsSectionData {
  lang: "en" | "am";
}

const labels = {
  en: {
    badge: "Why Us",
    more: "See more",
    less: "Show less",
    cta: "Book a Free Strategy Call",
  },
  am: {
    badge: "ለምን እኛን",
    more: "ተጨማሪ ይመልከቱ",
    less: "ያንስ አድርጉ",
    cta: "ነጻ የስትራቴጂ ጥሪ ይያዙ",
  },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "🐺": Rocket,
  "⚙️": Settings,
  "⚙": Settings,
  "📊": BarChart3,
  "🌍": Globe,
  "🎯": Target,
  "🤝": Users,
  "🎨": Palette,
  "📈": TrendingUp,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

function splitBlocks(description: string): string[] {
  return (description || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function renderBlock(line: string, onGradient: boolean, key: number) {
  if (line.startsWith("👉")) {
    return (
      <span className="flex items-center gap-2" key={key}>
        <ArrowRight
          aria-hidden="true"
          className={`size-3.5 shrink-0 ${
            onGradient ? "text-white/80" : "text-brand-primary"
          }`}
        />
        <span>{line.replace(/^👉\s*/, "")}</span>
      </span>
    );
  }

  return (
    <span className="block" key={key}>
      {line}
    </span>
  );
}

export default function WhyUsSection({
  sectionHeading,
  accentText,
  reasons,
  lang,
}: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const idPrefix = useId();
  const text = labels[lang] ?? labels.en;

  const list = reasons || [];
  if (list.length === 0) return null;

  // Pick the "systems" reason as the big featured tile, and the last one as
  // the wide closing tile. Everything else becomes a compact tile.
  const featuredIndex = Math.max(
    0,
    list.findIndex((reason) => /system|ስርዓት/i.test(reason.title || "")),
  );
  const lastIndex = list.length - 1;
  const featured = list[featuredIndex];
  const closing = lastIndex !== featuredIndex ? list[lastIndex] : null;
  const compact = list.filter(
    (_, index) => index !== featuredIndex && index !== lastIndex,
  );
  const ordered = [
    { reason: featured, role: "featured" as const },
    ...compact.map((reason) => ({ reason, role: "compact" as const })),
    ...(closing ? [{ reason: closing, role: "closing" as const }] : []),
  ];

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="why-us"
        className="relative scroll-mt-24 overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/20 via-brand-primary/10 to-brand-gradient-to/20 blur-3xl select-none"
        />

        <div className="relative container mx-auto max-w-7xl px-4">
          <m.div
            className="mx-auto mb-10 max-w-4xl space-y-3 text-center md:mb-14"
            initial="hidden"
            variants={itemVariants}
            viewport={{ once: true, amount: 0.3 }}
            whileInView="visible"
          >
            <BadgeAtom
              color="gradient"
              icon={<Clock className="h-4 w-4" />}
              variant="filled"
            >
              {text.badge}
            </BadgeAtom>
            <HeadingAtom
              align="center"
              as="h2"
              className="mx-auto max-w-4xl"
              highlight={accentText}
              size="lg"
              title={sectionHeading}
              variant="split"
            />
          </m.div>

          <m.div
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr"
            initial="hidden"
            variants={containerVariants}
            viewport={{ once: true, amount: 0.1 }}
            whileInView="visible"
          >
            {ordered.map(({ reason, role }, index) => {
              const isFeatured = role === "featured";
              const isClosing = role === "closing";
              const onGradient = isFeatured || isClosing;
              const blocks = splitBlocks(reason.description);
              const hook = blocks[0] || "";
              const details = blocks.slice(1);
              const hasMore = !isClosing && details.length > 0;
              const isOpen = openIndex === index;
              const panelId = `${idPrefix}-why-${index}`;
              const Icon = iconMap[reason.emoji?.trim()] || null;
              const number = String(index + 1).padStart(2, "0");

              const spanClass = isFeatured
                ? "md:col-span-2 lg:col-span-2 lg:row-span-2"
                : isClosing
                  ? "md:col-span-2 lg:col-span-4"
                  : "md:col-span-1 lg:col-span-1";

              return (
                <m.div
                  key={`${reason.title}-${index}`}
                  className={spanClass}
                  variants={itemVariants}
                >
                  <div
                    className={`group/tile relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 transition-all duration-300 md:p-8 ${
                      isFeatured
                        ? "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_24px_60px_-24px_rgba(255,89,94,0.55)] hover:-translate-y-1.5"
                        : isClosing
                          ? "bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_24px_60px_-24px_rgba(255,89,94,0.45)] hover:-translate-y-1.5 md:flex-row md:items-center md:justify-between md:gap-8"
                          : "border border-foreground/10 bg-gradient-to-b from-foreground/[0.05] to-transparent hover:-translate-y-1.5 hover:border-brand-primary/40 hover:shadow-[0_24px_60px_-24px_rgba(255,89,94,0.45)]"
                    }`}
                  >
                    {!onGradient && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to opacity-70 transition-opacity duration-300 group-hover/tile:opacity-100"
                      />
                    )}
                    {onGradient && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-white/10 blur-2xl"
                      />
                    )}

                    <div
                      className={`relative flex flex-col ${
                        isClosing ? "md:max-w-3xl" : "flex-1"
                      }`}
                    >
                      <div className="mb-5 flex items-start justify-between gap-4">
                        <span
                          className={`inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover/tile:scale-105 ${
                            onGradient
                              ? "border-white/25 bg-white/15 text-white backdrop-blur-sm"
                              : "border-brand-primary/20 bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/15 text-brand-primary"
                          }`}
                        >
                          {Icon ? (
                            <Icon className="size-5" />
                          ) : (
                            <span className="text-xl">{reason.emoji}</span>
                          )}
                        </span>
                        <span
                          className={`text-sm font-extrabold tracking-widest ${
                            onGradient
                              ? "text-white/70"
                              : "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-transparent"
                          }`}
                        >
                          {number}
                        </span>
                      </div>

                      <h3
                        className={`font-black leading-tight tracking-tight ${
                          isFeatured
                            ? "text-2xl md:text-3xl"
                            : isClosing
                              ? "text-xl md:text-2xl"
                              : "text-xl"
                        }`}
                      >
                        {reason.title}
                      </h3>

                      {isClosing ? (
                        <div
                          className={`mt-3 space-y-1.5 text-sm leading-relaxed text-white/85 md:text-base`}
                        >
                          {blocks.map((line, i) =>
                            renderBlock(line, true, i),
                          )}
                        </div>
                      ) : (
                        <>
                          {hook && (
                            <p
                              className={`mt-3 text-sm leading-relaxed md:text-base ${
                                onGradient
                                  ? "text-white/90"
                                  : "text-muted-foreground"
                              }`}
                            >
                              {hook}
                            </p>
                          )}

                          {hasMore && (
                            <>
                              <div
                                id={panelId}
                                className={`grid transition-[grid-template-rows] duration-300 ease-out md:group-hover/tile:grid-rows-[1fr] md:group-focus-within/tile:grid-rows-[1fr] ${
                                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <div
                                    className={`space-y-1.5 pt-2 text-sm leading-relaxed ${
                                      onGradient
                                        ? "text-white/85"
                                        : "text-muted-foreground"
                                    }`}
                                  >
                                    {details.map((line, i) =>
                                      renderBlock(line, onGradient, i),
                                    )}
                                  </div>
                                </div>
                              </div>

                              <button
                                aria-controls={panelId}
                                aria-expanded={isOpen}
                                className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                                  onGradient
                                    ? "bg-white/15 text-white hover:bg-white/25"
                                    : "bg-foreground/5 text-foreground hover:bg-foreground/10"
                                }`}
                                type="button"
                                onClick={() =>
                                  setOpenIndex(isOpen ? null : index)
                                }
                              >
                                <span>{isOpen ? text.less : text.more}</span>
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`size-3.5 transition-transform duration-300 ${
                                    isOpen ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                            </>
                          )}
                        </>
                      )}
                    </div>

                    {isClosing && (
                      <Link
                        className="group/cta relative mt-6 inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-brand-primary shadow-lg transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:mt-0"
                        href={`/${lang}/strategy-session`}
                      >
                        <span>{text.cta}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                        />
                      </Link>
                    )}
                  </div>
                </m.div>
              );
            })}
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
