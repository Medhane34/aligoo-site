import { fetchWorksCta } from "@/lib/works";
import WorksCtaBand from "@/components/work-section/WorksCtaBand";

export default async function WorksClosingCtaWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data = await fetchWorksCta(lang);

  return <WorksCtaBand {...data} lang={lang} />;
}
