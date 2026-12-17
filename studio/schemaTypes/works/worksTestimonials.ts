import { defineType, defineField } from "sanity";

// A reusable shape for one testimonial item. Called twice to keep separate EN/AM copies.
const testimonialItem = () => ({
  type: "object",
  name: "worksTestimonial",
  title: "Testimonial",
  fields: [
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(10).max(500),
    }),
    defineField({
      name: "authorName",
      title: "Client Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "authorRole",
      title: "Role / Company",
      type: "string",
      description: 'For example: "Founder, Kassina Sweets".',
    }),
    defineField({
      name: "rating",
      title: "Star Rating (1-5)",
      type: "number",
      initialValue: 5,
      validation: (Rule) => Rule.min(1).max(5).integer(),
    }),
    defineField({
      name: "image",
      title: "Photo (optional)",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
  ],
  preview: {
    select: { title: "authorName", subtitle: "authorRole", media: "image" },
  },
});

export default defineType({
  name: "worksTestimonials",
  title: "Client Voices Section (Works Page)",
  type: "document",
  fieldsets: [
    { name: "en", title: "English", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    // English
    defineField({
      name: "sectionHeading_en",
      title: "Section Heading (English)",
      type: "string",
      fieldset: "en",
      initialValue: "Client Voices",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accentText_en",
      title: "Accent Text (English)",
      type: "string",
      fieldset: "en",
      initialValue: "Words from the people we work with",
    }),
    defineField({
      name: "testimonials_en",
      title: "Testimonials (English)",
      type: "array",
      fieldset: "en",
      of: [testimonialItem()],
      validation: (Rule) => Rule.min(1),
    }),
    // Amharic
    defineField({
      name: "sectionHeading_am",
      title: "Section Heading (Amharic)",
      type: "string",
      fieldset: "am",
    }),
    defineField({
      name: "accentText_am",
      title: "Accent Text (Amharic)",
      type: "string",
      fieldset: "am",
    }),
    defineField({
      name: "testimonials_am",
      title: "Testimonials (Amharic)",
      type: "array",
      fieldset: "am",
      of: [testimonialItem()],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Client Voices Section (Works Page)",
      };
    },
  },
});
