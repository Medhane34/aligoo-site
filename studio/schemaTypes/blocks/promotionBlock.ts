import { defineField, defineType } from "sanity";

type PromotionParent = {
  promotionType?: string;
  heading_en?: string;
  heading_am?: string;
  description_en?: string;
  description_am?: string;
  buttonText_en?: string;
  buttonText_am?: string;
};

const promotionTypeOf = (parent?: PromotionParent) => parent?.promotionType ?? "";

// Anything that is not an absolute web URL must be a site-relative path,
// so `javascript:` / `data:` destinations are rejected.
const isSafeLink = (value: string) =>
  value.startsWith("/") || /^(https?:\/\/|mailto:|tel:)/i.test(value);

export default defineType({
  name: "promotionBlock",
  title: "Inline Promotion",
  type: "object",
  description:
    "Promotional block placed inside the article body. Structural requirements are errors; missing translations are warnings.",
  fields: [
    defineField({
      name: "promotionType",
      title: "Promotion Type",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "Image", value: "image" },
          { title: "CTA Card", value: "cta" },
          { title: "Related Articles", value: "related" },
          { title: "Lead Magnet", value: "leadMagnet" },
        ],
      },
      initialValue: "cta",
      validation: (rule) =>
        rule.required().error("Choose a promotion type."),
    }),
    defineField({
      name: "size",
      title: "Size",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "Compact", value: "compact" },
          { title: "Medium (default)", value: "medium" },
          { title: "Large", value: "large" },
          { title: "Full width (article column)", value: "fullWidth" },
        ],
      },
      initialValue: "medium",
      validation: (rule) => rule.required(),
    }),

    // ----- Copy (bilingual, English fallback is rendered when missing) -----
    defineField({
      name: "heading_en",
      title: "Heading (English)",
      type: "string",
      description:
        "Required for CTA and Lead Magnet. Optional for Image and Related Articles.",
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as PromotionParent | undefined;
          if (
            !["cta", "leadMagnet"].includes(promotionTypeOf(parent))
          ) {
            return true;
          }

          return value
            ? true
            : "Add an English heading for this promotion type.";
        }),
    }),
    defineField({
      name: "heading_am",
      title: "Heading (Amharic)",
      type: "string",
      validation: (rule) =>
        rule
          .custom((value, context) => {
            const parent = context.parent as PromotionParent | undefined;
            if (!parent?.heading_en || value) return true;

            return "Empty Amharic heading — the English heading will be shown.";
          })
          .warning(),
    }),
    defineField({
      name: "description_en",
      title: "Description (English)",
      type: "text",
      rows: 3,
      description: "Plain text. Line breaks are preserved.",
    }),
    defineField({
      name: "description_am",
      title: "Description (Amharic)",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule
          .custom((value, context) => {
            const parent = context.parent as { description_en?: string } | undefined;
            if (!parent?.description_en || value) return true;

            return "Empty Amharic description — the English description will be shown.";
          })
          .warning(),
    }),

    // ----- Type-specific content -------------------------------------------
    defineField({
      name: "image",
      title: "Promotion Image",
      type: "image",
      options: { hotspot: true },
      hidden: ({ parent }) =>
        promotionTypeOf(parent as PromotionParent) !== "image",
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as PromotionParent | undefined;
          if (promotionTypeOf(parent) !== "image") return true;

          const image = value as
            | { asset?: { _ref?: string }; alt_en?: string; alt_am?: string }
            | undefined;
          if (!image?.asset?._ref) {
            return "Upload an image for the Image promotion type.";
          }
          if (!image.alt_en && !image.alt_am) {
            return "Add alt text (English or Amharic) for accessibility.";
          }

          return true;
        }),
      fields: [
        defineField({
          name: "alt_en",
          title: "Alt text (English)",
          type: "string",
        }),
        defineField({
          name: "alt_am",
          title: "Alt text (Amharic)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "relatedItems",
      title: "Related Articles",
      type: "array",
      description: "Pick 1–3 published articles. Size controls how many are shown.",
      of: [{ type: "reference", to: [{ type: "post" }] }],
      hidden: ({ parent }) =>
        promotionTypeOf(parent as PromotionParent) !== "related",
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as PromotionParent | undefined;
          if (promotionTypeOf(parent) !== "related") return true;

          const count = Array.isArray(value) ? value.length : 0;
          if (count < 1) return "Select at least one article.";
          if (count > 3) return "Select at most three articles.";

          return true;
        }),
    }),
    defineField({
      name: "buttonText_en",
      title: "Button text (English)",
      type: "string",
      hidden: ({ parent }) =>
        !["cta", "leadMagnet"].includes(
          promotionTypeOf(parent as PromotionParent),
        ),
    }),
    defineField({
      name: "buttonText_am",
      title: "Button text (Amharic)",
      type: "string",
      hidden: ({ parent }) =>
        !["cta", "leadMagnet"].includes(
          promotionTypeOf(parent as PromotionParent),
        ),
    }),
    defineField({
      name: "buttonLink",
      title: "Button / form link",
      type: "string",
      description:
        "Absolute URL or site-relative path (e.g. /en/contact). Required for Lead Magnet and whenever button text is set.",
      hidden: ({ parent }) =>
        !["cta", "leadMagnet"].includes(
          promotionTypeOf(parent as PromotionParent),
        ),
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as PromotionParent | undefined;
          const promotionType = promotionTypeOf(parent);
          const link = typeof value === "string" ? value.trim() : "";
          const hasButtonText = Boolean(
            parent?.buttonText_en || parent?.buttonText_am,
          );

          if (promotionType === "leadMagnet" && !link) {
            return "Add the form URL the lead magnet button opens.";
          }
          if (promotionType === "cta" && hasButtonText && !link) {
            return "Add a link when button text is set.";
          }
          if (link && !isSafeLink(link)) {
            return "Use an absolute URL or a path starting with /.";
          }

          return true;
        }),
    }),
    defineField({
      name: "campaignId",
      title: "Campaign ID",
      type: "string",
      description:
        "Optional. When set, the link is tagged with utm_source, utm_medium, utm_campaign and promo_id so clicks are attributable in GA4.",
      hidden: ({ parent }) =>
        promotionTypeOf(parent as PromotionParent) === "related",
    }),
  ],
  preview: {
    select: {
      promotionType: "promotionType",
      size: "size",
      heading: "heading_en",
      media: "image",
    },
    prepare(selection: Record<string, any>) {
      const labels: Record<string, string> = {
        image: "Image",
        cta: "CTA Card",
        related: "Related Articles",
        leadMagnet: "Lead Magnet",
      };
      const typeLabel = labels[selection.promotionType] ?? "Promotion";

      return {
        title: selection.heading || `${typeLabel} promotion`,
        subtitle: `${typeLabel} · ${selection.size ?? "medium"}`,
        media: selection.media,
      };
    },
  },
});
