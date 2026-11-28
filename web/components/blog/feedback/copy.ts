import type { Lang } from "@/types/BlogPost";

export interface FeedbackCopy {
  question: string;
  yes: string;
  no: string;
  /** Shown instead of a count while the article has fewer than 5 helpful votes. */
  firstToRate: string;
  helpfulCount: (count: number) => string;
  votedYes: string;
  votedNo: string;
  reasonsTitle: string;
  reasonsHint: string;
  textLabel: string;
  textPlaceholder: string;
  submit: string;
  submitting: string;
  skip: string;
  thanks: string;
  thanksVote: string;
  error: string;
  retry: string;
  change: string;
}

/**
 * Every string in the feedback block, both languages. No copy lives in the
 * component: `lang` comes from the route, so an untranslated string is a bug.
 */
export const feedbackCopy: Record<Lang, FeedbackCopy> = {
  en: {
    question: "Was this article helpful?",
    yes: "Yes, helpful",
    no: "Not really",
    firstToRate: "Be the first to rate this article",
    helpfulCount: (count) =>
      `${count} ${count === 1 ? "reader" : "readers"} found this helpful`,
    votedYes: "You said this was helpful.",
    votedNo: "You said this wasn't helpful.",
    reasonsTitle: "What was missing?",
    reasonsHint: "Pick anything that applies — it tells us what to fix.",
    textLabel: "Anything else? (optional)",
    textPlaceholder: "What would have made this article better?",
    submit: "Send feedback",
    submitting: "Sending…",
    skip: "Skip",
    thanks: "Thanks — your feedback helps us fix this article.",
    thanksVote: "Thanks for the vote.",
    error: "Something went wrong. Please try again.",
    retry: "Try again",
    change: "Change",
  },
  am: {
    question: "ይህ ጽሑፍ ጠቃሚ ነበር?",
    yes: "አዎ፣ ጠቃሚ ነበር",
    no: "አልጠቀመኝም",
    firstToRate: "የመጀመሪያው ግምገማ ይስጡ",
    helpfulCount: (count) => `${count} አንባቢዎች ጠቃሚ ሆኖ አግኝተውታል`,
    votedYes: "ይህ ጽሑፍ ጠቃሚ ነበር ብለዋል።",
    votedNo: "ይህ ጽሑፍ አልጠቀመዎትም ብለዋል።",
    reasonsTitle: "ምን ነበር ያልተሟላው?",
    reasonsHint: "የሚመለከቱትን ይምረጡ — ምን ማስተካከል እንዳለብን ይነግረናል።",
    textLabel: "ተጨማሪ አስተያየት (አማራጭ)",
    textPlaceholder: "ይህ ጽሑፍ እንዴት ቢሻሻል ይሻል ነበር?",
    submit: "አስተያየት ላክ",
    submitting: "በመላክ ላይ…",
    skip: "ዝለል",
    thanks: "እናመሰግናለን — አስተያየትዎ ጽሑፉን ለማሻሻል ይረዳናል።",
    thanksVote: "ለድምጽዎ እናመሰግናለን።",
    error: "የተሳሳተ ነገር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።",
    retry: "እንደገና ይሞክሩ",
    change: "ቀይር",
  },
};

/** Below this, "4 readers found this helpful" is noise — show the first-rater line. */
export const HELPFUL_COUNT_THRESHOLD = 5;
