// types/BlogPost.ts
export type Lang = "en" | "am";

export type PromotionType = "image" | "cta" | "related" | "leadMagnet";

export type PromotionSize = "compact" | "medium" | "large" | "fullWidth";

export interface PromotionArticle {
  _id: string;
  title: string;
  excerpt?: string;
  slug: string;
  publishedAt?: string;
  imageUrl?: string;
  category?: {
    _id: string;
    title_en: string;
    title_am: string;
    slug: string;
  };
}

// Inline promotion block rendered inside the article body.
export interface PromotionBlockValue {
  _type: "promotionBlock";
  _key: string;
  promotionType: PromotionType;
  size?: PromotionSize;
  heading?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  campaignId?: string;
  image?: {
    url?: string;
    alt?: string;
    lqip?: string;
    dimensions?: { width: number; height: number; aspectRatio: number };
  };
  items?: PromotionArticle[];
}

export interface ChecklistItem {
  _key: string;
  text: string;
  detail?: string;
  /** Optional section name; consecutive items sharing it render together. */
  group?: string;
}

/** "card" draws a highlighted box, "inline" reads as part of the article. */
export type ChecklistLayout = "card" | "inline";

// Interactive checklist rendered inside the article body. Reader progress
// lives in the browser only — Sanity stores the content, not the state.
export interface ChecklistBlockValue {
  _type: "checklistBlock";
  _key: string;
  heading?: string;
  description?: string;
  completionMessage?: string;
  checklistId?: string;
  layout?: ChecklistLayout;
  items: ChecklistItem[];
}

/** "card" boxes the table, "inline" reads as part of the article. */
export type TableLayout = "card" | "inline";

// Table written in GFM Markdown; presentation and copy are applied at render.
export interface MarkdownTableValue {
  _type: "markdownTable";
  _key: string;
  markdown: string;
  caption?: string;
  source?: string;
  layout?: TableLayout;
  /** 1-based data row to accent, not counting the header row. */
  highlightRow?: number;
}

export interface BlogPost {
  _id: string;
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
  imageUrl?: string;
  category?: {
    _id: string;
    title_en: string;
    title_am: string;
    slug: string;
  };
}

export interface Category {
  _id: string;
  title: string;
  slug: string;
}

export interface BlogPostDetail {
  _id: string;
  title: string;
  excerpt: string;
  slug: { current: string };
  publishedAt: string;
  imageUrl?: string;
  body: any[];
  category?: {
    _id: string;
    title_en: string;
    title_am: string;
    slug: string;
  };
  author?: {
    name: string;
    image?: string;
    bio?: any[];
  };
  promotionalCard?: {
    heading: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
  faqs?: {
    question: string;
    answer: string;
  }[];
  estimatedReadingTime?: number;
}

// NEW: For list & related posts
export type BlogPostListItem = Pick<
  BlogPost,
  "_id" | "title" | "excerpt" | "slug" | "imageUrl" | "publishedAt"
>;

// NEW: For Telegram Promotion Section
export interface TGPromotionData {
  _id: string;
  accentText: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}
