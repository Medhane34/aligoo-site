import { fetchFeaturedCaseStudy, FeaturedCaseStudyData } from "@/lib/works";
import FeaturedCaseStudy from "@/app/[lang]/works/Featured";

export default async function FeaturedCaseStudyWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data: FeaturedCaseStudyData | null = await fetchFeaturedCaseStudy();

  if (!data) return null;

  return (
    <FeaturedCaseStudy
      accentText={lang === "am" ? data.accent_am : data.accent_en}
      clientName={data.clientName}
      excerpt={lang === "am" ? data.excerpt_am : data.excerpt_en}
      imageAlt={data.imageAlt}
      imageUrl={data.imageUrl}
      lang={lang}
      serviceName={data.serviceName}
      slug={data.slug}
      stats={data.stats}
      title={lang === "am" ? data.title_am : data.title_en}
    />
  );
}
