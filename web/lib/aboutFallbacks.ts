export type AboutJourneyMilestone = {
  year: string;
  title: string;
  description: string;
};

export type AboutJourneyData = {
  heading: string;
  accentText: string;
  milestones: AboutJourneyMilestone[];
};

export type AboutClosingCtaData = {
  badge: string;
  heading: string;
  subheading: string;
  primaryButtonText: string;
  primaryButtonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  note: string;
};

export const aboutFallbacks: Record<
  "en" | "am",
  {
    journey: AboutJourneyData;
    cta: AboutClosingCtaData;
  }
> = {
  en: {
    journey: {
      heading: "Our Journey So Far",
      accentText: "From one idea to a growing team",
      milestones: [
        {
          year: "2020",
          title: "The spark",
          description:
            "Aligoo starts in Addis Ababa with one promise: put soul into every project.",
        },
        {
          year: "2021",
          title: "First wins",
          description:
            "We launch our first websites and ad campaigns for local brands.",
        },
        {
          year: "2023",
          title: "Full-service team",
          description:
            "Designers, strategists, and developers join under one roof.",
        },
        {
          year: "2025",
          title: "Growing louder",
          description:
            "150+ campaigns launched and clients across new industries.",
        },
        {
          year: "2026",
          title: "What comes next",
          description:
            "More bold brands, more measurable growth, and the same soul.",
        },
      ],
    },
    cta: {
      badge: "Let's talk",
      heading: "Ready to build a brand that moves people?",
      subheading:
        "Tell us your goal. We will map the next step together — free.",
      primaryButtonText: "Book a Free Strategy Call",
      primaryButtonUrl: "/strategy-session",
      secondaryButtonText: "See our work",
      secondaryButtonUrl: "/works",
      note: "No pressure. No long sales pitch.",
    },
  },
  am: {
    journey: {
      heading: "የእስካሁን ጉዞአችን",
      accentText: "ከአንድ ሃሳብ ወደ ተስፋፋ ቡድን",
      milestones: [
        {
          year: "2020",
          title: "ብልጭታው",
          description:
            "አሊጎ በአዲስ አበባ ተጀመረ፤ ቃሉ አንድ ነው፡ በሁሉም ስራ ነፍስ ማድረግ።",
        },
        {
          year: "2021",
          title: "የመጀመሪያ ድሎች",
          description:
            "ለአካባቢ ብራንዶች የመጀመሪያ ዌብሳይቶችንና ማስታወቂያ ዘመቻዎችን አስጀመርን።",
        },
        {
          year: "2023",
          title: "ሙሉ አገልግሎት ቡድን",
          description:
            "ዲዛይነሮች፣ ስትራቴጂስቶችና ገንቢዎች በአንድ ጣራ ስር ተሰበሰቡ።",
        },
        {
          year: "2025",
          title: "የበለጠ ድምጽ",
          description:
            "150+ ዘመቻዎች ተጀምረዋል፤ ደንበኞችም በአዳዲስ ዘርፎች ተስፋፍተዋል።",
        },
        {
          year: "2026",
          title: "ቀጣዩ ምን ነው",
          description:
            "ተጨማሪ ጠንካራ ብራንዶች፣ ተጨማሪ ሊለካ የሚችል ዕድገት፣ እና ተመሳሳይ ነፍስ።",
        },
      ],
    },
    cta: {
      badge: "እንነጋገር",
      heading: "ሰዎችን የሚያንቀሳቅስ ብራንድ ለመገንባት ዝግጁ ነዎት?",
      subheading:
        "ግብዎን ይንገሩን። ቀጣዩን እርምጃ አብረን እናዘጋጃለን — በነጻ።",
      primaryButtonText: "ነጻ የስትራቴጂ ጥሪ ይያዙ",
      primaryButtonUrl: "/strategy-session",
      secondaryButtonText: "ስራዎቻችንን ይመልከቱ",
      secondaryButtonUrl: "/works",
      note: "ጫና የለም። ረጅም ሽያጭ ንግግር የለም።",
    },
  },
};
