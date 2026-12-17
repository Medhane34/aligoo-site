import React from "react";
import Link from "next/link";
import { ArrowUpRight, Megaphone, MonitorSmartphone, Search } from "lucide-react";

import { AccentText, SectionHeading } from "@/components/ui/typography";
import type { WorksServicesBridgeData } from "@/lib/worksFallbacks";

const icons = {
  web: MonitorSmartphone,
  ads: Megaphone,
  seo: Search,
} as const;

export default function ServicesBridge({
  heading,
  accentText,
  services,
  lang = "en",
}: WorksServicesBridgeData & { lang?: string }) {
  if (!services || services.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-background-light py-16 text-text-light dark:bg-background-dark dark:text-text-dark md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-gradient-from/15 via-brand-primary/10 to-brand-gradient-to/15 blur-3xl"
      />

      <div className="relative container mx-auto px-4">
        <div className="text-center">
          <SectionHeading className="text-heading uppercase">
            {heading}
          </SectionHeading>
          {accentText && (
            <div className="text-heading pb-2 sm:pb-4">
              <AccentText className="normal-case">{accentText}</AccentText>
            </div>
          )}
        </div>

        {/* Editorial index rows, no cards */}
        <div className="mx-auto mt-10 max-w-5xl border-t border-foreground/10 md:mt-14">
          {services.map((service, index) => {
            const Icon = icons[service.icon ?? "web"] ?? icons.web;
            const href = service.href.startsWith("http")
              ? service.href
              : `/${lang}/${service.href.replace(/^\/+/, "")}`;

            return (
              <Link
                key={`${service.title}-${index}`}
                aria-label={`${service.title}: ${service.ctaLabel}`}
                className="group relative flex items-center gap-4 border-b border-foreground/10 py-6 transition-colors duration-300 md:gap-8 md:py-8"
                href={href}
              >
                {/* Hover wash */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-primary/[0.09] via-brand-primary/[0.03] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <span className="relative pl-1 font-mono text-2xl font-extrabold tabular-nums text-transparent md:pl-4 md:text-4xl">
                  <span className="bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to bg-clip-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>

                <div className="relative min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      aria-hidden="true"
                      className="size-5 shrink-0 text-brand-primary"
                    />
                    <h3 className="text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-brand-primary md:text-2xl">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {service.tagline}
                  </p>
                  {service.points.length > 0 && (
                    <p className="mt-2 hidden text-xs leading-relaxed text-muted-foreground/80 md:block">
                      {service.points.join("  ·  ")}
                    </p>
                  )}
                </div>

                <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-primary/30 text-brand-primary transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-brand-gradient-from group-hover:to-brand-gradient-to group-hover:text-white md:size-12">
                  <ArrowUpRight aria-hidden="true" className="size-4 md:size-5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
