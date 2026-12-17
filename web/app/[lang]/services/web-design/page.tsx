import { Metadata } from "next";

import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import FeaturedWebDesignPostsWrapper from "@/wrappers/FeaturedWebDesignPostsWrapper";
import HeroWebSectionWrapper from "@/wrappers/services/web-design/HeroHomeSectionWrapper";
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
    pathnameWithoutLang: "/services/web-design",
    currentLang: locale,
    title:
      locale === "am"
        ? "ዌብ ዲዛይን | አሊጎ ዲጂታል ማርኪቲንግ ኤጀንሲ"
        : "Web Design | Aligoo Digital Marketing Agency",
    description:
      locale === "am"
        ? "24/7 ለሚሰራ ዌብሳይት ዲዛይን ለቢዝነስ ያፈልጋሉ? አሊጎ ፈጣን፣ ለሞባይል ምቹ፣ ወደ ደንበኞች ለሚቀይሩ ዌብሳይቶችን እናስራለን"
        : "Need a website that works 24/7? Aligoo builds fast, mobile-friendly, and conversion-optimized websites that work for your business while you sleep.",
  });
}

export default async function IndexPage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;

  return (
    <>
      <HeroWebSectionWrapper lang={lang} />
      <ServiceWhyWrapper lang={lang} service="web-design" variant="build" />
      <div id="our-process-web">
        <ServiceProcessWrapper
          lang={lang}
          service="web-design"
          variant="build"
        />
      </div>
      <ServiceWhoWrapper lang={lang} service="web-design" variant="build" />
      <FeaturedWebDesignPostsWrapper lang={lang} />
      <ServiceFaqWrapper lang={lang} service="web-design" />
      <ServiceCtaWrapper lang={lang} service="web-design" />
      <div className="section-deferred">
        <ServiceRecentBlogs
          categorySlug="web-design"
          lang={lang}
          serviceName="Web Design"
        />
      </div>
    </>
  );
}
