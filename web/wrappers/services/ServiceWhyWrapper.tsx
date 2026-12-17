import BuildWhy from "@/components/service-sections/BuildWhy";
import CampaignWhy from "@/components/service-sections/CampaignWhy";
import StrategyWhy from "@/components/service-sections/StrategyWhy";
import {
  serviceFallbacks,
  serviceNames,
  type ServiceKey,
} from "@/lib/serviceFallbacks";
import { fetchServiceWhy } from "@/lib/services/shared";

export type LayoutVariant = "strategy" | "build" | "campaign";

export default async function ServiceWhyWrapper({
  service,
  variant,
  lang = "en",
}: {
  service: ServiceKey;
  variant: LayoutVariant;
  lang?: "en" | "am";
}) {
  const data = await fetchServiceWhy(
    serviceNames[service].why,
    lang,
    serviceFallbacks[lang][service].why,
  );

  if (!data) return null;

  if (variant === "build") return <BuildWhy {...data} lang={lang} />;
  if (variant === "campaign") return <CampaignWhy {...data} lang={lang} />;

  return <StrategyWhy {...data} lang={lang} />;
}
