import { stegaClean } from "next-sanity";

const SITE_ORIGIN = "https://aligoo-digital.agency";

type PromoLinkOptions = {
  /** utm_medium value, e.g. inline_promo_cta */
  medium?: string;
  /** utm_content value, optional */
  content?: string;
};

/**
 * Adds campaign attribution parameters to a promotion link.
 *
 * Absolute URLs keep their origin, site-relative paths stay relative, and
 * anything else (mailto:, tel:) is returned untouched. When no campaign ID is
 * set the link is returned as authored.
 */
export function buildPromoLink(
  link?: string | null,
  campaignId?: string | null,
  options: PromoLinkOptions = {},
): string {
  const cleanLink = stegaClean(link ?? "").trim();

  if (!cleanLink) return "";

  const isAbsolute = /^https?:\/\//i.test(cleanLink);
  const isRelative = cleanLink.startsWith("/");

  if (!isAbsolute && !isRelative) return cleanLink;

  const campaign = stegaClean(campaignId ?? "").trim();

  if (!campaign) return cleanLink;

  let url: URL;

  try {
    url = new URL(cleanLink, SITE_ORIGIN);
  } catch {
    return cleanLink;
  }

  url.searchParams.set("utm_source", "blog_inline_promotion");
  url.searchParams.set("utm_medium", options.medium ?? "inline_promotion");
  url.searchParams.set("utm_campaign", campaign);
  url.searchParams.set("promo_id", campaign);

  if (options.content) {
    url.searchParams.set("utm_content", options.content);
  }

  return isAbsolute
    ? url.toString()
    : `${url.pathname}${url.search}${url.hash}`;
}
