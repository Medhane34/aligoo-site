export type NavLang = "en" | "am";

export type ServiceIconKey =
  | "monitor"
  | "file"
  | "filter"
  | "paint"
  | "pen"
  | "shield"
  | "facebook"
  | "tiktok"
  | "search";

export type NavServiceItem = {
  label: string;
  href: string;
  icon: ServiceIconKey;
};

export type NavServiceGroup = {
  title: string;
  description: string;
  items: NavServiceItem[];
};

export type NavCopy = {
  home: string;
  services: string;
  works: string;
  about: string;
  contact: string;
  cta: string;
  menuOpen: string;
  menuClose: string;
  switchToAmharic: string;
  switchToEnglish: string;
  themeToLight: string;
  themeToDark: string;
  groups: NavServiceGroup[];
  megaCtaTitle: string;
  megaCtaText: string;
  megaCtaButton: string;
};

export type FooterCopy = {
  tagline: string;
  servicesHeading: string;
  companyHeading: string;
  contactHeading: string;
  home: string;
  works: string;
  about: string;
  contact: string;
  strategySession: string;
  phoneLabel: string;
  emailLabel: string;
  addressLabel: string;
  hoursLabel: string;
  address: string;
  hours: string;
  whatsapp: string;
  whatsappMessage: string;
  telegramTitle: string;
  telegramText: string;
  telegramButton: string;
  backToTop: string;
  builtIn: string;
  copyright: string;
  social: {
    facebook: string;
    x: string;
    youtube: string;
    linkedin: string;
  };
};

export const PHONE_DISPLAY = "(+251) 910 58 47 12";
export const PHONE_TEL = "tel:+251910584712";
export const EMAIL = "info@aligoo-digital.agency";
export const WHATSAPP_NUMBER = "251910584712";
export const TELEGRAM_URL = "https://t.me/AligooClientBot?start=web";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Addis%20Ababa%2C%20Ethiopia";

export const SOCIAL_LINKS = [
  {
    key: "facebook" as const,
    href: "https://www.facebook.com/aligoodigitalagency/",
  },
  {
    key: "x" as const,
    href: "https://x.com/HannibalTi24966",
  },
  {
    key: "youtube" as const,
    href: "https://www.youtube.com/@aligoodigital",
  },
  {
    key: "linkedin" as const,
    href: "https://et.linkedin.com/company/aligoo",
  },
];

export const navCopy: Record<NavLang, NavCopy> = {
  en: {
    home: "Home",
    services: "Services",
    works: "Our work",
    about: "About Us",
    contact: "Contact Us",
    cta: "Book Free Strategy Call",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    switchToAmharic: "Switch to Amharic",
    switchToEnglish: "Switch to English",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    groups: [
      {
        title: "Strategy",
        description:
          "We study your brand, audience, and market. Every move is based on insight, not guesswork.",
        items: [
          {
            label: "Digital Marketing Strategy",
            href: "/services/digital-marketing",
            icon: "monitor",
          },
          {
            label: "Content Strategy",
            href: "/services/content-marketing",
            icon: "file",
          },
          {
            label: "Funnel Mapping",
            href: "/services/funnel-mapping",
            icon: "filter",
          },
        ],
      },
      {
        title: "Design",
        description:
          "We design with purpose, personality, and performance in mind.",
        items: [
          {
            label: "Web Design",
            href: "/services/web-design",
            icon: "paint",
          },
          {
            label: "Graphic Design",
            href: "/services/graphic-design",
            icon: "pen",
          },
          {
            label: "Web Care & Maintenance",
            href: "/services/web-care",
            icon: "shield",
          },
        ],
      },
      {
        title: "Execution",
        description:
          "From ads to analytics, we bring your strategy to life and keep improving results.",
        items: [
          {
            label: "Facebook & Instagram Ads",
            href: "/services/facebook-ad",
            icon: "facebook",
          },
          {
            label: "TikTok Ads",
            href: "/services/tiktok-ad",
            icon: "tiktok",
          },
          {
            label: "SEO",
            href: "/services/seo",
            icon: "search",
          },
        ],
      },
    ],
    megaCtaTitle: "Not sure where to start?",
    megaCtaText:
      "Answer a few quick questions and we will prepare a plan for your business.",
    megaCtaButton: "Book a free strategy session",
  },
  am: {
    home: "መነሻ",
    services: "አገልግሎቶች",
    works: "ስራዎቻችን",
    about: "ስለ እኛ",
    contact: "አግኙን",
    cta: "ነጻ የስትራቴጂ ጥሪ ይያዙ",
    menuOpen: "ምናሌ ክፈት",
    menuClose: "ምናሌ ዝጋ",
    switchToAmharic: "ወደ አማርኛ ቀይር",
    switchToEnglish: "ወደ እንግሊዝኛ ቀይር",
    themeToLight: "ወደ ብሩህ ገጽታ ቀይር",
    themeToDark: "ወደ ጨለማ ገጽታ ቀይር",
    groups: [
      {
        title: "ስትራቴጂ",
        description:
          "ብራንድዎን፣ ታዳሚዎንና ገበያዎን በጥልቀት እናጠናለን። እያንዳንዱ እርምጃ በግንዛቤ ላይ የተመሰረተ ይሆናል።",
        items: [
          {
            label: "ዲጂታል ማርኬቲንግ ስትራቴጂ",
            href: "/services/digital-marketing",
            icon: "monitor",
          },
          {
            label: "የይዘት ስትራቴጂ",
            href: "/services/content-marketing",
            icon: "file",
          },
          {
            label: "የፈንል ካርታ",
            href: "/services/funnel-mapping",
            icon: "filter",
          },
        ],
      },
      {
        title: "ዲዛይን",
        description:
          "ውብ ብቻ ሳይሆን፣ በዓላማ፣ በስብዕናና በውጤት የሚመራ ዲዛይን እንሰራለን።",
        items: [
          {
            label: "ዌብ ዲዛይን",
            href: "/services/web-design",
            icon: "paint",
          },
          {
            label: "ግራፊክ ዲዛይን",
            href: "/services/graphic-design",
            icon: "pen",
          },
          {
            label: "የዌብ እንክብካቤና ጥገና",
            href: "/services/web-care",
            icon: "shield",
          },
        ],
      },
      {
        title: "አፈጻጸም",
        description:
          "ከማስታወቂያ እስከ ትንተና፣ ስትራቴጂዎን በህይወት እናመጣለን፣ ውጤቱንም በተከታታይ እናሻሽላለን።",
        items: [
          {
            label: "የፌስቡክና ኢንስታግራም ማስታወቂያ",
            href: "/services/facebook-ad",
            icon: "facebook",
          },
          {
            label: "የቲክቶክ ማስታወቂያ",
            href: "/services/tiktok-ad",
            icon: "tiktok",
          },
          {
            label: "ኤስኢኦ (SEO)",
            href: "/services/seo",
            icon: "search",
          },
        ],
      },
    ],
    megaCtaTitle: "ከየት መጀመር እንዳለብዎ አልታወቀዎትም?",
    megaCtaText:
      "ጥቂት አጭር ጥያቄዎችን ይመልሱ፤ ለንግድዎ የተዘጋጀ እቅድ እናዘጋጃለን።",
    megaCtaButton: "ነጻ የስትራቴጂ ክፍለ ጊዜ ይያዙ",
  },
};

