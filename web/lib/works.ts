import { client } from "@/src/sanity/client";
import {
  FEATURED_CASE_STUDY_DETAILS_QUERY,
  FEATURED_CASE_STUDY_QUERY,
  INDUSTRIES_SECTION_QUERY,
  WORKS_CTA_QUERY,
  WORKS_PROCESS_QUERY,
  WORKS_RESULTS_BAND_QUERY,
  WORKS_RESULTS_QUERY,
  WORKS_SERVICES_BRIDGE_QUERY,
  WORKS_TESTIMONIALS_FALLBACK_QUERY,
  WORKS_TESTIMONIALS_QUERY,
} from "@/sanity/queries/works";
import {
  worksFallbacks,
  type WorksClosingCtaData,
  type WorksProcessData,
  type WorksServiceIcon,
  type WorksServicesBridgeData,
} from "@/lib/worksFallbacks";
import { HERO_SECTION_QUERY_HOMEPAGE } from "@/sanity/queries/homepage";

// Hero Section

export type HeroSectionData = {
  badgeText_en?: string;
  badgeText_am?: string;
  headlineText1_en: string;
  headlineText1_am: string;
  headlineText2_en: string;
  headlineText2_am: string;
  headlineText3_en?: string;
  headlineText3_am?: string;
  subheading_en: string;
  subheading_am: string;
  primaryButtonText_en: string;
  primaryButtonText_am: string;
  primaryButtonUrl: string;
  secondaryButtonText_en: string;
  secondaryButtonText_am: string;
  secondaryButtonUrl: string;
};

export async function fetchHeroSection(
  name: string,
): Promise<HeroSectionData | null> {
  return await client.fetch(HERO_SECTION_QUERY_HOMEPAGE, { name });
}
export type FeaturedStat = {
  value?: string;
  label?: string;
  description?: string;
};

export type FeaturedCaseStudyData = {
  title_en: string;
  title_am: string;
  accent_en?: string;
  accent_am?: string;
  excerpt_en: string;
  excerpt_am: string;
  imageUrl: string;
  imageAlt: string;
  slug: string;
  clientName?: string;
  serviceName?: string;
  stats?: FeaturedStat[];
};

export async function fetchFeaturedCaseStudy(): Promise<FeaturedCaseStudyData | null> {
  const featured = await client.fetch<FeaturedCaseStudyData | null>(
    FEATURED_CASE_STUDY_QUERY,
  );

  if (!featured?.slug) return featured;

  const details = await client
    .fetch<{
      clientName?: string;
      serviceName?: string;
      resultsStat1?: FeaturedStat;
      resultsStat2?: FeaturedStat;
      resultsStat3?: FeaturedStat;
    } | null>(FEATURED_CASE_STUDY_DETAILS_QUERY, { slug: featured.slug })
    .catch(() => null);

  const stats = [
    details?.resultsStat1,
    details?.resultsStat2,
    details?.resultsStat3,
  ]
    .filter((stat): stat is FeaturedStat =>
      Boolean(stat?.value?.trim() && stat?.label?.trim()),
    )
    .slice(0, 3);

  return {
    ...featured,
    clientName: details?.clientName?.trim(),
    serviceName: details?.serviceName?.trim(),
    stats,
  };
}

export type WorksResultStat = {
  value: string;
  label: string;
};

export type WorksResultsBandContent = {
  eyebrow: string;
  heading: string;
  stats: WorksResultStat[];
};

function pickLang(
  doc: Record<string, unknown> | null | undefined,
  key: string,
  lang: "en" | "am",
  fallback: string,
): string {
  const raw = doc?.[`${key}_${lang}`];

  return typeof raw === "string" && raw.trim() ? raw.trim() : fallback;
}

export async function fetchWorksResults(
  lang: "en" | "am" = "en",
): Promise<WorksResultsBandContent> {
  const fallback = worksFallbacks[lang].results;

  try {
    const [counts, labels] = await Promise.all([
      client.fetch<{
        projects?: number;
        webProjects?: number;
        campaignProjects?: number;
        industries?: number;
      } | null>(WORKS_RESULTS_QUERY),
      client
        .fetch<Record<string, string | undefined> | null>(WORKS_RESULTS_BAND_QUERY)
        .catch(() => null),
    ]);

    const stats: WorksResultStat[] = [];

    if (counts?.projects) {
      stats.push({
        value: String(counts.projects),
        label: pickLang(labels, "labelProjects", lang, fallback.projects),
      });
    }
    if (counts?.industries) {
      stats.push({
        value: String(counts.industries),
        label: pickLang(labels, "labelIndustries", lang, fallback.industries),
      });
    }
    if (counts?.webProjects) {
      stats.push({
        value: String(counts.webProjects),
        label: pickLang(labels, "labelWeb", lang, fallback.web),
      });
    }
    if (counts?.campaignProjects) {
      stats.push({
        value: String(counts.campaignProjects),
        label: pickLang(labels, "labelCampaigns", lang, fallback.campaigns),
      });
    }

    return {
      eyebrow: pickLang(labels, "eyebrow", lang, fallback.eyebrow),
      heading: pickLang(labels, "heading", lang, fallback.heading),
      stats,
    };
  } catch (error) {
    console.error("Error fetching works results:", error);

    return { eyebrow: fallback.eyebrow, heading: fallback.heading, stats: [] };
  }
}

