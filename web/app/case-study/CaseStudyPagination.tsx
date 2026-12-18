"use client";

import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

import type { CaseStudyPaginationData } from "@/types/CaseStudyTypes";
import { webCaseStudyUi, type Lang } from "@/content/webCaseStudy";

interface CaseStudyPaginationProps {
  paginationData: CaseStudyPaginationData;
  lang?: Lang;
}

export default function CaseStudyPagination({
  paginationData,
  lang = "en",
}: CaseStudyPaginationProps) {
  const { previousCaseStudy, nextCaseStudy } = paginationData;
  const ui = (webCaseStudyUi[lang] ?? webCaseStudyUi.en).pagination;
  const base = `/${lang}/case-study`;

  return (
    <nav
      aria-label={ui.label}
      className="border-t border-brand-primary/10 bg-background-light py-10 dark:bg-background-dark"
    >
      <div className="container mx-auto grid gap-3 px-4 sm:grid-cols-2">
        {previousCaseStudy ? (
          <Link
            className="group flex items-center gap-4 rounded-2xl border border-brand-primary/15 bg-background-light/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-[0_18px_44px_-26px_rgba(255,89,94,0.55)] dark:bg-white/[0.03]"
            href={`${base}/${previousCaseStudy.slug}`}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-primary/20 text-brand-primary transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-gradient-from group-hover:to-brand-gradient-to group-hover:text-white">
              <ChevronLeftIcon aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                {ui.previous}
              </span>
              <span className="mt-1 block truncate text-sm font-bold text-foreground sm:text-base">
                {previousCaseStudy.title}
              </span>
            </span>
          </Link>
        ) : (
          <div className="flex items-center gap-4 rounded-2xl border border-black/5 p-4 opacity-60 dark:border-white/10">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-neutral-400 dark:border-white/10">
              <ChevronLeftIcon aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                {ui.previous}
              </span>
              <span className="mt-1 block text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                {ui.nonePrevious}
              </span>
            </span>
          </div>
        )}

        {nextCaseStudy ? (
          <Link
            className="group flex items-center justify-end gap-4 rounded-2xl border border-brand-primary/15 bg-background-light/60 p-4 text-right transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-[0_18px_44px_-26px_rgba(255,89,94,0.55)] dark:bg-white/[0.03]"
            href={`${base}/${nextCaseStudy.slug}`}
          >
            <span className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                {ui.next}
              </span>
              <span className="mt-1 block truncate text-sm font-bold text-foreground sm:text-base">
                {nextCaseStudy.title}
              </span>
            </span>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-primary/20 text-brand-primary transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-gradient-from group-hover:to-brand-gradient-to group-hover:text-white">
              <ChevronRightIcon aria-hidden="true" className="size-5" />
            </span>
          </Link>
        ) : (
          <div className="flex items-center justify-end gap-4 rounded-2xl border border-black/5 p-4 text-right opacity-60 dark:border-white/10">
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                {ui.next}
              </span>
              <span className="mt-1 block text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                {ui.noneNext}
              </span>
            </span>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-neutral-400 dark:border-white/10">
              <ChevronRightIcon aria-hidden="true" className="size-5" />
            </span>
          </div>
        )}
      </div>
    </nav>
  );
}
