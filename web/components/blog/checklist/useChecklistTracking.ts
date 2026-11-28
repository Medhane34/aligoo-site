"use client";

import { useCallback, useEffect, useRef } from "react";

import { trackEvent } from "@/lib/analytics";

const MILESTONES = [25, 50, 75] as const;

type ChecklistEvent =
  | "checklist_impression"
  | "checklist_start"
  | "checklist_progress"
  | "checklist_complete"
  | "checklist_reset"
  | "checklist_copy";

type UseChecklistTrackingArgs = {
  articleSlug: string;
  checklistId: string;
  itemCount: number;
};

/**
 * Aggregate checklist analytics. Item-level clicks are never sent; progress is
 * reported as start / 25-50-75 milestones / complete so completion and
 * abandonment rates can be derived per checklist.
 */
export function useChecklistTracking({
  articleSlug,
  checklistId,
  itemCount,
}: UseChecklistTrackingArgs) {
  const containerRef = useRef<HTMLElement | null>(null);
  const started = useRef(false);
  const completed = useRef(false);
  const milestones = useRef<Set<number>>(new Set());

  const send = useCallback(
    (
      event: ChecklistEvent,
      extra: Record<string, string | number | boolean | undefined> = {},
    ) => {
      trackEvent(event, {
        event_category: "checklist",
        event_label: checklistId,
        article_slug: articleSlug,
        checklist_id: checklistId,
        item_count: itemCount,
        ...extra,
      });
    },
    [articleSlug, checklistId, itemCount],
  );

  // Impression: at least a quarter of the block visible for one second.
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
            send("checklist_impression");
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
  }, [send]);

  const percentFor = useCallback(
    (checkedCount: number) =>
      itemCount > 0 ? Math.round((checkedCount / itemCount) * 100) : 0,
    [itemCount],
  );

  const trackInteraction = useCallback(
    (checkedCount: number) => {
      if (itemCount <= 0) return;

      const percent = percentFor(checkedCount);

      if (!started.current) {
        started.current = true;
        send("checklist_start", { progress_percent: percent });
      }

      MILESTONES.forEach((milestone) => {
        if (percent >= milestone && !milestones.current.has(milestone)) {
          milestones.current.add(milestone);
          send("checklist_progress", {
            milestone,
            progress_percent: percent,
          });
        }
      });

      if (percent >= 100 && !completed.current) {
        completed.current = true;
        send("checklist_complete", { progress_percent: 100 });
      }
    },
    [itemCount, percentFor, send],
  );

  const trackReset = useCallback(
    (checkedCount: number) =>
      send("checklist_reset", { progress_percent: percentFor(checkedCount) }),
    [percentFor, send],
  );

  const trackCopy = useCallback(
    (checkedCount: number) =>
      send("checklist_copy", {
        checked_count: checkedCount,
        progress_percent: percentFor(checkedCount),
      }),
    [percentFor, send],
  );

  return { containerRef, trackCopy, trackInteraction, trackReset };
}