export async function fetchServicesBridge(
  lang: "en" | "am" = "en",
): Promise<WorksServicesBridgeData> {
  const fallback = worksFallbacks[lang].services;

  try {
    const doc = await client.fetch<{
      heading_en?: string;
      heading_am?: string;
      accentText_en?: string;
      accentText_am?: string;
      services_en?: Array<{
        title?: string;
        tagline?: string;
        points?: string[];
        ctaLabel?: string;
        href?: string;
        icon?: string;
      }>;
      services_am?: Array<{
        title?: string;
        tagline?: string;
        points?: string[];
        ctaLabel?: string;
        href?: string;
        icon?: string;
      }>;
    } | null>(WORKS_SERVICES_BRIDGE_QUERY);

    if (!doc) return fallback;

    const rawServices =
      (lang === "am" ? doc.services_am : doc.services_en) ?? [];

    const services = rawServices
      .filter((item) => item?.title?.trim() && item?.href?.trim())
      .map((item, index) => ({
        title: item.title!.trim(),
        tagline: (item.tagline ?? "").trim(),
        points: Array.isArray(item.points)
          ? item.points.map((point) => point.trim()).filter(Boolean)
          : [],
        ctaLabel:
          (item.ctaLabel ?? "").trim() ||
          fallback.services[index]?.ctaLabel ||
          "Explore service",
        href: item.href!.trim().replace(/^\/+/, ""),
        icon: (["web", "ads", "seo"].includes(item.icon ?? "")
          ? item.icon
          : (fallback.services[index]?.icon ?? "web")) as WorksServiceIcon,
      }));

    return {
      heading: pickLang(doc, "heading", lang, fallback.heading),
      accentText: pickLang(doc, "accentText", lang, fallback.accentText),
      services: services.length > 0 ? services : fallback.services,
    };
  } catch (error) {
    console.error("Error fetching services bridge:", error);

    return fallback;
  }
}

export async function fetchWorkProcess(
  lang: "en" | "am" = "en",
): Promise<WorksProcessData> {
  const fallback = worksFallbacks[lang].process;

  try {
    const doc = await client.fetch<{
      heading_en?: string;
      heading_am?: string;
      accentText_en?: string;
      accentText_am?: string;
      steps_en?: Array<{ title?: string; description?: string }>;
      steps_am?: Array<{ title?: string; description?: string }>;
    } | null>(WORKS_PROCESS_QUERY);

    if (!doc) return fallback;

    const rawSteps = (lang === "am" ? doc.steps_am : doc.steps_en) ?? [];
    const steps = rawSteps
      .filter((step) => step?.title?.trim() && step?.description?.trim())
      .map((step) => ({
        title: step.title!.trim(),
        description: step.description!.trim(),
      }));

    return {
      heading: pickLang(doc, "heading", lang, fallback.heading),
      accentText: pickLang(doc, "accentText", lang, fallback.accentText),
      steps: steps.length > 0 ? steps : fallback.steps,
    };
  } catch (error) {
    console.error("Error fetching work process:", error);

    return fallback;
  }
}

export async function fetchWorksCta(
  lang: "en" | "am" = "en",
): Promise<WorksClosingCtaData> {
  const fallback = worksFallbacks[lang].cta;

  try {
    const doc = await client.fetch<Record<string, string | undefined> | null>(
      WORKS_CTA_QUERY,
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
      note: doc[`note_${lang}`]?.trim() || doc.note_en?.trim() || fallback.note,
    };
  } catch (error) {
    console.error("Error fetching works CTA:", error);

    return fallback;
  }
}

export type WorkTestimonial = {
  quote: string;
  authorName: string;
  authorRole?: string;
  rating?: number;
  imageUrl?: string;
};

export type WorksTestimonialsData = {
  sectionHeading_en?: string;
  sectionHeading_am?: string;
  accentText_en?: string;
  accentText_am?: string;
  testimonials_en?: WorkTestimonial[];
  testimonials_am?: WorkTestimonial[];
};

export async function fetchWorksTestimonials(): Promise<WorksTestimonialsData | null> {
  try {
    const doc = await client.fetch<WorksTestimonialsData | null>(
      WORKS_TESTIMONIALS_QUERY,
    );

    if (doc && (doc.testimonials_en?.length || doc.testimonials_am?.length)) {
      return doc;
    }

    // Fallback: reuse real client quotes from case studies until the new section doc is filled.
    const raw = await client.fetch<WorkTestimonial[]>(
      WORKS_TESTIMONIALS_FALLBACK_QUERY,
    );

    const testimonials = (raw ?? [])
      .map((item) => ({
        quote: (item.quote ?? "").replace(/\s+/g, " ").trim(),
        authorName: (item.authorName ?? "").trim(),
        authorRole: (item.authorRole ?? "").trim(),
        rating: item.rating,
      }))
      .filter(
        (item) =>
          item.authorName && (item.quote.match(/[A-Za-z]/g)?.length ?? 0) > 30,
      )
      .slice(0, 6);

    if (testimonials.length === 0) return null;

    return { testimonials_en: testimonials };
  } catch (error) {
    console.error("Error fetching works testimonials:", error);

    return null;
  }
}

export type Industry = {
  name: string;
  emoji: string;
  comingSoon?: boolean;
};

export type IndustriesSectionData = {
  sectionHeading_en: string;
  sectionHeading_am: string;
  accentText_en: string;
  accentText_am: string;
  countLabel_en?: string;
  countLabel_am?: string;
  industries_en: Industry[];
  industries_am: Industry[];
};

export async function fetchIndustriesSection(): Promise<IndustriesSectionData | null> {
  const data = await client.fetch(INDUSTRIES_SECTION_QUERY);

  if (!data) return null;

  return {
    ...data,
    industries_en: data.industries_en ?? [],
    industries_am: data.industries_am ?? [],
  };
}
