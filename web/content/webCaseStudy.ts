/**
 * Web Case Study template — types, interface copy, and fallback data.
 *
 * Live content comes from the `webCaseStudy` Sanity document first.
 * Existing `caseStudy` documents act as the second source until each Web
 * case study is added to the new schema. The fallback below fills empty
 * fields so the redesigned template is complete before content is entered.
 */

export type Lang = "en" | "am";

export type WebCaseStudyStat = {
  value: string;
  label: string;
  description?: string;
};

export type WebCaseStudyBlock = {
  heading: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type WebCaseStudyGalleryImage = {
  imageUrl?: string;
  imageAlt?: string;
  caption?: string;
};

export type WebCaseStudyTestimonial = {
  quote: string;
  authorName: string;
  authorPosition?: string;
  rating?: number;
};

export type WebCaseStudyContent = {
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
  goal: { title: string; body: string };
  approach: {
    heading: string;
    intro: string;
    blocks: WebCaseStudyBlock[];
  };
  gallery: {
    heading: string;
    description: string;
    images: WebCaseStudyGalleryImage[];
  };
  results: {
    heading: string;
    body: string;
    stats: WebCaseStudyStat[];
  };
  testimonial?: WebCaseStudyTestimonial;
};

export type WebCaseStudyData = {
  slug: string;
  publishedAt?: string;
  mainImage?: string;
  mainImageAlt?: string;
  liveSiteUrl?: string;
  liveSitePreview?: {
    useLiveFrame?: boolean;
    screenshotUrl?: string;
    screenshotAlt?: string;
    browserLabel?: string;
  };
  techStack: string[];
  teamMembers: { name: string; role?: string; image?: string }[];
  content: WebCaseStudyContent;
};

export type WebCaseStudyUi = {
  breadcrumbWork: string;
  webDesignLabel: string;
  browseSite: string;
  visitLiveSite: string;
  scrollHint: string;
  previewFallback: string;
  liveLabel: string;
  nav: {
    label: string;
    preview: string;
    overview: string;
    goal: string;
    approach: string;
    screens: string;
    results: string;
    testimonial: string;
    team: string;
  };
  preview: {
    eyebrow: string;
    heading: string;
    description: string;
    deviceLabel: string;
    desktop: string;
    tablet: string;
    mobile: string;
    homePage: string;
    liveSite: string;
    exitFrame: string;
    visit: string;
    openNewTab: string;
    openShort: string;
    browseInside: string;
    openLiveSite: string;
    scrollInside: string;
    loading: string;
    blockedText: string;
    openInNewTab: string;
    tryAgain: string;
    smallScreenNote: string;
    addressFallback: string;
    livePreviewLabel: string;
    previewOf: string;
    homeAlt: string;
  };
  sections: {
    overviewEyebrow: string;
    goalEyebrow: string;
    approachEyebrow: string;
    galleryEyebrow: string;
    resultsEyebrow: string;
    testimonialEyebrow: string;
    teamEyebrow: string;
    teamHeading: string;
    stackHeading: string;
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
  pagination: {
    label: string;
    previous: string;
    next: string;
    nonePrevious: string;
    noneNext: string;
  };
};

export const webCaseStudyUi: Record<Lang, WebCaseStudyUi> = {
  en: {
    breadcrumbWork: "Our work",
    webDesignLabel: "Web Design Case Study",
    browseSite: "Browse the website",
    visitLiveSite: "Visit live site",
    scrollHint: "Scroll it below",
    previewFallback: "Website preview",
    liveLabel: "Live",
    nav: {
      label: "Case study sections",
      preview: "Live site",
      overview: "Overview",
      goal: "Goal",
      approach: "Approach",
      screens: "Screens",
      results: "Results",
      testimonial: "Review",
      team: "Team",
    },
    preview: {
      eyebrow: "Live preview",
      heading: "Explore the live site",
      description: "Click the frame to browse the real site. Press Esc to come back to this page.",
      deviceLabel: "Preview size",
      desktop: "Desktop",
      tablet: "Tablet",
      mobile: "Mobile",
      homePage: "Home page",
      liveSite: "Live site",
      exitFrame: "Exit frame",
      visit: "Visit live site",
      openNewTab: "Open in new tab",
      openShort: "Open",
      browseInside: "Browse inside the frame",
      openLiveSite: "Open the live site",
      scrollInside: "Scroll inside the window to see every section",
      loading: "Loading the site",
      blockedText:
        "This website does not allow other sites to show it inside a frame. Open it in a new tab to browse it.",
      openInNewTab: "Open in a new tab",
      tryAgain: "Try again",
      smallScreenNote:
        'Small screens show a screenshot. Use "Visit live site" to open the real page.',
      addressFallback: "Client website",
      livePreviewLabel: "Live preview",
      previewOf: "Live preview of {label}",
      homeAlt: "Home page of the live website",
    },
    sections: {
      overviewEyebrow: "Overview",
      goalEyebrow: "Our goal",
      approachEyebrow: "What we built",
      galleryEyebrow: "Visual story",
      resultsEyebrow: "The outcome",
      testimonialEyebrow: "Client words",
      teamEyebrow: "Credits",
      teamHeading: "The team",
      stackHeading: "Tech stack",
    },
    gallery: {
      open: "Open image",
      close: "Close",
      previous: "Previous image",
      next: "Next image",
      view: "View image",
      placeholder: "Screen preview",
      dialogLabel: "Image viewer",
    },
    ratingLabel: "Rated {rating} out of 5",
    cta: {
      eyebrow: "Next project",
      heading: "Have a project like this in mind?",
      body: "Tell us your goal. We will show you the smart next step — free.",
      primary: "Book a free strategy session",
      secondary: "Talk to us",
      note: "No pressure. No long sales pitch.",
    },
    pagination: {
      label: "More case studies",
      previous: "Previous case study",
      next: "Next case study",
      nonePrevious: "No previous case study",
      noneNext: "No next case study",
    },
  },
  am: {
    breadcrumbWork: "ስራዎቻችን",
    webDesignLabel: "የዌብ ዲዛይን ጥናት",
    browseSite: "ዌብሳይቱን ይመልከቱ",
    visitLiveSite: "የቀጥታ ጣቢያውን ይጎብኙ",
    scrollHint: "ከታች ይሸብልሉ",
    previewFallback: "የዌብሳይት ቅድመ እይታ",
    liveLabel: "ቀጥታ",
    nav: {
      label: "የጥናቱ ክፍሎች",
      preview: "ቀጥታ እይታ",
      overview: "አጠቃላይ እይታ",
      goal: "ግብ",
      approach: "የስራ መንገድ",
      screens: "ስክሪኖች",
      results: "ውጤቶች",
      testimonial: "የደንበኛ ቃል",
      team: "ቡድን",
    },
    preview: {
      eyebrow: "ቀጥታ ቅድመ እይታ",
      heading: "ቀጥታውን ጣቢያ ይመልከቱ",
      description: "ጣቢያውን በእውነተኛ አሳሽ ውስጥ ይጎብኙ። ለመውጣት Esc ይጫኑ።",
      deviceLabel: "የቅድመ እይታ መጠን",
      desktop: "ዴስክቶፕ",
      tablet: "ታብሌት",
      mobile: "ሞባይል",
      homePage: "የመነሻ ገጽ",
      liveSite: "ቀጥታ ጣቢያ",
      exitFrame: "ከክፈፉ ውጣ",
      visit: "የቀጥታ ጣቢያ ይጎብኙ",
      openNewTab: "በአዲስ ትር ክፈት",
      openShort: "ክፈት",
      browseInside: "በክፈፉ ውስጥ ይጎብኙ",
      openLiveSite: "የቀጥታ ጣቢያ ክፈት",
      scrollInside: "ሁሉንም ክፍል ለማየት በመስኮቱ ውስጥ ይሸብልሉ",
      loading: "ጣቢያው በመጫን ላይ",
      blockedText:
        "ይህ ጣቢያ በሌላ ጣቢያ ክፈፍ ውስጥ እንዲታይ አይፈቅድም። በአዲስ ትር ይጎብኙት።",
      openInNewTab: "በአዲስ ትር ክፈት",
      tryAgain: "እንደገና ሞክር",
      smallScreenNote:
        "ትንንሽ ስክሪኖች ቅጽበታዊ ምስል ያሳያሉ። እውነተኛውን ገጽ ለማየት «የቀጥታ ጣቢያ ይጎብኙ» ይጠቀሙ።",
      addressFallback: "የደንበኛ ዌብሳይት",
      livePreviewLabel: "ቀጥታ ቅድመ እይታ",
      previewOf: "የቀጥታ ቅድመ እይታ — {label}",
      homeAlt: "የቀጥታ ዌብሳይት የመነሻ ገጽ",
    },
    sections: {
      overviewEyebrow: "አጠቃላይ እይታ",
      goalEyebrow: "ግባችን",
      approachEyebrow: "የሰራነው",
      galleryEyebrow: "ምስላዊ ታሪክ",
      resultsEyebrow: "ውጤቱ",
      testimonialEyebrow: "የደንበኛ ቃል",
      teamEyebrow: "ክሬዲት",
      teamHeading: "ቡድኑ",
      stackHeading: "ቴክኖሎጂዎች",
    },
    gallery: {
      open: "ምስሉን ክፈት",
      close: "ዝጋ",
      previous: "ያለፈው ምስል",
      next: "ቀጣዩ ምስል",
      view: "ምስሉን ይመልከቱ",
      placeholder: "የስክሪን ምስል ቦታ",
      dialogLabel: "የምስል ማሳያ",
    },
    ratingLabel: "ከ5 ውስጥ {rating} ደረጃ ተሰጥቷል",
    cta: {
      eyebrow: "ቀጣዩ ፕሮጀክት",
      heading: "እንደዚህ ፕሮጀክት በአእምሮዎ ይዘዋል?",
      body: "ግብዎን ይንገሩን። ትክክለኛውን ቀጣይ እርምጃ በነጻ እናሳይዎታለን።",
      primary: "ነጻ የስትራቴጂ ክፍለ ጊዜ ይያዙ",
      secondary: "አግኙን",
      note: "ጫና የለም። ረጅም የሽያጭ ንግግር የለም።",
    },
    pagination: {
      label: "ተጨማሪ ጥናቶች",
      previous: "ያለፈው ጥናት",
      next: "ቀጣዩ ጥናት",
      nonePrevious: "ያለፈ ጥናት የለም",
      noneNext: "ቀጣይ ጥናት የለም",
    },
  },
};

export const webCaseStudyFallbacks: Record<Lang, WebCaseStudyContent> = {
  en: {
    title: "A faster website that turns visitors into customers",
    clientName: "Aligoo Web Studio",
    excerpt:
      "How we turned a slow, unclear website into a fast, focused store that earns trust in the first five seconds.",
    industry: "Retail & E-commerce",
    services: ["Web Strategy", "UX & UI Design", "Next.js Development", "SEO Setup"],
    duration: "6 weeks",
    overview: {
      title: "From an outdated site to a clear sales channel",
      description:
        "The old site looked fine on a laptop, but most visitors came from a phone on a weak network. Pages loaded slowly, the message was unclear, and buyers left before they found the product.\n\nWe rebuilt the site around one path: understand the offer, trust the brand, and take action. Every section now earns its place and points to the next step.",
    },
    goal: {
      title: "Make every visit count",
      body: "The goal was simple to state and hard to do: help a first-time visitor understand the offer in seconds, load fast on any phone, and turn interest into a real conversation with the sales team.",
    },
    approach: {
      heading: "Design that follows the buyer's path",
      intro:
        "We worked in short cycles. Each step gave us a clear result to test before we moved on.",
      blocks: [
        {
          heading: "Clear structure and message",
          body: "We rewrote the home page around the questions buyers actually ask. The offer, the proof, and the next step now sit in the first screen.",
        },
        {
          heading: "Fast on every phone",
          body: "We rebuilt the front end with Next.js and sharp images. The heaviest pages dropped from several seconds to about one second on mobile.",
        },
        {
          heading: "Built to grow",
          body: "The team can edit copy, add products, and publish pages without a developer. Every change stays on brand.",
        },
      ],
    },
    gallery: {
      heading: "A look at the new experience",
      description:
        "The new home page, product story, and mobile flow are built from one simple system.",
      images: [],
    },
    results: {
      heading: "Measured results",
      body: "We tracked real visitors for 60 days after launch. The new site was faster, clearer, and better at starting conversations.",
      stats: [
        {
          value: "2.4x",
          label: "More qualified leads",
          description: "Compared with the previous 60 days.",
        },
        {
          value: "1.2s",
          label: "Mobile load time",
          description: "Largest contentful paint on a 4G phone.",
        },
        {
          value: "+68%",
          label: "Mobile conversions",
          description: "Visitors who completed the contact form.",
        },
      ],
    },
    testimonial: {
      quote:
        "The new website finally explains what we do. Customers call us already convinced.",
      authorName: "Meron Tesfaye",
      authorPosition: "Founder, Aligoo Web Studio",
      rating: 5,
    },
  },
  am: {
    title: "ጎብኚዎችን ወደ ደንበኞች የሚቀይር ፈጣን ዌብሳይት",
    clientName: "አሊጎ ዌብ ስቱዲዮ",
    excerpt:
      "ዝግተኛና ያልተገለጸ ዌብሳይትን በፈጣን፣ በተመራ ስፖት ወደሚያምኑበት መደብር የቀየርንበት መንገድ።",
    industry: "ችርቻሮና ኢኮሜርስ",
    services: [
      "የዌብ ስትራቴጂ",
      "UX እና UI ዲዛይን",
      "የNext.js ግንባታ",
      "SEO ውቅር",
    ],
    duration: "6 ሳምንት",
    overview: {
      title: "ከአሮጌ ጣቢያ ወደ ግልጽ የሽያጭ መስመር",
      description:
        "የአሮጌው ጣቢያ በላፕቶፕ ላይ ጥሩ ይመስል ነበር፣ ነገር ግን አብዛኞቹ ጎብኚዎች በስልክና በደካማ ኢንተርኔት ይመጡ ነበር። ገጾች በዝግታ ይጫኑ፣ መልእክቱም ግልጽ አልነበረም።\n\nጣቢያውን በአንድ መንገድ እንደገና ሰራን፡ አቅርቦቱን ይረዱ፣ ብራንዱን ያምኑበት፣ ከዚያም እርምጃ ይውሰዱ። አሁን እያንዳንዱ ክፍል ዓላማውን ይወጣል።",
    },
    goal: {
      title: "እያንዳንዱ ጉብኝት ዋጋ እንዲኖረው ያድርጉ",
      body: "ግቡ ለመናገር ቀላል ለመስራት ግን ከባድ ነበር፡ አዲስ ጎብኚ አቅርቦቱን በሰከንዶች ውስጥ እንዲረዳ፣ በማንኛውም ስልክ ፈጣን እንዲሆንና ፍላጎትን ወደ እውነተኛ ውይይት እንዲቀይር ማድረግ ነበር።",
    },
    approach: {
      heading: "የገዢን መንገድ የሚከተል ዲዛይን",
      intro: "በአጭር ዑደቶች ሰራን። እያንዳንዱ ደረጃ ከመቀጠላችን በፊት የምንፈትነው ግልጽ ውጤት ሰጠን።",
      blocks: [
        {
          heading: "ግልጽ አወቃቀርና መልእክት",
          body: "የመነሻ ገጹን ገዢዎች በተግባር የሚጠይቁትን ጥያቄዎች መሰረት በማድረግ እንደገና ጻፍን። አቅርቦቱ፣ ማስረጃውና ቀጣዩ እርምጃ አሁን በመጀመሪያው ስክሪን ላይ ናቸው።",
        },
        {
          heading: "በማንኛውም ስልክ ፈጣን",
          body: "የፊት ክፍሉን በNext.js እና በተሻሻሉ ምስሎች እንደገና ሰራን። ከበድ ያሉ ገጾች በሞባይል ከብዙ ሰከንዶች ወደ አንድ ሰከንድ አካባቢ ወረዱ።",
        },
        {
          heading: "ለማደግ የተሰራ",
          body: "ቡድኑ ያለ ገንቢ ጽሑፍ ማስተካከል፣ ምርት መጨመርና ገጾችን ማስጀመር ይችላል። ማንኛውም ለውጥ ከብራንዱ ጋር ይስማማል።",
        },
      ],
    },
    gallery: {
      heading: "የአዲሱን ተሞክሮ እይታ",
      description: "አዲሱ የመነሻ ገጽ፣ የምርት ታሪክና የሞባይል ፍሰት ከአንድ ቀላል ስርዓት የተሰሩ ናቸው።",
      images: [],
    },
    results: {
      heading: "የተለኩ ውጤቶች",
      body: "ከተጀመረ በኋላ ለ60 ቀናት እውነተኛ ጎብኚዎችን ተከታተልን። አዲሱ ጣቢያ ፈጣን፣ ግልጽና ውይይት ለመጀመር የተሻለ ነበር።",
      stats: [
        {
          value: "2.4x",
          label: "ተጨማሪ ብቁ ደንበኞች",
          description: "ካለፉት 60 ቀናት ጋር ሲነጻጸር።",
        },
        {
          value: "1.2s",
          label: "የሞባይል የመጫኛ ጊዜ",
          description: "በ4G ስልክ ላይ የ LCP ጊዜ።",
        },
        {
          value: "+68%",
          label: "የሞባይል ልውጦች",
          description: "የመገናኛ ቅጽን የሞሉ ጎብኚዎች።",
        },
      ],
    },
    testimonial: {
      quote: "አዲሱ ዌብሳይት በመጨረሻ የምንሰራውን ያስረዳል። ደንበኞች አስቀድመው እርግጠኛ ሆነው ይደውሉልናል።",
      authorName: "መሮን ተስፋዬ",
      authorPosition: "መስራች፣ አሊጎ ዌብ ስቱዲዮ",
      rating: 5,
    },
  },
};
