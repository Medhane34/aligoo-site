import { defineArrayMember, defineField, defineType } from "sanity";

const clean = (value: string | undefined) => {
  if (value && /[\u{0080}-\u{FFFF}]/u.test(value)) {
    return "Use standard ASCII characters (for example, straight quotes).";
  }
  return true;
};

const text = (name: string, title: string, rows?: number) =>
  defineField(
    rows
      ? { name, title, type: "text", rows }
      : { name, title, type: "string" },
  );

const imageWithAlt = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        validation: (rule) => rule.custom(clean),
      }),
    ],
  });

export const facebookAdCaseStudyLocale = defineType({
  name: "facebookAdCaseStudyLocale",
  title: "Facebook Ads Case Study content (one language)",
  type: "object",
  fields: [
    text("title", "Title"),
    text("clientName", "Client name"),
    text("excerpt", "Short summary", 3),
    text("industry", "Industry"),
    defineField({
      name: "services",
      title: "Services provided",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    text("duration", "Campaign duration"),
    defineField({
      name: "overview",
      title: "Overview section",
      type: "object",
      options: { collapsible: true, collapsed: false },
      fields: [
        text("title", "Heading"),
        text("description", "Body text", 5),
        imageWithAlt("image", "Overview image"),
      ],
    }),
    defineField({
      name: "challenge",
      title: "Challenge section",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [text("title", "Heading"), text("body", "Body text", 4)],
    }),
    defineField({
      name: "goal",
      title: "Goal section",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [text("title", "Heading"), text("body", "Body text", 4)],
    }),
    defineField({
      name: "strategy",
      title: "Strategy (what we ran)",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        text("heading", "Heading"),
        text("intro", "Intro text", 3),
        defineField({
          name: "blocks",
          title: "Strategy blocks",
          description: "Add 1 to 3 blocks. They alternate text and image.",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                text("heading", "Heading"),
                text("body", "Body text", 4),
                imageWithAlt("image", "Image"),
              ],
              preview: {
                select: { title: "heading", media: "image" },
              },
            }),
          ],
          validation: (rule) => rule.max(3),
        }),
      ],
    }),
    defineField({
      name: "creatives",
      title: "Ad creatives gallery",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        text("heading", "Heading"),
        text("description", "Description", 3),
        defineField({
          name: "images",
          title: "Ad creatives",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                imageWithAlt("image", "Image"),
                text("caption", "Caption"),
              ],
              preview: {
                select: { title: "caption", media: "image" },
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "results",
      title: "Results",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        text("heading", "Heading"),
        text("body", "Body text", 4),
        defineField({
          name: "stats",
          title: "Stats (up to 3)",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                text("value", "Value (for example, 3.4x)"),
                text("label", "Label"),
                text("description", "Short note"),
              ],
              preview: {
                select: { title: "value", subtitle: "label" },
              },
            }),
          ],
          validation: (rule) => rule.max(3),
        }),
      ],
    }),
    defineField({
      name: "testimonial",
      title: "Client testimonial (optional)",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        text("quote", "Quote", 3),
        text("authorName", "Author name"),
        text("authorPosition", "Author role"),
        defineField({ name: "rating", title: "Rating (1-5)", type: "number" }),
      ],
    }),
  ],
});

export const facebookAdCaseStudy = defineType({
  name: "facebookAdCaseStudy",
  title: "Facebook Ads Case Study",
  type: "document",
  groups: [
    { name: "shared", title: "Shared", default: true },
    { name: "en", title: "English" },
    { name: "am", title: "Amharic" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title (used in lists and browser tabs)",
      type: "string",
      group: "shared",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "shared",
      options: {
        source: "title",
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .replace(/[\u{0080}-\u{FFFF}]/gu, "")
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "")
            .slice(0, 96),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      group: "shared",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "order",
      title: "Order (for pagination)",
      type: "number",
      group: "shared",
      description: "Lower numbers appear earlier.",
    }),
    defineField({
      name: "template",
      title: "Page template",
      type: "string",
      group: "shared",
      initialValue: "facebook-ads",
      hidden: true,
      readOnly: true,
    }),
    defineField({
      name: "service",
      title: "Service",
      type: "reference",
      to: [{ type: "service" }],
      group: "shared",
    }),
    defineField({
      name: "mainImage",
      title: "Main image / featured image",
      type: "image",
      group: "shared",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          validation: (rule) => rule.custom(clean),
        }),
      ],
    }),
    defineField({
      name: "en",
      title: "English content",
      type: "facebookAdCaseStudyLocale",
      group: "en",
    }),
    defineField({
      name: "am",
      title: "Amharic content",
      type: "facebookAdCaseStudyLocale",
      group: "am",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "slug.current" },
  },
});
