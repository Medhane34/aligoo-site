import type {
  CaseStudyCoreData,
  CaseStudyGoalData,
  CaseStudyImageGalleryData,
  CaseStudyOverviewData,
  CaseStudyResultsData,
  CaseStudyStrategyData,
  CaseStudyTestimonialData,
} from "@/types/CaseStudyTypes";
import { client } from "@/src/sanity/client";
import { FACEBOOK_AD_CASE_STUDY_QUERY } from "@/sanity/queries/facebookAdCaseStudy";
import {
  facebookAdCaseStudyFallbacks,
  facebookAdCaseStudyUi,
  type FacebookAdCaseStudyContent,
  type FacebookAdCaseStudyData,
  type FacebookAdCaseStudyUi,
  type Lang,
} from "@/content/facebookAdCaseStudy";

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function list(value: unknown): string[] {
  return Array.isArray(value)
    ? value.map((item) => str(item)).filter(Boolean)
    : [];
}

export function getFacebookAdCaseStudyUi(
  lang: Lang,
): FacebookAdCaseStudyUi {
  return facebookAdCaseStudyUi[lang] ?? facebookAdCaseStudyUi.en;
}

type LooseLocale = Partial<FacebookAdCaseStudyContent> | null | undefined;

function pickArray<T>(...candidates: (T[] | undefined)[]): T[] {
  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.length > 0) return candidate;
  }
  return [];
}

/** Merge objects item by item so a missing image in Amharic can use the English image. */
function mergeItemArray<T extends Record<string, any>>(
  base: T[] | undefined,
  override: T[] | undefined,
): T[] {
  if (!Array.isArray(override) || override.length === 0) return base ?? [];

  return override.map((item, index) => ({
    ...(base?.[index] ?? {}),
    ...Object.fromEntries(
      Object.entries(item ?? {}).filter(
        ([, value]) =>
          value !== null &&
          value !== undefined &&
          !(typeof value === "string" && value.trim() === "") &&
          !(Array.isArray(value) && value.length === 0),
      ),
    ),
  })) as T[];
}

