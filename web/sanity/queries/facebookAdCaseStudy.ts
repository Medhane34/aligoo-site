// Localized Facebook Ads Case Study content, one document per case study slug.
const localeProjection = `{
  title,
  clientName,
  excerpt,
  industry,
  services,
  duration,
  overview {
    title,
    description,
    "imageUrl": image.asset->url,
    "imageAlt": image.alt
  },
  challenge { title, body },
  goal { title, body },
  strategy {
    heading,
    intro,
    blocks[] {
      heading,
      body,
      "imageUrl": image.asset->url,
      "imageAlt": image.alt
    }
  },
  creatives {
    heading,
    description,
    images[] {
      "imageUrl": image.asset->url,
      "imageAlt": image.alt,
      caption
    }
  },
  results {
    heading,
    body,
    stats[] { value, label, description }
  },
  testimonial {
    quote,
    authorName,
    authorPosition,
    rating
  }
}`;

export const FACEBOOK_AD_CASE_STUDY_QUERY = `
  *[_type == "facebookAdCaseStudy" && slug.current == $slug][0]{
    "slug": slug.current,
    publishedAt,
    "mainImage": mainImage.asset->url,
    "mainImageAlt": mainImage.alt,
    "en": en${localeProjection},
    "am": am${localeProjection}
  }
`;

export const FACEBOOK_AD_CASE_STUDY_SLUGS_QUERY = `*[_type == "facebookAdCaseStudy" && defined(slug.current)]{ "slug": slug.current }`;
