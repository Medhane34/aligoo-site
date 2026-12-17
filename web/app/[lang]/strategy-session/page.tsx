import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchStrategySession } from "@/lib/strategySession";

import StrategySessionClient from "./StrategySessionClient";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === "am" ? "am" : "en";

  const title =
    locale === "am"
      ? "ነጻ የስትራቴጂ ክፍለ ጊዜ ይያዙ | አሊጎ ዲጂታል ኤጀንሲ"
      : "Book Your Free Strategy Session | Aligoo Digital Agency";

  const description =
    locale === "am"
      ? "ጥቂት አጭር ጥያቄዎችን ይመልሱ፤ ክፍለ ጊዜውን ከንግድዎ ጋር እናዛመድልዎታለን። ነጻ፣ ግዴታ የለውም።"
      : "Answer a few quick questions so we can tailor your free strategy session to your business. Free and no obligation.";

  return createPageMetadata({
    pathnameWithoutLang: "/strategy-session",
    currentLang: locale,
    title,
    description,
    keywords: [
      "free strategy session",
      "digital marketing consultation",
      "Aligoo Digital Agency",
      "Addis Ababa",
      "Ethiopia",
    ],
  });
}

export default async function StrategySessionPage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;
  const locale = lang === "am" ? "am" : "en";
  const data = await fetchStrategySession(locale);

  return <StrategySessionClient data={data} lang={locale} />;
}
