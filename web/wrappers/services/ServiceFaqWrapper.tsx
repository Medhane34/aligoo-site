import FaqSection from "@/components/service-sections/FaqSection";
import {
  serviceFallbacks,
  serviceNames,
  type ServiceKey,
} from "@/lib/serviceFallbacks";
import { fetchServiceFaq } from "@/lib/services/shared";
import { localizeStrategyHref } from "@/lib/link";

export default async function ServiceFaqWrapper({
  service,
  lang = "en",
}: {
  service: ServiceKey;
  lang?: "en" | "am";
}) {
  const data = await fetchServiceFaq(
    serviceNames[service].faq,
    lang,
    serviceFallbacks[lang][service].faq,
  );

  if (!data || data.faqs.length === 0) return null;

  return (
    <FaqSection
      ctaHref={localizeStrategyHref(data.ctaHref || "/strategy-session", lang)}
      ctaText={
        data.ctaText ||
        (lang === "am" ? "ተጨማሪ ጥያቄ አለዎት? ይጠይቁን" : "Got more questions? Ask us")
      }
      eyebrow={data.eyebrow}
      faqs={data.faqs}
      heading={data.heading}
      lang={lang}
      subheading={data.subheading ?? ""}
    />
  );
}
