import { Metadata } from "next";

import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import HeroDigitalSectionWrapper from "@/wrappers/services/digital-marketing/HeroDigitalWrapper";
import ServiceCtaWrapper from "@/wrappers/services/ServiceCtaWrapper";
import ServiceFaqWrapper from "@/wrappers/services/ServiceFaqWrapper";
import ServiceProcessWrapper from "@/wrappers/services/ServiceProcessWrapper";
import ServiceWhoWrapper from "@/wrappers/services/ServiceWhoWrapper";
import ServiceWhyWrapper from "@/wrappers/services/ServiceWhyWrapper";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === "am" ? "am" : "en";
  return createPageMetadata({
    pathnameWithoutLang: "/services/digital-marketing",
    currentLang: locale,
    title:
      locale === "am"
        ? "አሊጎ ዲጂታል ማርኬቲንግ ስትራቴጂ አግልግሎት| Aligoo"
        : "Digital Marketing Strategy | Aligoo Digital Agency",
    description:
      locale === "am"
        ? "የሚያሸንፍ ዲጂታል ማርኪቲንግ ስትራቴጂ ይፈልጋሉ? አሊጎ ሁሉንም ዲጂታል ቻናሎችህን — ማስታወቂያ፣ SEO፣ ኮንተንት — ወደ አንድ ብቻ ግብ ያስተካክላል፡ እድገት። 🚀"
        : "Need a winning digital marketing strategy? Aligoo aligns all your digital channels — ads, SEO, content — toward one goal: growth.",
  });
}

export const revalidate = 3600;

export default async function IndexPage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;

  return (
    <>
      <HeroDigitalSectionWrapper lang={lang} />
      <div id="whyServiceWorksSection-Digital">
        <ServiceWhyWrapper
          lang={lang}
          service="digital-marketing"
          variant="campaign"
        />
      </div>
      <ServiceProcessWrapper
        lang={lang}
        service="digital-marketing"
        variant="campaign"
      />
      <ServiceWhoWrapper
        lang={lang}
        service="digital-marketing"
        variant="campaign"
      />
      <ServiceFaqWrapper lang={lang} service="digital-marketing" />
      <ServiceCtaWrapper lang={lang} service="digital-marketing" />
      <div className="section-deferred">
        <ServiceRecentBlogs
          categorySlug="digital-marketing"
          lang={lang}
          serviceName="Digital Marketing"
        />
      </div>
    </>
  );
}
