"use client";

import type { ChecklistBlockValue, ChecklistLayout } from "@/types/BlogPost";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Check, Copy, RotateCcw } from "lucide-react";
import { stegaClean } from "next-sanity";

import ChecklistItem from "./ChecklistItem";
import ProgressRing from "./ProgressRing";
import { checklist } from "./checklistStyles";
import { useChecklistState } from "./useChecklistState";
import { useChecklistTracking } from "./useChecklistTracking";

const COPY_FEEDBACK_MS = 2000;

type FlatItem = {
  detail: string;
  group: string;
  key: string;
  text: string;
};

type ChecklistSection = {
  id: string;
  /** Number of titled sections up to and including this one; 0 when untitled. */
  number: number;
  title: string;
  items: FlatItem[];
};

/**
 * Groups consecutive items that share a section name. Items without a section
 * keep their reading order and render as an unheaded run, so a checklist can
 * mix grouped and ungrouped items.
 */
function buildSections(items: FlatItem[]): ChecklistSection[] {
  const sections: ChecklistSection[] = [];
  let numbered = 0;

  items.forEach((item) => {
    const title = item.group;
    const last = sections[sections.length - 1];

    if (!last || last.title !== title) {
      sections.push({
        id: `${item.key}-section`,
        number: title ? ++numbered : 0,
        title,
        items: [],
      });
    }

    sections[sections.length - 1].items.push(item);
  });

  return sections;
}

