import { NextResponse } from "next/server";

import { checkFeedbackRateLimit } from "@/lib/feedback/rateLimit";
import { sanitizeReasons } from "@/lib/feedback/reasons";
import {
  isValidArticleId,
  isValidVote,
  sanitizeFeedbackText,
  submitVoteFeedback,
  upsertVote,
  type FeedbackLocale,
} from "@/lib/feedback/store";
import { getVisitorId, toVisitorKey } from "@/lib/feedback/visitor";

/**
 * Records a vote, or the reason form for a "not really" vote.
 *
 * Body:
 *   { action: "vote",     articleId, slug, locale, vote: "helpful" | "not_helpful" }
 *   { action: "feedback", articleId, slug, locale, reasons: string[], text?: string }
 */

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_BODY_BYTES = 4096;
const NO_STORE = { "Cache-Control": "no-store, max-age=0, must-revalidate" };

const reject = (message: string, status: number, headers = NO_STORE) =>
  NextResponse.json({ message }, { status, headers });

function localeFrom(value: unknown): FeedbackLocale {
  return value === "am" ? "am" : "en";
}

export async function POST(request: Request) {
  // Same-origin only: this endpoint writes on behalf of a cookie-holding reader.
  const origin = request.headers.get("origin");

  if (origin) {
    const ownOrigin = new URL(request.url).origin;

    if (origin !== ownOrigin) {
      return reject("Cross-origin requests are not allowed", 403);
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);

  if (contentLength > MAX_BODY_BYTES) {
    return reject("Request body too large", 413);
  }

  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return reject("Invalid JSON body", 400);
  }

  const articleId = body.articleId;

  if (!isValidArticleId(articleId)) {
    return reject("Invalid articleId", 400);
  }

  const visitorId = await getVisitorId();

  if (!visitorId) {
    return reject("No visitor cookie. Load the article first.", 400);
  }

  const visitorKey = toVisitorKey(visitorId);
  const limit = checkFeedbackRateLimit(visitorKey);

  if (!limit.allowed) {
    return NextResponse.json(
      { message: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: {
          ...NO_STORE,
          "Retry-After": String(limit.retryAfterSeconds),
        },
      },
    );
  }

  const slug =
    typeof body.slug === "string" ? body.slug.slice(0, 200) : undefined;
  const locale = localeFrom(body.locale);
  const action = body.action === "feedback" ? "feedback" : "vote";

  try {
    if (action === "feedback") {
      const reasons = sanitizeReasons(body.reasons);
      const text = sanitizeFeedbackText(body.text);

      if (reasons.length === 0 && !text) {
        return reject("Pick at least one reason or write a comment", 400);
      }

      const outcome = await submitVoteFeedback({
        articleId,
        slug,
        locale,
        reasons,
        text,
        visitorKey,
      });

      return NextResponse.json({ ok: true, ...outcome }, { headers: NO_STORE });
    }

    const vote = body.vote;

    if (!isValidVote(vote)) {
      return reject('vote must be "helpful" or "not_helpful"', 400);
    }

    const outcome = await upsertVote({
      articleId,
      slug,
      locale,
      vote,
      visitorKey,
    });

    return NextResponse.json(outcome, { headers: NO_STORE });
  } catch (error) {
    console.error("[feedback] vote failed:", error);

    return reject("Could not save feedback", 500);
  }
}
