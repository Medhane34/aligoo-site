import type { FeedbackReasonKey } from "./reasons";

import { groq } from "next-sanity";

import { sanitizeReasons } from "./reasons";
import { voteId } from "./visitor";

import { sanityClient } from "@/src/sanity/client";

/**
 * Sanity read/write layer for reader feedback.
 *
 * Writes go through `sanityClient` — the `production` dataset with the
 * server-only write token. Never reach for `automationClient` here (different
 * dataset).
 */

export type VoteValue = "helpful" | "not_helpful";
export type FeedbackLocale = "en" | "am";

const ARTICLE_ID_PATTERN = /^[a-zA-Z0-9_-]{1,120}$/;

export function isValidArticleId(value: unknown): value is string {
  return typeof value === "string" && ARTICLE_ID_PATTERN.test(value);
}

export function isValidVote(value: unknown): value is VoteValue {
  return value === "helpful" || value === "not_helpful";
}

/** Control characters out, whitespace collapsed, capped at 1000 characters. */
export function sanitizeFeedbackText(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;

  const cleaned = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 1000);

  return cleaned || undefined;
}

/**
 * Deliberately free of the literal `"post"`: `sanityClient.fetch` is wrapped in
 * `web/src/sanity/client.ts` with a fallback layer that answers some blog
 * queries with demo data, and a number is expected here. The wrapper also
 * returns `null` on failure, hence the coercion.
 */
const HELPFUL_COUNT_QUERY = groq`
  count(*[_type == "feedbackVote" && article._ref == $articleId && vote == "helpful"])
`;

const VISITOR_VOTE_QUERY = groq`
  *[_type == "feedbackVote" && article._ref == $articleId && visitorKey == $visitorKey][0]{
    vote,
    reasons,
    feedbackText,
    feedbackSubmittedAt,
    voteChanges
  }
`;

async function countHelpful(
  articleId: string,
  fresh: boolean,
): Promise<number> {
  const count = await sanityClient.fetch<number | null>(
    HELPFUL_COUNT_QUERY,
    { articleId },
    fresh ? { cache: "no-store" } : { next: { revalidate: 60 } },
  );

  return typeof count === "number" && Number.isFinite(count) ? count : 0;
}

/** Server-rendered into the article page, so it may be one revalidation old. */
export function getHelpfulCount(articleId: string): Promise<number> {
  if (!isValidArticleId(articleId)) return Promise.resolve(0);

  return countHelpful(articleId, false);
}

export interface VisitorVote {
  vote: VoteValue | null;
  reasons: FeedbackReasonKey[];
  feedbackText?: string;
  feedbackSubmittedAt?: string;
  voteChanges: number;
}

export async function getVisitorVote(
  articleId: string,
  visitorKey: string,
): Promise<VisitorVote | null> {
  const document = await sanityClient.fetch<{
    vote?: VoteValue;
    reasons?: string[];
    feedbackText?: string;
    feedbackSubmittedAt?: string;
    voteChanges?: number;
  } | null>(VISITOR_VOTE_QUERY, { articleId, visitorKey });

  if (!document) return null;

  return {
    vote: isValidVote(document.vote) ? document.vote : null,
    reasons: sanitizeReasons(document.reasons),
    feedbackText: document.feedbackText,
    feedbackSubmittedAt: document.feedbackSubmittedAt,
    voteChanges: document.voteChanges ?? 0,
  };
}

export interface VoteInput {
  articleId: string;
  slug?: string;
  locale: FeedbackLocale;
  vote: VoteValue;
  visitorKey: string;
}

export interface VoteOutcome {
  vote: VoteValue;
  voteChanges: number;
  helpfulCount: number;
}

interface StoredVote {
  vote?: VoteValue;
  firstVote?: VoteValue;
  voteChanges?: number;
}

