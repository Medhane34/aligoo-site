"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import Container from "@/components/ui/Container";
import type {
  FacebookAdCaseStudyContent,
  FacebookAdCaseStudyUi,
} from "@/content/facebookAdCaseStudy";
import {
  DotPattern,
  Eyebrow,
  Paragraphs,
  Reveal,
  SplitHeading,
} from "../web/shared";

const PLACEHOLDER_COUNT = 3;

export default function FacebookCaseStudyCreatives({
  creatives,
  ui,
}: {
  creatives: FacebookAdCaseStudyContent["creatives"];
  ui: FacebookAdCaseStudyUi;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const images = creatives.images;
  const hasImages = images.length > 0;

  const close = useCallback(() => setOpenIndex(null), []);
  const showPrev = useCallback(() => {
    setOpenIndex((current) =>
      current === null
        ? current
        : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);
  const showNext = useCallback(() => {
    setOpenIndex((current) =>
      current === null ? current : (current + 1) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex, close, showNext, showPrev]);

  if (!creatives.heading && !creatives.description && !hasImages) return null;

  const current = openIndex !== null ? images[openIndex] : null;

  return (
    <section
      className="scroll-mt-32 bg-background-light py-16 text-text-light dark:bg-background-dark sm:py-24"
      id="creatives"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>{ui.sections.creativesEyebrow}</Eyebrow>
          </div>
          {creatives.heading && (
            <SplitHeading
              align="center"
              className="text-3xl sm:text-4xl lg:text-[2.75rem]"
              text={creatives.heading}
            />
          )}
          {creatives.description && (
            <Paragraphs
              className="mx-auto mt-5 max-w-2xl space-y-3"
              text={creatives.description}
            />
          )}
        </Reveal>

        {hasImages ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[210px]">
            {images.map((image, index) => {
              const featured = images.length >= 3 && index === 0;

              return (
                <Reveal
                  className={
                    featured
                      ? "sm:col-span-2 lg:col-span-2 lg:row-span-2"
                      : ""
                  }
                  delay={Math.min(index * 0.05, 0.2)}
                  key={`${image.imageUrl}-${index}`}
                >
                  <button
                    aria-label={image.caption || ui.gallery.open}
                    className="group relative block h-full min-h-[220px] w-full overflow-hidden rounded-[1.35rem] border border-brand-primary/15 bg-neutral-950 text-left shadow-[0_20px_50px_-28px_rgba(255,89,94,0.45)] transition-all duration-300 hover:border-brand-primary/45 hover:shadow-[0_26px_60px_-24px_rgba(255,89,94,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
                    onClick={() => setOpenIndex(index)}
                    type="button"
                  >
                    <div
                      className={`relative w-full ${
                        featured
                          ? "aspect-[16/10] lg:h-full lg:aspect-auto"
                          : "aspect-[16/10]"
                      }`}
                    >
                      {image.imageUrl ? (
                        <Image
                          alt={
                            image.imageAlt ||
                            image.caption ||
                            creatives.heading
                          }
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          fill
                          sizes={
                            featured
                              ? "(max-width: 1024px) 100vw, 66vw"
                              : "(max-width: 768px) 100vw, 33vw"
                          }
                          src={image.imageUrl}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-primary/15 to-brand-gradient-to/15 text-xs font-semibold text-neutral-500">
                          {ui.gallery.placeholder}
                        </div>
                      )}
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                      />
                      <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Expand aria-hidden size={15} />
                      </span>
                      {(image.caption || image.imageUrl) && (
                        <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold leading-snug text-white sm:text-sm">
                            {image.caption || ui.gallery.view}
                          </span>
                          <span className="hidden shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur sm:inline-flex">
                            {index + 1}/{images.length}
                          </span>
                        </span>
                      )}
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
              <Reveal delay={index * 0.05} key={index}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/[0.1] via-background-light to-brand-gradient-to/[0.12] p-5 dark:via-background-dark">
                  <DotPattern />
                  <div className="relative flex h-full flex-col justify-between rounded-xl border border-black/5 bg-background-light/70 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="flex items-center justify-between">
                      <span className="flex gap-1.5">
                        <span className="size-2 rounded-full bg-brand-gradient-from/80" />
                        <span className="size-2 rounded-full bg-brand-primary/50" />
                        <span className="size-2 rounded-full bg-brand-gradient-to/80" />
                      </span>
                      <span className="rounded-full bg-brand-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-primary">
                        {ui.sponsored}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <span className="block h-2 w-2/3 rounded-full bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to" />
                      <span className="block h-2 w-5/6 rounded-full bg-foreground/10" />
                      <span className="block h-2 w-1/2 rounded-full bg-foreground/10" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                      {ui.gallery.placeholder}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </Container>

      {current && openIndex !== null && (
        <div
          aria-label={ui.gallery.dialogLabel}
          aria-modal="true"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
          role="dialog"
        >
          <button
            aria-label={ui.gallery.close}
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-8 sm:top-8"
            onClick={close}
            type="button"
          >
            <X aria-hidden size={20} />
          </button>

          {images.length > 1 && (
            <button
              aria-label={ui.gallery.previous}
              className="absolute left-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-8"
              onClick={(event) => {
                event.stopPropagation();
                showPrev();
              }}
              type="button"
            >
              <ChevronLeft aria-hidden size={22} />
            </button>
          )}

          <div
            className="flex max-h-full w-full max-w-5xl flex-col gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950">
              {current.imageUrl && (
                <Image
                  alt={
                    current.imageAlt ||
                    current.caption ||
                    creatives.heading ||
                    ui.gallery.view
                  }
                  className="object-contain"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  src={current.imageUrl}
                />
              )}
            </div>
            <div className="flex items-center justify-between gap-4 text-xs text-white/80">
              <span className="font-medium">
                {current.caption || ui.gallery.view}
              </span>
              <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 font-bold">
                {openIndex + 1} / {images.length}
              </span>
            </div>
          </div>

          {images.length > 1 && (
            <button
              aria-label={ui.gallery.next}
              className="absolute right-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-8"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              type="button"
            >
              <ChevronRight aria-hidden size={22} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
