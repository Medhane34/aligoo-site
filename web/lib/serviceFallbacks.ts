import type { WorksClosingCtaData } from "@/lib/worksFallbacks";

export type WhyStat = { value: string; label: string };
export type WhyFeature = { title: string; description: string };

export type ServiceWhyData = {
  heading: string;
  accent: string;
  paragraph1?: string;
  paragraph2?: string;
  stats?: WhyStat[];
  features?: WhyFeature[];
};

export type ProcessStep = { title: string; description: string };

export type ServiceProcessData = {
  heading: string;
  accent?: string;
  steps: ProcessStep[];
  imageSrc?: string;
  imageAlt?: string;
  footnoteHeading?: string;
  footnoteText?: string;
};

export type ServiceWhoData = {
  heading: string;
  accent?: string;
  introText?: string;
  phrases: string[];
  outroText?: string;
  forYou?: string[];
  notForYou?: string[];
};

export type ServiceFaqItem = { question: string; answer: string };

export type ServiceFaqData = {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  ctaText?: string;
  ctaHref?: string;
  faqs: ServiceFaqItem[];
};

export type ServiceFitData = {
  heading: string;
  accent: string;
  forYou: string[];
  notForYou: string[];
};

export type ServiceKey =
  | "seo"
  | "web-design"
  | "graphic-design"
  | "funnel-mapping"
  | "content-marketing"
  | "facebook-ad"
  | "tiktok-ad"
  | "digital-marketing";

export const serviceNames: Record<
  ServiceKey,
  { why: string; process: string; who: string; faq: string; cta: string; fit: string }
> = {
  seo: {
    why: "whyServiceWorksSection-Seo",
    process: "ourProcessSection-Seo",
    who: "whoThisIsForSection-Seo",
    faq: "faqSection-Seo",
    cta: "ctaSection-Seo",
    fit: "",
  },
  "web-design": {
    why: "whyServiceWorksSection-WebDesign",
    process: "ourProcessSection-WebDesign",
    who: "whoThisIsForSection-WebDesign",
    faq: "faqSection-WebDesign",
    cta: "ctaSection-webdesign",
    fit: "",
  },
  "graphic-design": {
    why: "whyServiceWorksFeatures-GraphicDesign",
    process: "ourProcessSection-GraphicDesign",
    who: "whoThisIsForSection-GraphicDesign",
    faq: "faqSection-GraphicDesign",
    cta: "ctaSection-GraphicDesign",
    fit: "",
  },
  "funnel-mapping": {
    why: "whyServiceWorksFeatures-FunnelMapping",
    process: "ourProcessSection-FunnelMapping",
    who: "whoThisIsForSection-FunnelMapping",
    faq: "faqSection-FunnelMapping",
    cta: "ctaSection-FunnelMapping",
    fit: "",
  },
  "content-marketing": {
    why: "whyServiceWorksSection-ContentMarketing",
    process: "ourProcessSection-ContentMarketing",
    who: "whoThisIsForSection-ContentMarketing",
    faq: "faqSection-ContentMarketing",
    cta: "ctaSection-ContentMarketing",
    fit: "",
  },
  "facebook-ad": {
    why: "whyServiceWorksSection-Fb",
    process: "adPhilosophySection-Fb",
    who: "whoThisIsForSection-Fb",
    faq: "faqSection-Fb",
    cta: "ctaSection-Fb",
    fit: "",
  },
  "tiktok-ad": {
    why: "whyServiceWorksSection-TikTok",
    process: "ourProcessSection-TikTok",
    who: "whoThisIsForSection-TikTok",
    faq: "faqSection-TikTok",
    cta: "ctaSection-TikTok",
    fit: "serviceFitCheck-TikTok",
  },
  "digital-marketing": {
    why: "whyServiceWorksSection-Digital",
    process: "ourProcessSection-Digital",
    who: "whoThisIsForSection-Digital",
    faq: "faqSection-digital",
    cta: "ctaSection-Digital",
    fit: "",
  },
};

