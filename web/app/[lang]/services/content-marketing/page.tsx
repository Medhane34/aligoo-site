import { Metadata } from "next";

import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import HeroMarketingWrapper from "@/wrappers/services/content-marketing/HeroMarketingWrapper";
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
    pathnameWithoutLang: "/services/content-marketing",
    currentLang: locale,
    title:
      locale === "am"
        ? "ኮንተንት ማርኬቲንግ | አሊጎ ዲጂታል"
        : "Content Marketing | Aligoo Digital Agency",
    description:
      locale === "am"
        ? "እንቅልፍህ ሳለ የሚሸጥ ኮንተንት ፍጠር አሊጎ ተስማሚ ታዳሚህን የሚስብ፣ የሚያሳትፍና ወደ ደንበኛ የሚቀይር SEO-ተመቻች ኮንተንት ስትራቴጂ ይገነባል።  የእርስዎ ቢዝነስ 24/7 የሚሰራ የእድገት ሞተር ይኖረዋል — አንተ ግን ተኝተህ ብቻ። 🚀"
        : "Create content that sells while you sleep. Aligoo builds SEO-optimized content strategies that attract, engage, and convert your ideal audience.",
  });
}

export const revalidate = 3600;

export default async function ContentMarketingPage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;

  return (
    <>
      <HeroMarketingWrapper lang={lang} />
      <ServiceWhyWrapper
        lang={lang}
        service="content-marketing"
        variant="strategy"
      />
      <ServiceProcessWrapper
        lang={lang}
        service="content-marketing"
        variant="strategy"
      />
      <ServiceWhoWrapper
        lang={lang}
        service="content-marketing"
        variant="strategy"
      />
      <ServiceFaqWrapper lang={lang} service="content-marketing" />
      <ServiceCtaWrapper lang={lang} service="content-marketing" />
      <div className="section-deferred">
        <ServiceRecentBlogs
          categorySlug="content-marketing"
          lang={lang}
          serviceName="Content Marketing"
        />
      </div>
    </>
  );
}
