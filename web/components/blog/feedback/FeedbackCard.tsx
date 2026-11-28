"use client";

import type { Lang } from "@/types/BlogPost";

import { useCallback, useEffect, useRef, useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";

import { feedbackCopy, HELPFUL_COUNT_THRESHOLD } from "./copy";
import { feedback } from "./feedbackStyles";
import { useFeedbackTracking } from "./useFeedbackTracking";

import {
  FEEDBACK_REASONS,
  type FeedbackReasonKey,
} from "@/lib/feedback/reasons";
import { trackEvent } from "@/lib/analytics";

type VoteValue = "helpful" | "not_helpful";

/** idle → (form when the reader says "not really") → submitted. */
type View = "idle" | "form" | "submitted";

interface FeedbackCardProps {
  articleId: string;
  slug: string;
  lang: Lang;
  /**
   * Server-rendered helpful count. It can be one revalidation (60 s) old, which
   * is why the POST response replaces it with the authoritative number.
   */
  helpfulCount: number;
}

interface StatusResponse {
  voted?: boolean;
  vote?: VoteValue | null;
  reasons?: string[];
  feedbackSubmittedAt?: string | null;
}

interface VoteResponse {
  vote?: VoteValue;
  voteChanges?: number;
  helpfulCount?: number;
  message?: string;
}

export default function FeedbackCard({
  articleId,
  slug,
  lang,
  helpfulCount,
}: FeedbackCardProps) {
  const copy = feedbackCopy[lang];
  const styles = feedback();
  const { containerRef, send } = useFeedbackTracking({
    articleSlug: slug,
    articleId,
  });

  const [count, setCount] = useState(helpfulCount);
  const [vote, setVote] = useState<VoteValue | null>(null);
  const [view, setView] = useState<View>("idle");
  const [reasons, setReasons] = useState<Set<FeedbackReasonKey>>(new Set());
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const firstReasonRef = useRef<HTMLInputElement>(null);
  const headingId = `feedback-heading-${articleId}`;
  const hintId = `feedback-hint-${articleId}`;
  const textId = `feedback-text-${articleId}`;

  // The count is already correct in the HTML; this only learns the visitor's
  // own vote. Failing silently is fine — the block still works.
  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const response = await fetch(
          `/api/feedback/status?articleId=${encodeURIComponent(articleId)}`,
          { cache: "no-store", signal: controller.signal },
        );

        if (!response.ok) return;

        const data = (await response.json()) as StatusResponse;

        if (data.vote === "helpful" || data.vote === "not_helpful") {
          setVote(data.vote);
          setReasons(
            new Set(
              (data.reasons ?? []).filter((key): key is FeedbackReasonKey =>
                FEEDBACK_REASONS.some((reason) => reason.key === key),
              ),
            ),
          );
        }
      } catch {
        // Aborted navigation or a blocked cookie — nothing to show the reader.
      }
    })();

    return () => controller.abort();
  }, [articleId]);

  useEffect(() => {
    if (view === "form") firstReasonRef.current?.focus();
  }, [view]);

  const toggleReason = (key: FeedbackReasonKey) => {
    setReasons((current) => {
      const next = new Set(current);

      if (next.has(key)) next.delete(key);
      else next.add(key);

      return next;
    });
  };

  const handleVote = useCallback(
    async (next: VoteValue) => {
      if (pending) return;

      const previousVote = vote;
      const previousView = view;
      const optimisticCount =
        previousVote === next
          ? count
          : next === "helpful"
            ? count + 1
            : previousVote === "helpful"
              ? Math.max(0, count - 1)
              : count;

      setVote(next);
      setView(next === "not_helpful" ? "form" : "idle");
      setCount(optimisticCount);
      setError(null);
      setPending(true);

      try {
        const response = await fetch("/api/feedback/vote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "vote",
            articleId,
            slug,
            locale: lang,
            vote: next,
          }),
        });
        const data = (await response
          .json()
          .catch(() => null)) as VoteResponse | null;

        if (!response.ok) {
          throw new Error(data?.message ?? "vote failed");
        }

        if (typeof data?.helpfulCount === "number") {
          setCount(data.helpfulCount);
        }

        if (next === "helpful") {
          setView("submitted");
        }

        send(
          previousVote && previousVote !== next
            ? "feedback_vote_changed"
            : "feedback_vote",
          {
            vote: next,
            helpful_count: data?.helpfulCount ?? optimisticCount,
          },
        );
      } catch {
        setVote(previousVote);
        setView(previousView);
        setCount(count);
        setError(copy.error);
      } finally {
        setPending(false);
      }
    },
    [articleId, copy.error, count, lang, pending, send, slug, view, vote],
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (pending) return;

    const picked = Array.from(reasons);
    const trimmed = text.trim();

    if (picked.length === 0 && !trimmed) {
      setError(copy.reasonsHint);

      return;
    }

    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/feedback/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "feedback",
          articleId,
          slug,
          locale: lang,
          reasons: picked,
          text: trimmed || undefined,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          message?: string;
        } | null;

        throw new Error(data?.message ?? "feedback failed");
      }

      setView("submitted");
      trackEvent("feedback_submitted", {
        event_category: "feedback",
        event_label: slug,
        article_slug: slug,
        vote: "not_helpful",
        feedback_reason_count: picked.length,
      });
    } catch {
      setError(copy.error);
    } finally {
      setPending(false);
    }
  };

  const showFirstRater = count < HELPFUL_COUNT_THRESHOLD;
  const note =
    view === "submitted" || !vote
      ? null
      : vote === "helpful"
        ? copy.votedYes
        : copy.votedNo;

  const announcement =
    view === "submitted"
      ? copy.thanks
      : pending
        ? copy.submitting
        : vote === "helpful"
          ? copy.votedYes
          : "";

  return (
    <section
      ref={containerRef}
      aria-labelledby={headingId}
      className={styles.root()}
      id={`feedback-${articleId}`}
    >
      <div className={styles.card()}>
        <h3 className={styles.heading()} id={headingId}>
          {copy.question}
        </h3>

        <p className={styles.count()}>
          {showFirstRater ? copy.firstToRate : copy.helpfulCount(count)}
        </p>

        <div className={styles.actions()}>
          <button
            aria-pressed={vote === "helpful"}
            className={styles.button({
              variant: vote === "helpful" ? "selected" : "default",
            })}
            disabled={pending}
            type="button"
            onClick={() => void handleVote("helpful")}
          >
            <ThumbsUp aria-hidden size={16} />
            {copy.yes}
          </button>
          <button
            aria-pressed={vote === "not_helpful"}
            className={styles.button({
              variant: vote === "not_helpful" ? "selected" : "default",
            })}
            disabled={pending}
            type="button"
            onClick={() => void handleVote("not_helpful")}
          >
            <ThumbsDown aria-hidden size={16} />
            {copy.no}
          </button>
        </div>

        {note ? <p className={styles.note()}>{note}</p> : null}

        {error ? (
          <p className={styles.error()} role="alert">
            {error}
          </p>
        ) : null}

        {view === "form" ? (
          <form
            aria-describedby={hintId}
            className={styles.form()}
            onSubmit={(event) => void handleSubmit(event)}
          >
            <h4 className={styles.formTitle()}>{copy.reasonsTitle}</h4>
            <p className={styles.formHint()} id={hintId}>
              {copy.reasonsHint}
            </p>

            <div className={styles.reasons()}>
              {FEEDBACK_REASONS.map((reason, index) => (
                <label key={reason.key} className={styles.reason()}>
                  <input
                    ref={index === 0 ? firstReasonRef : undefined}
                    checked={reasons.has(reason.key)}
                    className={styles.checkbox()}
                    type="checkbox"
                    value={reason.key}
                    onChange={() => toggleReason(reason.key)}
                  />
                  <span>{reason.label[lang]}</span>
                </label>
              ))}
            </div>

            <label className={styles.labelWrap()} htmlFor={textId}>
              {copy.textLabel}
              <textarea
                className={styles.textarea()}
                id={textId}
                maxLength={1000}
                placeholder={copy.textPlaceholder}
                value={text}
                onChange={(event) => setText(event.target.value)}
              />
            </label>

            <div className={styles.footer()}>
              <button
                className={styles.button({ variant: "primary" })}
                disabled={pending}
                type="submit"
              >
                {pending ? copy.submitting : copy.submit}
              </button>
              <button
                className={styles.button({ variant: "ghost" })}
                disabled={pending}
                type="button"
                onClick={() => setView("idle")}
              >
                {copy.skip}
              </button>
            </div>
          </form>
        ) : null}

        {view === "submitted" ? (
          <p className={styles.thanks()}>{copy.thanks}</p>
        ) : null}

        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </div>
    </section>
  );
}
