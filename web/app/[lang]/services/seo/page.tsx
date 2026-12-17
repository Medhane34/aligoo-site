import { Metadata } from "next";

import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import SeoHeroSectionWrapper from "@/wrappers/services/seo/SeoHeroWrapper";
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
    pathnameWithoutLang: "/services/seo",
    currentLang: locale,
    title:
      locale === "am"
        ? "ኤስኢኦ | አሊጎ ዲጂታል ማርኪቲንግ ኤጀንሲ"
        : "SEO Services | Aligoo Digital Marketing Agency",
    description:
      locale === "am"
        ? "ቋሚ ኦርጋኒካዊ ትራፊክ ይገንቡ። አሊጎ ኤስኢኦ የሳይቱን ዘዴ፣ ይዘት እና ስልጣን ጎግል ላይ እንዲጨምር እንርዳዎታለን።"
        : "Build sustainable organic traffic. Aligoo's SEO services improve your site structure, content strategy, and domain authority for long-term rankings.",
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
      <SeoHeroSectionWrapper lang={lang} />
      <ServiceWhyWrapper lang={lang} service="seo" variant="strategy" />
      <div id="our-process-seo">
        <ServiceProcessWrapper lang={lang} service="seo" variant="strategy" />
      </div>
      <ServiceWhoWrapper lang={lang} service="seo" variant="strategy" />
      <ServiceFaqWrapper lang={lang} service="seo" />
      <ServiceCtaWrapper lang={lang} service="seo" />
      <div className="section-deferred">
        <ServiceRecentBlogs categorySlug="seo" lang={lang} serviceName="SEO" />
      </div>
    </>
  );
}
