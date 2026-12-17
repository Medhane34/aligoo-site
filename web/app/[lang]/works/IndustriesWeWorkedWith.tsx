"use client";
import React from "react";
import { motion } from "framer-motion";

import { SectionHeading, AccentText } from "@/components/ui/typography";
import IndustriesMarqueeMobile from "@/components/work-section/IndustriesMarqueeMobile";
import IndustriesBentoGrid from "@/components/work-section/IndustriesBentoGrid";
import { textVariants } from "@/lib/motions";

export interface Industry {
  name: string;
  emoji: string;
  comingSoon?: boolean;
}
export interface IndustriesWeWorkedWithProps {
  sectionHeading: string;
  accentText: string;
  countLabel?: string;
  industries: Industry[];
}

const IndustriesWeWorkedWith = ({
  sectionHeading,
  accentText,
  countLabel,
  industries = [],
}: IndustriesWeWorkedWithProps) => {
  const label =
    countLabel?.trim() ||
    (industries.length > 0 ? `${industries.length} industries` : "");

  return (
    <section className="relative overflow-hidden bg-background-light dark:bg-background-dark py-16 md:py-24 text-text-light dark:text-text-dark">
      {/* Top divider and soft brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[48rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/25 via-brand-primary/15 to-brand-gradient-to/25 blur-3xl"
      />
      {/* Soft brand glow behind the tile grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-[64rem] max-w-[140%] -translate-x-1/2 translate-y-1/2 rounded-full bg-brand-primary/10 blur-3xl"
      />
      {/* Faded dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,var(--brand-primary)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_68%)]"
      />

      <motion.div
        className="relative container mx-auto px-4 text-center"
        initial="hidden"
        viewport={{ once: true }}
        whileInView="visible"
      >
        <motion.div variants={textVariants}>
          <SectionHeading className="text-heading uppercase">
            {sectionHeading}
          </SectionHeading>
        </motion.div>
        <motion.div
          className="text-heading pb-2 xs:pb-1 sm:pb-4"
          variants={textVariants}
        >
          <AccentText className="normal-case">{accentText}</AccentText>
        </motion.div>
        {label && (
          <motion.div
            className="flex justify-center"
            variants={textVariants}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to"
              />
              {label}
            </span>
          </motion.div>
        )}
      </motion.div>

      <div className="relative mt-8 sm:mt-10 block md:hidden">
        <IndustriesMarqueeMobile industries={industries} />
      </div>
      <div className="relative mt-12 hidden md:block">
        <IndustriesBentoGrid industries={industries} />
      </div>
    </section>
  );
};

export default IndustriesWeWorkedWith;
