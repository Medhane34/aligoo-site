"use client";

import { useCallback, useEffect, useRef } from "react";

import { trackEvent } from "@/lib/analytics";

type FeedbackEvent =
  | "feedback_impression"
  | "feedback_vote"
  | "feedback_vote_changed"
  | "feedback_submitted";

type UseFeedbackTrackingArgs = {
  articleSlug: string;
  articleId: string;
};

/**
 * Feedback analytics. GA is the behavioural signal (how many readers saw the
 * block and interacted); Sanity is the authoritative count.
 *
 * The impression fires only once the block has been a quarter visible for a
 * second — GA4 is lazy-loaded after the first interaction or five seconds, so
 * an on-mount event would usually be dropped by `trackEvent`'s gtag guard.
 */
export function useFeedbackTracking({
  articleSlug,
  articleId,
}: UseFeedbackTrackingArgs) {
  const containerRef = useRef<HTMLElement | null>(null);

  const send = useCallback(
    (
      event: FeedbackEvent,
      extra: Record<string, string | number | boolean | undefined> = {},
    ) => {
      trackEvent(event, {
        event_category: "feedback",
        event_label: articleSlug,
        article_slug: articleSlug,
        ...extra,
      });
    },
    [articleSlug],
  );

  useEffect(() => {
    const node = containerRef.current;

    if (!node || typeof IntersectionObserver === "undefined") return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;

        if (visible && !timer) {
          timer = setTimeout(() => {
            send("feedback_impression", { article_id: articleId });
            observer.disconnect();
          }, 1000);
        } else if (!visible && timer) {
          clearTimeout(timer);
          timer = null;
        }
      },
      { threshold: [0, 0.25, 0.5] },
    );

    observer.observe(node);

    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [articleId, send]);

  return { containerRef, send };
}
