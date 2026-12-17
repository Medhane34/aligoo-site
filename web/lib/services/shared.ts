import { client } from "@/src/sanity/client";
import {
  SERVICE_CTA_QUERY,
  SERVICE_FAQ_QUERY,
  SERVICE_FIT_QUERY,
  SERVICE_PROCESS_QUERY,
  SERVICE_WHO_QUERY,
  SERVICE_WHY_FEATURES_QUERY,
  SERVICE_WHY_QUERY,
} from "@/sanity/queries/services/shared";
import type {
  ProcessStep,
  ServiceFaqData,
  ServiceFaqItem,
  ServiceFitData,
  ServiceProcessData,
  ServiceWhoData,
  ServiceWhyData,
  WhyFeature,
  WhyStat,
} from "@/lib/serviceFallbacks";
import type { WorksClosingCtaData } from "@/lib/worksFallbacks";

type Lang = "en" | "am";
type RawDoc = Record<string, unknown> | null | undefined;

function pick(doc: RawDoc, key: string, lang: Lang): string {
  const value = doc?.[`${key}_${lang}`];
  return typeof value === "string" ? value.trim() : "";
}

function pickList<T>(doc: RawDoc, key: string, lang: Lang): T[] {
  const value = doc?.[`${key}_${lang}`];
  return Array.isArray(value) ? (value as T[]) : [];
}

// Normalize absolute links that point back to our own site.
function normalizeUrl(url?: string, fallback = "/strategy-session"): string {
  const raw = url?.trim();
  if (!raw) return fallback;
  if (raw.startsWith("/") || raw.startsWith("#")) return raw;
  try {
    const parsed = new URL(raw);
    if (parsed.hostname.includes("aligoo")) {
      return `${parsed.pathname}${parsed.search}` || fallback;
    }
    return raw;
  } catch {
    return fallback;
  }
}

export async function fetchServiceWhy(
  name: string,
  lang: Lang,
  fallback?: ServiceWhyData,
): Promise<ServiceWhyData | null> {
  try {
    const [statsDoc, featuresDoc] = await Promise.all([
      client.fetch<RawDoc>(SERVICE_WHY_QUERY, { name }),
      client.fetch<RawDoc>(SERVICE_WHY_FEATURES_QUERY, { name }),
    ]);

    // Stats-style document
    if (statsDoc && pick(statsDoc, "heading", lang)) {
      const stats = pickList<WhyStat>(statsDoc, "stats", lang).filter(
        (s) => s?.value?.trim() && s?.label?.trim(),
      );
      return {
        heading: pick(statsDoc, "heading", lang) || fallback?.heading || "",
        accent:
          pick(statsDoc, "highlight", lang) || fallback?.accent || "",
        paragraph1:
          pick(statsDoc, "paragraph1", lang) || fallback?.paragraph1,
        paragraph2:
          pick(statsDoc, "paragraph2", lang) || fallback?.paragraph2,
        stats: stats.length > 0 ? stats : fallback?.stats,
      };
    }

    // Features-style document
    if (featuresDoc && pick(featuresDoc, "heading", lang)) {
      const features = pickList<WhyFeature>(featuresDoc, "features", lang)
        .filter((f) => f?.title?.trim() && f?.description?.trim())
        .map((f) => ({
          title: f.title.trim(),
          description: f.description.trim(),
        }));
      return {
        heading: pick(featuresDoc, "heading", lang) || fallback?.heading || "",
        accent:
          pick(featuresDoc, "subheading", lang) || fallback?.accent || "",
        features: features.length > 0 ? features : fallback?.features,
      };
    }
  } catch (error) {
    console.error(`Error fetching why section (${name}):`, error);
  }

  return fallback ?? null;
}

export async function fetchServiceProcess(
  name: string,
  lang: Lang,
  fallback?: ServiceProcessData,
): Promise<ServiceProcessData | null> {
  try {
    const doc = await client.fetch<RawDoc>(SERVICE_PROCESS_QUERY, { name });

    if (doc && pick(doc, "heading", lang)) {
      const steps = pickList<ProcessStep & { id?: number }>(
        doc,
        "steps",
        lang,
      )
        .filter((s) => s?.title?.trim() && s?.description?.trim())
        .map((s) => ({
          title: s.title.trim(),
          description: s.description.trim(),
        }));

      if (steps.length > 0) {
        return {
          heading: pick(doc, "heading", lang) || fallback?.heading || "",
          accent: pick(doc, "subheading", lang) || fallback?.accent,
          steps,
          imageSrc: pick(doc, "imageSrc", lang) || fallback?.imageSrc || undefined,
          imageAlt:
            pick(doc, "imageAlt", lang) || fallback?.imageAlt || undefined,
        };
      }
    }
  } catch (error) {
    console.error(`Error fetching process section (${name}):`, error);
  }

  return fallback ?? null;
}

