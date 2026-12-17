/** Id of the scroll container that holds the article body (ScrollShadow root). */
export const ARTICLE_SCROLL_ID = "blog-article-scroll";

/**
 * The article body scrolls inside its own box on large screens, and with the
 * page on small screens. Return the box only when it really scrolls.
 */
export function getArticleScrollRoot(): HTMLElement | null {
  if (typeof document === "undefined") return null;

  const el = document.getElementById(ARTICLE_SCROLL_ID);

  if (!el) return null;
  if (el.scrollHeight - el.clientHeight < 8) return null;

  const overflowY = window.getComputedStyle(el).overflowY;

  return overflowY === "auto" || overflowY === "scroll" ? el : null;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
