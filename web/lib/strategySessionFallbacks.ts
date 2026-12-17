export type StrategyOption = { value: string; label: string };
export type StrategyBenefit = { title: string; description: string };
export type StrategyStepType =
  | "text"
  | "textarea"
  | "email"
  | "phone"
  | "radio"
  | "select";

export type StrategyStep = {
  key: string;
  fieldKey: string;
  type: StrategyStepType;
  required: boolean;
  label: string;
  placeholder?: string;
  helper?: string;
  options?: StrategyOption[];
};

export type StrategyFormCopy = {
  next: string;
  back: string;
  skip: string;
  review: string;
  submit: string;
  submitting: string;
  requiredError: string;
  invalidEmail: string;
  invalidPhone: string;
  reviewTitle: string;
  reviewSubtitle: string;
  edit: string;
  emptyAnswer: string;
  stepOf: string;
  savedNotice: string;
  startOver: string;
  successTitle: string;
  successText: string;
  privacyNote: string;
};

export type StrategyExitCopy = {
  title: string;
  text: string;
  stay: string;
  save: string;
  leave: string;
  saved: string;
  whatsappMessage: string;
};

export type StrategySessionCopy = {
  badge: string;
  heading: string;
  subheading: string;
  timeEstimate: string;
  benefits: StrategyBenefit[];
  trust: string[];
  form: StrategyFormCopy;
  exit: StrategyExitCopy;
};

export type StrategySessionData = {
  copy: StrategySessionCopy;
  steps: StrategyStep[];
};

const labels = {
  en: {
    badge: "Free Strategy Session",
    heading: "Book Your Free Strategy Session",
    subheading:
      "Answer a few quick questions so we can tailor your session to your business.",
    timeEstimate: "About 2 minutes",
    benefits: [
      {
        title: "A plan built for your business",
        description: "We review your answers before the call and prepare real ideas.",
      },
      {
        title: "Clear next steps",
        description: "You leave with practical actions, not vague advice.",
      },
      {
        title: "Free and no obligation",
        description: "No pressure and no long sales pitch. Just honest help.",
      },
    ],
    trust: [
      "Free 30-minute session",
      "Real person replies in minutes",
      "Your answers stay private",
    ],
    form: {
      next: "Continue",
      back: "Back",
      skip: "Skip",
      review: "Review answers",
      submit: "Submit 🚀",
      submitting: "Sending...",
      requiredError: "This field is required.",
      invalidEmail: "Please enter a valid email address.",
      invalidPhone: "Please enter a valid phone number.",
      reviewTitle: "Almost done! Review your answers.",
      reviewSubtitle: "Check your answers and edit anything before you send.",
      edit: "Edit",
      emptyAnswer: "Not answered",
      stepOf: "Step {current} of {total}",
      savedNotice: "Your progress is saved on this device.",
      startOver: "Start over",
      successTitle: "You're all set!",
      successText:
        "We've received your info and will be in touch within 5–15 minutes.",
      privacyNote:
        "Your answers stay private. We use them only to prepare your session.",
    },
    exit: {
      title: "Wait — you're almost done, {name}!",
      text: "You're {progress}% done. Your answers are saved, so you can pick up where you stopped.",
      stay: "Continue my session",
      save: "Save & finish on WhatsApp",
      leave: "Leave anyway",
      saved: "Saved! You can come back anytime.",
      whatsappMessage:
        "Hi Aligoo, I started the strategy session and want to finish later.",
    },
  },
  am: {
    badge: "ነጻ የስትራቴጂ ክፍለ ጊዜ",
    heading: "ነጻ የስትራቴጂ ክፍለ ጊዜዎን ይያዙ",
    subheading:
      "ክፍለ ጊዜውን ከንግድዎ ጋር ለማዛመድ ጥቂት አጭር ጥያቄዎችን ይመልሱ።",
    timeEstimate: "ወደ 2 ደቂቃ",
    benefits: [
      {
        title: "ለንግድዎ የተዘጋጀ እቅድ",
        description: "ከጥሪው በፊት መልሶችዎን ተመልክተን ተግባራዊ ሀሳቦችን እናዘጋጃለን።",
      },
      {
        title: "ግልጽ ቀጣይ እርምጃዎች",
        description: "ከክፍለ ጊዜው ተግባራዊ እርምጃዎችን ይዘው ይወጣሉ።",
      },
      {
        title: "ነጻና ግዴታ የለውም",
        description: "ጫና የለም፣ ረጅም ሽያጭ ንግግርም የለም። ቀና እርዳታ ብቻ።",
      },
    ],
    trust: [
      "ነጻ የ30 ደቂቃ ክፍለ ጊዜ",
      "እውነተኛ ሰው በደቂቃዎች ይመልሳል",
      "መልሶችዎ በምስጢር ይቀመጣሉ",
    ],
    form: {
      next: "ቀጥል",
      back: "ተመለስ",
      skip: "ዝለል",
      review: "መልሶችን ይመልከቱ",
      submit: "ላክ 🚀",
      submitting: "በመላክ ላይ...",
      requiredError: "ይህ መስክ ያስፈልጋል።",
      invalidEmail: "ትክክለኛ ኢሜይል ያስገቡ።",
      invalidPhone: "ትክክለኛ የስልክ ቁጥር ያስገቡ።",
      reviewTitle: "ሊጨርሱ ቀርቷል! መልሶችዎን ይመልከቱ።",
      reviewSubtitle: "ከመላክ በፊት መልሶችዎን ያረጋግጡ።",
      edit: "አስተካክል",
      emptyAnswer: "አልተመለሰም",
      stepOf: "ደረጃ {current} ከ{total}",
      savedNotice: "ሂደትዎ በዚህ መሳሪያ ላይ ተቀምጧል።",
      startOver: "ከመጀመሪያ ጀምር",
      successTitle: "ተጠናቀቀ!",
      successText: "መረጃዎን ተቀብለናል። በ5–15 ደቂቃ ውስጥ እናገኝዎታለን።",
      privacyNote: "መልሶችዎ በምስጢር ይቀመጣሉ። ክፍለ ጊዜዎን ለማዘጋጀት ብቻ እንጠቀማቸዋለን።",
    },
    exit: {
      title: "ቆይ — ሊጨርሱ ቀርቷል {name}!",
      text: "{progress}% ተጠናቅቋል። መልሶችዎ ተቀምጠዋል፤ ከቆሙበት መቀጠል ይችላሉ።",
      stay: "ክፍለ ጊዜዬን ቀጥል",
      save: "በዋትስአፕ ቀጥል",
      leave: "በለዚያ ልሂድ",
      saved: "ተቀምጧል! በፈለጉት ጊዜ መመለስ ይችላሉ።",
      whatsappMessage: "ሰላም አሊጎ፣ የስትራቴጂ ክፍለ ጊዜውን ጀምሬ በኋላ መጨረስ እፈልጋለሁ።",
    },
  },
};

