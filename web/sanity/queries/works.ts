export const HERO_SECTION_QUERY_WORKSPAGE = `
  *[_type == "heroSection" && name == $name][0]{
    badgeText_en,
    badgeText_am,
    headlineText1_en,
    headlineText1_am,
    headlineText2_en,
    headlineText2_am,
    headlineText3_en,
    headlineText3_am,
    subheading_en,
    subheading_am,
    primaryButtonText_en,
    primaryButtonText_am,
    primaryButtonUrl,
    secondaryButtonText_en,
    secondaryButtonText_am,
    secondaryButtonUrl
  }
`;

export const FEATURED_CASE_STUDY_QUERY = `
  *[_type == "featuredCaseStudy"][0]{
    title_en,
    title_am,
    accent_en,
    accent_am,
    excerpt_en,
    excerpt_am,
    "imageUrl": image.asset->url,
    imageAlt,
    "slug": slug.current
  }
`;

export const FEATURED_CASE_STUDY_DETAILS_QUERY = `
  *[_type == "caseStudy" && slug.current == $slug][0]{
    clientName,
    "serviceName": service->title,
    resultsStat1,
    resultsStat2,
    resultsStat3
  }
`;

export const WORKS_RESULTS_QUERY = `
  {
    "projects": count(*[_type == "caseStudy"]),
    "webProjects": count(*[_type == "caseStudy" && defined(service->title) && lower(service->title) match "*web*"]),
    "campaignProjects": count(*[_type == "caseStudy" && defined(service->title) && !(lower(service->title) match "*web*")]),
    "industries": count(*[_type == "industriesSection"][0].industries_en)
  }
`;

export const WORKS_RESULTS_BAND_QUERY = `
  *[_type == "worksResultsBand"][0]{
    eyebrow_en, eyebrow_am,
    heading_en, heading_am,
    labelProjects_en, labelProjects_am,
    labelIndustries_en, labelIndustries_am,
    labelWeb_en, labelWeb_am,
    labelCampaigns_en, labelCampaigns_am
  }
`;

export const WORKS_SERVICES_BRIDGE_QUERY = `
  *[_type == "worksServicesBridge"][0]{
    heading_en, heading_am,
    accentText_en, accentText_am,
    "services_en": services_en[]{ title, tagline, points, ctaLabel, href, icon },
    "services_am": services_am[]{ title, tagline, points, ctaLabel, href, icon }
  }
`;

export const WORKS_PROCESS_QUERY = `
  *[_type == "worksProcessSection"][0]{
    heading_en, heading_am,
    accentText_en, accentText_am,
    "steps_en": steps_en[]{ title, description },
    "steps_am": steps_am[]{ title, description }
  }
`;

export const WORKS_CTA_QUERY = `
  *[_type == "worksClosingCta"][0]{
    badge_en, badge_am,
    heading_en, heading_am,
    subheading_en, subheading_am,
    primaryButtonText_en, primaryButtonText_am,
    primaryButtonUrl,
    secondaryButtonText_en, secondaryButtonText_am,
    secondaryButtonUrl,
    note_en, note_am
  }
`;

export const WORKS_TESTIMONIALS_QUERY = `
  *[_type == "worksTestimonials"][0]{
    sectionHeading_en,
    sectionHeading_am,
    accentText_en,
    accentText_am,
    "testimonials_en": testimonials_en[]{
      quote,
      authorName,
      authorRole,
      rating,
      "imageUrl": image.asset->url
    },
    "testimonials_am": testimonials_am[]{
      quote,
      authorName,
      authorRole,
      rating,
      "imageUrl": image.asset->url
    }
  }
`;

export const WORKS_TESTIMONIALS_FALLBACK_QUERY = `
  *[_type == "caseStudy" && defined(testimonialQuote) && defined(testimonialAuthorName) && testimonialAuthorName != "sample"] | order(rating desc){
    "quote": pt::text(testimonialQuote),
    "authorName": testimonialAuthorName,
    "authorRole": testimonialAuthorPosition,
    rating
  }
`;

export const INDUSTRIES_SECTION_QUERY = `
  *[_type == "industriesSection"][0]{
    sectionHeading_en,
    sectionHeading_am,
    accentText_en,
    accentText_am,
    countLabel_en,
    countLabel_am,
    industries_en,
    industries_am
  }
`;
