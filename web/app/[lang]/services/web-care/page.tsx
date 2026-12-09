/* eslint-disable prettier/prettier */

import { Metadata } from "next";

import { createPageMetadata } from "@/lib/seo";
import { getWebCareContent } from "@/lib/webCare";
import type { Lang } from "@/content/webCare";

import WebCareHero from "./_components/WebCareHero";
import WebCarePillars from "./_components/WebCarePillars";
import WebCarePricing, { WebCareLimits } from "./_components/WebCarePricing";
import WebCareStory from "./_components/WebCareStory";
import WebCareHealthCheck from "./_components/WebCareHealthCheck";
import WebCareClosing from "./_components/WebCareClosing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Lang = lang === "am" ? "am" : "en";
  const copy = await getWebCareContent(locale);

  return createPageMetadata({
    pathnameWithoutLang: "/services/web-care",
    currentLang: locale,
    title: copy.metadata.title,
    description: copy.metadata.description,
    keywords:
      locale === "am"
        ? ["የዌብሳይት እንክብካቤ", "ዌብሳይት ጥገና", "ማስተናገድ", "ደህንነት", "አሊጎ"]
        : [
            "website care",
            "website maintenance",
            "managed hosting",
            "website security",
            "Aligoo",
          ],
  });
}

export const revalidate = 3600;

export default async function WebCarePage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;
  const locale: Lang = lang === "am" ? "am" : "en";
  const copy = await getWebCareContent(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name:
      locale === "am"
        ? "የዌብሳይት እንክብካቤ አገልግሎት"
        : "Website Care Service",
    serviceType: "Website maintenance and hosting care",
    description: copy.metadata.description,
    url: `https://aligoo-digital.agency/${locale}/services/web-care`,
    inLanguage: locale === "am" ? "am-ET" : "en",
    provider: {
      "@type": "Organization",
      name: "Aligoo Digital Marketing Agency",
      url: "https://aligoo-digital.agency",
    },
    areaServed: {
      "@type": "Country",
      name: "Ethiopia",
    },
    offers: copy.pricing.plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.promise,
      price: plan.monthly,
      priceCurrency: "ETB",
      url: `https://aligoo-digital.agency/${locale}/services/web-care#pricing`,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.monthly,
        priceCurrency: "ETB",
        unitText: "MONTH",
      },
    })),
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />

      <WebCareHero content={copy} lang={locale} />

      <div className="section-deferred">
        <WebCarePillars content={copy} lang={locale} />
      </div>

      <div className="section-deferred">
        <WebCarePricing content={copy} lang={locale} />
      </div>

      <div className="section-deferred">
        <WebCareLimits content={copy} lang={locale} />
      </div>

      <div className="section-deferred">
        <WebCareStory content={copy} lang={locale} />
      </div>

      <div className="section-deferred">
        <WebCareHealthCheck content={copy} lang={locale} />
      </div>

      <div className="section-deferred">
        <WebCareClosing content={copy} lang={locale} />
      </div>
    </>
  );
}