function normalizeLocale(
  raw: LooseLocale,
  english: LooseLocale,
  fallback: FacebookAdCaseStudyContent,
): FacebookAdCaseStudyContent {
  const pick = (key: "title" | "clientName" | "excerpt" | "industry" | "duration") =>
    str(raw?.[key]) || str(english?.[key]) || fallback[key] || "";

  const overview = {
    title:
      str(raw?.overview?.title) ||
      str(english?.overview?.title) ||
      fallback.overview.title,
    description:
      str(raw?.overview?.description) ||
      str(english?.overview?.description) ||
      fallback.overview.description,
    imageUrl: raw?.overview?.imageUrl || english?.overview?.imageUrl,
    imageAlt: raw?.overview?.imageAlt || english?.overview?.imageAlt,
  };

  const challenge = {
    title:
      str(raw?.challenge?.title) ||
      str(english?.challenge?.title) ||
      fallback.challenge.title,
    body:
      str(raw?.challenge?.body) ||
      str(english?.challenge?.body) ||
      fallback.challenge.body,
  };

  const goal = {
    title: str(raw?.goal?.title) || str(english?.goal?.title) || fallback.goal.title,
    body: str(raw?.goal?.body) || str(english?.goal?.body) || fallback.goal.body,
  };

  const introHeading =
    str(raw?.strategy?.heading) || str(english?.strategy?.heading);
  const introBody = str(raw?.strategy?.intro) || str(english?.strategy?.intro);
  const englishBlocks = english?.strategy?.blocks ?? fallback.strategy.blocks;
  const strategyBlocks = mergeItemArray(englishBlocks, raw?.strategy?.blocks)
    .map((block) => ({
      heading: str(block?.heading),
      body: str(block?.body),
      imageUrl: block?.imageUrl,
      imageAlt: block?.imageAlt,
    }))
    .filter((block) => (block.heading && block.body) || block.imageUrl);

  const englishImages = english?.creatives?.images ?? fallback.creatives.images;
  const creativeImages = mergeItemArray(englishImages, raw?.creatives?.images)
    .map((image) => ({
      imageUrl: image?.imageUrl,
      imageAlt: image?.imageAlt,
      caption: str(image?.caption) || undefined,
    }))
    .filter((image) => image.imageUrl || image.caption);

  const englishStats = english?.results?.stats ?? fallback.results.stats;
  const stats = mergeItemArray(englishStats, raw?.results?.stats)
    .map((stat) => ({
      value: str(stat?.value),
      label: str(stat?.label),
      description: str(stat?.description) || undefined,
    }))
    .filter((stat) => stat.value && stat.label);

  // The testimonial is optional. Show it only when a document has one.
  const testimonialSource = raw?.testimonial ?? english?.testimonial;
  const testimonial =
    testimonialSource &&
    (str(testimonialSource.quote) || str(testimonialSource.authorName))
      ? {
          quote:
            str(raw?.testimonial?.quote) || str(english?.testimonial?.quote),
          authorName:
            str(raw?.testimonial?.authorName) ||
            str(english?.testimonial?.authorName),
          authorPosition:
            str(raw?.testimonial?.authorPosition) ||
            str(english?.testimonial?.authorPosition) ||
            undefined,
          rating:
            raw?.testimonial?.rating ??
            english?.testimonial?.rating ??
            undefined,
        }
      : undefined;

  const services = pickArray(
    list(raw?.services),
    list(english?.services),
    fallback.services,
  );

  return {
    title: pick("title"),
    clientName: pick("clientName"),
    excerpt: pick("excerpt"),
    industry: pick("industry"),
    duration: pick("duration"),
    services,
    overview,
    challenge,
    goal,
    strategy: {
      heading: introHeading || fallback.strategy.heading,
      intro: introBody || fallback.strategy.intro,
      blocks:
        strategyBlocks.length > 0 ? strategyBlocks : fallback.strategy.blocks,
    },
    creatives: {
      heading:
        str(raw?.creatives?.heading) ||
        str(english?.creatives?.heading) ||
        fallback.creatives.heading,
      description:
        str(raw?.creatives?.description) ||
        str(english?.creatives?.description) ||
        fallback.creatives.description,
      images: creativeImages,
    },
    results: {
      heading:
        str(raw?.results?.heading) ||
        str(english?.results?.heading) ||
        fallback.results.heading,
      body:
        str(raw?.results?.body) ||
        str(english?.results?.body) ||
        fallback.results.body,
      stats: stats.length > 0 ? stats : fallback.results.stats,
    },
    testimonial,
  };
}

export async function fetchFacebookAdCaseStudyDoc(
  slug: string,
): Promise<any | null> {
  try {
    return await client.fetch(FACEBOOK_AD_CASE_STUDY_QUERY, { slug });
  } catch (error) {
    console.error(`Error fetching facebookAdCaseStudy "${slug}":`, error);
    return null;
  }
}

export function mapFacebookAdCaseStudyDoc(
  doc: any,
  lang: Lang,
): FacebookAdCaseStudyData {
  const fallback =
    facebookAdCaseStudyFallbacks[lang] ?? facebookAdCaseStudyFallbacks.en;
  const englishFallback = facebookAdCaseStudyFallbacks.en;
  const english = doc?.en as LooseLocale;
  const localized = doc?.[lang] as LooseLocale;

  const content = normalizeLocale(
    localized,
    english,
    lang === "am" ? fallback : englishFallback,
  );

  return {
    slug: str(doc?.slug),
    publishedAt: doc?.publishedAt,
    mainImage: doc?.mainImage,
    mainImageAlt: doc?.mainImageAlt,
    content,
  };
}

const INDUSTRY_LABELS: Record<string, string> = {
  "food-beverage": "Food & Beverage",
  "fashion-apparel": "Fashion & Apparel",
  "health-wellness": "Health & Wellness",
  "education-training": "Education & Training",
  "real-estate": "Real Estate",
  "beauty-care": "Beauty & Personal Care",
  "events-entertainment": "Events & Entertainment",
  "retail-ecommerce": "Retail & E-commerce",
  "professional-services": "Professional Services",
  "tech-saas": "Tech & SaaS",
};

function readableIndustry(value?: string | null) {
  if (!value) return undefined;
  return INDUSTRY_LABELS[value] ?? value;
}

function readableServiceName(name?: string | null) {
  if (!name) return undefined;
  const clean = name.replace(/-/g, " ").trim();
  return clean.toLowerCase() === "facebook ad" ? "Facebook Ads" : clean;
}

