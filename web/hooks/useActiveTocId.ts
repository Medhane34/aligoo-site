"use client";
import type { TocItem } from "@/components/TableOfContents";

import { useEffect, useState } from "react";

import { getArticleScrollRoot } from "@/lib/utilties/articleScroll";

/** Distance from the top of the reading area where a heading counts as read. */
const SCROLL_OFFSET = 96;
const THROTTLE_MS = 80;

type ReadingState = {
  activeId: string;
  /** 0-100 */
  progress: number;
};

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * This site sets overflow-x: hidden on html and body, so the body can be the
 * page scroller and window.scrollY stays 0. Return the element that scrolls.
 */
function getPageScroller(): HTMLElement {
  const doc = document.documentElement;
  const body = document.body;

  if (doc.scrollHeight - doc.clientHeight > 8) return doc;
  if (body && body.scrollHeight - body.clientHeight > 8) return body;

  return doc;
}

/**
 * Scroll spy based on scroll position, not IntersectionObserver.
 * An observer fires only on intersections, so the highlight clears
 * between sections and during fast scrolling. A position rule always
 * has an answer.
 */
export function useActiveTocId(toc: TocItem[]): ReadingState {
  const [state, setState] = useState<ReadingState>({
    activeId: "",
    progress: 0,
  });

  useEffect(() => {
    const ids = toc.map((item) => item.id);

    if (ids.length === 0) return;

    let lastRun = 0;
    let timeout = 0;

    const measure = () => {
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      const root = getArticleScrollRoot();
      const scroller = root ?? getPageScroller();
      const offset =
        (root ? root.getBoundingClientRect().top : 0) + SCROLL_OFFSET;

      const atBottom =
        scroller.scrollTop + scroller.clientHeight >=
        scroller.scrollHeight - 8;

      let activeId = elements[0].id;

      if (atBottom) {
        activeId = elements[elements.length - 1].id;
      } else {
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= offset) activeId = el.id;
        }
      }

      const progress = clamp(
        (scroller.scrollTop /
          Math.max(1, scroller.scrollHeight - scroller.clientHeight)) *
          100,
      );

      setState((prev) =>
        prev.activeId === activeId &&
        Math.abs(prev.progress - progress) < 0.5
          ? prev
          : { activeId, progress },
      );
    };

    // Leading edge: measure at once, then allow one trailing timer.
    // Never reset a pending timer, or tab throttling can starve it.
    const schedule = () => {
      const now = performance.now();

      if (now - lastRun >= THROTTLE_MS) {
        lastRun = now;
        measure();

        return;
      }

      if (timeout) return;

      timeout = window.setTimeout(() => {
        timeout = 0;
        lastRun = performance.now();
        measure();
      }, THROTTLE_MS);
    };

    measure();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      if (timeout) window.clearTimeout(timeout);
    };
  }, [toc]);

  return state;
}
