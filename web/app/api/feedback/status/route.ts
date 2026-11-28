import { NextResponse } from "next/server";

import { getVisitorVote, isValidArticleId } from "@/lib/feedback/store";
import {
  getVisitorId,
  mintVisitorId,
  toVisitorKey,
  VISITOR_COOKIE,
  visitorCookieOptions,
} from "@/lib/feedback/visitor";

/**
 * Returns the visitor's own vote for one article, and mints the anonymous
 * cookie when it is missing — the Set-Cookie has to happen here, otherwise a
 * reader who votes on first load has no identity when the vote is written.
 *
 * The helpful count is NOT here: it is server-rendered into the article page.
 * This response is per-visitor, so it can never be cached.
 */

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const NO_STORE = {
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  Vary: "Cookie",
};

export async function GET(request: Request) {
  const articleId = new URL(request.url).searchParams.get("articleId") ?? "";

  if (!isValidArticleId(articleId)) {
    return NextResponse.json(
      { message: "Invalid articleId" },
      { status: 400, headers: NO_STORE },
    );
  }

  try {
    const existingId = await getVisitorId();
    const visitorId = existingId ?? mintVisitorId();
    const vote = existingId
      ? await getVisitorVote(articleId, toVisitorKey(visitorId))
      : null;

    const response = NextResponse.json(
      {
        voted: Boolean(vote?.vote),
        vote: vote?.vote ?? null,
        reasons: vote?.reasons ?? [],
        feedbackText: vote?.feedbackText ?? null,
        feedbackSubmittedAt: vote?.feedbackSubmittedAt ?? null,
        voteChanges: vote?.voteChanges ?? 0,
      },
      { status: 200, headers: NO_STORE },
    );

    if (!existingId) {
      response.cookies.set(VISITOR_COOKIE, visitorId, visitorCookieOptions);
    }

    return response;
  } catch (error) {
    console.error("[feedback] status failed:", error);

    return NextResponse.json(
      { message: "Could not read feedback status" },
      { status: 500, headers: NO_STORE },
    );
  }
}
