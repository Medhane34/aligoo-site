import { client } from "@/src/sanity/client";
import { STRATEGY_SESSION_QUERY } from "@/sanity/queries/strategySession";
import {
  getStrategySessionFallback,
  type StrategyOption,
  type StrategySessionData,
  type StrategyStep,
  type StrategyStepType,
} from "@/lib/strategySessionFallbacks";

const validTypes: StrategyStepType[] = [
  "text",
  "textarea",
  "email",
  "phone",
  "radio",
  "select",
];

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function mapSteps(rawSteps: any[], lang: "en" | "am"): StrategyStep[] {
  const mapped: StrategyStep[] = [];

  for (const raw of rawSteps || []) {
    const fieldKey = str(raw?.fieldKey);
    const type = validTypes.includes(raw?.type) ? raw.type : "text";
    const label = str(raw?.[`label_${lang}`]) || str(raw?.label_en);

    if (!fieldKey || !label) continue;

    const options: StrategyOption[] = (raw?.options || [])
      .map((option: any) => {
        const value = str(option?.value) || str(option?.label_en);

        if (!value) return null;

        return {
          value,
          label:
            str(option?.[`label_${lang}`]) ||
            str(option?.label_en) ||
            value,
        };
      })
      .filter(Boolean) as StrategyOption[];

    mapped.push({
      key: str(raw?.key) || fieldKey,
      fieldKey,
      type,
      required: Boolean(raw?.required),
      label,
      placeholder:
        str(raw?.[`placeholder_${lang}`]) || str(raw?.placeholder_en) || undefined,
      helper: str(raw?.[`helper_${lang}`]) || str(raw?.helper_en) || undefined,
      options: options.length > 0 ? options : undefined,
    });
  }

  return mapped;
}

export async function fetchStrategySession(
  lang: "en" | "am" = "en",
): Promise<StrategySessionData> {
  const fallback = getStrategySessionFallback(lang);
  let raw: any = null;

  try {
    raw = await client.fetch(STRATEGY_SESSION_QUERY);
  } catch (error) {
    console.error("Error fetching strategySession:", error);
  }

  if (!raw) return fallback;

  const pick = (key: string, fallbackValue: string) =>
    str(raw[`${key}_${lang}`]) || str(raw[`${key}_en`]) || fallbackValue;

  const localizeList = (key: string, fallbackList: any[]): any[] => {
    const localized = raw[`${key}_${lang}`];
    const english = raw[`${key}_en`];
    const list = Array.isArray(localized) && localized.length > 0
      ? localized
      : Array.isArray(english) && english.length > 0
        ? english
        : null;

    return list ?? fallbackList;
  };

  const benefitsRaw = localizeList("benefits", fallback.copy.benefits);
  const benefits = benefitsRaw
    .map((item: any) => ({
      title: str(item?.title),
      description: str(item?.description),
    }))
    .filter((item) => item.title || item.description);

  const trustRaw = localizeList("trust", fallback.copy.trust);
  const trust = trustRaw.map((item: any) => str(item)).filter(Boolean);

  const mappedSteps = mapSteps(raw.steps || [], lang);

  return {
    copy: {
      badge: pick("badge", fallback.copy.badge),
      heading: pick("heading", fallback.copy.heading),
      subheading: pick("subheading", fallback.copy.subheading),
      timeEstimate: pick("timeEstimate", fallback.copy.timeEstimate),
      benefits: benefits.length > 0 ? benefits : fallback.copy.benefits,
      trust: trust.length > 0 ? trust : fallback.copy.trust,
      form: {
        next: pick("next", fallback.copy.form.next),
        back: pick("back", fallback.copy.form.back),
        skip: pick("skip", fallback.copy.form.skip),
        review: pick("review", fallback.copy.form.review),
        submit: pick("submit", fallback.copy.form.submit),
        submitting: pick("submitting", fallback.copy.form.submitting),
        requiredError: pick(
          "requiredError",
          fallback.copy.form.requiredError,
        ),
        invalidEmail: pick("invalidEmail", fallback.copy.form.invalidEmail),
        invalidPhone: pick("invalidPhone", fallback.copy.form.invalidPhone),
        reviewTitle: pick("reviewTitle", fallback.copy.form.reviewTitle),
        reviewSubtitle: pick(
          "reviewSubtitle",
          fallback.copy.form.reviewSubtitle,
        ),
        edit: pick("edit", fallback.copy.form.edit),
        emptyAnswer: pick("emptyAnswer", fallback.copy.form.emptyAnswer),
        stepOf: pick("stepOf", fallback.copy.form.stepOf),
        savedNotice: pick("savedNotice", fallback.copy.form.savedNotice),
        startOver: pick("startOver", fallback.copy.form.startOver),
        successTitle: pick("successTitle", fallback.copy.form.successTitle),
        successText: pick("successText", fallback.copy.form.successText),
        privacyNote: pick("privacyNote", fallback.copy.form.privacyNote),
      },
      exit: {
        title: pick("exitTitle", fallback.copy.exit.title),
        text: pick("exitText", fallback.copy.exit.text),
        stay: pick("exitStay", fallback.copy.exit.stay),
        save: pick("exitSave", fallback.copy.exit.save),
        leave: pick("exitLeave", fallback.copy.exit.leave),
        saved: pick("exitSaved", fallback.copy.exit.saved),
        whatsappMessage: pick(
          "whatsappMessage",
          fallback.copy.exit.whatsappMessage,
        ),
      },
    },
    steps: mappedSteps.length > 0 ? mappedSteps : fallback.steps,
  };
}
