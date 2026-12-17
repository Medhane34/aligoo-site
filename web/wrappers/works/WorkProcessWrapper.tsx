import { fetchWorkProcess } from "@/lib/works";
import WorkProcess from "@/components/work-section/WorkProcess";

export default async function WorkProcessWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data = await fetchWorkProcess(lang);

  return <WorkProcess {...data} />;
}
