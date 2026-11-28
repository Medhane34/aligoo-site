/**
 * Reason keys are duplicated in `studio/schemaTypes/feedbackVote.ts`
 * (`FEEDBACK_REASON_OPTIONS`). The web app cannot import from the Studio
 * package, so keep both lists in sync — the API rejects unknown keys.
 */
export const FEEDBACK_REASON_KEYS = [
  "missing-information",
  "outdated",
  "hard-to-follow",
  "not-relevant",
  "other",
] as const;

export type FeedbackReasonKey = (typeof FEEDBACK_REASON_KEYS)[number];

export interface FeedbackReason {
  key: FeedbackReasonKey;
  label: Record<"en" | "am", string>;
}

export const FEEDBACK_REASONS: FeedbackReason[] = [
  {
    key: "missing-information",
    label: { en: "Missing information / incomplete", am: "መረጃ ያልተሟላ" },
  },
  {
    key: "outdated",
    label: { en: "Outdated or inaccurate", am: "ጊዜ ያለፈበት ወይም የተሳሳተ" },
  },
  {
    key: "hard-to-follow",
    label: { en: "Hard to follow / poor structure", am: "ለመከተል አስቸጋሪ" },
  },
  {
    key: "not-relevant",
    label: { en: "Not relevant to what I needed", am: "ከፍላጎቴ ጋር አይዛመድም" },
  },
  { key: "other", label: { en: "Other", am: "ሌላ" } },
];

export function isFeedbackReasonKey(
  value: unknown,
): value is FeedbackReasonKey {
  return (
    typeof value === "string" &&
    (FEEDBACK_REASON_KEYS as readonly string[]).includes(value)
  );
}

/** Drops unknown keys and duplicates; never throws on bad input. */
export function sanitizeReasons(input: unknown): FeedbackReasonKey[] {
  if (!Array.isArray(input)) return [];

  return Array.from(new Set(input.filter(isFeedbackReasonKey)));
}
