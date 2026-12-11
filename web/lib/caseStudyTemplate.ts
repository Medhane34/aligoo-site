/**
 * Picks the layout for a case study page.
 *
 * Order:
 * 1. The `template` field set in Sanity.
 * 2. The slug of the linked service.
 * 3. The general template.
 */
export type CaseStudyTemplateKey = "web-design" | "facebook-ads" | "general";

function normalize(value?: string | null): string {
  return (value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function resolveCaseStudyTemplate(
  serviceSlug?: string | null,
  template?: string | null,
): CaseStudyTemplateKey {
  const explicit = normalize(template);

  if (explicit === "web-design" || explicit === "web-design-template") {
    return "web-design";
  }
  if (explicit === "facebook-ads" || explicit === "facebook-ad") {
    return "facebook-ads";
  }
  if (explicit === "general" || explicit === "default") {
    return "general";
  }

  const service = normalize(serviceSlug);

  if (!service) return "general";
  if (service.includes("web")) return "web-design";
  if (service.includes("facebook") || service === "fb" || service.includes("fb-ad")) {
    return "facebook-ads";
  }

  return "general";
}
