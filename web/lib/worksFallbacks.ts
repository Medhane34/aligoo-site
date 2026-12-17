export type WorksServiceIcon = "web" | "ads" | "seo";

export type WorksServiceItem = {
  title: string;
  tagline: string;
  points: string[];
  ctaLabel: string;
  href: string;
  icon?: WorksServiceIcon;
};

export type WorksServicesBridgeData = {
  heading: string;
  accentText: string;
  services: WorksServiceItem[];
};

export type WorksProcessStep = {
  title: string;
  description: string;
};

export type WorksProcessData = {
  heading: string;
  accentText: string;
  steps: WorksProcessStep[];
};

export type WorksClosingCtaData = {
  badge: string;
  heading: string;
  subheading: string;
  primaryButtonText: string;
  primaryButtonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  note: string;
};

export type WorksResultsBandLabels = {
  eyebrow: string;
  heading: string;
  projects: string;
  industries: string;
  web: string;
  campaigns: string;
};

export type WorksResultsBandData = WorksResultsBandLabels;

export const worksFallbacks: Record<"en" | "am", {
  results: WorksResultsBandData;
  services: WorksServicesBridgeData;
  process: WorksProcessData;
  cta: WorksClosingCtaData;
  voicesHeading: string;
  voicesAccent: string;
}> = {
  en: {
    results: {
      eyebrow: "Proof, not promises",
      heading: "Real numbers from real projects.",
      projects: "Projects delivered",
      industries: "Industries served",
      web: "Websites launched",
      campaigns: "Campaigns run",
    },
    services: {
      heading: "What We Can Do For You",
      accentText: "Pick your growth lane",
      services: [
        {
          title: "Web Design",
          tagline: "Websites that turn visitors into customers.",
          points: ["Fast, mobile-first build", "Clear message and layout", "Built to convert"],
          ctaLabel: "Explore service",
          href: "services/web-design",
          icon: "web",
        },
        {
          title: "Facebook Ads",
          tagline: "Ads that bring real leads, not just likes.",
          points: ["Sharp audience targeting", "Copy and creative that sell", "Weekly tracking and scaling"],
          ctaLabel: "Explore service",
          href: "services/facebook-ad",
          icon: "ads",
        },
        {
          title: "SEO",
          tagline: "Get found by buyers who are ready to act.",
          points: ["Keyword and market research", "On-page setup that ranks", "Content that earns traffic"],
          ctaLabel: "Explore service",
          href: "services/seo",
          icon: "seo",
        },
      ],
    },
    process: {
      heading: "How We Work Together",
      accentText: "Four steps. Zero guesswork.",
      steps: [
        { title: "Discover", description: "We learn your goals, audience, and budget." },
        { title: "Design", description: "We shape the plan, the look, and the message." },
        { title: "Launch", description: "We build, ship, and track your site or campaign." },
        { title: "Grow", description: "We test, improve, and scale what works." },
      ],
    },
    cta: {
      badge: "Start your project",
      heading: "Have a project like this in mind?",
      subheading: "Tell us your goal. We will show you the smart next step — free.",
      primaryButtonText: "Book a Free Strategy Call",
      primaryButtonUrl: "/strategy-session",
      secondaryButtonText: "See more work",
      secondaryButtonUrl: "#our-work-section",
      note: "No pressure. No long sales pitch.",
    },
    voicesHeading: "Client Voices",
    voicesAccent: "Words from the people we work with",
  },
  am: {
    results: {
      eyebrow: "ውጤት፣ ከቃል በላይ",
      heading: "ከእውነተኛ ፕሮጀክቶች የተገኙ እውነተኛ ቁጥሮች።",
      projects: "የተጠናቀቁ ፕሮጀክቶች",
      industries: "የተሰሩላቸው ዘርፎች",
      web: "የተጀመሩ ዌብሳይቶች",
      campaigns: "የተካሄዱ ዘመቻዎች",
    },
    services: {
      heading: "ለእርስዎ ማድረግ የምንችለው",
      accentText: "የዕድገት መንገድዎን ይምረጡ",
      services: [
        {
          title: "ዌብ ዲዛይን",
          tagline: "ጎብኚዎችን ወደ ደንበኞች የሚቀይሩ ዌብሳይቶች።",
          points: ["ፈጣን እና ለሞባይል ቅድሚያ የሚሰጥ ግንባታ", "ግልጽ መልእክትና አቀማመጥ", "ወደ ደንበኛ ለመቀየር የተሰራ"],
          ctaLabel: "አገልግሎቱን ይመልከቱ",
          href: "services/web-design",
          icon: "web",
        },
        {
          title: "ፌስቡክ ማስታወቂያ",
          tagline: "ላይክ ብቻ አይደለም፣ እውነተኛ ደንበኞችን የሚያመጡ ማስታወቂያዎች።",
          points: ["ትክክለኛ የታዳሚ ምርጫ", "የሚሸጡ ጽሑፍና ዲዛይን", "ሳምንታዊ ክትትልና ማስፋፋት"],
          ctaLabel: "አገልግሎቱን ይመልከቱ",
          href: "services/facebook-ad",
          icon: "ads",
        },
        {
          title: "ኤስኢኦ (SEO)",
          tagline: "ለመግዛት ዝግጁ በሆኑ ደንበኞች ይገኙ።",
          points: ["የቁልፍ ቃልና የገበያ ጥናት", "ደረጃ የሚያስገኝ የገጽ ውቅር", "ጎብኚ የሚያመጣ ይዘት"],
          ctaLabel: "አገልግሎቱን ይመልከቱ",
          href: "services/seo",
          icon: "seo",
        },
      ],
    },
    process: {
      heading: "አብረን የምንሰራበት መንገድ",
      accentText: "አራት እርምጃዎች። ያለ ግምት።",
      steps: [
        { title: "መረዳት", description: "ግቦችዎን፣ ታዳሚዎንና በጀትዎን እንማራለን።" },
        { title: "ንድፍ", description: "እቅዱን፣ አገላለጹንና መልእክቱን እናዘጋጃለን።" },
        { title: "ማስጀመር", description: "ዌብሳይትዎን ወይም ዘመቻዎን እንሰራለን፣ እንጀምራለን፣ እንከታተላለን።" },
        { title: "ማደግ", description: "የሚሰራውን እንፈትናለን፣ እናሻሽላለን፣ እናሰፋለን።" },
      ],
    },
    cta: {
      badge: "ፕሮጀክትዎን ይጀምሩ",
      heading: "እንደዚህ ፕሮጀክት በአእምሮዎ ይዘዋል?",
      subheading: "ግብዎን ይንገሩን። ትክክለኛውን ቀጣይ እርምጃ በነጻ እናሳይዎታለን።",
      primaryButtonText: "ነጻ የስትራቴጂ ጥሪ ይያዙ",
      primaryButtonUrl: "/strategy-session",
      secondaryButtonText: "ተጨማሪ ስራዎችን ይመልከቱ",
      secondaryButtonUrl: "#our-work-section",
      note: "ጫና የለም። ረጅም ሽያጭ ንግግር የለም።",
    },
    voicesHeading: "የደንበኞች ድምጽ",
    voicesAccent: "አብረን ከምንሰራቸው ሰዎች የሰማነው",
  },
};
