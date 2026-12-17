import BuildProcess from "@/components/service-sections/BuildProcess";
import CampaignTimeline from "@/components/service-sections/CampaignTimeline";
import StrategyProcess from "@/components/service-sections/StrategyProcess";
import { fetchAdPhilosophySection } from "@/lib/services/facebookad";
import {
  serviceFallbacks,
  serviceNames,
  type ServiceKey,
  type ServiceProcessData,
} from "@/lib/serviceFallbacks";
import { fetchServiceProcess } from "@/lib/services/shared";

import type { LayoutVariant } from "./ServiceWhyWrapper";

export default async function ServiceProcessWrapper({
  service,
  variant,
  lang = "en",
}: {
  service: ServiceKey;
  variant: LayoutVariant;
  lang?: "en" | "am";
}) {
  const names = serviceNames[service];
  const fallback = serviceFallbacks[lang][service].process;
  let data: ServiceProcessData | null = null;

  // Facebook Ads uses a dedicated philosophy document with a footnote.
  if (service === "facebook-ad") {
    try {
      const doc = await fetchAdPhilosophySection(names.process);
      const heading = doc
        ? (lang === "am" ? doc.heading_am : doc.heading_en)?.trim()
        : "";
      const steps = doc ? (lang === "am" ? doc.steps_am : doc.steps_en) : [];
      if (heading && Array.isArray(steps) && steps.length > 0) {
        data = {
          heading,
          accent:
            (lang === "am" ? doc?.accentText_am : doc?.accentText_en)?.trim() ||
            fallback?.accent,
          steps: steps
            .filter((s) => s?.title?.trim() && s?.description?.trim())
            .map((s) => ({
              title: s.title.trim(),
              description: s.description.trim(),
            })),
          footnoteHeading:
            (lang === "am" ? doc?.bottomHeading_am : doc?.bottomHeading_en)?.trim() ||
            undefined,
          footnoteText:
            (lang === "am" ? doc?.bottomText_am : doc?.bottomText_en)?.trim() ||
            undefined,
        };
      }
    } catch (error) {
      console.error("Error fetching Facebook philosophy section:", error);
    }
  }

  if (!data) {
    data = await fetchServiceProcess(names.process, lang, fallback);
  }

  if (!data || data.steps.length === 0) return null;

  if (variant === "build") return <BuildProcess {...data} lang={lang} />;
  if (variant === "campaign") return <CampaignTimeline {...data} lang={lang} />;

  return <StrategyProcess {...data} lang={lang} />;
}
