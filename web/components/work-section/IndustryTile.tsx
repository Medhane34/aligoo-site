"use client";
import React from "react";

import type { Industry } from "@/app/[lang]/works/IndustriesWeWorkedWith";

function getIcon(industry: Industry) {
  const rawEmoji = (industry.emoji ?? "").trim();
  if (rawEmoji && rawEmoji !== "✅") return rawEmoji;
  return industry.name.trim().charAt(0).toUpperCase() || "•";
}

export default function IndustryTile({
  industry,
  index,
  featured = false,
  className = "",
}: {
  industry: Industry;
  index?: number;
  featured?: boolean;
  className?: string;
}) {
  const comingSoon = Boolean(industry.comingSoon);
  const icon = getIcon(industry);

  if (featured && !comingSoon) {
    return (
      <article
        className={`group relative flex h-full min-h-[8.5rem] items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to p-5 text-left text-white shadow-[0_18px_40px_-14px_rgba(255,89,94,0.6)] transition-transform duration-300 hover:-translate-y-1 ${className}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-10 size-36 rounded-full border border-white/20"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-4 size-24 rounded-full border border-white/15"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-6 size-32 rounded-full bg-white/10 blur-2xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 right-1 select-none text-7xl opacity-15"
        >
          {icon}
        </span>

        <span
          aria-hidden="true"
          className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl ring-1 ring-white/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
        >
          {icon}
        </span>
        <span className="relative flex min-w-0 flex-col gap-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
            Industry
          </span>
          <span className="text-lg font-bold leading-tight sm:text-xl">
            {industry.name}
          </span>
        </span>
      </article>
    );
  }

  return (
    <article
      className={`group relative flex h-full min-h-[7.5rem] flex-col justify-between gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
        comingSoon
          ? "border-dashed border-foreground/20 bg-transparent text-muted-foreground"
          : "border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.1] via-foreground/[0.02] to-brand-gradient-to/[0.14] text-foreground hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-[0_16px_36px_-10px_rgba(255,89,94,0.4)]"
      } ${className}`}
    >
      {!comingSoon && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-8 size-24 rounded-full bg-brand-primary/20 blur-2xl transition-colors duration-300 group-hover:bg-white/25"
          />
        </>
      )}

      <div className="relative flex items-start justify-between gap-2">
        <span
          aria-hidden="true"
          className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xl transition-all duration-300 ${
            comingSoon
              ? "bg-foreground/[0.04] grayscale ring-1 ring-foreground/10"
              : "bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white shadow-[0_6px_16px_rgba(255,89,94,0.35)] group-hover:scale-105 group-hover:from-white/25 group-hover:to-white/10 group-hover:shadow-none group-hover:ring-1 group-hover:ring-white/30"
          }`}
        >
          {icon}
        </span>

        {comingSoon ? (
          <span className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            Coming Soon
          </span>
        ) : (
          index !== undefined && (
            <span className="font-mono text-[11px] font-medium tabular-nums text-muted-foreground/60 transition-colors duration-300 group-hover:text-white/75">
              {String(index + 1).padStart(2, "0")}
            </span>
          )
        )}
      </div>

      <span
        className={`relative text-sm font-semibold leading-snug ${
          comingSoon
            ? ""
            : "transition-colors duration-300 group-hover:text-white"
        }`}
      >
        {industry.name}
      </span>
    </article>
  );
}
