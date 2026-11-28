// sanity/schemas/processSection.ts
import { defineType, defineField } from "sanity";

const stepFields = (lang: "EN" | "AM") => [
  {
    name: "icon",
    type: "string",
    title: "Icon",
    description: "Emoji or icon shown in the step marker, e.g. 🎯",
    validation: (Rule: any) => Rule.required(),
  },
  {
    name: "heading",
    type: "string",
    title: `Step Heading (${lang})`,
    validation: (Rule: any) => Rule.required(),
  },
  {
    name: "description",
    type: "text",
    title: `Step Description (${lang})`,
    rows: 4,
    validation: (Rule: any) => Rule.required(),
  },
];

const stepPreview = {
  select: { title: "heading", subtitle: "icon" },
};

export default defineType({
  name: "processSection",
  title: "Process Section",
  type: "document",
  groups: [
    { name: "en", title: "English", default: true },
    { name: "am", title: "Amharic" },
  ],
  fields: [
    defineField({
      name: "sectionHeading_en",
      title: "Section Heading (English)",
      type: "string",
      group: "en",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accentText_en",
      title: "Accent Text (English)",
      type: "string",
      group: "en",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "steps_en",
      title: "Process Steps (English)",
      type: "array",
      group: "en",
      of: [{ type: "object", fields: stepFields("EN"), preview: stepPreview }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "sectionHeading_am",
      title: "Section Heading (Amharic)",
      type: "string",
      group: "am",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accentText_am",
      title: "Accent Text (Amharic)",
      type: "string",
      group: "am",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "steps_am",
      title: "Process Steps (Amharic)",
      type: "array",
      group: "am",
      of: [{ type: "object", fields: stepFields("AM"), preview: stepPreview }],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
});