export async function fetchServiceWho(
  name: string,
  lang: Lang,
  fallback?: ServiceWhoData,
): Promise<ServiceWhoData | null> {
  try {
    const doc = await client.fetch<RawDoc>(SERVICE_WHO_QUERY, { name });

    if (doc && pick(doc, "heading", lang)) {
      const phrases = pickList<string>(doc, "highlightedPhrases", lang)
        .map((p) => (typeof p === "string" ? p.trim() : ""))
        .filter(Boolean);

      if (phrases.length > 0 || fallback?.phrases?.length) {
        return {
          heading: pick(doc, "heading", lang) || fallback?.heading || "",
          accent:
            pick(doc, "subheading", lang) || fallback?.accent || undefined,
          introText:
            pick(doc, "introText", lang) || fallback?.introText || undefined,
          phrases: phrases.length > 0 ? phrases : (fallback?.phrases ?? []),
          outroText:
            pick(doc, "outroText", lang) || fallback?.outroText || undefined,
          forYou: fallback?.forYou,
          notForYou: fallback?.notForYou,
        };
      }
    }
  } catch (error) {
    console.error(`Error fetching who section (${name}):`, error);
  }

  return fallback ?? null;
}

export async function fetchServiceFaq(
  name: string,
  lang: Lang,
  fallback?: ServiceFaqData,
): Promise<ServiceFaqData | null> {
  try {
    const doc = await client.fetch<RawDoc>(SERVICE_FAQ_QUERY, { name });

    if (doc && pick(doc, "heading", lang)) {
      const faqs = pickList<ServiceFaqItem>(doc, "faqs", lang)
        .filter((f) => f?.question?.trim() && f?.answer?.trim())
        .map((f) => ({
          question: f.question.trim(),
          answer: f.answer.trim(),
        }));

      if (faqs.length > 0) {
        return {
          eyebrow:
            pick(doc, "eyebrow", lang) || fallback?.eyebrow || undefined,
          heading: pick(doc, "heading", lang) || fallback?.heading || "",
          subheading:
            pick(doc, "subheading", lang) || fallback?.subheading || undefined,
          ctaText:
            pick(doc, "ctaText", lang) || fallback?.ctaText || undefined,
          ctaHref:
            pick(doc, "ctaHref", lang) || fallback?.ctaHref || undefined,
          faqs,
        };
      }
    }
  } catch (error) {
    console.error(`Error fetching FAQ section (${name}):`, error);
  }

  return fallback ?? null;
}

export async function fetchServiceFit(
  name: string,
  lang: Lang,
  fallback?: ServiceFitData,
): Promise<ServiceFitData | null> {
  if (!name) return fallback ?? null;

  try {
    const doc = await client.fetch<RawDoc>(SERVICE_FIT_QUERY, { name });
    if (doc && pick(doc, "heading", lang)) {
      const forYou = pickList<string>(doc, "forYou", lang).filter(Boolean);
      const notForYou = pickList<string>(doc, "notForYou", lang).filter(Boolean);
      if (forYou.length > 0) {
        return {
          heading: pick(doc, "heading", lang) || fallback?.heading || "",
          accent: pick(doc, "accent", lang) || fallback?.accent || "",
          forYou,
          notForYou: notForYou.length > 0 ? notForYou : (fallback?.notForYou ?? []),
        };
      }
    }
  } catch (error) {
    console.error(`Error fetching fit section (${name}):`, error);
  }

  return fallback ?? null;
}

export async function fetchServiceCta(
  name: string,
  lang: Lang,
  fallback: WorksClosingCtaData,
): Promise<WorksClosingCtaData> {
  try {
    const doc = await client.fetch<RawDoc>(SERVICE_CTA_QUERY, { name });
    if (!doc) return fallback;

    const heading = pick(doc, "heading", lang);
    const subheading = pick(doc, "subheading", lang);
    // Use Sanity copy only when it is real copy for this language.
    const usableHeading = heading && heading !== "ብቁ ዶክተሮች";

    return {
      ...fallback,
      heading: usableHeading ? heading : fallback.heading,
      subheading:
        subheading && subheading !== "ብቁ ዶክተሮች"
          ? subheading
          : fallback.subheading,
      primaryButtonText:
        pick(doc, "primaryButtonText", lang) || fallback.primaryButtonText,
      primaryButtonUrl: normalizeUrl(
        typeof doc.primaryButtonUrl === "string" ? doc.primaryButtonUrl : "",
        fallback.primaryButtonUrl,
      ),
      secondaryButtonText:
        pick(doc, "secondaryButtonText", lang) || fallback.secondaryButtonText,
      secondaryButtonUrl: normalizeUrl(
        typeof doc.secondaryButtonUrl === "string"
          ? doc.secondaryButtonUrl
          : "",
        fallback.secondaryButtonUrl,
      ),
    };
  } catch (error) {
    console.error(`Error fetching CTA section (${name}):`, error);
    return fallback;
  }
}
