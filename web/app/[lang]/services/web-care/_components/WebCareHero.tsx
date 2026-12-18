"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Activity } from "lucide-react";

import BadgeAtom from "@/components/atoms/BadgeAtom";
import ButtonAtom from "@/components/atoms/ButtonAtom";
import HeadingAtom from "@/components/atoms/HeadingAtom";
import type { Lang, WebCareContent } from "@/content/webCare";

const AnimatedOverlay = dynamic(
  () => import("@/components/AnimatedOverlayStable"),
  { ssr: false, loading: () => null },
);

const CHART_BARS = [35, 55, 42, 68, 60, 78, 70, 88, 76, 92, 84, 96];

export default function WebCareHero({
  lang,
  content,
}: {
  lang: Lang;
  content: WebCareContent;
}) {
  const copy = content.hero;
  const trust = content.trust;
  const isAmharic = lang === "am";
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-background-light pt-24 dark:bg-background-dark sm:pt-28 md:pt-32">
      {/* Soft brand glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
      />

      <div className="relative z-10 container mx-auto flex flex-1 flex-col px-4 pb-16">
        {/* Centered service hero copy */}
        <div className="mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center text-center">
          <BadgeAtom icon={<span aria-hidden="true">🛠️</span>} variant="outline">
            {copy.eyebrow}
          </BadgeAtom>

          <div className="mt-6 flex flex-col items-center">
            <HeadingAtom
              align="center"
              className={`leading-tight text-foreground ${
                isAmharic ? "font-amharicHeading" : ""
              }`}
              size="xl"
              title={copy.title}
              variant="default"
            />
            <HeadingAtom
              align="center"
              className={`bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text font-bold leading-tight text-transparent ${
                isAmharic ? "font-amharicHeading" : ""
              }`}
              size="xl"
              title={copy.titleAccent}
            />
          </div>

          <p
            className={`mt-6 max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground sm:text-xl ${
              isAmharic ? "font-amharicBody" : ""
            }`}
          >
            {copy.description}
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Link className="w-full sm:w-auto" href="#pricing">
              <ButtonAtom fullWidth shimmer size="lg" variant="primary">
                {copy.primaryCta}
              </ButtonAtom>
            </Link>
            <Link className="w-full sm:w-auto" href={`/${lang}/contact`}>
              <ButtonAtom fullWidth size="lg" variant="outline">
                {copy.secondaryCta}
              </ButtonAtom>
            </Link>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">{copy.note}</p>
        </div>

        {/* Site health card + trust stats */}
        <motion.div
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          className="mx-auto mt-14 grid w-full max-w-5xl gap-4 lg:mt-16 lg:grid-cols-[1.12fr_0.88fr]"
          initial={reduce ? undefined : { opacity: 0, y: 18 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-brand-gradient-from/20 via-brand-primary/10 to-brand-gradient-to/20 blur-3xl"
            />
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.08] via-background-light/80 to-brand-gradient-to/[0.08] p-5 shadow-[0_26px_65px_-30px_rgba(255,89,94,0.45)] backdrop-blur-sm dark:via-background-dark/90 sm:p-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary to-transparent"
              />

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_10px_25px_-8px_rgba(255,89,94,0.7)]">
                    <Activity aria-hidden="true" className="size-5" />
                  </span>
                  <div className="text-left">
                    <p className="text-sm font-bold text-foreground">
                      {copy.cardTitle}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {copy.cardStatus}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_6px_16px_-6px_rgba(255,89,94,0.7)]">
                  {isAmharic ? "ሕያው" : "Live"}
                </span>
              </div>

              <div className="mt-5 divide-y divide-foreground/10">
                {copy.cardRows.map((row) => (
                  <div
                    className="flex items-center justify-between gap-4 py-3.5"
                    key={row.label}
                  >
                    <span className="text-sm text-muted-foreground">
                      {row.label}
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="mt-5 flex h-12 items-end gap-1.5"
              >
                {CHART_BARS.map((height, index) => (
                  <motion.div
                    animate={reduce ? undefined : { scaleY: 1 }}
                    className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-brand-gradient-from/35 to-brand-gradient-to"
                    initial={reduce ? undefined : { scaleY: 0.2 }}
                    key={index}
                    style={{ height: `${height}%` }}
                    transition={{
                      duration: 0.5,
                      delay: 0.35 + index * 0.05,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {trust.map((item, index) => (
              <motion.div
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                className="group relative flex flex-col justify-center overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-white/70 p-5 transition-colors duration-300 hover:border-brand-primary/35 dark:bg-white/[0.03]"
                initial={reduce ? undefined : { opacity: 0, y: 14 }}
                key={item.label}
                transition={{
                  duration: 0.45,
                  delay: 0.25 + index * 0.06,
                  ease: "easeOut",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <p className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to bg-clip-text text-2xl font-black leading-none text-transparent sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-2 text-xs font-medium leading-snug text-muted-foreground">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatedOverlay />
    </section>
  );
}
