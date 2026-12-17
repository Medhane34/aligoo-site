// components/TableOfContents.tsx
"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

import {
  getArticleScrollRoot,
  prefersReducedMotion,
} from "@/lib/utilties/articleScroll";

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  toc: TocItem[];
  activeId?: string;
  /** 0-100 */
  progress?: number;
  variant?: "desktop" | "mobile";
}

const SKIP_LINK_CLASS =
  "block rounded-md py-1.5 pr-2 text-sm leading-snug transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

function scrollToHeading(id: string) {
  const target = document.getElementById(id);

  if (!target) return;

  const root = getArticleScrollRoot();
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";

  if (!root) {
    target.scrollIntoView({ behavior, block: "start" });

    return;
  }

  // Article scrolls inside its own box: move the box, not the page.
  const delta =
    target.getBoundingClientRect().top - root.getBoundingClientRect().top - 16;

  root.scrollTo({ top: root.scrollTop + delta, behavior });
}

function useTocLinkClick() {
  return useCallback((event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const root = getArticleScrollRoot();

    if (!root) return; // let the browser handle the anchor

    event.preventDefault();
    scrollToHeading(id);

    if (window.history.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  }, []);
}

function TocList({
  toc,
  activeId,
  progress,
  onSelect,
  maxHeightClass,
}: {
  toc: TocItem[];
  activeId?: string;
  progress: number;
  onSelect?: () => void;
  maxHeightClass: string;
}) {
  const listRef = useRef<HTMLUListElement | null>(null);
  const handleClick = useTocLinkClick();

  // Keep the active row visible inside the list's own scroll box.
  // Adjust scrollTop; scrollIntoView would move the whole page.
  useEffect(() => {
    const container = listRef.current;

    if (!container || !activeId) return;

    const item = container.querySelector<HTMLElement>(
      `[data-toc-id="${window.CSS?.escape ? window.CSS.escape(activeId) : activeId}"]`,
    );

    if (!item) return;

    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";

    if (top < viewTop + 8) {
      container.scrollTo({ top: Math.max(0, top - 8), behavior });
    } else if (bottom > viewBottom - 8) {
      container.scrollTo({
        top: bottom - container.clientHeight + 8,
        behavior,
      });
    }
  }, [activeId]);

  return (
    <div className="relative">
      {/* Track */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-[2px] rounded bg-gray-200 dark:bg-white/10"
      />
      {/* Progress fill */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 w-[2px] rounded bg-brand-primary transition-[height] duration-200"
        style={{ height: `${progress}%` }}
      />
      <ul
        ref={listRef}
        className={`relative scrollbar-hide space-y-0.5 overflow-y-auto pl-4 ${maxHeightClass}`}
      >
        {toc.map((item) => {
          const isActive = item.id === activeId;

          return (
            <li key={item.id} className="relative" data-toc-id={item.id}>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -left-[18px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-brand-primary ring-2 ring-white dark:ring-background-dark"
                />
              )}
              <a
                aria-current={isActive ? "true" : undefined}
                className={`${SKIP_LINK_CLASS} ${
                  isActive
                    ? "bg-brand-primary/10 font-semibold text-brand-primary"
                    : "text-gray-600 hover:text-brand-primary dark:text-gray-300"
                }`}
                href={`#${item.id}`}
                style={{
                  paddingLeft: 8 + Math.max(0, item.level - 2) * 12,
                }}
                title={item.text}
                onClick={(event) => {
                  handleClick(event, item.id);
                  onSelect?.();
                }}
              >
                <span className="line-clamp-2">{item.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function TableOfContents({
  toc,
  activeId,
  progress = 0,
  variant = "desktop",
}: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Escape closes the mobile sheet.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (!toc || toc.length === 0) return null;

  if (variant === "mobile") {
    const current = toc.find((item) => item.id === activeId) ?? toc[0];

    return (
      <div className="lg:hidden">
        <button
          aria-controls="mobile-toc-panel"
          aria-expanded={isOpen}
          className="fixed bottom-6 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-gray-200 bg-white/95 px-5 py-3 text-left shadow-lg backdrop-blur outline-none focus-visible:ring-2 focus-visible:ring-brand-primary dark:border-gray-700 dark:bg-gray-900/95"
          type="button"
          onClick={() => setIsOpen(true)}
        >
          <span className="flex min-w-0 flex-col">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-primary">
              On this page
            </span>
            <span className="truncate text-sm font-medium text-text-light dark:text-text-dark">
              {current.text}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="shrink-0 text-xs font-semibold text-gray-500"
          >
            {Math.round(progress)}%
          </span>
        </button>

        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              aria-label="Close table of contents"
              className="absolute inset-0 h-full w-full bg-black/50"
              type="button"
              onClick={() => setIsOpen(false)}
            />
            <div
              aria-label="Table of contents"
              aria-modal="true"
              className="absolute bottom-0 left-0 right-0 max-h-[70vh] rounded-t-3xl bg-white p-5 pb-8 shadow-2xl dark:bg-background-dark"
              role="dialog"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-brand-primary">
                  Jump to Sections
                </h2>
                <button
                  aria-label="Close table of contents"
                  className="rounded-full p-2 text-gray-500 outline-none hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-brand-primary dark:hover:bg-white/10"
                  type="button"
                  onClick={() => setIsOpen(false)}
                >
                  <svg
                    aria-hidden="true"
                    fill="none"
                    height="18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="18"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <TocList
                activeId={activeId}
                maxHeightClass="max-h-[50vh]"
                progress={progress}
                toc={toc}
                onSelect={() => setIsOpen(false)}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <nav
      aria-label="Table of contents"
      className="hidden w-full rounded-xl bg-background-light p-5 shadow-md dark:bg-background-dark lg:block"
    >
      <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
        Jump to Sections
      </h2>
      <TocList
        activeId={activeId}
        maxHeightClass="max-h-[calc(100vh-15rem)]"
        progress={progress}
        toc={toc}
      />
    </nav>
  );
}
