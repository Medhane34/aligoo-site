import { createHash } from "crypto";

import { cookies } from "next/headers";

/**
 * Anonymous reader identity for the feedback block.
 *
 * The browser only ever sees a random UUID in an HttpOnly cookie. Sanity gets
 * `sha256(salt + uuid)` truncated to 16 hex chars, so the Studio (which the
 * content team browses) never contains a browsable reading history.
 */

export const VISITOR_COOKIE = "aligoo_vid";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/**
 * Only used when FEEDBACK_VISITOR_SALT is missing, so local dev works. Rotating
 * the real salt breaks per-visitor deduplication for existing readers and
 * nothing else.
 */
const FALLBACK_SALT = "aligoo-feedback-salt-v1";

export const visitorCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: ONE_YEAR_SECONDS,
};

let warnedAboutSalt = false;

function getSalt(): string {
  const salt = process.env.FEEDBACK_VISITOR_SALT?.trim();

  if (salt) return salt;

  if (!warnedAboutSalt && process.env.NODE_ENV === "production") {
    warnedAboutSalt = true;
    console.warn(
      "[feedback] FEEDBACK_VISITOR_SALT is not set. Falling back to a public salt — set it before launch.",
    );
  }

  return FALLBACK_SALT;
}

export function mintVisitorId(): string {
  return crypto.randomUUID();
}

export function toVisitorKey(visitorId: string): string {
  return createHash("sha256")
    .update(`${getSalt()}:${visitorId}`)
    .digest("hex")
    .slice(0, 16);
}

/** Deterministic document id — makes one-vote-per-reader a storage guarantee. */
export function voteId(visitorKey: string, articleId: string): string {
  return `feedbackVote.${visitorKey}.${articleId}`;
}

export async function getVisitorId(): Promise<string | null> {
  const store = await cookies();

  return store.get(VISITOR_COOKIE)?.value ?? null;
}
