import { Metadata } from "next";

import HeroSection from "@/components/HeroSectionStable";
import ServiceRecentBlogs from "@/components/organism/blog/ServiceRecentBlogs";
import { createPageMetadata } from "@/lib/seo";
import FeaturedFbPostsWrapper from "@/wrappers/FeaturedFbCaseStudiesWrappers";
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
    pathnameWithoutLang: "/services/facebook-ad",
    currentLang: locale,
    title:
      locale === "am"
        ? "ፌስቡክ ማስታወቂያ | Aligoo ዲጂታል"
        : "Facebook Ads | Aligoo Digital Agency",
    description:
      locale === "am"
        ? "ወደ ደንበኞች ወደሚቀይሩ ፌስቡክ ማስታወቂያ ዘመቻዎች ያባርሩ። Aligoo ከ3.04 ቢሊዮን ተጠቃሚዎች ጋር የሚደርሱ ውጤታማ ዘመቻዎችን እናዘጋጃለን"
        : "Turn clicks into customers with Facebook ad campaigns that actually convert. Aligoo builds high-performing campaigns reaching over 3.04B monthly users.",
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
      <HeroSection
        badgeText="Facebook Ad!"
        headlineText1="Turn Clicks"
        headlineText2="Into Customers"
        headlineText3="With Facebook Ads That Actually Convert"
        lang={lang}
        primaryButtonText="👉 Book Strategy Call"
        primaryButtonUrl={`/${lang}/strategy-session`}
        secondaryButtonText="👀 See Past Results"
        secondaryButtonUrl="#who-this-for-fb"
        subheading="Tired of wasting money on ads that get likes but no leads? We build high-performing Facebook ad campaigns that attract the right audience, generate real demand, and grow your business — without the guesswork."
      />
      <ServiceWhyWrapper lang={lang} service="facebook-ad" variant="campaign" />
      <ServiceProcessWrapper
        lang={lang}
        service="facebook-ad"
        variant="campaign"
      />
      <div id="who-this-for-fb">
        <ServiceWhoWrapper
          lang={lang}
          service="facebook-ad"
          variant="campaign"
        />
      </div>
      <FeaturedFbPostsWrapper lang={lang} />
      <ServiceFaqWrapper lang={lang} service="facebook-ad" />
      <ServiceCtaWrapper lang={lang} service="facebook-ad" />
      <div className="section-deferred">
        <ServiceRecentBlogs
          categorySlug="facebook-ad"
          lang={lang}
          serviceName="Facebook Ads"
        />
      </div>
    </>
  );
}