export type LegacyFacebookAdCaseStudyParts = {
  coreData: CaseStudyCoreData;
  overviewData: CaseStudyOverviewData | null;
  goalData: CaseStudyGoalData | null;
  strategyData: CaseStudyStrategyData | null;
  imageGalleryData: CaseStudyImageGalleryData | null;
  resultsData: CaseStudyResultsData | null;
  testimonialData: CaseStudyTestimonialData | null;
};

/**
 * Map an existing `caseStudy` document (Facebook Ads service) into the new
 * Facebook Ads template shape. This keeps the live Facebook case studies
 * working before each localized `facebookAdCaseStudy` document is entered.
 */
export function mapLegacyFacebookAdCaseStudy(
  parts: LegacyFacebookAdCaseStudyParts,
  _lang: Lang,
): FacebookAdCaseStudyData {
  const {
    coreData,
    overviewData,
    goalData,
    strategyData,
    imageGalleryData,
    resultsData,
    testimonialData,
  } = parts;

  const blocks = [
    strategyData?.strategyBlock1,
    strategyData?.strategyBlock2,
    strategyData?.strategyBlock3,
  ]
    .filter((block): block is NonNullable<typeof block> =>
      Boolean(block?.heading),
    )
    .map((block) => ({
      heading: str(block.heading),
      body: str(block.body),
      imageUrl: block.imageUrl,
      imageAlt: block.imageAlt,
    }))
    .filter((block) => block.heading && (block.body || block.imageUrl));

  const galleryImages = [
    imageGalleryData?.galleryImage1,
    imageGalleryData?.galleryImage2,
    imageGalleryData?.galleryImage3,
  ]
    .filter((item): item is NonNullable<typeof item> =>
      Boolean(item?.imageUrl),
    )
    .map((item) => ({
      imageUrl: item.imageUrl,
      imageAlt: item.imageAlt,
      caption: item.caption || undefined,
    }));

  const stats = [
    resultsData?.resultsStat1,
    resultsData?.resultsStat2,
    resultsData?.resultsStat3,
  ]
    .filter((stat): stat is NonNullable<typeof stat> =>
      Boolean(stat?.value && stat?.label),
    )
    .map((stat) => ({
      value: str(stat.value),
      label: str(stat.label),
      description: stat.description || undefined,
    }));

  const services = pickArray(
    list(coreData.servicesList),
    list([
      readableServiceName(coreData.service?.name),
    ].filter(Boolean) as string[]),
  );

  const testimonial =
    testimonialData?.testimonialQuote &&
    testimonialData.testimonialAuthorName?.trim()
      ? {
          quote: testimonialData.testimonialQuote,
          authorName: testimonialData.testimonialAuthorName,
          authorPosition:
            testimonialData.testimonialAuthorPosition || undefined,
          rating: testimonialData.rating || undefined,
        }
      : undefined;

  return {
    slug: coreData.slug,
    publishedAt: coreData.publishedAt,
    mainImage: coreData.mainImage,
    mainImageAlt: coreData.mainImageAlt,
    content: {
      title: coreData.title,
      clientName: coreData.clientName || coreData.service?.name || "",
      excerpt: coreData.excerpt || "",
      industry: readableIndustry(coreData.industry),
      services,
      duration: coreData.projectDuration || undefined,
      overview: {
        title: overviewData?.overviewTitle || "",
        description: overviewData?.overviewDescription || "",
        imageUrl: overviewData?.heroImageUrl,
        imageAlt: overviewData?.heroImageAlt,
      },
      challenge: {
        title: "",
        body: coreData.challengeSummary || "",
      },
      goal: {
        title: goalData?.goalTitle || "",
        body: goalData?.goalBody || "",
      },
      strategy: {
        heading: strategyData?.strategyIntroHeading || "",
        intro: strategyData?.strategyIntroBody || "",
        blocks,
      },
      creatives: {
        heading: imageGalleryData?.galleryHeading || "",
        description: imageGalleryData?.galleryDescription || "",
        images: galleryImages,
      },
      results: {
        heading: resultsData?.resultsHeading || "",
        body: resultsData?.resultsBody || "",
        stats,
      },
      testimonial,
    },
  };
}
