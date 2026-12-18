// Localized Web Case Study content, one document per case study slug.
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
  goal { title, body },
  approach {
    heading,
    intro,
    blocks[] {
      heading,
      body,
      "imageUrl": image.asset->url,
      "imageAlt": image.alt
    }
  },
  gallery {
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

export const WEB_CASE_STUDY_QUERY = `
  *[_type == "webCaseStudy" && slug.current == $slug][0]{
    "slug": slug.current,
    publishedAt,
    liveSiteUrl,
    techStack,
    "mainImage": mainImage.asset->url,
    "mainImageAlt": mainImage.alt,
    liveSitePreview {
      useLiveFrame,
      browserLabel,
      "screenshotUrl": screenshot.asset->url,
      "screenshotAlt": screenshot.alt
    },
    teamMembers[]->{ name, role, "image": image.asset->url },
    "en": en${localeProjection},
    "am": am${localeProjection}
  }
`;

export const WEB_CASE_STUDY_SLUGS_QUERY = `*[_type == "webCaseStudy" && defined(slug.current)]{ "slug": slug.current }`;
