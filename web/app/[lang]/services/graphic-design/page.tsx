import { Metadata } from "next";

import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import HeroGraphicWrapper from "@/wrappers/services/graphic-design/HeroGraphicWrapper";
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
    pathnameWithoutLang: "/services/graphic-design",
    currentLang: locale,
    title:
      locale === "am"
        ? "ግራፊክ ዲዛይን | አሊጎ ዲጂታል ማርኪቲንግ"
        : "Graphic Design | Aligoo Digital Agency",
    description:
      locale === "am"
        ? "ብራንድዎን ሊወዱት የሚያጓጉ ምስሎች ይቀርፁ። አሊጎ ሎጎ፣ ቪዡዋሎችና ዲዛይን ይሰራሉ።"
        : "Create visuals that make your brand impossible to ignore. Aligoo delivers logos, social media creatives, and brand design that build trust and drive recognition.",
  });
}

export const revalidate = 3600;

export default async function GraphicDesignPage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;

  return (
    <>
      <HeroGraphicWrapper lang={lang} />
      <ServiceWhyWrapper lang={lang} service="graphic-design" variant="build" />
      <div id="our-process-graphic">
        <ServiceProcessWrapper
          lang={lang}
          service="graphic-design"
          variant="build"
        />
      </div>
      <ServiceWhoWrapper lang={lang} service="graphic-design" variant="build" />
      <ServiceFaqWrapper lang={lang} service="graphic-design" />
      <ServiceCtaWrapper lang={lang} service="graphic-design" />
      <div className="section-deferred">
        <ServiceRecentBlogs
          categorySlug="graphic-design"
          lang={lang}
          serviceName="Graphic Design"
        />
      </div>
    </>
  );
}
