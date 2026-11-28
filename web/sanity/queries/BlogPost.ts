// sanity/BlogPost.ts
import { groq } from "next-sanity";

// The blog post detail projection lives in `web/lib/BlogPost.tsx`
// (`fetchBlogPostBySlug`) so a single query owns the article shape, including
// inline promotion blocks. Only the Telegram promotion query stays here.

// Telegram Promotion Section query — fetches the single promotion document.
export const TG_PROMOTION_QUERY = (lang: "en" | "am") => groq`
  *[_type == "tgPromotion"][0] {
    _id,
    "accentText": accentText_${lang},
    "heading": heading_${lang},
    "description": description_${lang},
    "buttonText": buttonText_${lang},
    buttonLink
  }
`;
