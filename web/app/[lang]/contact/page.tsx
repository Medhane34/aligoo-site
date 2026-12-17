import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

import WhatHappensNextSection from "./WhatHappensNextSection";

import HeroSection from "@/components/HeroSectionStable";
import dynamic from "next/dynamic";

const ContactSectionWrapper = dynamic(() =>
  import("@/wrappers/contact/ContactSectionWrapper"),
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === "am" ? "am" : "en";

  const title =
    locale === "am"
      ? "አግኙን | አሊጎ የዲጂታል ማርኪቲንግ ኤጀንሲ"
      : "Contact Us | Aligoo Digital Agency";

  const description =
    locale === "am"
      ? "ቢዝነስህን ለማሳደግ ዝግጁ ነህ? በአዲስ አበባ ያለውን አሊጎ የዲጂታል ማርኪቲንግ ኤጀንሲ አነጋግረን — ነፃ የስትራቴጂ ሴሽን፣ ፕሮጀክት ጥያቄ፣ ወይም የዲጂታል ማርኪቲንግ ባለሙያ ምክር ለማግኘት። 🚀"
      : "Ready to grow your business? Contact Aligoo Digital Agency in Addis Ababa for a free strategy session, project inquiries, or expert digital marketing advice.";

  return createPageMetadata({
    pathnameWithoutLang: "/contact",
    currentLang: locale,
    title,
    description,
    keywords: [
      "contact Aligoo",
      "digital marketing consultation",
      "strategy session",
      "Addis Ababa agency",
      "get in touch",
      "Aligoo Digital Agency",
      "Ethiopia",
    ],
  });
}

export const revalidate = 3600; // Rebuild every hour

const heroCopy = {
  en: {
    badgeText: "Let’s Make Something Amazing Together 💬!",
    headlineText1: "Have a project in mind?",
    headlineText2: "We’d love",
    headlineText3: "to hear from you.",
    primaryButtonText: "👉 Custom Strategy Session",
    secondaryButtonText: "💬 Quick Chat",
    subheading:
      "Whether you're looking to grow your business, launch a new campaign, or just want to bounce around some ideas — we’re all ears. Drop us a line and let's explore how we can help you turn ambition into action.",
  },
  am: {
    badgeText: "አብረን አስደናቂ ነገር እንስራ 💬!",
    headlineText1: "በአእምሮዎ ውስጥ ፕሮጀክት አለዎት?",
    headlineText2: "ከእርስዎ",
    headlineText3: "መስማት እንወዳለን።",
    primaryButtonText: "👉 ብጁ የስትራቴጂ ክፍለ ጊዜ",
    secondaryButtonText: "💬 ፈጣን ውይይት",
    subheading:
      "ንግድዎን ለማሳደግ፣ አዲስ ዘመቻ ለመጀመር ወይም ሀሳብ ለመወያየት ቢፈልጉ — እኛ እንሰማዎታለን። መልእክት ይላኩልን፤ ምኞትዎን ወደ ተግባር እንዴት እንደምንቀይር አብረን እንመልከት።",
  },
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: "en" | "am" }>;
}) {
  const { lang } = await params;
  const copy = heroCopy[lang] ?? heroCopy.en;

  return (
    <>
      <HeroSection
        badgeText={copy.badgeText}
        headlineText1={copy.headlineText1}
        headlineText2={copy.headlineText2}
        headlineText3={copy.headlineText3}
        lang={lang}
        primaryButtonText={copy.primaryButtonText}
        primaryButtonUrl={`/${lang}/strategy-session`}
        secondaryButtonText={copy.secondaryButtonText}
        secondaryButtonUrl="#quick-chat"
        subheading={copy.subheading}
      />
      <div className="section-deferred" id="quick-chat">
        <ContactSectionWrapper lang={lang} />
        <WhatHappensNextSection lang={lang} />
      </div>
    </>
  );
}
