import { Metadata } from "next";

import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import HeroTikTokSectionWrapper from "@/wrappers/services/TikTok-ad/HeroTikTokWrappers";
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
    pathnameWithoutLang: "/services/tiktok-ad",
    currentLang: locale,
    title:
      locale === "am"
        ? "ቲክቶክ ማስታወቂያ | አሊጎ ዲጂታል ማርኪቲንግ"
        : "TikTok Ads | Aligoo Digital Marketing Agency",
    description:
      locale === "am"
        ? "1.5 ቢሊዮን ወርሃዊ ተጠቃሚዎችን ይቅርቡ። አሊጎ ለ ቲክቶክ ተፈጥሯዊ ማስታወቂያዎችን እናዘጋጃለን"
        : "Reach 1.5B monthly TikTok users with native-style ad creatives built for engagement, brand awareness, and conversion.",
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
      <HeroTikTokSectionWrapper lang={lang} />
      <div id="why-tiktok-works">
        <ServiceWhyWrapper lang={lang} service="tiktok-ad" variant="campaign" />
      </div>
      <ServiceProcessWrapper
        lang={lang}
        service="tiktok-ad"
        variant="campaign"
      />
      <ServiceWhoWrapper lang={lang} service="tiktok-ad" variant="campaign" />
      <ServiceFaqWrapper lang={lang} service="tiktok-ad" />
      <ServiceCtaWrapper lang={lang} service="tiktok-ad" />
      <div className="section-deferred">
        <ServiceRecentBlogs
          categorySlug="tik-tok"
          lang={lang}
          serviceName="TikTok Ads"
        />
      </div>
    </>
  );
}