export const footerCopy: Record<NavLang, FooterCopy> = {
  en: {
    tagline:
      "Based in Addis Ababa, we help forward-thinking brands grow with clarity, creativity, and measurable results.",
    servicesHeading: "Services",
    companyHeading: "Company",
    contactHeading: "Contact",
    home: "Home",
    works: "Our Work",
    about: "About Us",
    contact: "Contact Us",
    strategySession: "Free Strategy Session",
    phoneLabel: "Call us",
    emailLabel: "Email us",
    addressLabel: "Visit us",
    hoursLabel: "Working hours",
    address: "Addis Ababa, Ethiopia",
    hours: "Daily · 9:00 AM – 5:00 PM",
    whatsapp: "Chat on WhatsApp",
    whatsappMessage: "Hi Aligoo, I would like to talk about a project.",
    telegramTitle: "Stay Updated",
    telegramText:
      "Get the latest marketing tips and agency news. Join our Telegram bot!",
    telegramButton: "Get Exclusive Insights",
    backToTop: "Back to top",
    builtIn: "Built in Addis Ababa, Ethiopia",
    copyright:
      "Copyright © {year} Aligoo - Digital Marketing Agency. All rights reserved.",
    social: {
      facebook: "Facebook",
      x: "X (Twitter)",
      youtube: "YouTube",
      linkedin: "LinkedIn",
    },
  },
  am: {
    tagline:
      "በአዲስ አበባ የምንገኝ ሲሆን፣ ለወደፊት የሚያስቡ ብራንዶች በግልጽነት፣ በፈጠራና በሚለካ ውጤት እንዲያድጉ እናግዛለን።",
    servicesHeading: "አገልግሎቶች",
    companyHeading: "ኩባንያ",
    contactHeading: "አግኙን",
    home: "መነሻ",
    works: "ስራዎቻችን",
    about: "ስለ እኛ",
    contact: "አግኙን",
    strategySession: "ነጻ የስትራቴጂ ክፍለ ጊዜ",
    phoneLabel: "ይደውሉልን",
    emailLabel: "ኢሜይል ይላኩ",
    addressLabel: "ይጎብኙን",
    hoursLabel: "የስራ ሰዓት",
    address: "አዲስ አበባ፣ ኢትዮጵያ",
    hours: "በየቀኑ · ከ9:00 እስከ 17:00",
    whatsapp: "በዋትስአፕ ይነጋገሩ",
    whatsappMessage: "ሰላም አሊጎ፣ ስለ አንድ ፕሮጀክት ማውራት እፈልጋለሁ።",
    telegramTitle: "ዝማኔን ይከተሉ",
    telegramText:
      "አዲሱን የማርኬቲንግ ምክርና የኤጀንሲ ዜና ያግኙ። የቴሌግራም ቦታችንን ይቀላቀሉ!",
    telegramButton: "ልዩ ጠቃሚ መረጃ ያግኙ",
    backToTop: "ወደ ላይ",
    builtIn: "በአዲስ አበባ፣ ኢትዮጵያ የተሰራ",
    copyright:
      "ቅጂ መብት © {year} አሊጎ - ዲጂታል ማርኬቲንግ ኤጀንሲ። መብቱ በህግ የተጠበቀ ነው።",
    social: {
      facebook: "ፌስቡክ",
      x: "ኤክስ (ትዊተር)",
      youtube: "ዩቲዩብ",
      linkedin: "ሊንክድኢን",
    },
  },
};

export function getFooterServices(lang: NavLang): NavServiceItem[] {
  return navCopy[lang].groups.flatMap((group) => group.items);
}
