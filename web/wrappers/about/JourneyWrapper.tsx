import AboutJourney from "@/components/about/Journey";
import { fetchAboutJourney } from "@/lib/about";

export default async function JourneyWrapper({ lang }: { lang: "en" | "am" }) {
  const data = await fetchAboutJourney(lang);

  return <AboutJourney {...data} lang={lang} />;
}
