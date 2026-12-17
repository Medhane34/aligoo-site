import { fetchServicesBridge } from "@/lib/works";
import ServicesBridge from "@/components/work-section/ServicesBridge";

export default async function ServicesBridgeWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data = await fetchServicesBridge(lang);

  return <ServicesBridge {...data} lang={lang} />;
}
