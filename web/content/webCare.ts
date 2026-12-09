/**
 * Web Care Service — all page copy.
 *
 * Edit this file to change the page. No other file needs to change for copy.
 * Every text field exists in English (en) and Amharic (am).
 *
 * PRICES ARE DRAFT. They are marked "Draft" on the page on purpose.
 * Change `monthly`, `annual`, `onboardingFee` and `priceStatus` after approval.
 */

export type Lang = "en" | "am";

export type PlanKey = "essential" | "professional" | "premium";

export type Plan = {
  key: PlanKey;
  name: string;
  subtitle: string;
  promise: string;
  bestFor: string;
  /** Draft monthly price in ETB. */
  monthly: number;
  /** Draft annual price in ETB (12 months of care). */
  annual: number;
  /** Short "price per day" line. */
  perDay: string;
  features: string[];
  featured?: boolean;
};

export type ComparisonGroup = {
  group: string;
  rows: { label: string; values: [string, string, string] }[];
};

export type WebCareContent = {
  metadata: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
    cardTitle: string;
    cardStatus: string;
    cardRows: { label: string; value: string }[];
  };
  trust: { value: string; label: string }[];
  problem: {
    eyebrow: string;
    heading: string;
    intro: string;
    cards: { title: string; body: string }[];
    closing: string;
  };
  pillars: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: { title: string; body: string; points: string[] }[];
  };
  pricing: {
    eyebrow: string;
    heading: string;
    intro: string;
    monthlyLabel: string;
    annualLabel: string;
    annualNote: string;
    billingNote: string;
    draftLabel: string;
    draftNote: string;
    onboardingNote: string;
    perDayPrefix: string;
    cta: string;
    featuredLabel: string;
    compareHeading: string;
    compareNote: string;
    columnTitles: [string, string, string];
    plans: Plan[];
    comparison: ComparisonGroup[];
  };
  rules: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  addons: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: { title: string; price: string }[];
    note: string;
  };
  onboarding: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: { day: string; title: string; body: string }[];
  };
  threeAm: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: { time: string; title: string; body: string }[];
    punchline: string;
  };
  healthCheck: {
    eyebrow: string;
    heading: string;
    intro: string;
    progressLabel: string;
    resultLabel: string;
    resultCta: string;
    restart: string;
    disclaimer: string;
    questions: { question: string; options: { label: string; score: number }[] }[];
    bands: { title: string; range: string; body: string; plan: string }[];
  };
  fit: {
    eyebrow: string;
    heading: string;
    intro: string;
    forTitle: string;
    notForTitle: string;
    forItems: string[];
    notForItems: string[];
    closing: string;
  };
  compare: {
    eyebrow: string;
    heading: string;
    intro: string;
    youTitle: string;
    usTitle: string;
    rows: { task: string; you: string; us: string }[];
  };
  team: {
    eyebrow: string;
    heading: string;
    intro: string;
    members: { role: string; note: string }[];
    line: string;
    placeholder: string;
  };
  guarantee: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: string[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    cta: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    heading: string;
    body: string;
    primary: string;
    secondary: string;
    note: string;
  };
};

