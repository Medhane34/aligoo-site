// components/sections/ServiceSection.tsx
"use client";
import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { ArrowUpRight, ChevronDown, Clock } from "lucide-react";

import BadgeAtom from "@/components/atoms/BadgeAtom";
import HeadingAtom from "@/components/atoms/HeadingAtom";

export interface Service {
  title: string;
  description?: string;
  iconUrl?: string;
  link: string;
}

export interface ServiceColumn {
  title: string;
  description: string;
  services: Service[];
}

export interface ServiceSectionProps {
  sectionHeading: string;
  accentText: string;
  columns: ServiceColumn[];
  lang: "en" | "am";
}

const labels = {
  en: { badge: "Our Services" },
  am: { badge: "አገልግሎቶቻችን" },
};

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

const columnContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const columnVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

export default function ServiceSection({
  sectionHeading,
  accentText,
  columns,
  lang,
}: ServiceSectionProps) {
  // First group is open on mobile by default.
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const idPrefix = useId();
  const text = labels[lang] ?? labels.en;

  const toggleGroup = (index: number) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px)").matches
    ) {
      return;
    }

    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="service-section"
        className="relative scroll-mt-24 overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/20 via-brand-primary/10 to-brand-gradient-to/20 blur-3xl select-none"
        />

        <div className="relative container mx-auto px-4">
          <m.div
            className="mx-auto mb-12 max-w-4xl space-y-3 text-center"
            initial="hidden"
            variants={headingVariants}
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
            className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8"
            initial="hidden"
            variants={columnContainerVariants}
            viewport={{ once: true, amount: 0.15 }}
            whileInView="visible"
          >
            {columns.map((col, i) => {
              const isOpen = openIndex === i;
              const hasNext = i < columns.length - 1;
              const panelId = `${idPrefix}-panel-${i}`;
              const number = String(i + 1).padStart(2, "0");

              return (
                <m.div key={i} className="relative" variants={columnVariants}>
                  <div className="group/tile relative h-full rounded-[1.75rem] border border-foreground/10 bg-gradient-to-b from-foreground/[0.05] to-transparent p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary/40 hover:shadow-[0_24px_60px_-24px_rgba(255,89,94,0.45)] md:p-8">
                    {/* Gradient top accent */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to opacity-70 transition-opacity duration-300 group-hover/tile:opacity-100"
                    />
                    {/* Soft gradient wash on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-brand-gradient-from/[0.07] via-transparent to-brand-gradient-to/[0.07] opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100"
                    />

                    <div className="relative">
                      <button
                        aria-controls={panelId}
                        aria-expanded={isOpen}
                        className="group/header block w-full text-left focus-visible:outline-none md:cursor-default"
                        type="button"
                        onClick={() => toggleGroup(i)}
                      >
                        <span className="mb-5 flex items-center gap-4">
                          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-base font-extrabold tracking-wide text-white shadow-[0_8px_24px_-8px_rgba(255,89,94,0.65)] transition-transform duration-300 group-hover/tile:scale-105 md:size-14 md:text-lg">
                            {number}
                          </span>
                          {hasNext && (
                            <span
                              aria-hidden="true"
                              className="hidden h-px flex-1 bg-gradient-to-r from-brand-gradient-from/70 via-brand-primary/50 to-brand-gradient-to/70 md:-mr-8 md:block"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            className="ml-auto inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-muted-foreground transition-colors md:hidden"
                          >
                            <ChevronDown
                              className={`size-4 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </span>

                        <span className="block text-2xl font-black tracking-tight text-foreground transition-colors duration-300 group-hover/tile:text-brand-primary">
                          {col.title}
                        </span>
                      </button>

                      <div
                        id={panelId}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out md:grid-rows-[1fr] ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden md:overflow-visible">
                          <p className="mb-5 mt-3 text-body leading-relaxed text-muted-foreground">
                            {col.description}
                          </p>

                          <div className="space-y-1">
                            {col.services.map((service, j) => {
                              const initial =
                                service.title?.trim().charAt(0) || "•";

                              return (
                                <Link
                                  key={j}
                                  className="group/service -mx-3 flex flex-col gap-0 rounded-2xl px-3 py-3 transition-colors duration-200 hover:bg-foreground/[0.06] focus-visible:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                                  href={service.link}
                                >
                                  <span className="flex items-center gap-3">
                                    <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-foreground/10 bg-gradient-to-br from-brand-gradient-from/15 to-brand-gradient-to/15">
                                      {service.iconUrl ? (
                                        <Image
                                          alt={service.title}
                                          className="object-cover"
                                          fill
                                          sizes="40px"
                                          src={service.iconUrl}
                                        />
                                      ) : (
                                        <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text text-sm font-extrabold text-transparent">
                                          {initial}
                                        </span>
                                      )}
                                    </span>

                                    <span className="min-w-0 flex-1 text-base font-semibold leading-snug text-foreground transition-colors duration-200 group-hover/service:text-brand-primary">
                                      {service.title}
                                    </span>

                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_4px_14px_rgba(255,89,94,0.35)] transition-transform duration-300 group-hover/service:-translate-y-0.5 group-hover/service:translate-x-1 group-hover/service:scale-110">
                                      <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-4"
                                      />
                                    </span>
                                  </span>

                                  {service.description && (
                                    <span className="grid grid-rows-[1fr] overflow-hidden transition-[grid-template-rows] duration-300 ease-out md:grid-rows-[0fr] md:group-hover/service:grid-rows-[1fr] md:group-focus-visible/service:grid-rows-[1fr]">
                                      <span className="block overflow-hidden">
                                        <span className="block pl-[3.25rem] pr-2 pt-2 text-sm leading-relaxed text-muted-foreground">
                                          {service.description}
                                        </span>
                                      </span>
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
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
