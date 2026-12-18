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
import { WEB_CASE_STUDY_QUERY } from "@/sanity/queries/webCaseStudy";
import {
  webCaseStudyFallbacks,
  webCaseStudyUi,
  type Lang,
  type WebCaseStudyContent,
  type WebCaseStudyData,
  type WebCaseStudyUi,
} from "@/content/webCaseStudy";

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function list(value: unknown): string[] {
  return Array.isArray(value)
    ? value.map((item) => str(item)).filter(Boolean)
    : [];
}

export function getWebCaseStudyUi(lang: Lang): WebCaseStudyUi {
  return webCaseStudyUi[lang] ?? webCaseStudyUi.en;
}

type LooseLocale = Partial<WebCaseStudyContent> | null | undefined;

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
  fallback: WebCaseStudyContent,
): WebCaseStudyContent {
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

  const goal = {
    title: str(raw?.goal?.title) || str(english?.goal?.title) || fallback.goal.title,
    body: str(raw?.goal?.body) || str(english?.goal?.body) || fallback.goal.body,
  };

  const introHeading = str(raw?.approach?.heading) || str(english?.approach?.heading);
  const introBody = str(raw?.approach?.intro) || str(english?.approach?.intro);
  const englishBlocks = english?.approach?.blocks ?? fallback.approach.blocks;
  const approachBlocks = mergeItemArray(
    englishBlocks,
    raw?.approach?.blocks,
  )
    .map((block) => ({
      heading: str(block?.heading),
      body: str(block?.body),
      imageUrl: block?.imageUrl,
      imageAlt: block?.imageAlt,
    }))
    .filter(
      (block) =>
        (block.heading && block.body) || block.imageUrl,
    );

  const englishImages = english?.gallery?.images ?? fallback.gallery.images;
  const galleryImages = mergeItemArray(englishImages, raw?.gallery?.images)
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

  const testimonialSource = raw?.testimonial ?? english?.testimonial;
  const testimonial =
    testimonialSource &&
    (str(testimonialSource.quote) || str(testimonialSource.authorName))
      ? {
          quote:
            str(raw?.testimonial?.quote) ||
            str(english?.testimonial?.quote) ||
            str(fallback.testimonial?.quote),
          authorName:
            str(raw?.testimonial?.authorName) ||
            str(english?.testimonial?.authorName) ||
            str(fallback.testimonial?.authorName),
          authorPosition:
            str(raw?.testimonial?.authorPosition) ||
            str(english?.testimonial?.authorPosition) ||
            str(fallback.testimonial?.authorPosition) ||
            undefined,
          rating:
            raw?.testimonial?.rating ??
            english?.testimonial?.rating ??
            fallback.testimonial?.rating,
        }
      : fallback.testimonial;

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
    goal,
    approach: {
      heading: introHeading || fallback.approach.heading,
      intro: introBody || fallback.approach.intro,
      blocks:
        approachBlocks.length > 0 ? approachBlocks : fallback.approach.blocks,
    },
    gallery: {
      heading:
        str(raw?.gallery?.heading) ||
        str(english?.gallery?.heading) ||
        fallback.gallery.heading,
      description:
        str(raw?.gallery?.description) ||
        str(english?.gallery?.description) ||
        fallback.gallery.description,
      images: galleryImages,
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

export async function fetchWebCaseStudyDoc(slug: string): Promise<any | null> {
  try {
    return await client.fetch(WEB_CASE_STUDY_QUERY, { slug });
  } catch (error) {
    console.error(`Error fetching webCaseStudy "${slug}":`, error);
    return null;
  }
}

export function mapWebCaseStudyDoc(doc: any, lang: Lang): WebCaseStudyData {
  const fallback = webCaseStudyFallbacks[lang] ?? webCaseStudyFallbacks.en;
  const englishFallback = webCaseStudyFallbacks.en;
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
    liveSiteUrl: doc?.liveSiteUrl || undefined,
    liveSitePreview: doc?.liveSitePreview || undefined,
    techStack: list(doc?.techStack),
    teamMembers: Array.isArray(doc?.teamMembers)
      ? doc.teamMembers
          .filter((member: any) => str(member?.name))
          .map((member: any) => ({
            name: str(member.name),
            role: str(member.role) || undefined,
            image: member.image || undefined,
          }))
      : [],
    content,
  };
}

export type LegacyCaseStudyParts = {
  coreData: CaseStudyCoreData;
  overviewData: CaseStudyOverviewData | null;
  goalData: CaseStudyGoalData | null;
  strategyData: CaseStudyStrategyData | null;
  imageGalleryData: CaseStudyImageGalleryData | null;
  resultsData: CaseStudyResultsData | null;
  testimonialData: CaseStudyTestimonialData | null;
};

/**
 * Map an existing `caseStudy` document into the new Web template shape.
 * This keeps every live Web case study working before its localized
 * `webCaseStudy` document is entered in Studio.
 */
export function mapLegacyCaseStudy(
  parts: LegacyCaseStudyParts,
  _lang: Lang,
): WebCaseStudyData {
  const {
    coreData,
    overviewData,
    goalData,
    strategyData,
    imageGalleryData,
    resultsData,
    testimonialData,
  } = parts;

  const blocks = [strategyData?.strategyBlock1, strategyData?.strategyBlock2, strategyData?.strategyBlock3]
    .filter((block): block is NonNullable<typeof block> => Boolean(block?.heading))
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
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.imageUrl))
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
    .filter((stat): stat is NonNullable<typeof stat> => Boolean(stat?.value && stat?.label))
    .map((stat) => ({
      value: str(stat.value),
      label: str(stat.label),
      description: stat.description || undefined,
    }));

  const services =
    coreData.servicesList && coreData.servicesList.length > 0
      ? coreData.servicesList
      : coreData.service?.name
        ? [coreData.service.name]
        : [];

  const testimonial =
    testimonialData?.testimonialQuote && testimonialData.testimonialAuthorName
      ? {
          quote: testimonialData.testimonialQuote,
          authorName: testimonialData.testimonialAuthorName,
          authorPosition: testimonialData.testimonialAuthorPosition || undefined,
          rating: testimonialData.rating || undefined,
        }
      : undefined;

  return {
    slug: coreData.slug,
    publishedAt: coreData.publishedAt,
    mainImage: coreData.mainImage,
    mainImageAlt: coreData.mainImageAlt,
    liveSiteUrl: coreData.liveSiteUrl || undefined,
    liveSitePreview: coreData.liveSitePreview || undefined,
    techStack: coreData.techStack ?? [],
    teamMembers: coreData.teamMembers ?? [],
    content: {
      title: coreData.title,
      clientName: coreData.clientName || coreData.service?.name || "",
      excerpt: coreData.excerpt || "",
      industry: coreData.industry || undefined,
      services,
      duration: coreData.projectDuration || undefined,
      overview: {
        title: overviewData?.overviewTitle || "",
        description: overviewData?.overviewDescription || "",
        imageUrl: overviewData?.heroImageUrl,
        imageAlt: overviewData?.heroImageAlt,
      },
      goal: {
        title: goalData?.goalTitle || "",
        body: goalData?.goalBody || "",
      },
      approach: {
        heading: strategyData?.strategyIntroHeading || "",
        intro: strategyData?.strategyIntroBody || "",
        blocks,
      },
      gallery: {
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
