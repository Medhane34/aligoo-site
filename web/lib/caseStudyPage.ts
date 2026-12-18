import { cache } from "react";

import type {
  CaseStudyCoreData,
  CaseStudyGoalData,
  CaseStudyImageGalleryData,
  CaseStudyOverviewData,
  CaseStudyPaginationData,
  CaseStudyResultsData,
  CaseStudyStrategyData,
  CaseStudyTestimonialData,
} from "@/types/CaseStudyTypes";
import type { Lang as WebLang, WebCaseStudyData } from "@/content/webCaseStudy";
import type {
  FacebookAdCaseStudyData,
  Lang as FacebookLang,
} from "@/content/facebookAdCaseStudy";
import { resolveCaseStudyTemplate } from "@/lib/caseStudyTemplate";
import {
  fetchWebCaseStudyDoc,
  mapLegacyCaseStudy,
  mapWebCaseStudyDoc,
} from "@/lib/webCaseStudy";
import {
  fetchFacebookAdCaseStudyDoc,
  mapFacebookAdCaseStudyDoc,
  mapLegacyFacebookAdCaseStudy,
} from "@/lib/facebookAdCaseStudy";
import {
  fetchCaseStudyCoreDataBySlug,
  fetchCaseStudyGoalDataBySlug,
  fetchCaseStudyImageGalleryDataBySlug,
  fetchCaseStudyOverviewBySlug,
  fetchCaseStudyPaginationDataBySlug,
  fetchCaseStudyResultsDataBySlug,
  fetchCaseStudyStrategyDataBySlug,
  fetchCaseStudyTestimonialDataBySlug,
} from "@/app/case-study/[slug]/CaseStudyData";

export type CaseStudyMeta = {
  title: string;
  description: string;
  imageUrl?: string;
};

type LegacyParts = {
  coreData: CaseStudyCoreData;
  overviewData: CaseStudyOverviewData | null;
  goalData: CaseStudyGoalData | null;
  strategyData: CaseStudyStrategyData | null;
  imageGalleryData: CaseStudyImageGalleryData | null;
  resultsData: CaseStudyResultsData | null;
  testimonialData: CaseStudyTestimonialData | null;
};

export type CaseStudyPageData =
  | {
      kind: "web";
      lang: WebLang;
      slug: string;
      data: WebCaseStudyData;
      pagination: CaseStudyPaginationData | null;
      meta: CaseStudyMeta;
    }
  | {
      kind: "facebook";
      lang: FacebookLang;
      slug: string;
      data: FacebookAdCaseStudyData;
      pagination: CaseStudyPaginationData | null;
      meta: CaseStudyMeta;
    }
  | {
      kind: "general";
      lang: Lang;
      slug: string;
      coreData: CaseStudyCoreData;
      overviewData: CaseStudyOverviewData | null;
      goalData: CaseStudyGoalData | null;
      strategyData: CaseStudyStrategyData | null;
      imageGalleryData: CaseStudyImageGalleryData | null;
      resultsData: CaseStudyResultsData | null;
      testimonialData: CaseStudyTestimonialData | null;
      pagination: CaseStudyPaginationData | null;
      meta: CaseStudyMeta;
    };

type Lang = WebLang;

async function fetchLegacyParts(slug: string): Promise<Omit<LegacyParts, "coreData">> {
  const [
    overviewData,
    goalData,
    strategyData,
    imageGalleryData,
    resultsData,
    testimonialData,
  ] = await Promise.all([
    fetchCaseStudyOverviewBySlug(slug),
    fetchCaseStudyGoalDataBySlug(slug),
    fetchCaseStudyStrategyDataBySlug(slug),
    fetchCaseStudyImageGalleryDataBySlug(slug),
    fetchCaseStudyResultsDataBySlug(slug),
    fetchCaseStudyTestimonialDataBySlug(slug),
  ]);

  return {
    overviewData,
    goalData,
    strategyData,
    imageGalleryData,
    resultsData,
    testimonialData,
  };
}

export const getCaseStudyPageData = cache(
  async (slug: string, lang: Lang): Promise<CaseStudyPageData | null> => {
    const [facebookDoc, webDoc, legacyCore] = await Promise.all([
      fetchFacebookAdCaseStudyDoc(slug),
      fetchWebCaseStudyDoc(slug),
      fetchCaseStudyCoreDataBySlug(slug),
    ]);

    const template = legacyCore
      ? resolveCaseStudyTemplate(legacyCore.service?.slug, legacyCore.template)
      : null;

    // 1. Localized Facebook Ads document.
    if (facebookDoc) {
      const [pagination, data] = await Promise.all([
        legacyCore ? fetchCaseStudyPaginationDataBySlug(slug) : null,
        Promise.resolve(mapFacebookAdCaseStudyDoc(facebookDoc, lang)),
      ]);

      return {
        kind: "facebook",
        lang,
        slug,
        data,
        pagination,
        meta: {
          title: data.content.title,
          description:
            data.content.excerpt ||
            "Read this Facebook Ads case study from Aligoo Digital Agency.",
          imageUrl: data.mainImage,
        },
      };
    }

    // 2. Existing Facebook Ads case study document, mapped to the new layout.
    if (legacyCore && template === "facebook-ads") {
      const [parts, pagination] = await Promise.all([
        fetchLegacyParts(slug),
        fetchCaseStudyPaginationDataBySlug(slug),
      ]);
      const data = mapLegacyFacebookAdCaseStudy(
        { coreData: legacyCore, ...parts },
        lang,
      );

      return {
        kind: "facebook",
        lang,
        slug,
        data,
        pagination,
        meta: {
          title: legacyCore.title,
          description:
            legacyCore.excerpt ||
            "Read this Facebook Ads case study from Aligoo Digital Agency.",
          imageUrl: legacyCore.mainImage,
        },
      };
    }

    // 3. Localized Web Design document.
    if (webDoc) {
      const [pagination, data] = await Promise.all([
        legacyCore ? fetchCaseStudyPaginationDataBySlug(slug) : null,
        Promise.resolve(mapWebCaseStudyDoc(webDoc, lang)),
      ]);

      return {
        kind: "web",
        lang,
        slug,
        data,
        pagination,
        meta: {
          title: data.content.title,
          description: data.content.excerpt,
          imageUrl: data.mainImage,
        },
      };
    }

    if (!legacyCore) return null;

    const [parts, pagination] = await Promise.all([
      fetchLegacyParts(slug),
      fetchCaseStudyPaginationDataBySlug(slug),
    ]);

    const meta: CaseStudyMeta = {
      title: legacyCore.title,
      description:
        legacyCore.excerpt || "Read this case study from Aligoo Digital Agency.",
      imageUrl: legacyCore.mainImage,
    };

    if (template === "web-design") {
      return {
        kind: "web",
        lang,
        slug,
        data: mapLegacyCaseStudy({ coreData: legacyCore, ...parts }, lang),
        pagination,
        meta,
      };
    }

    return {
      kind: "general",
      lang,
      slug,
      coreData: legacyCore,
      overviewData: parts.overviewData,
      goalData: parts.goalData,
      strategyData: parts.strategyData,
      imageGalleryData: parts.imageGalleryData,
      resultsData: parts.resultsData,
      testimonialData: parts.testimonialData,
      pagination,
      meta,
    };
  },
);
