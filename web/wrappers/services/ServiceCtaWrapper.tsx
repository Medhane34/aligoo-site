import WorksCtaBand from "@/components/work-section/WorksCtaBand";
import {
  genericCta,
  serviceFallbacks,
  serviceNames,
  type ServiceKey,
} from "@/lib/serviceFallbacks";
import { fetchServiceCta } from "@/lib/services/shared";

export default async function ServiceCtaWrapper({
  service,
  lang = "en",
}: {
  service: ServiceKey;
  lang?: "en" | "am";
}) {
  const fallback = serviceFallbacks[lang][service].cta ?? genericCta(lang);
  const data = await fetchServiceCta(serviceNames[service].cta, lang, fallback);

  return <WorksCtaBand {...data} lang={lang} />;
}