export const webCareContent: Record<Lang, WebCareContent> = {
  en: {
    metadata: {
      title: "Web Care Service | Aligoo Digital Marketing Agency",
      description:
        "Monthly care for your website. Hosting, security, backups, updates and support in one plan. Three plans, clear limits, no lock-in.",
    },
    hero: {
      eyebrow: "Website Care · Monthly Plans",
      title: "Your website,",
      titleAccent: "cared for.",
      description:
        "Hosting, security, backups, updates and support in one monthly plan. You run your business. We keep the site alive.",
      primaryCta: "Compare plans",
      secondaryCta: "Book a 15-min call",
      note: "No lock-in. Cancel with 30 days notice.",
      cardTitle: "Site health",
      cardStatus: "All systems healthy",
      cardRows: [
        { label: "Uptime", value: "99.98%" },
        { label: "Last backup", value: "2 hours ago" },
        { label: "Security", value: "Clear" },
        { label: "Updates done", value: "4 this month" },
      ],
    },
    trust: [
      { value: "99.9%", label: "uptime target" },
      { value: "4 h", label: "support on Premium" },
      { value: "40+", label: "sites cared for" },
      { value: "7 yrs", label: "of WordPress and Next.js work" },
    ],
    problem: {
      eyebrow: "The problem",
      heading: "A website is not a one-time project.",
      intro:
        "You did not buy a website to become its IT department. But a site needs care every month.",
      cards: [
        {
          title: "It breaks quietly.",
          body: "A plugin update, an expired SSL, a failed deploy. You find out when a customer tells you.",
        },
        {
          title: "It gets slower and less safe.",
          body: "Every month without updates adds risk. Nobody notices until it is an incident.",
        },
        {
          title: "Nobody owns the small fixes.",
          body: "The phone number change waits three weeks. The blog stays empty.",
        },
      ],
      closing: "Care is not an expense. It is insurance for your sales channel.",
    },
    pillars: {
      eyebrow: "What we take care of",
      heading: "Five jobs. One monthly plan.",
      intro:
        "We group the work by the result you get, not by technical terms.",
      items: [
        {
          title: "Keep it online",
          body: "The site is up, reachable and trusted by browsers.",
          points: [
            "Managed hosting",
            "Domain and DNS",
            "SSL certificate",
            "Uptime monitoring",
          ],
        },
        {
          title: "Keep it safe",
          body: "Attacks and mistakes are contained, and data can come back.",
          points: [
            "Firewall and threat protection",
            "Malware and vulnerability scans",
            "Automated backups",
            "Restore help",
          ],
        },
        {
          title: "Keep it current",
          body: "Software and content do not fall behind.",
          points: [
            "Core and plugin updates",
            "Bug fixes",
            "Broken link checks",
            "Compatibility checks",
          ],
        },
        {
          title: "Keep it fast",
          body: "Pages load fast on a phone and on a weak network.",
          points: [
            "Speed checks",
            "Image optimisation",
            "Database optimisation",
            "Core Web Vitals review",
          ],
        },
        {
          title: "Keep you informed",
          body: "You get a clear report, not a dashboard you must read.",
          points: [
            "Website health report",
            "Hosting and security report",
            "Maintenance activity",
            "Clear recommendations",
          ],
        },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      heading: "Three levels of care.",
      intro:
        "Each plan takes more work off your desk. Start where you are. Move up when you need more.",
      monthlyLabel: "Monthly",
      annualLabel: "Annual",
      annualNote: "Annual plans: pay 10 months, get 12.",
      billingNote: "Prices are in Ethiopian Birr (ETB).",
      draftLabel: "Draft",
      draftNote:
        "Draft price. These amounts are a proposal and are not final. Confirm them before this page goes live.",
      onboardingNote: "One-time onboarding: 2,500 ETB, waived on annual plans.",
      perDayPrefix: "About",
      cta: "Choose this plan",
      featuredLabel: "Most chosen",
      compareHeading: "Full comparison",
      compareNote:
        "Every deliverable, side by side. Open a group to compare the plans.",
      columnTitles: ["Essential Care", "Professional Care", "Premium Care"],
      plans: [
        {
          key: "essential",
          name: "Essential Care",
          subtitle: "መሠረታዊ እንክብካቤ",
          promise: "Keep your website online and protected.",
          bestFor: "Small business with a brochure site",
          monthly: 3500,
          annual: 35000,
          perDay: "117 ETB per day",
          features: [
            "Managed hosting and SSL",
            "Weekly backups, 7-day retention",
            "Basic security setup",
            "SSL expiry monitoring",
            "Quarterly health check",
            "Email support, 48 hours",
          ],
        },
        {
          key: "professional",
          name: "Professional Care",
          subtitle: "ባለሙያ እንክብካቤ",
          promise: "Keep your website healthy and maintained.",
          bestFor: "Growing business that relies on the site",
          monthly: 7500,
          annual: 75000,
          perDay: "250 ETB per day",
          features: [
            "Everything in Essential Care",
            "Daily backups, 14-day retention",
            "Security monitoring and firewall",
            "Core and plugin updates",
            "Uptime monitoring and alerts",
            "2 content updates per month",
            "WhatsApp support, 24 hours",
            "Quarterly health and speed report",
          ],
          featured: true,
        },
        {
          key: "premium",
          name: "Premium Care",
          subtitle: "ከፍተኛ እንክብካቤ",
          promise: "Let Aligoo take care of your website.",
          bestFor: "Business that loses money when the site is down",
          monthly: 15000,
          annual: 150000,
          perDay: "500 ETB per day",
          features: [
            "Everything in Professional Care",
            "Daily backups, 30-day retention",
            "Enhanced firewall, priority incidents",
            "Priority support, 4 business hours",
            "5 content updates per month",
            "2 backup restores per month",
            "Monthly performance and health report",
            "Monthly Core Web Vitals review",
          ],
        },
      ],
      comparison: [
        {
          group: "Hosting & SSL",
          rows: [
            { label: "Managed hosting", values: ["✓", "✓ Enhanced", "✓ Priority"] },
            { label: "SSL setup and renewal", values: ["✓", "✓", "✓"] },
            { label: "DNS management", values: ["Basic", "Advanced", "Priority"] },
          ],
        },
        {
          group: "Security & backup",
          rows: [
            { label: "Security configuration", values: ["Basic", "Advanced", "Advanced"] },
            { label: "Malware scanning", values: ["—", "Periodic", "Regular"] },
            { label: "Backups", values: ["Weekly · 7 days", "Daily · 14 days", "Daily · 30 days"] },
          ],
        },
        {
          group: "Updates & fixes",
          rows: [
            { label: "Core platform updates", values: ["—", "✓", "✓"] },
            { label: "Plugin updates", values: ["—", "✓", "✓"] },
            { label: "Bug fixing", values: ["—", "Limited", "Priority"] },
            { label: "Broken link checks", values: ["—", "Periodic", "Monthly"] },
          ],
        },
        {
          group: "Monitoring",
          rows: [
            { label: "Uptime monitoring", values: ["—", "✓", "✓"] },
            { label: "Technical error monitoring", values: ["—", "Basic", "Advanced"] },
          ],
        },
        {
          group: "Content & support",
          rows: [
            { label: "Content requests", values: ["Paid per request", "2 per month", "5 per month"] },
            { label: "Support channel", values: ["Email", "Email + WhatsApp", "Priority support"] },
            { label: "Response time", values: ["48 hours", "24 hours", "4 business hours"] },
          ],
        },
        {
          group: "Performance & reports",
          rows: [
            { label: "Speed assessment", values: ["Initial", "Quarterly", "Monthly"] },
            { label: "Health report", values: ["—", "Quarterly", "Monthly"] },
            { label: "Improvement advice", values: ["—", "Basic", "Strategic"] },
          ],
        },
      ],
    },
    rules: {
      eyebrow: "Clear rules",
      heading: "No surprise invoices.",
      intro:
        "Good care needs clear limits. These rules protect you and protect us.",
      items: [
        {
          title: "One request, one job",
          body: "One content request is one change to existing text or images on one page. A new page is a separate quote.",
        },
        {
          title: "Response is not resolution",
          body: "We answer within the response time of your plan. Complex fixes can take longer. We tell you the time needed.",
        },
        {
          title: "Restores are counted",
          body: "Each plan has a number of backup restores. An extra restore is quoted before we start.",
        },
        {
          title: "We fix what we manage",
          body: "Bug fixes cover issues in the site and hosting under our management. Old third-party code is quoted first.",
        },
        {
          title: "New work is separate",
          body: "New features, integrations and redesigns are not in a care plan. You get a separate quote.",
        },
        {
          title: "You own your tools",
          body: "Domain, premium plugins and paid APIs are paid by you and stay in your name.",
        },
      ],
    },
    addons: {
      eyebrow: "Add-ons",
      heading: "Need more than the plan?",
      intro: "Add a service for one month or for one job. No change to your plan.",
      items: [
        { title: "Extra content hour", price: "From 1,500 ETB" },
        { title: "New page build", price: "From 6,000 ETB" },
        { title: "Emergency restore", price: "From 2,500 ETB" },
        { title: "Site migration", price: "From 8,000 ETB" },
        { title: "Monthly SEO add-on", price: "From 5,000 ETB" },
        { title: "Amharic content updates", price: "Included in requests" },
        { title: "E-commerce care", price: "Custom quote" },
      ],
      note: "Add-on prices are also draft. Confirm before publish.",
    },
    onboarding: {
      eyebrow: "Your first 30 days",
      heading: "From handover to first report.",
      intro: "You do not have to prepare anything. We lead the start.",
      steps: [
        { day: "Day 0", title: "Access handover", body: "You give us hosting, domain and CMS access. We secure it." },
        { day: "Day 1–3", title: "Full audit", body: "We check speed, security, backups and every dependency. You get a baseline report." },
        { day: "Day 4–7", title: "Fix and harden", body: "We fix urgent issues and turn on monitoring, backups and the firewall." },
        { day: "Day 14", title: "First check-in", body: "A short call. We show what changed and what is next." },
        { day: "Day 30", title: "First report", body: "Health, speed, security and a clear plan for the next month." },
      ],
    },
    threeAm: {
      eyebrow: "The 3 AM test",
      heading: "What happens when your site breaks at night?",
      intro: "This is the part you never see. It is also the part you pay for.",
      steps: [
        { time: "3:02 AM", title: "The site goes down", body: "A bad deploy, an expired certificate, a host incident. No warning." },
        { time: "3:04 AM", title: "Our monitor sees it", body: "The uptime check fails. The alert reaches the engineer on call." },
        { time: "3:09 AM", title: "An engineer is in", body: "We open the logs, the deploy history and the backup list. We find the cause." },
        { time: "3:26 AM", title: "The site is back", body: "We roll back, restore or patch. Then we watch it for 30 minutes." },
        { time: "8:00 AM", title: "You wake up", body: "Nothing to fix. A short note is in your inbox with the cause and the fix." },
      ],
      punchline: "What were you doing at 3 AM? Nothing. That is the point.",
    },
    healthCheck: {
      eyebrow: "Free check",
      heading: "How healthy is your site?",
      intro:
        "Answer 6 questions. Get a score and a suggested plan. No email needed.",
      progressLabel: "Answered",
      resultLabel: "Your score",
      resultCta: "Get the full report",
      restart: "Start again",
      disclaimer:
        "This is a self-check, not a security audit. A full report needs access to your site.",
      questions: [
        {
          question: "When did you last update your site?",
          options: [
            { label: "This week", score: 3 },
            { label: "This month", score: 2 },
            { label: "This year", score: 1 },
            { label: "I do not know", score: 0 },
          ],
        },
        {
          question: "When was the last backup?",
          options: [
            { label: "Today", score: 3 },
            { label: "This week", score: 2 },
            { label: "This month", score: 1 },
            { label: "No backup", score: 0 },
          ],
        },
        {
          question: "Is your SSL certificate valid and renewed?",
          options: [
            { label: "Yes, renewed automatically", score: 3 },
            { label: "Yes, but I renew it by hand", score: 2 },
            { label: "Not sure", score: 1 },
            { label: "It has expired before", score: 0 },
          ],
        },
        {
          question: "Do you get an alert when the site goes down?",
          options: [
            { label: "Yes, with alerts", score: 2 },
            { label: "No", score: 0 },
          ],
        },
        {
          question: "How fast does your home page load on a phone?",
          options: [
            { label: "Under 2 seconds", score: 3 },
            { label: "2 to 4 seconds", score: 2 },
            { label: "Over 4 seconds", score: 1 },
            { label: "I do not know", score: 0 },
          ],
        },
        {
          question: "Who handles fixes and content changes?",
          options: [
            { label: "A care plan or a developer", score: 3 },
            { label: "Me, when I have time", score: 1 },
            { label: "Nobody", score: 0 },
          ],
        },
      ],
      bands: [
        {
          title: "At risk",
          range: "0–39",
          body: "Your site has gaps that can cost you a day of sales. Start with protection and backups now.",
          plan: "Recommended: Essential Care",
        },
        {
          title: "Needs care",
          range: "40–69",
          body: "The basics are there, but updates, speed and monitoring are not steady.",
          plan: "Recommended: Professional Care",
        },
        {
          title: "Healthy",
          range: "70–100",
          body: "Good work. Keep it steady with monitoring, reports and priority help.",
          plan: "Recommended: Premium Care",
        },
      ],
    },
    fit: {
      eyebrow: "Fit",
      heading: "Who this is for.",
      intro: "We are honest about who we help best.",
      forTitle: "A good fit if…",
      notForTitle: "Not a good fit if…",
      forItems: [
        "You depend on the site for leads or sales.",
        "You have no in-house developer.",
        "You want one team to call when something breaks.",
        "You want a clear report, not a dashboard.",
      ],
      notForItems: [
        "You want a full redesign. That is a separate project.",
        "You need a dedicated engineer on call 24/7.",
        "Your site is not built or migrated yet.",
      ],
      closing: "Not sure? Ask us. We will tell you if we are the right team.",
    },
    compare: {
      eyebrow: "Time cost",
      heading: "Do it yourself, or hand it over.",
      intro: "The plan is not only money. It is the hours you do not spend.",
      youTitle: "You",
      usTitle: "Aligoo Care",
      rows: [
        { task: "Updates and checks", you: "2–4 hours a month", us: "Included" },
        { task: "Backups and restore tests", you: "1 hour a month", us: "Included" },
        { task: "Security incidents", you: "Your risk", us: "Covered by plan" },
        { task: "Content edits", you: "Your time", us: "2–5 requests" },
        { task: "Reports", you: "None", us: "Monthly or quarterly" },
      ],
    },
    team: {
      eyebrow: "The team",
      heading: "Who touches your site.",
      intro: "A small team, not a ticket queue.",
      members: [
        { role: "Your care lead", note: "Owns your plan, your report and your questions." },
        { role: "Your engineer", note: "Handles updates, security, speed and fixes." },
        { role: "Your content editor", note: "Makes the text and image changes you request." },
      ],
      line: "You get people, not a ticket number.",
      placeholder: "Names and photos go here before publish.",
    },
    guarantee: {
      eyebrow: "Our promise",
      heading: "Clear terms. No trap.",
      intro: "A care plan should lower your stress, not add a contract to worry about.",
      items: [
        "Cancel with 30 days notice. No lock-in.",
        "If we miss the response time, the next month is discounted.",
        "You keep ownership of your site, domain and accounts.",
        "Monthly report or you ask, and we explain it in plain words.",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Questions before you start.",
      intro: "Short answers to the questions we hear most.",
      cta: "Ask us a question",
      items: [
        {
          question: "Do I own my website and hosting account?",
          answer:
            "Yes. Your domain, hosting account and content stay in your name. You can leave with everything.",
        },
        {
          question: "Is hosting included?",
          answer:
            "Yes, managed hosting is included in all plans, with clear storage and bandwidth limits. We share the limits before you start.",
        },
        {
          question: "My site is on WordPress, not Next.js. Can you care for it?",
          answer:
            "Yes. We care for WordPress and Next.js sites. The work is different, so the scope is written for your site.",
        },
        {
          question: "Can I keep my current developer?",
          answer:
            "Yes. We can care for the site and coordinate with your developer for new work.",
        },
        {
          question: "What is not included?",
          answer:
            "New features, integrations, redesigns and third-party subscriptions are not included. We quote them separately.",
        },
        {
          question: "How fast is support?",
          answer:
            "Email within 48 hours on Essential, 24 hours on Professional, and priority support within 4 business hours on Premium. This is response time, not resolution time.",
        },
        {
          question: "Can I change my plan?",
          answer:
            "Yes. You can move up or down at the start of any month.",
        },
        {
          question: "What happens if my site is hacked?",
          answer:
            "We contain the issue first, then clean and harden the site. Professional and Premium include incident help. Full recovery work is quoted if it is outside the plan.",
        },
      ],
    },
    finalCta: {
      heading: "Your site is working right now.",
      body: "Let us keep it that way. Start with a free site review and a clear plan.",
      primary: "Start with Professional",
      secondary: "Talk to us",
      note: "We reply in one business day.",
    },
  },

  am: {
    metadata: {
      title: "የዌብሳይት እንክብካቤ | አሊጎ ዲጂታል ማርኬቲንግ ኤጀንሲ",
      description:
        "ለዌብሳይትዎ ወርሃዊ እንክብካቤ። ማስተናገድ፣ ደህንነት፣ ምትኬ፣ ዝመናና ድጋፍ በአንድ እቅድ። ሦስት እቅዶች፣ ግልጽ ወሰኖች፣ ኪዳን የለም።",
    },
    hero: {
      eyebrow: "የዌብሳይት እንክብካቤ · ወርሃዊ እቅዶች",
      title: "ዌብሳይትዎ፣",
      titleAccent: "በእንክብካቤ።",
      description:
        "ማስተናገድ፣ ደህንነት፣ ምትኬ፣ ዝመናና ድጋፍ በአንድ ወርሃዊ እቅድ። እርስዎ ቢዝነስዎን ያስተዳድሩ። እኛ ጣቢያውን ሕያው እናደርጋለን።",
      primaryCta: "እቅዶችን አወዳድሩ",
      secondaryCta: "የ15 ደቂቃ ውይይት ይያዙ",
      note: "ኪዳን የለም። በ30 ቀን ማሳወቂያ ማቆም ይችላሉ።",
      cardTitle: "የጣቢያ ሁኔታ",
      cardStatus: "ሁሉም ስርዓቶች ጤናማ ናቸው",
      cardRows: [
        { label: "የስራ ጊዜ", value: "99.98%" },
        { label: "የመጨረሻ ምትኬ", value: "ከ2 ሰዓት በፊት" },
        { label: "ደህንነት", value: "ግልጽ" },
        { label: "የተከናወኑ ዝመናዎች", value: "በዚህ ወር 4" },
      ],
    },
    trust: [
      { value: "99.9%", label: "የስራ ጊዜ ግብ" },
      { value: "4 ሰዓት", label: "በከፍተኛ እቅድ ድጋፍ" },
      { value: "40+", label: "የሚንከባከባቸው ጣቢያዎች" },
      { value: "7 ዓመት", label: "የዎርድፕረስና ኔክስት.ጄኤስ ስራ" },
    ],
    problem: {
      eyebrow: "ችግሩ",
      heading: "ዌብሳይት የአንድ ጊዜ ፕሮጀክት አይደለም።",
      intro:
        "የአይቲ ክፍል ለመሆን ዌብሳይት አልገዙም። ግን ጣቢያ በየወሩ እንክብካቤ ይፈልጋል።",
      cards: [
        {
          title: "በጸጥታ ይበላሻል።",
          body: "የፕላጊን ዝመና፣ ያለፈበት SSL፣ ያልተሳካ ማሰማራት። ደንበኛ ሲነግርዎት ነው የሚያውቁት።",
        },
        {
          title: "ይቀርፋል፣ አደጋውም ይጨምራል።",
          body: "ያለ ዝመና የሚያልፍ ወር አደጋ ይጨምራል። እስከ አደጋ ድረስ ማንም አያስተውልም።",
        },
        {
          title: "ትናንሽ ጥገናዎች ባለቤት የላቸውም።",
          body: "የስልክ ቁጥር ለውጥ ሦስት ሳምንት ይቆያል። ብሎጉ ባዶ ሆኖ ይቀራል።",
        },
      ],
      closing: "እንክብካቤ ወጪ አይደለም። ለሽያጭ መስመርዎ መድን ነው።",
    },
    pillars: {
      eyebrow: "የምንንከባከበው",
      heading: "አምስት ስራዎች። አንድ ወርሃዊ እቅድ።",
      intro: "ስራውን በቴክኒክ ቃላት ሳይሆን በሚያገኙት ውጤት እንለያለን።",
      items: [
        {
          title: "መስመር ላይ ያቆዩት",
          body: "ጣቢያው ይሰራል፣ ይደርሳል፣ አሳሾችም ይተማመኑበታል።",
          points: ["የሚተዳደር ማስተናገድ", "ዶሜይንና DNS", "SSL ሰርተፍኬት", "የስራ ጊዜ ክትትል"],
        },
        {
          title: "ደህንነቱን ይጠብቁ",
          body: "ጥቃትና ስህተት ይቋጫል፣ መረጃም ይመለሳል።",
          points: ["ፋየርዎልና የአደጋ መከላከያ", "የማልዌርና ተጋላጭነት ምርመራ", "ራስ-ሰር ምትኬ", "የመመለስ ድጋፍ"],
        },
        {
          title: "ወቅታዊ ያድርጉት",
          body: "ሶፍትዌርና ይዘት ከኋላ አይቀሩም።",
          points: ["የኮርና ፕላጊን ዝመና", "የስህተት ጥገና", "የተሰበሩ አገናኞች ምርመራ", "የተኳኋኝነት ምርመራ"],
        },
        {
          title: "ፈጣን ያድርጉት",
          body: "ገጾች በስልክና በደካማ ኢንተርኔት ፈጣን ይጫናሉ።",
          points: ["የፍጥነት ምርመራ", "የምስል ማሻሻያ", "የመረጃ ቋት ማሻሻያ", "Core Web Vitals ግምገማ"],
        },
        {
          title: "መረጃ ይስጡዎት",
          body: "ማንበብ የሚገባዎት ዳሽቦርድ ሳይሆን ግልጽ ሪፖርት ያገኛሉ።",
          points: ["የጣቢያ ጤና ሪፖርት", "የማስተናገድና ደህንነት ሪፖርት", "የጥገና ስራ", "ግልጽ ምክሮች"],
        },
      ],
    },
    pricing: {
      eyebrow: "ዋጋ",
      heading: "ሦስት የእንክብካቤ ደረጃዎች።",
      intro: "እያንዳንዱ እቅድ ከጠረጴዛዎ ላይ ስራ ይወስዳል። ባሉበት ይጀምሩ። ተጨማሪ ሲፈልጉ ወደ ላይ ይሂዱ።",
      monthlyLabel: "ወርሃዊ",
      annualLabel: "ዓመታዊ",
      annualNote: "ዓመታዊ እቅድ፡ 10 ወር ይክፈሉ፣ 12 ወር ያገኛሉ።",
      billingNote: "ዋጋዎች በኢትዮጵያ ብር (ETB) ናቸው።",
      draftLabel: "ረቂቅ",
      draftNote: "ረቂቅ ዋጋ። እነዚህ መጠኖች ሀሳብ ናቸው፣ የመጨረሻ አይደሉም። ገጹ ከመውጣቱ በፊት ያረጋግጡ።",
      onboardingNote: "የአንድ ጊዜ ጅምር፡ 2,500 ብር፤ በዓመታዊ እቅድ ነፃ።",
      perDayPrefix: "በቀን በግምት",
      cta: "ይህን እቅድ ይምረጡ",
      featuredLabel: "በብዛት የተመረጠ",
      compareHeading: "ሙሉ ንጽጽር",
      compareNote: "ሁሉም አገልግሎቶች ጎን ለጎን። እቅዶችን ለማወዳደር ቡድን ይክፈቱ።",
      columnTitles: ["መሠረታዊ እንክብካቤ", "ባለሙያ እንክብካቤ", "ከፍተኛ እንክብካቤ"],
      plans: [
        {
          key: "essential",
          name: "Essential Care",
          subtitle: "መሠረታዊ እንክብካቤ",
          promise: "ጣቢያዎን መስመር ላይና ደህንነቱ የተጠበቀ ያቆዩት።",
          bestFor: "ቀላል ጣቢያ ላለው ትንሽ ቢዝነስ",
          monthly: 3500,
          annual: 35000,
          perDay: "በቀን 117 ብር",
          features: [
            "የሚተዳደር ማስተናገድና SSL",
            "ሳምንታዊ ምትኬ፣ የ7 ቀን ማቆያ",
            "መሠረታዊ የደህንነት ቅንብር",
            "የSSL ማለቂያ ክትትል",
            "ሩብ ዓመታዊ የጤና ምርመራ",
            "የኢሜይል ድጋፍ፣ 48 ሰዓት",
          ],
        },
        {
          key: "professional",
          name: "Professional Care",
          subtitle: "ባለሙያ እንክብካቤ",
          promise: "ጣቢያዎን ጤናማና የተጠገነ ያቆዩት።",
          bestFor: "በጣቢያው ላይ ለሚመረኮዝ ቢዝነስ",
          monthly: 7500,
          annual: 75000,
          perDay: "በቀን 250 ብር",
          features: [
            "በመሠረታዊ እቅድ ያለው ሁሉ",
            "ዕለታዊ ምትኬ፣ የ14 ቀን ማቆያ",
            "የደህንነት ክትትልና ፋየርዎል",
            "የኮርና ፕላጊን ዝመና",
            "የስራ ጊዜ ክትትልና ማሳወቂያ",
            "በወር 2 የይዘት ለውጦች",
            "የዋትስአፕ ድጋፍ፣ 24 ሰዓት",
            "ሩብ ዓመታዊ የጤናና ፍጥነት ሪፖርት",
          ],
          featured: true,
        },
        {
          key: "premium",
          name: "Premium Care",
          subtitle: "ከፍተኛ እንክብካቤ",
          promise: "አሊጎ ጣቢያዎን ይንከባከብ።",
          bestFor: "ጣቢያው ሲቆም ገንዘብ ለሚያጣ ቢዝነስ",
          monthly: 15000,
          annual: 150000,
          perDay: "በቀን 500 ብር",
          features: [
            "በባለሙያ እቅድ ያለው ሁሉ",
            "ዕለታዊ ምትኬ፣ የ30 ቀን ማቆያ",
            "የተሻሻለ ፋየርዎል፣ ቅድሚያ የአደጋ ድጋፍ",
            "ቅድሚያ ድጋፍ፣ 4 የስራ ሰዓት",
            "በወር 5 የይዘት ለውጦች",
            "በወር 2 የምትኬ መመለሻ",
            "ወርሃዊ የአፈጻጸምና ጤና ሪፖርት",
            "ወርሃዊ Core Web Vitals ግምገማ",
          ],
        },
      ],
      comparison: [
        {
          group: "ማስተናገድና SSL",
          rows: [
            { label: "የሚተዳደር ማስተናገድ", values: ["✓", "✓ የተሻሻለ", "✓ ቅድሚያ"] },
            { label: "SSL ማዘጋጀትና እድሳት", values: ["✓", "✓", "✓"] },
            { label: "የDNS አስተዳደር", values: ["መሠረታዊ", "የላቀ", "ቅድሚያ"] },
          ],
        },
        {
          group: "ደህንነትና ምትኬ",
          rows: [
            { label: "የደህንነት ቅንብር", values: ["መሠረታዊ", "የላቀ", "የላቀ"] },
            { label: "የማልዌር ምርመራ", values: ["—", "በየጊዜው", "በየጊዜው"] },
            { label: "ምትኬ", values: ["ሳምንታዊ · 7 ቀን", "ዕለታዊ · 14 ቀን", "ዕለታዊ · 30 ቀን"] },
          ],
        },
        {
          group: "ዝመናና ጥገና",
          rows: [
            { label: "የኮር መድረክ ዝመና", values: ["—", "✓", "✓"] },
            { label: "የፕላጊን ዝመና", values: ["—", "✓", "✓"] },
            { label: "የስህተት ጥገና", values: ["—", "የተወሰነ", "ቅድሚያ"] },
            { label: "የተሰበሩ አገናኞች ምርመራ", values: ["—", "በየጊዜው", "ወርሃዊ"] },
          ],
        },
        {
          group: "ክትትል",
          rows: [
            { label: "የስራ ጊዜ ክትትል", values: ["—", "✓", "✓"] },
            { label: "የቴክኒክ ስህተት ክትትል", values: ["—", "መሠረታዊ", "የላቀ"] },
          ],
        },
        {
          group: "ይዘትና ድጋፍ",
          rows: [
            { label: "የይዘት ጥያቄዎች", values: ["በጥያቄ ክፍያ", "በወር 2", "በወር 5"] },
            { label: "የድጋፍ መንገድ", values: ["ኢሜይል", "ኢሜይል + ዋትስአፕ", "ቅድሚያ ድጋፍ"] },
            { label: "የምላሽ ጊዜ", values: ["48 ሰዓት", "24 ሰዓት", "4 የስራ ሰዓት"] },
          ],
        },
        {
          group: "አፈጻጸምና ሪፖርት",
          rows: [
            { label: "የፍጥነት ግምገማ", values: ["በመጀመሪያ", "ሩብ ዓመታዊ", "ወርሃዊ"] },
            { label: "የጤና ሪፖርት", values: ["—", "ሩብ ዓመታዊ", "ወርሃዊ"] },
            { label: "የማሻሻያ ምክር", values: ["—", "መሠረታዊ", "ስትራቴጂያዊ"] },
          ],
        },
      ],
    },
    rules: {
      eyebrow: "ግልጽ ደንቦች",
      heading: "ያልተጠበቀ ደረሰኝ የለም።",
      intro: "ጥሩ እንክብካቤ ግልጽ ወሰን ይፈልጋል። እነዚህ ደንቦች እርስዎንም እኛንም ይጠብቃሉ።",
      items: [
        {
          title: "አንድ ጥያቄ፣ አንድ ስራ",
          body: "አንድ የይዘት ጥያቄ በአንድ ገጽ ላይ ያለውን ጽሑፍ ወይም ምስል መቀየር ነው። አዲስ ገጽ ለየብቻ ይጠቀሳል።",
        },
        {
          title: "መመለስ ማለት መፍታት አይደለም",
          body: "በእቅድዎ በተገለጸው ጊዜ ውስጥ እንመልሳለን። ውስብስብ ጥገና ረዘም ሊል ይችላል። የሚፈልገውን ጊዜ እንነግርዎታለን።",
        },
        {
          title: "መመለሻዎች ይቆጠራሉ",
          body: "እያንዳንዱ እቅድ የተወሰነ የምትኬ መመለሻ አለው። ተጨማሪ መመለሻ ከመጀመራችን በፊት ይጠቀሳል።",
        },
        {
          title: "የምንመራውን እንጠግናለን",
          body: "የስህተት ጥገና በእኛ አስተዳደር ስር ያለውን ጣቢያና ማስተናገድ ይሸፍናል። አሮጌ የሶስተኛ ወገን ኮድ መጀመሪያ ይጠቀሳል።",
        },
        {
          title: "አዲስ ስራ ለየብቻ ነው",
          body: "አዲስ ባህሪያት፣ ውህደቶችና ዲዛይን ለውጦች በእንክብካቤ እቅድ ውስጥ አይደሉም። ለየብቻ ይጠቀሳሉ።",
        },
        {
          title: "መሳሪያዎችዎ የእርስዎ ናቸው",
          body: "ዶሜይን፣ የሚከፈልባቸው ፕላጊኖችና የሚከፈልባቸው ኤፒአይዎች በእርስዎ ይከፈላሉ፣ በስምዎም ይቆያሉ።",
        },
      ],
    },
    addons: {
      eyebrow: "ተጨማሪ አገልግሎቶች",
      heading: "ከእቅዱ በላይ ይፈልጋሉ?",
      intro: "ለአንድ ወር ወይም ለአንድ ስራ አገልግሎት ይጨምሩ። እቅድዎ አይቀየርም።",
      items: [
        { title: "ተጨማሪ የይዘት ሰዓት", price: "ከ1,500 ብር" },
        { title: "አዲስ ገጽ ግንባታ", price: "ከ6,000 ብር" },
        { title: "የአደጋ ጊዜ መመለሻ", price: "ከ2,500 ብር" },
        { title: "የጣቢያ ማዛወር", price: "ከ8,000 ብር" },
        { title: "ወርሃዊ SEO ተጨማሪ", price: "ከ5,000 ብር" },
        { title: "የአማርኛ ይዘት ለውጦች", price: "በጥያቄዎች ውስጥ" },
        { title: "የኢኮሜርስ እንክብካቤ", price: "ልዩ ዋጋ" },
      ],
      note: "የተጨማሪ አገልግሎቶች ዋጋም ረቂቅ ነው። ከመውጣቱ በፊት ያረጋግጡ።",
    },
    onboarding: {
      eyebrow: "የመጀመሪያዎቹ 30 ቀናት",
      heading: "ከርክክብ እስከ መጀመሪያ ሪፖርት።",
      intro: "ምንም ማዘጋጀት አያስፈልግዎትም። ጅማሬውን እኛ እንመራለን።",
      steps: [
        { day: "ቀን 0", title: "መዳረሻ ርክክብ", body: "የማስተናገድ፣ የዶሜይንና የCMS መዳረሻ ይሰጡናል። እኛ ደህንነቱን እናረጋግጣለን።" },
        { day: "ቀን 1–3", title: "ሙሉ ምርመራ", body: "ፍጥነት፣ ደህንነት፣ ምትኬና ጥገኞችን እንመረምራለን። የመነሻ ሪፖርት ያገኛሉ።" },
        { day: "ቀን 4–7", title: "ጥገናና ማጠናከር", body: "አስቸኳይ ጉዳዮችን እንጠግናለን፤ ክትትል፣ ምትኬና ፋየርዎል እናበራለን።" },
        { day: "ቀን 14", title: "የመጀመሪያ ውይይት", body: "አጭር ጥሪ። ምን እንደተቀየረና ቀጣዩ ምን እንደሆነ እናሳያለን።" },
        { day: "ቀን 30", title: "የመጀመሪያ ሪፖርት", body: "ጤና፣ ፍጥነት፣ ደህንነትና ለቀጣዩ ወር ግልጽ እቅድ።" },
      ],
    },
    threeAm: {
      eyebrow: "የ3 ሰዓት ፈተና",
      heading: "ጣቢያዎ በሌሊት ሲበላሽ ምን ይሆናል?",
      intro: "ይህ ሁልጊዜ የማያዩት ክፍል ነው። ለዚህም ነው የሚከፍሉት።",
      steps: [
        { time: "3:02 ሌሊት", title: "ጣቢያው ይወድቃል", body: "የተበላሸ ማሰማራት፣ ያለፈበት ሰርተፍኬት ወይም የማስተናገድ ችግር። ያለ ማስጠንቀቂያ።" },
        { time: "3:04 ሌሊት", title: "ክትትላችን ያየዋል", body: "የስራ ጊዜ ምርመራ ይወድቃል። ማሳወቂያው ለተጠሪው ምህንድስና ይደርሳል።" },
        { time: "3:09 ሌሊት", title: "ምህንድስ ይገባል", body: "ምዝገባዎችን፣ የማሰማራት ታሪክንና የምትኬ ዝርዝርን እንከፍታለን። መንስኤውን እናገኛለን።" },
        { time: "3:26 ሌሊት", title: "ጣቢያው ይመለሳል", body: "እንመልሳለን፣ እንመልሳለን ወይም እናስተካክላለን። ከዚያ 30 ደቂቃ እንከታተላለን።" },
        { time: "8:00 ጠዋት", title: "እርስዎ ይነሳሉ", body: "የሚጠገን ነገር የለም። መንስኤውና ጥገናው በአጭር ማስታወሻ ኢሜይልዎ ውስጥ አለ።" },
      ],
      punchline: "በ3 ሰዓት ምን ያደርጉ ነበር? ምንም። ዋናው ነጥብ ይህ ነው።",
    },
    healthCheck: {
      eyebrow: "ነፃ ምርመራ",
      heading: "ጣቢያዎ ምን ያህል ጤናማ ነው?",
      intro: "6 ጥያቄዎችን ይመልሱ። ነጥብና የሚመከር እቅድ ያገኛሉ። ኢሜይል አያስፈልግም።",
      progressLabel: "የተመለሱ",
      resultLabel: "የእርስዎ ነጥብ",
      resultCta: "ሙሉ ሪፖርት ያግኙ",
      restart: "እንደገና ይጀምሩ",
      disclaimer: "ይህ የራስ ምርመራ ነው፣ የደህንነት ኦዲት አይደለም። ሙሉ ሪፖርት የጣቢያዎን መዳረሻ ይፈልጋል።",
      questions: [
        {
          question: "ጣቢያዎን ለመጨረሻ ያዘመኑት መቼ ነው?",
          options: [
            { label: "በዚህ ሳምንት", score: 3 },
            { label: "በዚህ ወር", score: 2 },
            { label: "በዚህ ዓመት", score: 1 },
            { label: "አላውቅም", score: 0 },
          ],
        },
        {
          question: "የመጨረሻው ምትኬ መቼ ነበር?",
          options: [
            { label: "ዛሬ", score: 3 },
            { label: "በዚህ ሳምንት", score: 2 },
            { label: "በዚህ ወር", score: 1 },
            { label: "ምትኬ የለም", score: 0 },
          ],
        },
        {
          question: "የSSL ሰርተፍኬትዎ የሚሰራና የሚታደስ ነው?",
          options: [
            { label: "አዎ፣ በራስ-ሰር ይታደሳል", score: 3 },
            { label: "አዎ፣ ግን በእጄ አድሳለሁ", score: 2 },
            { label: "እርግጠኛ አይደለሁም", score: 1 },
            { label: "ከዚህ በፊት አልፎበታል", score: 0 },
          ],
        },
        {
          question: "ጣቢያው ሲቆም ማሳወቂያ ያገኛሉ?",
          options: [
            { label: "አዎ፣ ማሳወቂያ አለ", score: 2 },
            { label: "አይደለም", score: 0 },
          ],
        },
        {
          question: "የመጀመሪያ ገጽዎ በስልክ ምን ያህል ፈጥኖ ይጫናል?",
          options: [
            { label: "ከ2 ሰከንድ በታች", score: 3 },
            { label: "2 እስከ 4 ሰከንድ", score: 2 },
            { label: "ከ4 ሰከንድ በላይ", score: 1 },
            { label: "አላውቅም", score: 0 },
          ],
        },
        {
          question: "ጥገናና የይዘት ለውጦችን ማን ያከናውናል?",
          options: [
            { label: "የእንክብካቤ እቅድ ወይም ገንቢ", score: 3 },
            { label: "እኔ፣ ጊዜ ሲኖረኝ", score: 1 },
            { label: "ማንም", score: 0 },
          ],
        },
      ],
      bands: [
        {
          title: "በአደጋ ላይ",
          range: "0–39",
          body: "ጣቢያዎ የአንድ ቀን ሽያጭ ሊያሳጣዎ የሚችሉ ክፍተቶች አሉት። አሁን በመከላከያና ምትኬ ይጀምሩ።",
          plan: "የሚመከር፡ መሠረታዊ እንክብካቤ",
        },
        {
          title: "እንክብካቤ ይፈልጋል",
          range: "40–69",
          body: "መሠረቱ አለ፣ ግን ዝመና፣ ፍጥነትና ክትትል የተረጋጉ አይደሉም።",
          plan: "የሚመከር፡ ባለሙያ እንክብካቤ",
        },
        {
          title: "ጤናማ",
          range: "70–100",
          body: "ጥሩ ስራ። በክትትል፣ ሪፖርትና ቅድሚያ ድጋፍ ጠንካራ ያድርጉት።",
          plan: "የሚመከር፡ ከፍተኛ እንክብካቤ",
        },
      ],
    },
    fit: {
      eyebrow: "ተስማሚነት",
      heading: "ይህ ለማን ነው።",
      intro: "ለማን በተሻለ እንደምንረዳ በታማኝነት እንናገራለን።",
      forTitle: "ጥሩ ተስማሚ ከሆነ…",
      notForTitle: "ተስማሚ ካልሆነ…",
      forItems: [
        "ለጥቅሞች ወይም ሽያጭ በጣቢያው ላይ ይመረኮዛሉ።",
        "በድርጅትዎ ውስጥ ገንቢ የለም።",
        "አንድ ቡድን ብቻ ሲበላሽ እንዲጠራ ይፈልጋሉ።",
        "ዳሽቦርድ ሳይሆን ግልጽ ሪፖርት ይፈልጋሉ።",
      ],
      notForItems: [
        "ሙሉ ዲዛይን ለውጥ ይፈልጋሉ። ይህ ለየብቻ ፕሮጀክት ነው።",
        "በቀን 24 ሰዓት የተዘጋጀ ምህንድስ ይፈልጋሉ።",
        "ጣቢያዎ ገና አልተገነባም ወይም አልተዛወረም።",
      ],
      closing: "እርግጠኛ አይደሉም? ይጠይቁን። ትክክለኛው ቡድን ከሆንን እንነግርዎታለን።",
    },
    compare: {
      eyebrow: "የጊዜ ወጪ",
      heading: "ራስዎ ያድርጉት፣ ወይም ያስረክቡ።",
      intro: "እቅዱ ገንዘብ ብቻ አይደለም። የማያወጡት ሰዓት ነው።",
      youTitle: "እርስዎ",
      usTitle: "አሊጎ እንክብካቤ",
      rows: [
        { task: "ዝመናና ምርመራ", you: "በወር 2–4 ሰዓት", us: "ተካቷል" },
        { task: "ምትኬና የመመለስ ሙከራ", you: "በወር 1 ሰዓት", us: "ተካቷል" },
        { task: "የደህንነት አደጋዎች", you: "የእርስዎ ስጋት", us: "በእቅድ ይሸፈናል" },
        { task: "የይዘት ለውጦች", you: "የእርስዎ ጊዜ", us: "2–5 ጥያቄዎች" },
        { task: "ሪፖርቶች", you: "የለም", us: "ወርሃዊ ወይም ሩብ ዓመታዊ" },
      ],
    },
    team: {
      eyebrow: "ቡድኑ",
      heading: "ጣቢያዎን የሚነካው ማን ነው።",
      intro: "ትንሽ ቡድን፣ የቲኬት ወረፋ አይደለም።",
      members: [
        { role: "የእንክብካቤ መሪዎ", note: "እቅድዎን፣ ሪፖርትዎንና ጥያቄዎችዎን ይይዛል።" },
        { role: "ምህንድስናዎ", note: "ዝመና፣ ደህንነት፣ ፍጥነትና ጥገናን ያከናውናል።" },
        { role: "የይዘት አርታኢዎ", note: "የሚጠይቁትን የጽሑፍና ምስል ለውጥ ያደርጋል።" },
      ],
      line: "ሰዎችን ያገኛሉ፣ የቲኬት ቁጥር አይደለም።",
      placeholder: "ስሞችና ፎቶዎች ከመውጣቱ በፊት እዚህ ይጨመራሉ።",
    },
    guarantee: {
      eyebrow: "ቃላችን",
      heading: "ግልጽ ውል። ወጥመድ የለም።",
      intro: "የእንክብካቤ እቅድ ጭንቀትን ማሳነስ አለበት፣ ስለ ውል ማሳሰቢያ መጨመር አይደለም።",
      items: [
        "በ30 ቀን ማሳወቂያ ይቁም። ኪዳን የለም።",
        "የምላሽ ጊዜውን ካላሟላን፣ ቀጣዩ ወር ቅናሽ ያገኛል።",
        "የጣቢያዎ፣ የዶሜይንዎና የመለያዎችዎ ባለቤትነት የእርስዎ ነው።",
        "ወርሃዊ ሪፖርት ወይም ሲጠይቁ በቀላል ቃላት እናብራራለን።",
      ],
    },
    faq: {
      eyebrow: "ተደጋጋሚ ጥያቄዎች",
      heading: "ከመጀመርዎ በፊት ያሉ ጥያቄዎች።",
      intro: "በብዛት ለሚሰሙ ጥያቄዎች አጭር መልሶች።",
      cta: "ጥያቄ ይጠይቁን",
      items: [
        {
          question: "ዌብሳይቴና የማስተናገድ መለያዬ የእኔ ነው?",
          answer: "አዎ። ዶሜይንዎ፣ የማስተናገድ መለያዎና ይዘትዎ በስምዎ ይቆያሉ። ሁሉንም ይዘው መውጣት ይችላሉ።",
        },
        {
          question: "ማስተናገድ ተካቷል?",
          answer: "አዎ፣ የሚተዳደር ማስተናገድ በሁሉም እቅዶች ውስጥ ነው፣ ከግልጽ ማከማቻና ባንድዊድዝ ወሰን ጋር። ከመጀመርዎ በፊት ወሰኖቹን እንነግርዎታለን።",
        },
        {
          question: "ጣቢያዬ በዎርድፕረስ ነው፣ በኔክስት.ጄኤስ አይደለም። ማስተናገድ ትችላላችሁ?",
          answer: "አዎ። የዎርድፕረስና የኔክስት.ጄኤስ ጣቢያዎችን እንንከባከባለን። ስራው ይለያያል፣ ስለዚህ ወሰኑ ለጣቢያዎ ተብሎ ይጻፋል።",
        },
        {
          question: "የአሁኑን ገንቢዬን ማቆየት እችላለሁ?",
          answer: "አዎ። ጣቢያውን እንንከባከባለን፣ ለአዲስ ስራ ከገንቢዎ ጋር እንተባበራለን።",
        },
        {
          question: "ምን አልተካተተም?",
          answer: "አዲስ ባህሪያት፣ ውህደቶች፣ ዲዛይን ለውጦችና የሶስተኛ ወገን ደንቦች አልተካተቱም። ለየብቻ እንጠቅሳለን።",
        },
        {
          question: "ድጋፍ ምን ያህል ፈጣን ነው?",
          answer: "በመሠረታዊ እቅድ ኢሜይል በ48 ሰዓት፣ በባለሙያ በ24 ሰዓት፣ በከፍተኛ እቅድ ቅድሚያ ድጋፍ በ4 የስራ ሰዓት። ይህ የምላሽ ጊዜ ነው፣ የመፍታት ጊዜ አይደለም።",
        },
        {
          question: "እቅዴን መቀየር እችላለሁ?",
          answer: "አዎ። በየወሩ መጀመሪያ ወደ ላይ ወይም ወደ ታች መሄድ ይችላሉ።",
        },
        {
          question: "ጣቢያዬ ቢጥቃት ምን ይሆናል?",
          answer: "መጀመሪያ ችግሩን እንቆጣጠራለን፣ ከዚያ እናጸዳለን እና እናጠነክራለን። ባለሙያና ከፍተኛ እቅዶች የአደጋ ድጋፍ ያካትታሉ። ከእቅዱ ውጭ የሆነ ሙሉ ማገገሚያ ለየብቻ ይጠቀሳል።",
        },
      ],
    },
    finalCta: {
      heading: "ጣቢያዎ አሁን ይሰራል።",
      body: "እንዲሁ እንዲቀጥል እንርዳዎ። በነፃ የጣቢያ ግምገማና ግልጽ እቅድ ይጀምሩ።",
      primary: "በባለሙያ እቅድ ይጀምሩ",
      secondary: "ያናግሩን",
      note: "በአንድ የስራ ቀን ውስጥ እንመልሳለን።",
    },
  },
};

export const priceStatus = "draft" as const;
