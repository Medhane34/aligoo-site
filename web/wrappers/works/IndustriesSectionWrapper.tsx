import {
  fetchIndustriesSection,
  IndustriesSectionData,
  Industry,
} from "@/lib/works";
import IndustriesWeWorkedWith from "@/app/[lang]/works/IndustriesWeWorkedWith";

// Support both the new `comingSoon` flag and older names that end with "(Coming Soon)".
function normalizeIndustries(industries: Industry[] = []): Industry[] {
  return industries.map((industry) => {
    const rawName = industry.name ?? "";
    const hasSuffix = /\(\s*coming soon\s*\)/i.test(rawName);

    return {
      ...industry,
      name: rawName.replace(/\s*\(\s*coming soon\s*\)\s*/i, "").trim(),
      comingSoon: Boolean(industry.comingSoon) || hasSuffix,
    };
  });
}

export default async function IndustriesSectionWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data: IndustriesSectionData | null = await fetchIndustriesSection();

  if (!data) return null;

  const rawIndustries =
    lang === "am" ? (data.industries_am ?? []) : (data.industries_en ?? []);

  return (
    <IndustriesWeWorkedWith
      accentText={lang === "am" ? data.accentText_am : data.accentText_en}
      countLabel={lang === "am" ? data.countLabel_am : data.countLabel_en}
      industries={normalizeIndustries(rawIndustries)}
      sectionHeading={
        lang === "am" ? data.sectionHeading_am : data.sectionHeading_en
      }
    />
  );
}
