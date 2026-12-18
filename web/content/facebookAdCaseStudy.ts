/**
 * Facebook Ads Case Study template — types, interface copy, and fallback data.
 *
 * Live content comes from the `facebookAdCaseStudy` Sanity document first.
 * Existing `caseStudy` documents act as the second source until each Facebook
 * case study is added to the new schema. The fallback below fills empty
 * fields so the redesigned template is complete before content is entered.
 */

export type Lang = "en" | "am";

export type FacebookAdStat = {
  value: string;
  label: string;
  description?: string;
};

export type FacebookAdBlock = {
  heading: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type FacebookAdGalleryImage = {
  imageUrl?: string;
  imageAlt?: string;
  caption?: string;
};

export type FacebookAdTestimonial = {
  quote: string;
  authorName: string;
  authorPosition?: string;
  rating?: number;
};

export type FacebookAdCaseStudyContent = {
  title: string;
  clientName: string;
  excerpt: string;
  industry?: string;
  services: string[];
  duration?: string;
  overview: {
    title: string;
    description: string;
    imageUrl?: string;
    imageAlt?: string;
  };
  challenge: { title: string; body: string };
  goal: { title: string; body: string };
  strategy: {
    heading: string;
    intro: string;
    blocks: FacebookAdBlock[];
  };
  creatives: {
    heading: string;
    description: string;
    images: FacebookAdGalleryImage[];
  };
  results: {
    heading: string;
    body: string;
    stats: FacebookAdStat[];
  };
  testimonial?: FacebookAdTestimonial;
};

export type FacebookAdCaseStudyData = {
  slug: string;
  publishedAt?: string;
  mainImage?: string;
  mainImageAlt?: string;
  content: FacebookAdCaseStudyContent;
};

export type FacebookAdCaseStudyUi = {
  breadcrumbWork: string;
  label: string;
  campaignLabel: string;
  sponsored: string;
  viewResults: string;
  bookCall: string;
  previewFallback: string;
  nav: {
    label: string;
    overview: string;
    challenge: string;
    goal: string;
    strategy: string;
    creatives: string;
    results: string;
    testimonial: string;
  };
  sections: {
    overviewEyebrow: string;
    challengeEyebrow: string;
    challengeLabel: string;
    goalEyebrow: string;
    goalLabel: string;
    strategyEyebrow: string;
    creativesEyebrow: string;
    resultsEyebrow: string;
    testimonialEyebrow: string;
  };
  gallery: {
    open: string;
    close: string;
    previous: string;
    next: string;
    view: string;
    placeholder: string;
    dialogLabel: string;
  };
  ratingLabel: string;
  cta: {
    eyebrow: string;
    heading: string;
    body: string;
    primary: string;
    secondary: string;
    note: string;
  };
};

export const facebookAdCaseStudyUi: Record<Lang, FacebookAdCaseStudyUi> = {
  en: {
    breadcrumbWork: "Our work",
    label: "Facebook Ads Case Study",
    campaignLabel: "Facebook & Instagram Ads",
    sponsored: "Sponsored",
    viewResults: "See the results",
    bookCall: "Book a free strategy session",
    previewFallback: "Campaign preview",
    nav: {
      label: "Case study sections",
      overview: "Overview",
      challenge: "Challenge",
      goal: "Goal",
      strategy: "Strategy",
      creatives: "Creatives",
      results: "Results",
      testimonial: "Review",
    },
    sections: {
      overviewEyebrow: "Overview",
      challengeEyebrow: "The challenge",
      challengeLabel: "The challenge",
      goalEyebrow: "Our goal",
      goalLabel: "The goal",
      strategyEyebrow: "What we ran",
      creativesEyebrow: "Ad creatives",
      resultsEyebrow: "The outcome",
      testimonialEyebrow: "Client words",
    },
    gallery: {
      open: "Open image",
      close: "Close",
      previous: "Previous image",
      next: "Next image",
      view: "View creative",
      placeholder: "Ad creative preview",
      dialogLabel: "Ad creative viewer",
    },
    ratingLabel: "Rated {rating} out of 5",
    cta: {
      eyebrow: "Your turn",
      heading: "Want results like this for your business?",
      body: "Tell us your goal. We will build a Facebook ad plan for you — free.",
      primary: "Book a free strategy session",
      secondary: "Talk to us",
      note: "No pressure. No long sales pitch.",
    },
  },
  am: {
    breadcrumbWork: "ስራዎቻችን",
    label: "የፌስቡክ ማስታወቂያ ጥናት",
    campaignLabel: "ፌስቡክ እና ኢንስታግራም ማስታወቂያዎች",
    sponsored: "በስፖንሰርነት",
    viewResults: "ውጤቶቹን ይመልከቱ",
    bookCall: "ነጻ የስትራቴጂ ክፍለ ጊዜ ይያዙ",
    previewFallback: "የማስታወቂያ ቅድመ እይታ",
    nav: {
      label: "የጥናቱ ክፍሎች",
      overview: "አጠቃላይ እይታ",
      challenge: "ችግሩ",
      goal: "ግቡ",
      strategy: "ስትራቴጂ",
      creatives: "ማስታወቂያዎች",
      results: "ውጤቶች",
      testimonial: "አስተያየት",
    },
    sections: {
      overviewEyebrow: "አጠቃላይ እይታ",
      challengeEyebrow: "ችግሩ",
      challengeLabel: "ችግሩ",
      goalEyebrow: "ግባችን",
      goalLabel: "ግቡ",
      strategyEyebrow: "የሰራነው",
      creativesEyebrow: "ማስታወቂያዎች",
      resultsEyebrow: "ውጤቱ",
      testimonialEyebrow: "የደንበኛ ቃል",
    },
    gallery: {
      open: "ምስሉን ክፈት",
      close: "ዝጋ",
      previous: "ያለፈው ምስል",
      next: "ቀጣዩ ምስል",
      view: "ማስታወቂያውን ይመልከቱ",
      placeholder: "የማስታወቂያ ቅድመ እይታ",
      dialogLabel: "የማስታወቂያ ማሳያ",
    },
    ratingLabel: "ከ5 ውስጥ {rating} ደረጃ ተሰጥቷል",
    cta: {
      eyebrow: "ቀጣዩ እርምጃ",
      heading: "እንደዚህ ውጤት ለንግድዎ ይፈልጋሉ?",
      body: "ግብዎን ይንገሩን። ለእርስዎ የፌስቡክ ማስታወቂያ እቅድ በነጻ እንሰራለን።",
      primary: "ነጻ የስትራቴጂ ክፍለ ጊዜ ይያዙ",
      secondary: "አግኙን",
      note: "ጫና የለም። ረጅም የሽያጭ ንግግር የለም።",
    },
  },
};

export const facebookAdCaseStudyFallbacks: Record<
  Lang,
  FacebookAdCaseStudyContent
> = {
  en: {
    title: "Turning ad clicks into booked calls with Facebook Ads",
    clientName: "Aligoo Ads Studio",
    excerpt:
      "How we used sharp targeting, bold creatives, and daily testing to turn a small ad budget into a steady stream of qualified leads.",
    industry: "Professional Services",
    services: ["Facebook Ads", "Instagram Ads", "Lead Generation"],
    duration: "30 days",
    overview: {
      title: "A campaign built to bring in real buyers",
      description:
        "The business had a strong service, but its Facebook ads brought in clicks without useful leads. Many people saw the page, but few picked up the phone.\n\nWe changed the system from the base up. We chose the right audience, made the message clear, and tested new creatives every week until the numbers told us what worked.",
    },
    challenge: {
      title: "Spending money without a clear return",
      body: "Earlier ads produced plenty of clicks, but only a few turned into real talks. The team did not know where the budget went or which ad did the work.",
    },
    goal: {
      title: "Fill the calendar with qualified leads",
      body: "The goal was clear: reach the right people at the right cost, grow the number of people who ask about the service, and lower the cost of each lead.",
    },
    strategy: {
      heading: "A simple system for steady growth",
      intro:
        "We worked in short cycles. Each week we tested a new idea and kept what worked.",
      blocks: [
        {
          heading: "Target the right people",
          body: "We studied past buyers and their interests. Then we set the ads to reach only people who fit that profile. Age, place, and interest were chosen with care.",
        },
        {
          heading: "Make creatives that stop the scroll",
          body: "We used short video, clear images, and a simple message. Each ad answers one question, so people understand it in seconds.",
        },
        {
          heading: "Test, learn, and scale what works",
          body: "Every week we tried new versions and watched the results. We kept the winners, paused the losers, and put more budget into the best ads.",
        },
      ],
    },
    creatives: {
      heading: "Ads that earned attention",
      description:
        "A look at the creative set we tested. Good ads are not only seen. They are felt.",
      images: [],
    },
    results: {
      heading: "Numbers that show the shift",
      body: "We tracked every lead for 30 days. The campaign brought better people, at a lower cost, and started real talks.",
      stats: [
        {
          value: "3.4x",
          label: "Return on ad spend",
          description: "Measured across 30 days.",
        },
        {
          value: "120+",
          label: "Qualified leads",
          description: "People who asked for a call.",
        },
        {
          value: "42%",
          label: "Lower cost per lead",
          description: "Compared with the earlier campaign.",
        },
      ],
    },
    testimonial: {
      quote:
        "For the first time, our ads bring us people who are ready to buy.",
      authorName: "Hanna Bekele",
      authorPosition: "Founder, Aligoo Ads Studio",
      rating: 5,
    },
  },
  am: {
    title: "የማስታወቂያ ጠቅታዎችን በፌስቡክ ማስታወቂያ ወደ የተያዙ ጥሪዎች መቀየር",
    clientName: "አሊጎ አድስ ስቱዲዮ",
    excerpt:
      "ትክክለኛ ዒላማ፣ ጎልቶ የሚታይ ማስታወቂያና የቀጠለ ሙከራ ቀላል በጀትን ወደ ተከታታይ ብቁ ደንበኞች የቀየርንበት መንገድ።",
    industry: "የሙያ አገልግሎቶች",
    services: ["የፌስቡክ ማስታወቂያ", "የኢንስታግራም ማስታወቂያ", "ደንበኞችን ማግኘት"],
    duration: "30 ቀን",
    overview: {
      title: "እውነተኛ ገዢዎችን ለማምጣት የተሰራ ዘመቻ",
      description:
        "ንግዱ ጥሩ አገልግሎት ነበረው፣ ግን በፌስቡክ ላይ የሚያወጣው ገንዘብ ጠቃሚ ደንበኞችን አያመጣም ነበር። ብዙ ሰዎች ገጹን ይመለከቱ ነበር፣ ግን ጥቂቶች ብቻ ይደውሉ ነበር።\n\nስልቱን ከስር ለወጥን። ትክክለኛውን ሰው ዒላማ አድርገን፣ መልእክቱን ግልጽ አድርገን፣ ማስታወቂያዎቹን በየሳምንቱ ፈትነን ወደ ተግባር የሚጠራ ቀላል ስርዓት ሰራን።",
    },
    challenge: {
      title: "ያለ ግልጽ ውጤት ገንዘብ መዋል",
      body: "ቀደምት ማስታወቂያዎች ብዙ ጠቅታ ያመጡ ነበር፣ ግን ጥቂቶች ብቻ ወደ እውነተኛ ውይይት ይቀየሩ ነበር። ቡድኑ የሚያወጣው ገንዘብ ወዴት እንደሚሄድና የትኛው ማስታወቂያ እንደሚሰራ አያውቅም ነበር።",
    },
    goal: {
      title: "ቀን መዝገብን በብቁ ደንበኞች መሙላት",
      body: "ግቡ ግልጽ ነበር፡ ትክክለኛ ሰዎችን በትክክለኛ ዋጋ ማግኘት፣ ስለ አገልግሎቱ ጥያቄ የሚልኩ ሰዎችን ቁጥር መጨመርና የእያንዳንዱን ደንበኛ ወጪ መቀነስ።",
    },
    strategy: {
      heading: "ለቀጠለ እድገት ቀላል ስርዓት",
      intro:
        "በአጭር ዑደቶች ሰራን። እያንዳንዱ ሳምንት አዲስ ነገር ፈትነን የሰራውን ጨመርን።",
      blocks: [
        {
          heading: "ትክክለኛውን ሰው ዒላማ ማድረግ",
          body: "ቀድሞ ያሉ ደንበኞችንና ፍላጎታቸውን በመመርመር ማስታወቂያው ለሚፈልጉት ሰዎች ብቻ እንዲደርስ አደረግን። ዕድሜ፣ ቦታና ፍላጎት በጥንቃቄ ተመረጡ።",
        },
        {
          heading: "ማለፍ የማይችል ማስታወቂያ መስራት",
          body: "አጭር ቪዲዮ፣ ግልጽ ምስልና ቀላል መልእክት ተጠቀምን። እያንዳንዱ ማስታወቂያ አንድ ጥያቄ ብቻ ይመልሳል፣ ስለዚህ ሰዎች በሰከንዶች ውስጥ ይረዱታል።",
        },
        {
          heading: "መፈተን፣ መማርና ማስፋት",
          body: "በየሳምንቱ አዲስ ስሪቶችን ፈትነን ውጤቱን ተከታተልን። የሰራውን አስቀርተን የማይሰራውን አቆምን።",
        },
      ],
    },
    creatives: {
      heading: "ትኩረት የሳቡ ማስታወቂያዎች",
      description:
        "የፈተንናቸው የማስታወቂያ ጥበቦች ስብስብ። ጥሩ ማስታወቂያ ብቻ አይታይም፣ ይሰማል።",
      images: [],
    },
    results: {
      heading: "ለውጡን የሚያሳዩ ቁጥሮች",
      body: "ለ30 ቀናት እያንዳንዱን ደንበኛ ተከታተልን። ዘመቻው የበለጠ ፈጣን፣ ግልጽና ቀልጣፋ ነበር።",
      stats: [
        {
          value: "3.4x",
          label: "በማስታወቂያ ወጪ ላይ ተመላሽ",
          description: "በ30 ቀናት ውስጥ የተለካ።",
        },
        {
          value: "120+",
          label: "ብቁ ደንበኞች",
          description: "ጥሪ የጠየቁ ሰዎች።",
        },
        {
          value: "42%",
          label: "ዝቅተኛ የደንበኛ ወጪ",
          description: "ካለፈው ዘመቻ ጋር ሲነጻጸር።",
        },
      ],
    },
    testimonial: {
      quote:
        "ለመጀመሪያ ጊዜ ማስታወቂያችን ለመግዛት ዝግጁ የሆኑ ሰዎችን ያመጣልናል።",
      authorName: "ሃና በቀለ",
      authorPosition: "መስራች፣ አሊጎ አድስ ስቱዲዮ",
      rating: 5,
    },
  },
};