const options = {
  positions: {
    en: [
      { value: "Business owner", label: "Business owner" },
      { value: "Manager", label: "Manager" },
      { value: "Marketing Manager", label: "Marketing Manager" },
      { value: "Other", label: "Other" },
    ],
    am: [
      { value: "Business owner", label: "የንግድ ባለቤት" },
      { value: "Manager", label: "ማኔጀር" },
      { value: "Marketing Manager", label: "የማርኬቲንግ ማኔጀር" },
      { value: "Other", label: "ሌላ" },
    ],
  },
  employees: {
    en: [
      { value: "1-5", label: "1-5" },
      { value: "5-10", label: "5-10" },
      { value: "10-20", label: "10-20" },
      { value: "20+", label: "20+" },
      { value: "Other", label: "Other" },
    ],
    am: [
      { value: "1-5", label: "1-5" },
      { value: "5-10", label: "5-10" },
      { value: "10-20", label: "10-20" },
      { value: "20+", label: "20+" },
      { value: "Other", label: "ሌላ" },
    ],
  },
  timeline: {
    en: [
      { value: "ASAP", label: "ASAP" },
      { value: "This month", label: "This month" },
      { value: "This quarter", label: "This quarter" },
      { value: "Just exploring", label: "Just exploring" },
    ],
    am: [
      { value: "ASAP", label: "በተቻለ ፍጥነት" },
      { value: "This month", label: "በዚህ ወር" },
      { value: "This quarter", label: "በዚህ ሩብ ዓመት" },
      { value: "Just exploring", label: "በማሰላሰል ላይ" },
    ],
  },
};

type StepDef = {
  fieldKey: string;
  type: StrategyStepType;
  required: boolean;
  label: { en: string; am: string };
  placeholder?: { en: string; am: string };
  helper?: { en: string; am: string };
  options?: keyof typeof options;
};

