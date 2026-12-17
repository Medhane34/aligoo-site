// components/sections/ProcessSection.tsx
"use client";
import React, { useRef } from "react";
import { LazyMotion, domAnimation, m, useScroll, useTransform } from "framer-motion";
import {
  CalendarDays,
  Clock,
  FileText,
  Handshake,
  Rocket,
} from "lucide-react";

import BadgeAtom from "@/components/atoms/BadgeAtom";
import HeadingAtom from "@/components/atoms/HeadingAtom";

export interface ProcessStep {
  icon: string;
  heading: string;
  description: string;
}

export interface ProcessSectionProps {
  sectionHeading: string;
  accentText: string;
  steps: ProcessStep[];
  lang: "en" | "am";
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stepIcons = [Rocket, CalendarDays, FileText, Handshake];

const labels = {
  en: { badge: "How We Work" },
  am: { badge: "እንዴት እንሰራለን" },
};

export default function ProcessSection({
  sectionHeading,
  accentText,
  steps,
  lang,
}: ProcessSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const text = labels[lang] ?? labels.en;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Animate the line width/height based on scroll
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="py-24 bg-background-light dark:bg-background-dark relative overflow-hidden"
    >
      {/* Ambient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center gap-4">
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
            className="max-w-4xl mx-auto"
            highlight={accentText}
            size="lg"
            title={sectionHeading}
            variant="split"
          />
        </div>

        {/* Steps Container */}
        <LazyMotion features={domAnimation}>
          <m.div
            className="relative grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8"
            initial="hidden"
            variants={containerVariants}
            viewport={{ once: true, margin: "-100px" }}
            whileInView="visible"
          >
            {/* Connector Line (Desktop - Horizontal) */}
            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-foreground/10 -z-10">
              <m.div
                className="h-full bg-gradient-to-r from-brand-gradient-from via-brand-primary to-brand-gradient-to origin-left"
                style={{ width: lineWidth }}
              />
            </div>

            {/* Connector Line (Mobile - Vertical) */}
            <div className="md:hidden absolute top-0 left-8 w-0.5 h-full bg-foreground/10 -z-10">
              <m.div
                className="w-full bg-gradient-to-b from-brand-gradient-from via-brand-primary to-brand-gradient-to origin-top"
                style={{ height: lineHeight }}
              />
            </div>

            {steps.map((step, index) => {
              const Icon = stepIcons[index];

              return (
                <m.div
                  key={index}
                  className="relative flex md:flex-col items-start md:items-center gap-6 md:gap-8 group"
                  variants={stepVariants}
                >
                  {/* Icon Container */}
                  <div className="relative flex-shrink-0">
                    <div className="relative z-10 flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_10px_30px_-10px_rgba(255,89,94,0.65)] transition-transform duration-300 group-hover:scale-110">
                      {Icon ? (
                        <Icon className="size-7" />
                      ) : (
                        <span className="text-3xl">{step.icon}</span>
                      )}
                    </div>
                    {/* Pulse Effect */}
                    <div className="absolute inset-0 rounded-full bg-brand-primary/40 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 md:text-center pt-2 md:pt-0">
                    <div className="flex items-center md:justify-center gap-3 mb-3">
                      <span className="bg-gradient-to-br from-brand-gradient-from/30 to-brand-gradient-to/30 bg-clip-text text-4xl font-black text-transparent select-none">
                        0{index + 1}
                      </span>
                      <h3 className="text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-brand-primary">
                        {step.heading}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </m.div>
              );
            })}
          </m.div>
        </LazyMotion>
      </div>
    </section>
  );
}
