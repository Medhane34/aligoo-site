import { Metadata } from "next";

import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import HeroFunnelWrapper from "@/wrappers/services/funnel-mapping/HeroFunnelWrapper";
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
    pathnameWithoutLang: "/services/funnel-mapping",
    currentLang: locale,
    title:
      locale === "am"
        ? "ፈኔል ማፒንግ | አሊጎ ዲጂታል ማርኪቲንግ"
        : "Funnel Mapping | Aligoo Digital Agency",
    description:
      locale === "am"
        ? "ደንበኛዎ ወደ ሽያጭ የሚደርስበትን ቀልጣፋ መንገድ ይቀርፁ። አሊጎ ፈኔሎችዎን ለ conversion ያዘጋጃሉ።"
        : "Map the fastest path from stranger to customer. Aligoo builds conversion-optimized funnels that turn traffic into leads and leads into revenue.",
  });
}

export const revalidate = 3600;

export default async function FunnelMappingPage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;

  return (
    <>
      <HeroFunnelWrapper lang={lang} />
      <ServiceWhyWrapper
        lang={lang}
        service="funnel-mapping"
        variant="strategy"
      />
      <ServiceProcessWrapper
        lang={lang}
        service="funnel-mapping"
        variant="strategy"
      />
      <ServiceWhoWrapper
        lang={lang}
        service="funnel-mapping"
        variant="strategy"
      />
      <ServiceFaqWrapper lang={lang} service="funnel-mapping" />
      <ServiceCtaWrapper lang={lang} service="funnel-mapping" />
      <div className="section-deferred">
        <ServiceRecentBlogs
          categorySlug="funnel-mapping"
          lang={lang}
          serviceName="Funnel Mapping"
        />
      </div>
    </>
  );
}