const stepDefs: StepDef[] = [
  {
    fieldKey: "name",
    type: "text",
    required: true,
    label: { en: "Let's start with your name! 😁", am: "በስምዎ እንጀምር! 😁" },
    placeholder: { en: "Your full name", am: "ሙሉ ስምዎ" },
  },
  {
    fieldKey: "email",
    type: "email",
    required: true,
    label: {
      en: "Where should we send your plan, {name}?",
      am: "እቅዱን ወዴት እንላክልዎት {name}?",
    },
    placeholder: { en: "you@company.com", am: "you@company.com" },
    helper: {
      en: "We only use this to share your session notes.",
      am: "የክፍለ ጊዜውን ማስታወሻ ለመላክ ብቻ እንጠቀምበታለን።",
    },
  },
  {
    fieldKey: "position",
    type: "radio",
    required: true,
    label: { en: "What is your position, {name}?", am: "ሹመትዎ ምን ይባላል {name}?" },
    options: "positions",
  },
  {
    fieldKey: "company",
    type: "text",
    required: true,
    label: {
      en: "What is the name of your company, {name}?",
      am: "የኩባንያዎ ስም ምን ይባላል {name}?",
    },
    placeholder: { en: "Company or brand name", am: "የኩባንያ ወይም የብራንድ ስም" },
  },
  {
    fieldKey: "product",
    type: "textarea",
    required: true,
    label: {
      en: "Can you list the product or service your company sells? Give us a little detail.",
      am: "ኩባንያዎ የሚሸጠውን ምርት ወይም አገልግሎት ይዘርዝሩ። ትንሽ ዝርዝር ይስጡን።",
    },
  },
  {
    fieldKey: "industry",
    type: "text",
    required: true,
    label: {
      en: "What industry does your business operate in, {name}?",
      am: "ንግድዎ በየትኛው ዘርፍ ውስጥ ይሰራል {name}?",
    },
    placeholder: { en: "e.g. Real Estate, E-commerce", am: "ለምሳሌ ሪል እስቴት፣ ኢ-ኮሜርስ" },
  },
  {
    fieldKey: "years",
    type: "text",
    required: true,
    label: { en: "How long have you been in business, {name}?", am: "ንግድዎን ከስንት ዓመት ጀምሮ እያካሄዱ ነው {name}?" },
    placeholder: { en: "e.g. 2 years", am: "ለምሳሌ 2 ዓመት" },
  },
  {
    fieldKey: "employees",
    type: "radio",
    required: true,
    label: { en: "How many employees do you have, {name}?", am: "ስንት ሰራተኞች አሉዎት {name}?" },
    options: "employees",
  },
  {
    fieldKey: "strengths",
    type: "textarea",
    required: false,
    label: {
      en: "What are your company's strengths and weaknesses, {name}?",
      am: "የኩባንያዎ ጠንካራና ደካማ ጎኖች ምን ምን ናቸው {name}?",
    },
  },
  {
    fieldKey: "marketing",
    type: "textarea",
    required: false,
    label: {
      en: "How do you promote to new and existing customers, {name}?",
      am: "አዲስና ነባር ደንበኞችን እንዴት ያስተዋውቃሉ {name}?",
    },
    helper: { en: "Tell us about your marketing!", am: "ስለ ማርኬቲንግዎ ይንገሩን!" },
  },
  {
    fieldKey: "online",
    type: "text",
    required: false,
    label: {
      en: "Where can we find you online, {name}?",
      am: "ኦንላይን የት እናገኝዎታለን {name}?",
    },
    placeholder: { en: "Website, socials, etc.", am: "ዌብሳይት፣ ማህበራዊ ሚዲያ..." },
  },
  {
    fieldKey: "challenge",
    type: "textarea",
    required: true,
    label: {
      en: "What's your biggest challenge right now, {name}, and how is it impacting your business?",
      am: "አሁን ትልቁ ችግርዎ ምን ነው {name}፣ እና ንግድዎን እንዴት እያጎዳው ነው?",
    },
  },
  {
    fieldKey: "pastSolutions",
    type: "textarea",
    required: false,
    label: {
      en: "Have you tried to solve this before, {name}? How did it work out?",
      am: "ይህን ችግር ከዚህ በፊት ለመፍታት ሞክረዋል {name}? እንዴት ሆነ?",
    },
  },
  {
    fieldKey: "timeline",
    type: "radio",
    required: true,
    label: {
      en: "When do you hope to get started, {name}?",
      am: "መቼ መጀመር ይፈልጋሉ {name}?",
    },
    options: "timeline",
  },
  {
    fieldKey: "phone",
    type: "phone",
    required: true,
    label: {
      en: "Drop your phone number, {name}.",
      am: "የስልክ ቁጥርዎን ያስገቡ {name}።",
    },
    placeholder: { en: "912 345 678", am: "912 345 678" },
    helper: {
      en: "We'll only call if we have something useful for you.",
      am: "ጠቃሚ ነገር ካለን ብቻ እንደውላለን።",
    },
  },
];

export function getStrategySessionFallback(
  lang: "en" | "am",
): StrategySessionData {
  const copy = labels[lang] ?? labels.en;

  const steps: StrategyStep[] = stepDefs.map((def) => ({
    key: def.fieldKey,
    fieldKey: def.fieldKey,
    type: def.type,
    required: def.required,
    label: def.label[lang] || def.label.en,
    placeholder: def.placeholder?.[lang] || def.placeholder?.en,
    helper: def.helper?.[lang] || def.helper?.en,
    options: def.options ? options[def.options][lang] : undefined,
  }));

  return { copy, steps };
}
