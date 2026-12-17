/**
 * Adds the language prefix to links that point to /strategy-session.
 * Other links are returned unchanged.
 */
export function localizeStrategyHref(
  href: string | undefined,
  lang: "en" | "am" = "en",
): string {
  const value = (href || "").trim();

  if (!value) return `/${lang}/strategy-session`;

  let path = value;

  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);

      if (
        /(^|\.)aligoo-digital\.agency$/i.test(url.hostname) ||
        /(^|\.)aligoo-site\.vercel\.app$/i.test(url.hostname)
      ) {
        path = `${url.pathname}${url.search}${url.hash}`;
      } else {
        return value;
      }
    } catch {
      return value;
    }
  }

  if (!path.startsWith("/")) return value;

  if (path.startsWith("/en/") || path.startsWith("/am/")) return path;

  if (
    path === "/strategy-session" ||
    path.startsWith("/strategy-session?") ||
    path.startsWith("/strategy-session#") ||
    path.startsWith("/strategy-session/")
  ) {
    return `/${lang}${path}`;
  }

  return path;
}
