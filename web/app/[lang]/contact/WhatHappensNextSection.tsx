"use client";
import React from "react";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { PhoneCall, Rocket, Search, Sparkles } from "lucide-react";

import BadgeAtom from "@/components/atoms/BadgeAtom";
import HeadingAtom from "@/components/atoms/HeadingAtom";

const labels = {
  en: {
    badge: "Process",
    heading: "What happens next?",
    steps: [
      {
        title: "We Review",
        description:
          "Our team reads your request and understands your goals, audience, and market.",
      },
      {
        title: "Discovery Call",
        description:
          "We schedule a quick call to align on scope, timeline, and the best next step.",
      },
      {
        title: "Strategy & Kickoff",
        description:
          "We send a tailored plan. Once you approve, we start work.",
      },
    ],
  },
  am: {
    badge: "ሂደት",
    heading: "ቀጣይ ምን ይሆናል?",
    steps: [
      {
        title: "እንመረምራለን",
        description:
          "ቡድናችን ጥያቄዎን አንብቦ ግቦችዎን፣ ታዳሚዎንና ገበያዎን ይረዳል።",
      },
      {
        title: "የምክክር ጥሪ",
        description:
          "ስለ ስፋቱ፣ ስለ ጊዜውና ስለ ቀጣዩ እርምጃ ለመስማማት አጭር ጥሪ እናዘጋጃለን።",
      },
      {
        title: "ስትራቴጂና ጅምር",
        description: "የተዘጋጀ እቅድ እንልካለን። ካጸደቁ ስራውን እንጀምራለን።",
      },
    ],
  },
};

const stepIcons = [Search, PhoneCall, Sparkles];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function WhatHappensNextSection({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const text = labels[lang] ?? labels.en;

  return (
    <LazyMotion features={domAnimation}>
      <section
        className="relative scroll-mt-24 overflow-hidden border-t border-foreground/10 bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24"
        id="what-happens-next"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
        />

        <div className="container relative mx-auto px-4 sm:px-6">
          <m.div
            className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
            initial="hidden"
            variants={itemVariants}
            viewport={{ once: true, amount: 0.3 }}
            whileInView="visible"
          >
            <BadgeAtom
              align="center"
              color="gradient"
              icon={<Rocket className="h-4 w-4" />}
              variant="filled"
            >
              {text.badge}
            </BadgeAtom>
            <HeadingAtom
              align="center"
              as="h2"
              className="mt-3"
              size="md"
              title={text.heading}
              variant="default"
            />
          </m.div>

          <m.div
            className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8"
            initial="hidden"
            variants={containerVariants}
            viewport={{ once: true, amount: 0.15 }}
            whileInView="visible"
          >
            {text.steps.map((step, index) => {
              const Icon = stepIcons[index] || Sparkles;

              return (
                <m.div key={step.title} variants={itemVariants}>
                  <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-gradient-to-b from-foreground/[0.05] to-transparent p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary/40 hover:shadow-[0_24px_60px_-24px_rgba(255,89,94,0.45)] md:p-8">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="mb-6 flex items-start justify-between gap-4">
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_10px_28px_-10px_rgba(255,89,94,0.65)] transition-transform duration-300 group-hover:scale-105">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-4xl font-black tracking-tight text-transparent select-none">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mb-2 text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-brand-primary">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                      {step.description}
                    </p>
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
