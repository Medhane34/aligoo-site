import { defineType, defineField } from "sanity";

const serviceItem = () => ({
  type: "object",
  name: "worksServiceItem",
  title: "Service Row",
  fields: [
    defineField({
      name: "title",
      title: "Service Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "One-line Tagline",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "points",
      title: "Bullet Points",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "ctaLabel",
      title: "Link Label",
      type: "string",
      initialValue: "Explore service",
    }),
    defineField({
      name: "href",
      title: "Link Path",
      description: 'Path after the language code, for example "services/web-design".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      initialValue: "web",
      options: {
        layout: "radio",
        list: [
          { title: "Web (monitor)", value: "web" },
          { title: "Ads (megaphone)", value: "ads" },
          { title: "SEO (search)", value: "seo" },
        ],
      },
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "tagline" },
  },
});

export default defineType({
  name: "worksServicesBridge",
  title: "Services Bridge Section (Works Page)",
  type: "document",
  fieldsets: [
    { name: "en", title: "English", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: "heading_en", title: "Section Heading (English)", type: "string", fieldset: "en", initialValue: "What We Can Do For You" }),
    defineField({ name: "accentText_en", title: "Accent Text (English)", type: "string", fieldset: "en", initialValue: "Pick your growth lane" }),
    defineField({ name: "services_en", title: "Services (English)", type: "array", fieldset: "en", of: [serviceItem()], validation: (Rule) => Rule.min(1) }),

    defineField({ name: "heading_am", title: "Section Heading (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "accentText_am", title: "Accent Text (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "services_am", title: "Services (Amharic)", type: "array", fieldset: "am", of: [serviceItem()] }),
  ],
  preview: {
    prepare() {
      return { title: "Services Bridge Section (Works Page)" };
    },
  },
});
