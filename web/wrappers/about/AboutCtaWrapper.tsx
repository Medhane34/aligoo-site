import WorksCtaBand from "@/components/work-section/WorksCtaBand";
import { fetchAboutCta } from "@/lib/about";

export default async function AboutCtaWrapper({
  lang,
}: {
  lang: "en" | "am";
}) {
  const data = await fetchAboutCta(lang);

  return <WorksCtaBand {...data} lang={lang} />;
}
