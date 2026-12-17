import { fetchWorksResults } from "@/lib/works";
import ResultsBand from "@/components/work-section/ResultsBand";

export default async function WorksResultsWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const { eyebrow, heading, stats } = await fetchWorksResults(lang);

  if (stats.length === 0) return null;

  return <ResultsBand eyebrow={eyebrow} heading={heading} stats={stats} />;
}
