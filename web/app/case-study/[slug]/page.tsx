// app/case-studies/[slug]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";

import CaseStudyPagination from "../CaseStudyPagination";
import GeneralCaseStudy from "../templates/GeneralCaseStudy";
import WebCaseStudy from "../templates/WebCaseStudy";

import { resolveCaseStudyTemplate } from "@/lib/caseStudyTemplate";

import {
  fetchCaseStudyCoreDataBySlug,
  fetchCaseStudyOverviewBySlug,
  fetchCaseStudyGoalDataBySlug,
  fetchCaseStudyStrategyDataBySlug,
  fetchCaseStudyImageGalleryDataBySlug,
  fetchCaseStudyResultsDataBySlug,
  fetchCaseStudyTestimonialDataBySlug,
  fetchCaseStudyPaginationDataBySlug,
} from "./CaseStudyData";
import ScrollProgress from "./ScrollProgress";

import { client } from "@/src/sanity/client";

// --- CHANGED: Await params in generateMetadata ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params; // <-- Await the params Promise

  const caseStudy: any = await client.fetch(
    `*[_type == "caseStudy" && slug.current == $slug][0]{
      title,
      description,
      slug,
      mainImage{asset->{url}}
    }`,
    { slug },
  );

  if (!caseStudy) return notFound();

  return {
    title: `${caseStudy.title} | Aligoo Digital Agency Case Study`,
    description:
      caseStudy.description ||
      "Read this case study from Aligoo Digital Agency.",
    keywords: [
      "case study",
      "digital marketing",
      "Aligoo",
      "Ethiopia",
      "Addis Ababa",
      ...(caseStudy.title ? caseStudy.title.split(" ") : []),
    ],
    alternates: {
      canonical: `https://aligoo-digital.agency/case-study/${slug}`,
    },
    openGraph: {
      title: caseStudy.title,
      description: caseStudy.description,
      url: `https://aligoo-digital.agency/case-study/${slug}`,
      type: "article",
      images: caseStudy.mainImage?.asset?.url
        ? [
            {
              url: caseStudy.mainImage.asset.url,
              width: 1200,
              height: 630,
              alt: caseStudy.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: caseStudy.title,
      description: caseStudy.description,
      images: caseStudy.mainImage?.asset?.url
        ? [caseStudy.mainImage.asset.url]
        : [],
    },
  };
}

// --- CHANGED: Await params in the page component ---
interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60; // Rebuild every minute

export default async function CaseStudyDetails({ params }: Props) {
  const { slug } = await params; // <-- Await the params Promise

  // Fetch only the data we need for now
  const [
    coreData,
    overviewData,
    goalData,
    strategyData,
    imageGalleryData,
    resultsData,
    testimonialData,
    fetchedPaginationData,
  ] = await Promise.all([
    fetchCaseStudyCoreDataBySlug(slug),
    fetchCaseStudyOverviewBySlug(slug),
    fetchCaseStudyGoalDataBySlug(slug),
    fetchCaseStudyStrategyDataBySlug(slug),
    fetchCaseStudyImageGalleryDataBySlug(slug),
    fetchCaseStudyResultsDataBySlug(slug),
    fetchCaseStudyTestimonialDataBySlug(slug),
    fetchCaseStudyPaginationDataBySlug(slug),
  ]);

  if (!coreData) {
    notFound();
  }

  // One route, three layouts. The Sanity field wins; else the service decides.
  const template = resolveCaseStudyTemplate(
    coreData.service?.slug,
    coreData.template,
  );

  return (
    <>
      <ScrollProgress />

      {template === "web-design" ? (
        <WebCaseStudy
          coreData={coreData}
          goalData={goalData}
          imageGalleryData={imageGalleryData}
          overviewData={overviewData}
          resultsData={resultsData}
          strategyData={strategyData}
          testimonialData={testimonialData}
        />
      ) : (
        <GeneralCaseStudy
          coreData={coreData}
          goalData={goalData}
          imageGalleryData={imageGalleryData}
          overviewData={overviewData}
          resultsData={resultsData}
          strategyData={strategyData}
          testimonialData={testimonialData}
        />
      )}

      {fetchedPaginationData && (
        <CaseStudyPagination paginationData={fetchedPaginationData} />
      )}
    </>
  );
}
