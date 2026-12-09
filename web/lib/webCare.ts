import { client } from "@/src/sanity/client";
import { WEB_CARE_PAGE_QUERY } from "@/sanity/queries/webCare";
import {
  webCareContent,
  type Lang,
  type WebCareContent,
} from "@/content/webCare";

/**
 * Deep merge of the Sanity document over the local fallback.
 *
 * Rules:
 * - Empty strings and empty arrays keep the fallback value, so an editor can
 *   clear one field without losing the rest of the page.
 * - Arrays use the Sanity value when it has items.
 * - Unknown fields in Sanity are kept.
 */
function mergeContent<T>(base: T, override: unknown): T {
  if (override === null || override === undefined) return base;

  if (Array.isArray(base)) {
    if (Array.isArray(override) && override.length > 0) {
      return override.map((item, index) =>
        mergeContent(base[index] ?? item, item),
      ) as unknown as T;
    }
    return base;
  }

  if (typeof base === "object" && typeof override === "object") {
    if (Array.isArray(override)) return base;

    const result: Record<string, unknown> = {
      ...(base as Record<string, unknown>),
    };
    const source = override as Record<string, unknown>;

    for (const key of Object.keys(source)) {
      result[key] =
        key in (base as Record<string, unknown>)
          ? mergeContent((base as Record<string, unknown>)[key], source[key])
          : source[key];
    }

    return result as T;
  }

  if (typeof override === "string" && override.trim() === "") return base;

  return override as T;
}

type WebCareDocument = {
  en?: Partial<WebCareContent> | null;
  am?: Partial<WebCareContent> | null;
};

/**
 * Page content: Sanity first, local content file as backup.
 * A failed request or a missing document never breaks the page.
 */
export async function getWebCareContent(lang: Lang): Promise<WebCareContent> {
  const fallback = webCareContent[lang];

  try {
    const doc = await client.fetch<WebCareDocument | null>(WEB_CARE_PAGE_QUERY);
    const fromSanity = doc?.[lang];

    if (!fromSanity || Object.keys(fromSanity).length === 0) return fallback;

    return mergeContent(fallback, fromSanity);
  } catch (error) {
    console.warn(
      "[webCare] Sanity fetch failed. Using the local content file.",
      error instanceof Error ? error.message : error,
    );
    return fallback;
  }
}
