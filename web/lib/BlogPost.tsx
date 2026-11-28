// lib/blog.ts
import type { SanityClient } from "next-sanity";

import { groq } from "next-sanity";

import { client } from "@/src/sanity/client";
import {
  BlogPost,
  BlogPostListItem,
  BlogPostDetail,
  Lang,
  Category,
  TGPromotionData,
} from "@/types/BlogPost";
import { TG_PROMOTION_QUERY } from "@/sanity/queries/BlogPost";

// === 1. FETCH LATEST BLOGS (Home Section) ===
export async function fetchLatestBlogs(
  lang: Lang = "en",
): Promise<BlogPostListItem[]> {
  const langField = (field: string) => `${field}_${lang}`;

  const query = groq`
    *[_type == "post" && publishedAt < now() && isExclusive != true && ${langField("title")} != null] 
    | order(publishedAt desc)[0...6] {
      _id,
      "title": ${langField("title")},
      "excerpt": ${langField("excerpt")},
      "slug": slug.current,
      publishedAt,
      "imageUrl": mainImage.asset->url
    }
  `;

  const posts = await client.fetch<BlogPostListItem[]>(query);

  /*   console.log(`[fetchLatestBlogs] Fetched ${posts.length} latest posts for lang '${lang}'`); */
  return posts;
}

// === 2. FETCH BLOG POSTS (List Page + Pagination + Filter) ===
export async function fetchBlogPosts(
  start: number,
  end: number,
  lang: Lang,
  categorySlug?: string,
): Promise<BlogPost[]> {
  const langField = (field: string) => `${field}_${lang}`;
  const cat =
    categorySlug && categorySlug.trim() !== "" ? categorySlug : undefined;
  const filter = cat ? `&& category->slug.current == $categorySlug` : "";

  /*   console.log("[fetchBlogPosts] variables:", {
    start,
    end,
    lang,
    categorySlug: cat,
  }); */

  const query = groq`
    *[_type == "post" && publishedAt < now() && isExclusive != true ${filter} && ${langField("title")} != null && ${langField("excerpt")} != null] 
    | order(publishedAt desc) 
    [$start...$end] {
      _id,
      "title": ${langField("title")},
      "excerpt": ${langField("excerpt")},
      "slug": slug.current,
      publishedAt,
      "imageUrl": mainImage.asset->url,
      "category": category-> {
        _id,
        title_en,
        title_am,
        "slug": slug.current
      }
    }
  `;

  const posts = await client.fetch<BlogPost[]>(query, {
    start,
    end,
    categorySlug: cat,
  });

  return posts;
}

// === 3. FETCH TOTAL COUNT ===
export async function fetchTotalBlogPostsCount(
  lang: Lang,
  categorySlug?: string,
): Promise<number> {
  const cat =
    categorySlug && categorySlug.trim() !== "" ? categorySlug : undefined;
  const filter = cat ? `&& category->slug.current == $categorySlug` : "";

  /*   console.log("[fetchTotalBlogPostsCount] variables:", {
    lang,
    categorySlug: cat,
  }); */

  const query = groq`
    count(*[_type == "post" && publishedAt < now() && isExclusive != true ${filter}])  // ADDED: && isExclusive != true
  `;

  const count = await client.fetch<number>(query, { categorySlug: cat });

  /*   console.log("[fetchTotalBlogPostsCount] count:", count);
   */
  return count;
}

// === 4. FETCH CATEGORIES ===
export async function fetchCategories(lang: Lang): Promise<Category[]> {
  const query = groq`
    *[_type == "category" && slug.current != "exclusive"] {
      _id,
      "title": title_${lang},
      "slug": slug.current
    }
  `;

  const cats = await client.fetch<Category[]>(query);

  return cats.filter((c) => c.title);
}