function fallbackCopy(text: string) {
  const textarea = document.createElement("textarea");

  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export default function ChecklistBlock({
  value,
}: {
  value: ChecklistBlockValue;
}) {
  const params = useParams<{ slug?: string }>();
  const layout: ChecklistLayout =
    stegaClean(value?.layout ?? "") === "inline" ? "inline" : "card";
  const styles = checklist({ layout });

  const heading = stegaClean(value?.heading ?? "");
  const description = stegaClean(value?.description ?? "");
  const completionMessage = stegaClean(value?.completionMessage ?? "");
  const blockKey = stegaClean(value?._key ?? "");
  const checklistId = stegaClean(value?.checklistId ?? "") || blockKey;
  const slug = stegaClean(params?.slug ?? "") || "post";

  const items = useMemo(
    () =>
      (value?.items ?? [])
        .map((item) => ({
          detail: stegaClean(item?.detail ?? ""),
          group: stegaClean(item?.group ?? ""),
          key: stegaClean(item?._key ?? ""),
          text: stegaClean(item?.text ?? ""),
        }))
        .filter((item) => item.key && item.text),
    [value?.items],
  );

  const sections = useMemo(() => buildSections(items), [items]);
  const hasSections = sections.some((section) => section.title);

  const itemKeys = useMemo(() => items.map((item) => item.key), [items]);
  const storageKey = `checklist:${slug}:${blockKey}`;

  const {
    canUndo,
    checkedCount,
    checkedSet,
    isComplete,
    percent,
    reset,
    restored,
    toggle,
    total,
    undoReset,
  } = useChecklistState({ itemKeys, storageKey });

  const { containerRef, trackCopy, trackInteraction, trackReset } =
    useChecklistTracking({ articleSlug: slug, checklistId, itemCount: total });

  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );

  if (!heading || items.length === 0) return null;

  const headingId = `checklist-${blockKey}-heading`;

  const handleToggle = (key: string) => {
    const willCheck = !checkedSet.has(key);

    toggle(key);

    if (willCheck) trackInteraction(checkedCount + 1);
  };

  const handleReset = () => {
    if (checkedCount === 0) return;

    trackReset(checkedCount);
    reset();
    setCopyState("idle");
  };

  const handleCopy = async () => {
    const lines = [heading, ""];

    sections.forEach((section) => {
      if (section.title) {
        lines.push(`### ${section.title}`, "");
      }
      section.items.forEach((item) => {
        lines.push(`- [${checkedSet.has(item.key) ? "x" : " "}] ${item.text}`);
      });
      if (section.title) lines.push("");
    });

    lines.push(window.location.href);

    try {
      const text = lines.join("\n").trim();

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }

      setCopyState("copied");
      trackCopy(checkedCount);
    } catch {
      setCopyState("error");
    }

    window.setTimeout(() => setCopyState("idle"), COPY_FEEDBACK_MS);
  };

  return (
    <section
      ref={containerRef}
      aria-labelledby={headingId}
      className={styles.root()}
      data-layout={layout}
      id={`checklist-${blockKey}`}
    >
      <div className={styles.card()}>
        <div className={styles.header()}>
          <ProgressRing complete={isComplete} percent={percent} />
          <div className="min-w-0 flex-1">
            <h3 className={styles.heading()} id={headingId}>
              {heading}
            </h3>
            <p className={styles.meta()}>
              {checkedCount} of {total} completed
              <span aria-hidden="true"> · </span>
              {percent}%
            </p>
          </div>
        </div>

        {description ? (
          <p className={styles.description()}>{description}</p>
        ) : null}

        {restored ? (
          <p className={styles.resume()}>
            Picked up where you left off.{" "}
            <button
              className={styles.resumeButton()}
              type="button"
              onClick={handleReset}
            >
              Start over
            </button>
          </p>
        ) : null}

        <div
          aria-label="Checklist progress"
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={percent}
          aria-valuetext={`${checkedCount} of ${total} completed`}
          className={styles.track()}
          role="progressbar"
        >
          <div
            className={styles.fill()}
            style={{ transform: `scaleX(${percent / 100})` }}
          />
        </div>

        {hasSections ? (
          <div className={styles.groups()}>
            {sections.map((section, sectionIndex) => {
              const sectionHeadingId = `${headingId}-section-${sectionIndex}`;
              const sectionChecked = section.items.filter((item) =>
                checkedSet.has(item.key),
              ).length;

              return (
                <div key={section.id} className={styles.group()}>
                  {section.title ? (
                    <div className={styles.groupHeader()}>
                      <h4 className={styles.groupTitle()} id={sectionHeadingId}>
                        <span
                          aria-hidden="true"
                          className={styles.groupNumber()}
                        >
                          {section.number}.
                        </span>
                        <span className="min-w-0">{section.title}</span>
                      </h4>
                      <span className={styles.groupCount()}>
                        {sectionChecked}/{section.items.length}
                      </span>
                    </div>
                  ) : null}
                  <ul
                    aria-labelledby={
                      section.title ? sectionHeadingId : undefined
                    }
                    className={
                      section.title ? styles.groupList() : styles.list()
                    }
                  >
                    {section.items.map((item, index) => (
                      <ChecklistItem
                        key={item.key}
                        checked={checkedSet.has(item.key)}
                        detail={item.detail || undefined}
                        id={`${headingId}-${item.key}`}
                        index={index}
                        layout={layout}
                        text={item.text}
                        onToggle={() => handleToggle(item.key)}
                      />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ) : (
          <ul className={styles.list()}>
            {sections[0]?.items.map((item, index) => (
              <ChecklistItem
                key={item.key}
                checked={checkedSet.has(item.key)}
                detail={item.detail || undefined}
                id={`${headingId}-${item.key}`}
                index={index}
                layout={layout}
                text={item.text}
                onToggle={() => handleToggle(item.key)}
              />
            ))}
          </ul>
        )}

        <p className={styles.completion()}>
          {isComplete
            ? completionMessage || "All items completed. Nice work."
            : ""}
        </p>

        <div className={styles.footer()}>
          <button
            className={styles.action()}
            disabled={checkedCount === 0}
            type="button"
            onClick={handleReset}
          >
            <RotateCcw aria-hidden size={14} />
            Reset
          </button>
          <button
            className={styles.action()}
            disabled={checkedCount === 0}
            type="button"
            onClick={handleCopy}
          >
            {copyState === "copied" ? (
              <Check aria-hidden size={14} />
            ) : (
              <Copy aria-hidden size={14} />
            )}
            {copyState === "copied"
              ? "Copied"
              : copyState === "error"
                ? "Copy failed"
                : "Copy checklist"}
          </button>
          {canUndo ? (
            <span className={styles.undo()}>
              Progress cleared.
              <button
                className={styles.undoButton()}
                type="button"
                onClick={undoReset}
              >
                Undo
              </button>
            </span>
          ) : null}
        </div>

        <p aria-live="polite" className="sr-only">
          {isComplete
            ? `All ${total} items completed.`
            : `${checkedCount} of ${total} completed, ${percent} percent.`}
        </p>
      </div>
    </section>
  );
}