type ServiceFallbackEntry = {
  why?: ServiceWhyData;
  process?: ServiceProcessData;
  who?: ServiceWhoData;
  faq?: ServiceFaqData;
  fit?: ServiceFitData;
  cta?: WorksClosingCtaData;
};

export const genericCta = (lang: "en" | "am"): WorksClosingCtaData =>
  lang === "am"
    ? {
        badge: "እንነጋገር",
        heading: "ለብራንድዎ ትክክለኛውን ዕድገት ለመጀመር ዝግጁ ነዎት?",
        subheading: "ግብዎን ይንገሩን። ቀጣዩን እርምጃ አብረን እናዘጋጃለን — በነጻ።",
        primaryButtonText: "ነጻ የስትራቴጂ ጥሪ ይያዙ",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "ስራዎቻችንን ይመልከቱ",
        secondaryButtonUrl: "/works",
        note: "ጫና የለም። ረጅም ሽያጭ ንግግር የለም።",
      }
    : {
        badge: "Let's talk",
        heading: "Ready to start the right kind of growth?",
        subheading: "Tell us your goal. We will map the next step together — free.",
        primaryButtonText: "Book a Free Strategy Call",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "See our work",
        secondaryButtonUrl: "/works",
        note: "No pressure. No long sales pitch.",
      };