// === 5. FETCH SINGLE POST BY SLUG (Detail Page) ===
export async function fetchBlogPostBySlug(
  slug: string,
  lang: Lang = "en",
): Promise<BlogPostDetail | null> {
  const langField = (field: string) => `${field}_${lang}`;
  // Falls back to the other language so a promotion is never blank.
  const fallbackField = (field: string) =>
    `${field}_${lang === "en" ? "am" : "en"}`;

  const query = groq`
    *[_type == "post" && slug.current == $slug][0]{
      _id,
      "title": ${langField("title")},
      "excerpt": ${langField("excerpt")},
      "slug": slug.current,
      publishedAt,
      "imageUrl": mainImage.asset->url,
      "body": ${langField("body")}[]{
        ...,
        _type == "image" => {
          ...,
          asset->
        },
        _type == "promotionBlock" => {
          ...,
          "heading": coalesce(${langField("heading")}, ${fallbackField("heading")}),
          "description": coalesce(${langField("description")}, ${fallbackField("description")}),
          "buttonText": coalesce(${langField("buttonText")}, ${fallbackField("buttonText")}),
          "image": image {
            ...,
            "url": asset->url,
            "dimensions": asset->metadata.dimensions,
            "lqip": asset->metadata.lqip,
            "alt": coalesce(${langField("alt")}, ${fallbackField("alt")})
          },
          "items": relatedItems[0...3]-> {
            _id,
            "title": ${langField("title")},
            "excerpt": ${langField("excerpt")},
            "slug": slug.current,
            publishedAt,
            "imageUrl": mainImage.asset->url,
            "category": category-> {
              _id,
              title_en,
              title_am,
              "slug": slug.current
            }
          }
        },
        _type == "markdownTable" => {
          ...,
          "caption": coalesce(${langField("caption")}, ${fallbackField("caption")})
        },
        _type == "checklistBlock" => {
          ...,
          "heading": coalesce(${langField("heading")}, ${fallbackField("heading")}),
          "description": coalesce(${langField("description")}, ${fallbackField("description")}),
          "completionMessage": coalesce(${langField("completionMessage")}, ${fallbackField("completionMessage")}),
          "items": items[]{
            _key,
            "text": coalesce(${langField("text")}, ${fallbackField("text")}),
            "detail": coalesce(${langField("detail")}, ${fallbackField("detail")}),
            "group": coalesce(${langField("group")}, ${fallbackField("group")})
          }
        },
        markDefs[]{
          ...,
          _type == "internalLink" => {
            "slug": reference->slug
          }
        }
      },
      "category": category-> {
        _id,
        title_en,
        title_am,
        "slug": slug.current
      },
      "author": author-> {
        name,
        "image": image.asset->url,
        "image": image.asset->url,
        "bio": bio[]{
          ...,
          markDefs[]{
            ...,
            _type == "internalLink" => {
              "slug": reference->slug
            }
          }
        }
      },
      promotionalCard {
        heading,
        description,
        buttonText,
        buttonLink
      },
      faqs[] {
        question,
        answer
      }
    }
  `;

  const post = await (client as SanityClient).fetch<BlogPostDetail | null>(
    query,
    { slug },
  );

  if (post && post.body) {
    // Reading time from prose only — promotion blocks, images and embeds are
    // not article words. Avg 200 words per minute.
    const wordCount = post.body
      .filter((block: any) => block?._type === "block")
      .flatMap((block: any) => (block.children ?? []) as any[])
      .map((child: any) => child?.text ?? "")
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;

    post.estimatedReadingTime = Math.max(1, Math.ceil(wordCount / 200));
  }

  /* console.log(
    `[fetchBlogPostBySlug] Fetched post '${slug}' for lang '${lang}'`,
  ); */

  return post;
}

// === 6. FETCH RELATED POSTS (Detail Page) ===
export async function fetchRelatedPosts(
  currentSlug: string,
  categorySlug?: string,
  lang: Lang = "en",
  limit = 3,
): Promise<BlogPostListItem[]> {
  const langField = (field: string) => `${field}_${lang}`;

  // Filter by category if provided
  const categoryFilter = categorySlug
    ? `&& category->slug.current == $categorySlug`
    : "";

  const query = groq`
    *[_type == "post" && slug.current != $currentSlug && isExclusive != true ${categoryFilter} && ${langField("title")} != null] 
    | order(publishedAt desc)[0...$limit] {
      _id,
      "title": ${langField("title")},
      "excerpt": ${langField("excerpt")},
      "slug": slug.current,
      publishedAt,
      "imageUrl": mainImage.asset->url
    }
  `;

  const posts = await client.fetch<BlogPostListItem[]>(query, {
    currentSlug,
    categorySlug,
    limit,
  });

  console.log(
    `[fetchRelatedPosts] Fetched ${posts.length} related posts for lang '${lang}'`,
  );

  return posts;
}

// === 7. FETCH RECENT SERVICE BLOGS (Service Pages Section) ===
// Optimized: fetches only 3 posts, only required fields, filtered by category.
export async function fetchRecentServiceBlogs(
  lang: Lang,
  categorySlug: string,
): Promise<BlogPost[]> {
  const langField = (field: string) => `${field}_${lang}`;

  const query = groq`
    *[
      _type == "post" 
      && publishedAt < now() 
      && isExclusive != true 
      && category->slug.current == $categorySlug
      && ${langField("title")} != null
    ] | order(publishedAt desc)[0...3] {
      _id,
      "title": ${langField("title")},
      "excerpt": ${langField("excerpt")},
      "slug": slug.current,
      publishedAt,
      "imageUrl": mainImage.asset->url,
      "category": category-> {
        _id,
        title_en,
        title_am,
        "slug": slug.current
      }
    }
  `;

  const posts = await client.fetch<BlogPost[]>(query, { categorySlug });

  return posts;
}

// === 8. FETCH TELEGRAM PROMOTION SECTION ===
// Fetches the single tgPromotion document for the blog page promotion section.
export async function fetchTGPromotion(
  lang: Lang,
): Promise<TGPromotionData | null> {
  const query = TG_PROMOTION_QUERY(lang);
  const data = await client.fetch<TGPromotionData | null>(query);

  return data ?? null;
}
