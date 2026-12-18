import { Metadata } from "next";
import { notFound } from "next/navigation";

import CaseStudyPagination from "@/app/case-study/CaseStudyPagination";
import FacebookAdCaseStudy from "@/app/case-study/templates/FacebookAdCaseStudy";
import GeneralCaseStudy from "@/app/case-study/templates/GeneralCaseStudy";
import WebCaseStudy from "@/app/case-study/templates/WebCaseStudy";
import ScrollProgress from "@/app/case-study/[slug]/ScrollProgress";
import type { Lang } from "@/content/webCaseStudy";
import { getCaseStudyPageData } from "@/lib/caseStudyPage";
import { createPageMetadata } from "@/lib/seo";

const BASE_URL = "https://aligoo-digital.agency";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

function parseLang(value: string): Lang | null {
  if (value === "en") return "en";
  if (value === "am") return "am";
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = parseLang(rawLang);

  if (!lang) return {};

  const page = await getCaseStudyPageData(slug, lang);

  if (!page) return {};

  const { meta } = page;
  const url = `${BASE_URL}/${lang}/case-study/${slug}`;
  const title = `${meta.title} | Aligoo Digital Agency Case Study`;

  const base = createPageMetadata({
    pathnameWithoutLang: `/case-study/${slug}`,
    currentLang: lang,
    title,
    description: meta.description,
    keywords: [
      "case study",
      "digital marketing",
      "Aligoo",
      "Ethiopia",
      "Addis Ababa",
      ...(meta.title ? meta.title.split(" ") : []),
    ],
  });

  return {
    ...base,
    openGraph: {
      title,
      description: meta.description,
      url,
      type: "article",
      images: meta.imageUrl
        ? [
            {
              url: meta.imageUrl,
              width: 1200,
              height: 630,
              alt: meta.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: meta.description,
      images: meta.imageUrl ? [meta.imageUrl] : [],
    },
  };
}

export const revalidate = 60;

export default async function CaseStudyPage({ params }: Props) {
  const { lang: rawLang, slug } = await params;
  const lang = parseLang(rawLang);

  if (!lang) notFound();

  const page = await getCaseStudyPageData(slug, lang);

  if (!page) notFound();

  const { meta } = page;
  const url = `${BASE_URL}/${lang}/case-study/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    image: meta.imageUrl ? [meta.imageUrl] : [],
    inLanguage: lang === "am" ? "am-ET" : "en",
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: "Aligoo Digital Agency",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Aligoo Digital Agency",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/aligoo_favicon.png`,
      },
    },
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <ScrollProgress />

      {page.kind === "web" ? (
        <WebCaseStudy data={page.data} lang={lang} />
      ) : page.kind === "facebook" ? (
        <FacebookAdCaseStudy data={page.data} lang={lang} />
      ) : (
        <GeneralCaseStudy
          coreData={page.coreData}
          goalData={page.goalData}
          imageGalleryData={page.imageGalleryData}
          overviewData={page.overviewData}
          resultsData={page.resultsData}
          strategyData={page.strategyData}
          testimonialData={page.testimonialData}
        />
      )}

      {page.pagination && (
        <CaseStudyPagination lang={lang} paginationData={page.pagination} />
      )}
    </>
  );
}