export const serviceFallbacks: Record<"en" | "am", Record<ServiceKey, ServiceFallbackEntry>> = {
  en: {
    seo: {
      why: {
        heading: "Why SEO Still Reigns in the Digital World",
        accent: "When done right",
        paragraph1:
          "Paid ads come and go. SEO compounds. With the right strategy, your website attracts a steady stream of organic leads 24/7 — without spending a cent on ads.",
        paragraph2:
          "Want to dominate search results instead of chasing ads? Let's make your brand impossible to ignore.",
        stats: [
          { value: "94%", label: "of online journeys begin with a search" },
          { value: "High intent", label: "searchers convert better than cold traffic" },
          { value: "Lower cost", label: "long-term than paid ads" },
          { value: "Top rank", label: "builds trust fast" },
        ],
      },
      process: {
        heading: "The Evergreen Growth Framework",
        accent: "We don't chase traffic. We build it.",
        imageSrc: "/page-content-images/ourprocess-seo.png",
        imageAlt: "SEO growth framework illustration",
        steps: [
          {
            title: "SEO Audit & Research",
            description:
              "We analyze your current rankings, competitors, and keyword opportunities to build a data-backed roadmap.",
          },
          {
            title: "On-Page Optimization",
            description:
              "We fix technical issues, optimize your site structure, and improve content for better visibility and crawlability.",
          },
          {
            title: "Content Strategy & Creation",
            description:
              "We craft high-quality content that aligns with what your ideal clients are actually searching for.",
          },
          {
            title: "Authority Building",
            description:
              "We implement ethical backlink strategies and citation-building to increase domain authority and rankability.",
          },
        ],
      },
      who: {
        heading: "Who This Is For",
        accent: "This isn't for everyone — and that's the point",
        introText: "We don't sell quick traffic spikes.",
        phrases: [
          "we build search visibility that compounds month after month",
          "If you're looking for overnight rankings with no patience, we're not for you",
          "But if you're serious about steady organic leads",
          "and a website that gets found by ready-to-buy customers",
          "we might be a perfect fit",
        ],
        outroText: "Long-term growth starts with a long-term strategy.",
      },
      faq: {
        eyebrow: "FAQs about Our SEO Service",
        heading: "Still Wondering If It Works?",
        subheading:
          "Here are answers to the most common questions people ask before they sign up.",
        ctaText: "Got more questions? Ask us",
        faqs: [
          {
            question: "How long before I see results from SEO?",
            answer:
              "SEO is a long game. Most clients start seeing meaningful traffic and ranking improvements within 3 to 6 months.",
          },
          {
            question: "Do you offer monthly services or one-time optimization?",
            answer:
              "Both. We offer one-time SEO overhauls and ongoing monthly plans for businesses ready to dominate their niche.",
          },
          {
            question: "Is SEO better than paid ads?",
            answer:
              "They work differently. Paid ads bring fast results but stop when the budget ends. SEO builds long-term, sustainable traffic.",
          },
          {
            question: "What makes your SEO different?",
            answer:
              "We don't do guesswork. We use real data, ethical methods, and strategies tailored to your business goals.",
          },
        ],
      },
      cta: genericCta("en"),
    },
    "web-design": {
      why: {
        heading: "Why Web Design Still Works",
        accent: "When done right",
        paragraph1:
          "Many think websites are just digital brochures. We disagree. A strategically designed website is your 24/7 salesperson — built to educate, persuade, and convert.",
        paragraph2:
          "The truth is, good design isn't just about aesthetics — it's about understanding user behavior, guiding action, and building trust. Success online starts with a fast, mobile-friendly website that works for you even while you sleep.",
        stats: [
          { value: "93%", label: "of online experiences begin with a search engine" },
          { value: "75%", label: "of users judge credibility by website design" },
          { value: "88%", label: "of users won't return after a bad experience" },
          { value: "0.05s", label: "is all it takes to form an opinion" },
        ],
      },
      who: {
        heading: "Who This Is For",
        accent: "We build strategic websites, not just pretty ones",
        introText: "We don't just build pretty websites —",
        phrases: [
          "we build strategic ones that drive results.",
          "If you're looking for a freelancer to slap together a template in a weekend, we're not for you.",
          "But if you're serious about creating a high-converting, professional online presence",
          "that actually helps you grow your business —",
          "we might be a perfect fit",
        ],
        outroText: "",
      },
      faq: {
        eyebrow: "FAQs about Our Web Design Service",
        heading: "Still Wondering If It Works?",
        subheading:
          "Here are answers to the most common questions people ask before they sign up.",
        ctaText: "Need custom advice? Ask us",
        faqs: [
          {
            question: "How much does a website cost?",
            answer:
              "Our pricing depends on the complexity of your website, number of pages, and special features. We'll give you a custom quote after a quick discovery call. No guesswork, no hidden fees.",
          },
          {
            question: "How long does it take to design and launch a site?",
            answer:
              "Most websites take 2–4 weeks from start to launch, depending on the scope. Need it faster? We offer rush delivery options.",
          },
          {
            question: "Will I be able to update the site myself later?",
            answer:
              "Yes. All our websites come with an easy-to-use CMS and a walkthrough showing how to update your content anytime — no coding required.",
          },
          {
            question: "Do you also offer SEO or content writing?",
            answer:
              "Yes. We build SEO-ready structure, handle on-page SEO setup during development, and offer optional content writing.",
          },
        ],
      },
      cta: {
        badge: "Free website audit",
        heading: "Your website is working right now. The question is — for who?",
        subheading:
          "If it's not bringing in leads, it's sending them to your competitors. Let's fix that.",
        primaryButtonText: "Get My Free Website Audit",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "Book a Call Instead",
        secondaryButtonUrl: "/strategy-session",
        note: "No pressure. No long sales pitch.",
      },
    },
    "graphic-design": {
      who: {
        heading: "Who This Is For",
        accent: "Great design is for brands with something to say",
        introText: "We don't just make things look nice —",
        phrases: [
          "we design visuals that build trust and recognition",
          "If you want a quick template with no strategy, we're not for you",
          "But if you're ready to look like the leader in your space",
          "with a clear, consistent brand across every channel",
          "we might be a perfect fit",
        ],
        outroText: "",
      },
      cta: genericCta("en"),
    },
    "funnel-mapping": {
      cta: genericCta("en"),
    },
    "content-marketing": {
      cta: genericCta("en"),
    },
    "facebook-ad": {
      cta: {
        badge: "Let's talk ads",
        heading: "Ready to turn clicks into customers?",
        subheading:
          "Stop boosting posts and hoping. Let's build a campaign that brings real leads.",
        primaryButtonText: "Book a Free Strategy Call",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "See past results",
        secondaryButtonUrl: "/works",
        note: "No pressure. No long sales pitch.",
      },
    },
    "tiktok-ad": {
      fit: {
        heading: "Are We a Match?",
        accent: "Let's find out before we start",
        forYou: [
          "You have a product or service that solves a clear problem",
          "You are open to letting us get creative with content and angles",
          "You are ready to invest in data-driven paid traffic that scales",
        ],
        notForYou: [
          "You want a set-it-and-forget-it ad",
          "You are afraid of looking different from competitors",
          "You want results but don't want to experiment",
        ],
      },
      cta: {
        badge: "Let's talk TikTok",
        heading: "Your audience is on TikTok right now. Are you showing up?",
        subheading:
          "Every day without a real TikTok strategy is a day your competitors get the attention — and the sales.",
        primaryButtonText: "Book a Strategy Call",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "Schedule on Calendar",
        secondaryButtonUrl: "/strategy-session",
        note: "No pressure. No long sales pitch.",
      },
    },
    "digital-marketing": {
      cta: genericCta("en"),
    },
  },
  am: {
    seo: {
      why: {
        heading: "ኤስኢኦ አሁንም ለምን ይሰራል",
        accent: "በትክክል ሲሰራ",
        paragraph1:
          "የሚከፈልበት ማስታወቂያ ይመጣል ይሄዳል። ኤስኢኦ ግን ያከማቻል። በትክክለኛ ስትራቴጂ ዌብሳይትዎ በየቀኑ 24/7 ተፈጥሯዊ ደንበኞችን ያመጣል — ለማስታወቂያ አንድ ሳንቲም ሳያወጡ።",
        paragraph2:
          "ማስታወቂያ ከማሳደድ ይልቅ የፍለጋ ውጤቶችን መቆጣጠር ይፈልጋሉ? ብራንድዎን ማምለጥ የማይችል እናድርገው።",
        stats: [
          { value: "94%", label: "የመስመር ላይ ጉዞዎች የሚጀምሩት በፍለጋ ነው" },
          { value: "ከፍተኛ ፍላጎት", label: "የፍለጋ ጎብኚዎች በተሻለ ይቀየራሉ" },
          { value: "ዝቅተኛ ወጪ", label: "ከማስታወቂያ በረጅም ጊዜ ይቆጥባል" },
          { value: "ከፍተኛ ደረጃ", label: "እምነትን በፍጥነት ይገነባል" },
        ],
      },
      process: {
        heading: "ዘላቂ የዕድገት ማዕቀፍ",
        accent: "ጎብኚዎችን አንከተልም። እንገነባለን።",
        imageSrc: "/page-content-images/ourprocess-seo.png",
        imageAlt: "የኤስኢኦ ዕድገት ማዕቀፍ ምስል",
        steps: [
          {
            title: "የኤስኢኦ ኦዲትና ጥናት",
            description:
              "የአሁኑን ደረጃዎን፣ ተወዳዳሪዎችንና የቁልፍ ቃል አጋጣሚዎችን እንመረምራለን፤ በመረጃ ላይ የተመሰረተ እቅድ እናዘጋጃለን።",
          },
          {
            title: "የገጽ ማሻሻል",
            description:
              "የቴክኒክ ችግሮችን እናስተካክላለን፣ የዌብሳይት አወቃቀሩን እናሻሽላለን፣ ይዘቱንም እናዘጋጃለን።",
          },
          {
            title: "የይዘት ስትራቴጂና ፈጠራ",
            description:
              "ደንበኞችዎ በትክክል የሚፈልጉትን የሚመልስ ጥራት ያለው ይዘት እንጽፋለን።",
          },
          {
            title: "ስልጣን መገንባት",
            description:
              "በሥነ ምግባር የተደገፉ የኋላ አገናኞችና ማጣቀሻዎችን በመገንባት የዌብሳይትዎን ደረጃ እናሳድጋለን።",
          },
        ],
      },
      who: {
        heading: "ይህ ለማን ነው",
        accent: "ለሁሉም አይደለም — ዋናው ነጥብም ይኸው ነው",
        introText: "የፈጣን ጎብኚ ጭማሪ አንሸጥም።",
        phrases: [
          "በየወሩ የሚያከማች የፍለጋ ታይታን እንገነባለን",
          "ያለ ትዕግስት በአንድ ሌሊት ውጤት የሚፈልጉ ከሆነ እኛ አይመቹዎትም",
          "ነገር ግን ቋሚ ተፈጥሯዊ ደንበኞችን ለማግኘት ቁርጥ ያሉ ከሆነ",
          "እና ለመግዛት ዝግጁ ደንበኞች የሚያገኝ ዌብሳይት ከፈለጉ",
          "እኛ ትክክለኛ ምርጫ ልንሆን እንችላለን",
        ],
        outroText: "የረጅም ጊዜ ዕድገት የሚጀምረው በረጅም ጊዜ ስትራቴጂ ነው።",
      },
      faq: {
        eyebrow: "ስለ ኤስኢኦ አገልግሎታችን ጥያቄዎች",
        heading: "አሁንም ይሰራ ይሆን ብለው ያስባሉ?",
        subheading: "ገቢ ከማድረጋቸው በፊት ሰዎች የሚጠይቁትን የተለመዱ ጥያቄዎች መልስ እዚህ አለ።",
        ctaText: "ተጨማሪ ጥያቄ አለዎት? ይጠይቁን",
        faqs: [
          {
            question: "ከኤስኢኦ ውጤት ከማየቴ በፊት ምን ያህል ጊዜ ይወስዳል?",
            answer:
              "ኤስኢኦ የረጅም ጊዜ ስራ ነው። አብዛኞቹ ደንበኞች ጉልህ ትራፊክና የደረጃ መሻሻል ከ3 እስከ 6 ወራት ውስጥ ያያሉ።",
          },
          {
            question: "ወርሃዊ አገልግሎት ነው ወይስ የአንድ ጊዜ ብቻ?",
            answer:
              "ሁለቱም። የአንድ ጊዜ ማሻሻያና ወርሃዊ እቅዶችን እናቀርባለን።",
          },
          {
            question: "ኤስኢኦ ከሚከፈልበት ማስታወቂያ ይበልጣል?",
            answer:
              "የተለያዩ ናቸው። ማስታወቂያ ፈጣን ውጤት ያመጣል፣ በጀቱ ሲያልቅ ግን ይቆማል። ኤስኢኦ ዘላቂ ትራፊክ ይገነባል።",
          },
          {
            question: "የእኛ ኤስኢኦ ምን ይለየዋል?",
            answer:
              "ግምት አንጠቀምም። እውነተኛ መረጃ፣ ሥነ ምግባራዊ ዘዴዎችና ከግብዎ ጋር የተጣጣመ ስትራቴጂ እንጠቀማለን።",
          },
        ],
      },
      cta: genericCta("am"),
    },
    "web-design": {
      why: {
        heading: "ዌብ ዲዛይን አሁንም ለምን ይሰራል",
        accent: "በትክክል ሲሰራ",
        paragraph1:
          "ብዙዎች ዌብሳይት ማለት ዲጂታል ብሮሹር ነው ይላሉ። እኛ አንስማማም። በስትራቴጂ የተነደፈ ዌብሳይት በየቀኑ 24/7 የሚሸጥልዎ ሰው ነው — ለማስተማር፣ ለማሳመንና ወደ ደንበኛ ለመቀየር የተሰራ።",
        paragraph2:
          "እውነቱ ጥሩ ዲዛይን ውበት ብቻ አይደለም — የተጠቃሚ ባህርይን መረዳት፣ እርምጃን መምራትና እምነትን መገንባት ነው። የመስመር ላይ ስኬት የሚጀምረው ፈጣንና ለሞባይል ምቹ በሆነ ዌብሳይት ነው።",
        stats: [
          { value: "93%", label: "የመስመር ላይ ጉዞዎች የሚጀምሩት በፍለጋ ነው" },
          { value: "75%", label: "የተጠቃሚዎች እምነት የሚወሰነው በዌብሳይት ዲዛይን ነው" },
          { value: "88%", label: "የተጠቃሚዎች ከመጥፎ ተሞክሮ በኋላ አይመለሱም" },
          { value: "0.05ሰ", label: "ግምት ለመስጠት የሚያስፈልግ ጊዜ ነው" },
        ],
      },
      who: {
        heading: "ይህ ለማን ነው",
        accent: "ውብ ዌብሳይት ብቻ አይደለም፣ ስትራቴጂካዊም ነው",
        introText: "ውብ ዌብሳይት ብቻ አንሰራም —",
        phrases: [
          "ውጤት የሚያመጣ ስትራቴጂካዊ ዌብሳይት እንሰራለን",
          "በሳምንቱ መጨረሻ በፍጥነት ቴምፕሌት የሚሰራ ፍሪላንሰር ከፈለጉ እኛ አይመቹዎትም",
          "ነገር ግን ወደ ደንበኛ የሚቀይር ባለሙያ ዌብሳይት ለመፍጠር ቁርጥ ያሉ ከሆነ",
          "ቢዝነስዎን በእውነት ለማሳደግ",
          "እኛ ትክክለኛ ምርጫ ልንሆን እንችላለን",
        ],
      },
      faq: {
        eyebrow: "ስለ ዌብ ዲዛይን አገልግሎታችን ጥያቄዎች",
        heading: "አሁንም ይሰራ ይሆን ብለው ያስባሉ?",
        subheading: "ገቢ ከማድረጋቸው በፊት ሰዎች የሚጠይቁትን የተለመዱ ጥያቄዎች እዚህ ያገኛሉ።",
        ctaText: "የተለየ ምክር ይፈልጋሉ? ይጠይቁን",
        faqs: [
          {
            question: "ዌብሳይት ምን ያህል ያስከፍላል?",
            answer:
              "ዋጋው እንደ ዌብሳይቱ ውስብስብነት፣ የገጾች ብዛትና ልዩ ባህሪያት ይወሰናል። ከአጭር ምክክር በኋላ የተለየ ዋጋ እንሰጣለን።",
          },
          {
            question: "ዲዛይንና ማስጀመር ምን ያህል ጊዜ ይወስዳል?",
            answer:
              "አብዛኞቹ ዌብሳይቶች ከ2 እስከ 4 ሳምንት ይወስዳሉ። ፈጣን ከፈለጉ የተፋጠነ አማራጭ አለን።",
          },
          {
            question: "በኋላ ዌብሳይቱን ራሴ ማስተካከል እችላለሁ?",
            answer:
              "አዎ። ሁሉም ዌብሳይቶቻችን ቀላል ሲኤምኤስና እንዴት እንደሚያስተካክሉ የሚያሳይ ማብራሪያ ይኖራቸዋል።",
          },
          {
            question: "ኤስኢኦ ወይም ይዘት ጽሑፍ ይሰጣሉ?",
            answer:
              "አዎ። ለኤስኢኦ የተዘጋጀ አወቃቀር እንሰራለን፣ የገጽ ውቅር ኤስኢኦንም እናስተካክላለን፣ አማራጭ የይዘት ጽሑፍም እናቀርባለን።",
          },
        ],
      },
      cta: {
        badge: "ነጻ የዌብሳይት ኦዲት",
        heading: "ዌብሳይትዎ አሁን እየሰራ ነው። ጥያቄው ለማን?",
        subheading:
          "ደንበኞችን የማያመጣ ከሆነ ወደ ተወዳዳሪዎችዎ እየላከ ነው። አብረን እናስተካክለው።",
        primaryButtonText: "ነጻ የዌብሳይት ኦዲት ያግኙ",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "በስልክ ይነጋገሩ",
        secondaryButtonUrl: "/strategy-session",
        note: "ጫና የለም። ረጅም ሽያጭ ንግግር የለም።",
      },
    },
    "graphic-design": {
      who: {
        heading: "ይህ ለማን ነው",
        accent: "ጥሩ ዲዛይን ለሚናገሩ ብራንዶች ነው",
        introText: "ውብ እያደረግን ብቻ አንቀርም —",
        phrases: [
          "እምነትና መለያ የሚገነባ ምስል እንነድፋለን",
          "ስትራቴጂ የሌለው ፈጣን ቴምፕሌት ከፈለጉ እኛ አይመቹዎትም",
          "ነገር ግን በዘርፍዎ ቀዳሚ ሆነው ለመታየት ዝግጁ ከሆነ",
          "በሁሉም መድረክ ግልጽና ወጥ ብራንድ ከፈለጉ",
          "እኛ ትክክለኛ ምርጫ ልንሆን እንችላለን",
        ],
      },
      cta: genericCta("am"),
    },
    "funnel-mapping": {
      cta: genericCta("am"),
    },
    "content-marketing": {
      cta: genericCta("am"),
    },
    "facebook-ad": {
      cta: {
        badge: "ስለ ማስታወቂያ እንነጋገር",
        heading: "ጠቅታዎችን ወደ ደንበኞች ለመቀየር ዝግጁ ነዎት?",
        subheading: "ፖስቶችን በማስተዋወቅ ብቻ ተስፋ መጠበቅ ይቁም። እውነተኛ ደንበኞችን የሚያመጣ ዘመቻ እንስራ።",
        primaryButtonText: "ነጻ የስትራቴጂ ጥሪ ይያዙ",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "ያለፉ ውጤቶችን ይመልከቱ",
        secondaryButtonUrl: "/works",
        note: "ጫና የለም። ረጅም ሽያጭ ንግግር የለም።",
      },
    },
    "tiktok-ad": {
      fit: {
        heading: "እኛ እና እርስዎ እንጣጣለን?",
        accent: "ከመጀመራችን በፊት እናውቅ",
        forYou: [
          "ግልጽ ችግር የሚፈታ ምርት ወይም አገልግሎት አለዎት",
          "በይዘትና በአቀራረብ ላይ ፈጣን እንድንሆን ፈቃደኛ ነዎት",
          "በመረጃ ላይ የተመሰረተ የሚከፈልበት ትራፊክ ለማስፋት ዝግጁ ነዎት",
        ],
        notForYou: [
          "አንድ ጊዜ አስቀምጥና ረሳው ማስታወቂያ የሚፈልጉ ከሆነ",
          "ከተወዳዳሪዎችዎ የተለየ መምሰል የሚፈሩ ከሆነ",
          "ውጤት ይፈልጋሉ ግን መሞከር አይፈልጉም ከሆነ",
        ],
      },
      cta: {
        badge: "ስለ ቲክቶክ እንነጋገር",
        heading: "ታዳሚዎ አሁን በቲክቶክ ላይ አለ። እርስዎስ ትቀርባሉ?",
        subheading:
          "እውነተኛ የቲክቶክ ስትራቴጂ የሌለበት እያንዳንዱ ቀን ተወዳዳሪዎችዎ ትኩረትና ሽያጭ የሚያገኙበት ቀን ነው።",
        primaryButtonText: "የስትራቴጂ ጥሪ ይያዙ",
        primaryButtonUrl: "/strategy-session",
        secondaryButtonText: "በቀን መርሃ ግብር ይያዙ",
        secondaryButtonUrl: "/strategy-session",
        note: "ጫና የለም። ረጅም ሽያጭ ንግግር የለም።",
      },
    },
    "digital-marketing": {
      cta: genericCta("am"),
    },
  },
};
