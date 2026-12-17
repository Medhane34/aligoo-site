// src/lib/about.ts

import { client } from "@/src/sanity/client";
import {
  ABOUT_CTA_QUERY,
  ABOUT_JOURNEY_QUERY,
  ABOUT_PAGE_QUERY,
} from "@/sanity/queries/about";
import {
  aboutFallbacks,
  type AboutClosingCtaData,
  type AboutJourneyData,
} from "@/lib/aboutFallbacks";

// ────────────────────────────────────────────────
// Existing types (Intro + Values) – no change
export type AboutIntroSectionData = {
  mainHeading: string;
  introText: string;
  founded: string;
  focus: string;
  campaignsLaunched: string;
  momentsProudOf: string;
};

export type ValueCard = {
  emoji: string;
  title: string;
  description: string;
  bgColor: string;
  textColor?: string;
};

export type ValuesSectionData = {
  sectionHeading: string;
  accentText: string;
  buttonText?: string;
  buttonUrl?: string;
  values: ValueCard[];
};

// ────────────────────────────────────────────────
// New type for Our Way section
export type OurWaySectionData = {
  tabProblem: string;
  tabOurWay: string;
  problemHeadline: string;
  problemText: string;
  problemPoints: string[];
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialRole: string;
  ourWayPoints: {
    number: string;
    heading: string;
    description: string;
  }[];
  imageProblemUrl?: string;
  imageOurWay1Url?: string;
  imageOurWay2Url?: string;
};

export type MeaningSectionData = {
  mainHeading: string;
  pronunciation: string;
  definitionLines: string[];
  tagline: string;
  audioUrl?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  yearsOfExperience?: string;
  superpower?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
  department?: string;
  departmentColor?: string;
  firstNameColor?: string;
  lastNameColor?: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type TeamSectionData = {
  heading: string;
  subheading: string;
  members: TeamMember[];
};
// ────────────────────────────────────────────────
// Unified data type
export type AboutPageData = {
  intro: AboutIntroSectionData | null;
  values: ValuesSectionData | null;
  ourWay: OurWaySectionData | null;
  meaning: MeaningSectionData | null;
  team: TeamSectionData | null;
};

// ────────────────────────────────────────────────
// The single fetch function
export async function fetchAboutPageData(
  lang: "en" | "am" = "en",
): Promise<AboutPageData> {
  try {
    const data = await client.fetch<AboutPageData>(ABOUT_PAGE_QUERY, { lang });

    return {
      intro: data.intro && data.intro.mainHeading ? data.intro : null,
      values: data.values && data.values.values?.length ? data.values : null,
      ourWay: data.ourWay && data.ourWay.tabProblem ? data.ourWay : null,
      meaning: data.meaning && data.meaning.mainHeading ? data.meaning : null,
      team: data.team && data.team.members?.length ? data.team : null,
    };
  } catch (err) {
    console.error("About page fetch failed:", err);

    return {
      intro: null,
      values: null,
      ourWay: null,
      meaning: null,
      team: null,
    };
  }
}

function pickLang(
  doc: Record<string, unknown> | null | undefined,
  key: string,
  lang: "en" | "am",
  fallback: string,
): string {
  const raw = doc?.[`${key}_${lang}`];

  return typeof raw === "string" && raw.trim() ? raw.trim() : fallback;
}

export async function fetchAboutJourney(
  lang: "en" | "am" = "en",
): Promise<AboutJourneyData> {
  const fallback = aboutFallbacks[lang].journey;

  try {
    const doc = await client.fetch<{
      heading?: string;
      accentText?: string;
      milestones?: Array<{
        year?: string;
        title?: string;
        description?: string;
      }>;
    } | null>(ABOUT_JOURNEY_QUERY, { lang });

    const milestones = (doc?.milestones ?? [])
      .filter(
        (item) =>
          item?.year?.trim() && item?.title?.trim() && item?.description?.trim(),
      )
      .map((item) => ({
        year: item.year!.trim(),
        title: item.title!.trim(),
        description: item.description!.trim(),
      }));

    return {
      heading: doc?.heading?.trim() || fallback.heading,
      accentText: doc?.accentText?.trim() || fallback.accentText,
      milestones: milestones.length > 0 ? milestones : fallback.milestones,
    };
  } catch (error) {
    console.error("Error fetching about journey:", error);

    return fallback;
  }
}

export async function fetchAboutCta(
  lang: "en" | "am" = "en",
): Promise<AboutClosingCtaData> {
  const fallback = aboutFallbacks[lang].cta;

  try {
    const doc = await client.fetch<Record<string, string | undefined> | null>(
      ABOUT_CTA_QUERY,
      { lang },
    );

    if (!doc) return fallback;

    return {
      badge: pickLang(doc, "badge", lang, fallback.badge),
      heading: pickLang(doc, "heading", lang, fallback.heading),
      subheading: pickLang(doc, "subheading", lang, fallback.subheading),
      primaryButtonText: pickLang(
        doc,
        "primaryButtonText",
        lang,
        fallback.primaryButtonText,
      ),
      primaryButtonUrl:
        doc.primaryButtonUrl?.trim() || fallback.primaryButtonUrl,
      secondaryButtonText: pickLang(
        doc,
        "secondaryButtonText",
        lang,
        fallback.secondaryButtonText,
      ),
      secondaryButtonUrl:
        doc.secondaryButtonUrl?.trim() || fallback.secondaryButtonUrl,
      note: pickLang(doc, "note", lang, fallback.note),
    };
  } catch (error) {
    console.error("Error fetching about CTA:", error);

    return fallback;
  }
}
