import { AboutUsSectionData, fetchAboutUsSection } from "@/lib/homepage";
import { FALLBACK_ABOUT } from "@/lib/data-fallbacks/homepage";
import AboutUsSection from "@/app/home/AboutUsSection";

function normalizeAboutHref(raw: string | undefined, lang: "en" | "am"): string {
  let path = (raw || "").trim() || "/about";

  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      path = "/about";
    }
  }

  if (!path.startsWith("/")) path = `/${path}`;
  path = path.replace(/^\/(en|am)(?=\/|$)/, "");
  path = path.replace(/^\/about-us(?=\/|$)/, "/about");

  return `/${lang}${path}`;
}

export default async function AboutUsSectionWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data: AboutUsSectionData | null = await fetchAboutUsSection();

  if (!data) return null;

  const rawAmParagraphs = data.paragraphs_am || [];
  const amIsGarbled =
    rawAmParagraphs.some((p) => p.includes("የብሩሽ")) ||
    (data.sectionHeading_am || "").includes("ማስታወቂያዎችህ");

  const paragraphs =
    lang === "am"
      ? amIsGarbled
        ? FALLBACK_ABOUT.paragraphs_am
        : rawAmParagraphs
      : data.paragraphs_en;

  return (
    <AboutUsSection
      accentText={
        lang === "am"
          ? amIsGarbled
            ? FALLBACK_ABOUT.accentText_am
            : data.accentText_am
          : data.accentText_en
      }
      buttonText={
        lang === "am"
          ? amIsGarbled
            ? FALLBACK_ABOUT.buttonText_am
            : data.buttonText_am
          : data.buttonText_en
      }
      buttonUrl={normalizeAboutHref(data.buttonUrl, lang)}
      imageAlt={data.imageAlt}
      imageUrl={data.imageUrl}
      paragraphs={paragraphs}
      sectionHeading={
        lang === "am"
          ? amIsGarbled
            ? FALLBACK_ABOUT.sectionHeading_am
            : data.sectionHeading_am
          : data.sectionHeading_en
      }
    />
  );
}
