/**
 * Best-effort, per-instance limiter. It exists to stop a runaway loop or a
 * double-click storm, not a determined attacker — serverless instances each
 * keep their own map. Moving to shared state (Upstash / Vercel KV) is a
 * deliberate later decision, see docs/blog-feedback.md §8.
 */

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;

const hits = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkFeedbackRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    hits.set(key, recent);

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((WINDOW_MS - (now - recent[0])) / 1000),
      ),
    };
  }

  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing without bound in a long-lived process.
  if (hits.size > 5000) {
    hits.forEach((times, entryKey) => {
      const kept = times.filter((time) => now - time < WINDOW_MS);

      if (kept.length === 0) hits.delete(entryKey);
      else hits.set(entryKey, kept);
    });
  }

  return {
    allowed: true,
    remaining: MAX_REQUESTS_PER_WINDOW - recent.length,
    retryAfterSeconds: 0,
  };
}
