// wrappers/homepage/HeroSectionWrapper.tsx
import { fetchHeroSection, HeroSectionData } from "@/lib/homepage";
import HeroSection from "@/components/HeroSectionStable";

export default async function HomeHeroSectionWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data: HeroSectionData | null =
    await fetchHeroSection("heroSection-Home");

  if (!data) return null;

  // The Sanity Amharic subheading is a garbled machine translation.
  // Use a clean Amharic version until the Studio copy is updated.
  const amSubheading = data.subheading_am?.includes("የብሩሽ")
    ? "አብዛኞቹ የኢትዮጵያ ንግዶች ለማስታወቂያ፣ ለዌብሳይትና ለይዘት ገንዘብ እያወጡ ነው — ግን ብዙም ውጤት አያገኙም። ችግሩ መሳሪያዎቹ አይደሉም። ስትራቴጂው ነው። እኛ ያንን እናስተካክላለን።"
    : data.subheading_am;

  return (
    <HeroSection
      lang={lang}
      badgeText={lang === "am" ? data.badgeText_am : data.badgeText_en}
      headlineText1={
        lang === "am" ? data.headlineText1_am : data.headlineText1_en
      }
      headlineText2={
        lang === "am" ? data.headlineText2_am : data.headlineText2_en
      }
      headlineText3={
        lang === "am" ? data.headlineText3_am : data.headlineText3_en
      }
      primaryButtonText={
        lang === "am" ? data.primaryButtonText_am : data.primaryButtonText_en
      }
      primaryButtonUrl={data.primaryButtonUrl}
      secondaryButtonText={
        lang === "am"
          ? data.secondaryButtonText_am
          : data.secondaryButtonText_en
      }
      secondaryButtonUrl={data.secondaryButtonUrl}
      subheading={lang === "am" ? amSubheading : data.subheading_en}
    />
  );
}