function isDuplicateIdError(error: unknown): boolean {
  const statusCode = (error as { statusCode?: number })?.statusCode;
  const message = (error as { message?: string })?.message ?? "";

  return statusCode === 409 || /already exists/i.test(message);
}

function baseDocument(id: string, input: VoteInput, now: string) {
  return {
    _id: id,
    _type: "feedbackVote" as const,
    article: { _type: "reference" as const, _ref: input.articleId },
    articleSlug: input.slug,
    vote: input.vote,
    firstVote: input.vote,
    voteChanges: 0,
    visitorKey: input.visitorKey,
    locale: input.locale,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * One document per (reader, article): creating is idempotent because the id is
 * derived, and a repeat vote is an update. `firstVote` is written once, so the
 * direction of a change stays recoverable.
 */
export async function upsertVote(input: VoteInput): Promise<VoteOutcome> {
  const id = voteId(input.visitorKey, input.articleId);
  const now = new Date().toISOString();
  let stored = await sanityClient.getDocument<StoredVote>(id);
  let created = false;

  if (!stored) {
    try {
      await sanityClient.create(baseDocument(id, input, now));
      created = true;
    } catch (error) {
      if (!isDuplicateIdError(error)) throw error;
      // Two simultaneous first votes: the other request won the create.
      stored = await sanityClient.getDocument<StoredVote>(id);

      if (!stored) throw error;
    }
  }

  if (created) {
    return {
      vote: input.vote,
      voteChanges: 0,
      helpfulCount: await countHelpful(input.articleId, true),
    };
  }

  const existing = stored;

  if (!existing) {
    // Deleted between the create attempt and the read — record the vote anyway.
    await sanityClient.create(baseDocument(id, input, now));

    return {
      vote: input.vote,
      voteChanges: 0,
      helpfulCount: await countHelpful(input.articleId, true),
    };
  }

  const changed = existing.vote !== input.vote;

  if (changed) {
    const patch = sanityClient
      .patch(id)
      .set({ vote: input.vote, updatedAt: now })
      .setIfMissing({ firstVote: input.vote, createdAt: now, voteChanges: 0 })
      .inc({ voteChanges: 1 });

    // A positive vote is no longer complaints — drop the old reason data so
    // the reason distribution only counts current dissatisfaction.
    if (input.vote === "helpful") {
      patch.unset(["reasons", "feedbackText", "feedbackSubmittedAt"]);
    }

    await patch.commit();
  }

  return {
    vote: input.vote,
    voteChanges: changed
      ? (existing.voteChanges ?? 0) + 1
      : (existing.voteChanges ?? 0),
    helpfulCount: await countHelpful(input.articleId, true),
  };
}

export interface FeedbackInput {
  articleId: string;
  slug?: string;
  locale: FeedbackLocale;
  reasons: FeedbackReasonKey[];
  text?: string;
  visitorKey: string;
}

export interface FeedbackOutcome {
  feedbackSubmittedAt: string;
}

/** Records the reason form. Always a "not helpful" vote; see docs §2 row 5. */
export async function submitVoteFeedback(
  input: FeedbackInput,
): Promise<FeedbackOutcome> {
  const id = voteId(input.visitorKey, input.articleId);
  const now = new Date().toISOString();
  const existing = await sanityClient.getDocument<StoredVote>(id);

  const feedbackFields: Record<string, unknown> = {
    vote: "not_helpful",
    reasons: input.reasons,
    feedbackSubmittedAt: now,
    updatedAt: now,
  };

  if (input.text) feedbackFields.feedbackText = input.text;

  if (!existing) {
    await sanityClient.create({
      ...baseDocument(
        id,
        {
          ...input,
          vote: "not_helpful",
        },
        now,
      ),
      ...feedbackFields,
    });
  } else {
    await sanityClient
      .patch(id)
      .set(feedbackFields)
      .setIfMissing({ firstVote: "not_helpful", voteChanges: 0 })
      .commit();
  }

  return { feedbackSubmittedAt: now };
}
