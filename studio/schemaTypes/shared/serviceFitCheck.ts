import { defineType, defineField } from "sanity";

export default defineType({
  name: "serviceFitCheck",
  title: "Service Fit Check Section",
  type: "document",
  fieldsets: [
    { name: "en", title: "English", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Section Name (for code reference)",
      type: "string",
      validation: (Rule) => Rule.required(),
      description: "e.g., serviceFitCheck-TikTok",
    }),
    defineField({
      name: "page",
      title: "Page",
      description: "Select the service page this section belongs to.",
      type: "string",
      options: {
        list: [
          { title: "Facebook Ads", value: "facebook-ads" },
          { title: "Web Design", value: "web-design" },
          { title: "Digital Marketing", value: "digital-marketing" },
          { title: "Seo", value: "seo" },
          { title: "Content Writing", value: "content-writing" },
          { title: "Graphic Design", value: "graphic-design" },
          { title: "TikTok Ads", value: "tiktok-ads" },
          { title: "Funnel Mapping", value: "funnel-mapping" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    // English fields
    defineField({
      name: "heading_en",
      title: "Heading (English)",
      type: "string",
      fieldset: "en",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accent_en",
      title: "Accent Text (English)",
      type: "string",
      fieldset: "en",
    }),
    defineField({
      name: "forYou_en",
      title: "Great Fit Points (English)",
      type: "array",
      of: [{ type: "string" }],
      fieldset: "en",
    }),
    defineField({
      name: "notForYou_en",
      title: "Not For You Points (English)",
      type: "array",
      of: [{ type: "string" }],
      fieldset: "en",
    }),
    // Amharic fields
    defineField({
      name: "heading_am",
      title: "Heading (Amharic)",
      type: "string",
      fieldset: "am",
    }),
    defineField({
      name: "accent_am",
      title: "Accent Text (Amharic)",
      type: "string",
      fieldset: "am",
    }),
    defineField({
      name: "forYou_am",
      title: "Great Fit Points (Amharic)",
      type: "array",
      of: [{ type: "string" }],
      fieldset: "am",
    }),
    defineField({
      name: "notForYou_am",
      title: "Not For You Points (Amharic)",
      type: "array",
      of: [{ type: "string" }],
      fieldset: "am",
    }),
  ],
});
