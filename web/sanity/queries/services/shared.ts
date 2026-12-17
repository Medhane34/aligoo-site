// Generic service section queries.
// They match the section name loosely, so small data-entry typos
// (leading spaces, letter case) do not hide the section.

export const SERVICE_WHY_QUERY = `
  *[_type == "whyServiceWorksSection" && lower(name) match "*" + lower($name) + "*"][0]{
    heading_en, heading_am,
    highlight_en, highlight_am,
    paragraph1_en, paragraph1_am,
    paragraph2_en, paragraph2_am,
    stats_en, stats_am
  }
`;

export const SERVICE_WHY_FEATURES_QUERY = `
  *[_type == "whyServiceWorksFeatures" && lower(name) match "*" + lower($name) + "*"][0]{
    heading_en, heading_am,
    subheading_en, subheading_am,
    features_en, features_am
  }
`;

export const SERVICE_PROCESS_QUERY = `
  *[_type == "ourProcessSection" && lower(name) match "*" + lower($name) + "*"][0]{
    heading_en, heading_am,
    subheading_en, subheading_am,
    "imageSrc_en": image_en.asset->url,
    imageAlt_en,
    "imageSrc_am": image_am.asset->url,
    imageAlt_am,
    steps_en, steps_am
  }
`;

export const SERVICE_WHO_QUERY = `
  *[_type == "whoThisIsForSection" && lower(name) match "*" + lower($name) + "*"][0]{
    heading_en, heading_am,
    subheading_en, subheading_am,
    introText_en, introText_am,
    highlightedPhrases_en, highlightedPhrases_am,
    outroText_en, outroText_am
  }
`;

export const SERVICE_FAQ_QUERY = `
  *[_type == "faqSection" && lower(name) match "*" + lower($name) + "*"][0]{
    eyebrow_en, eyebrow_am,
    heading_en, heading_am,
    subheading_en, subheading_am,
    ctaText_en, ctaText_am,
    ctaHref_en, ctaHref_am,
    faqs_en, faqs_am
  }
`;

export const SERVICE_CTA_QUERY = `
  *[_type == "ctaSection" && lower(name) match "*" + lower($name) + "*"][0]{
    heading_en, heading_am,
    subheading_en, subheading_am,
    primaryButtonText_en, primaryButtonText_am,
    primaryButtonUrl,
    secondaryButtonText_en, secondaryButtonText_am,
    secondaryButtonUrl
  }
`;

export const SERVICE_FIT_QUERY = `
  *[_type == "serviceFitCheck" && lower(name) match "*" + lower($name) + "*"][0]{
    heading_en, heading_am,
    accent_en, accent_am,
    forYou_en, forYou_am,
    notForYou_en, notForYou_am
  }
`;
