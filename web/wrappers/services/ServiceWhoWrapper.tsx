import BuildWho from "@/components/service-sections/BuildWho";
import CampaignFit from "@/components/service-sections/CampaignFit";
import StrategyWho from "@/components/service-sections/StrategyWho";
import {
  serviceFallbacks,
  serviceNames,
  type ServiceKey,
  type ServiceWhoData,
} from "@/lib/serviceFallbacks";
import { fetchServiceFit, fetchServiceWho } from "@/lib/services/shared";

import type { LayoutVariant } from "./ServiceWhyWrapper";

export default async function ServiceWhoWrapper({
  service,
  variant,
  lang = "en",
}: {
  service: ServiceKey;
  variant: LayoutVariant;
  lang?: "en" | "am";
}) {
  const names = serviceNames[service];
  const entry = serviceFallbacks[lang][service];

  const data: ServiceWhoData | null = await fetchServiceWho(
    names.who,
    lang,
    entry.who,
  );

  if (!data) return null;

  // Campaign layout can show a fit / not-fit tab panel (e.g. TikTok).
  if (variant === "campaign" && names.fit) {
    const fit = await fetchServiceFit(names.fit, lang, entry.fit);
    if (fit) {
      return (
        <CampaignFit
          {...data}
          accent={data.accent || fit.accent}
          forYou={fit.forYou}
          notForYou={fit.notForYou}
          lang={lang}
        />
      );
    }
  }

  if (variant === "build") {
    return (
      <BuildWho
        {...data}
        forYou={entry.fit?.forYou}
        notForYou={entry.fit?.notForYou}
        lang={lang}
      />
    );
  }

  if (variant === "campaign") return <CampaignFit {...data} lang={lang} />;

  return (
    <StrategyWho
      {...data}
      forYou={entry.fit?.forYou}
      notForYou={entry.fit?.notForYou}
      lang={lang}
    />
  );
}
