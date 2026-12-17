import { fetchCTASection, CTASectionData } from "@/lib/services/graphicDesign";
import CTABottomSection from "@/components/CTAStable";

export default async function CtaGraphicWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data: CTASectionData | null = await fetchCTASection(
    "ctaSection-GraphicDesign",
  );

  if (!data) return null;

  return (
    <CTABottomSection
      lang={lang}
      heading={lang === "am" ? data.heading_am : data.heading_en}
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
      subheading={lang === "am" ? data.subheading_am : data.subheading_en}
    />
  );
}
