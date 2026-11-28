// sanity/schemas/whyUsSection.ts
import { defineType, defineField } from "sanity";

// The homepage component (web/app/home/WhyUsSection.tsx) only knows these
// exact Tailwind gradients. Free text silently renders an unstyled card.
const GRADIENT_OPTIONS = [
  { title: "Blue → Indigo", value: "from-blue-500 to-indigo-700" },
  { title: "Green → Emerald", value: "from-green-500 to-emerald-700" },
  { title: "Orange → Red", value: "from-orange-500 to-red-700" },
  { title: "Purple → Pink", value: "from-purple-500 to-pink-700" },
  { title: "Teal → Cyan", value: "from-teal-500 to-cyan-700" },
  { title: "Yellow → Orange", value: "from-yellow-500 to-orange-700" },
];

// Grid spans used by the 4-column reasons grid.
const SPAN_OPTIONS = [
  { title: "1 column (default)", value: "col-span-1" },
  { title: "2 columns (wide)", value: "md:col-span-2 lg:col-span-2" },
  { title: "1 column, 2 rows (tall)", value: "col-span-1 row-span-2" },
];

const reasonFields = (lang: "EN" | "AM") => [
  {
    name: "emoji",
    type: "string",
    title: "Emoji / Icon",
    validation: (Rule: any) => Rule.required(),
  },
  {
    name: "title",
    type: "string",
    title: `Title (${lang})`,
    validation: (Rule: any) => Rule.required(),
  },
  {
    name: "description",
    type: "text",
    title: `Description (${lang})`,
    rows: 4,
    validation: (Rule: any) => Rule.required(),
  },
  {
    name: "gradient",
    type: "string",
    title: "Gradient",
    options: { list: GRADIENT_OPTIONS, layout: "dropdown" },
    validation: (Rule: any) =>
      Rule.required().custom((value: string | undefined) =>
        value && !GRADIENT_OPTIONS.some((option) => option.value === value)
          ? "Use one of the listed gradients."
          : true,
      ),
  },
  {
    name: "span",
    type: "string",
    title: "Grid Span",
    options: { list: SPAN_OPTIONS, layout: "dropdown" },
    initialValue: "col-span-1",
  },
];

const reasonPreview = {
  select: { title: "title", subtitle: "emoji" },
};

export default defineType({
  name: "whyUsSection",
  title: "Why Us Section",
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
      name: "sectionHeading_am",
      title: "Section Heading (Amharic)",
      type: "string",
      group: "am",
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
      name: "accentText_am",
      title: "Accent Text (Amharic)",
      type: "string",
      group: "am",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "reasons_en",
      title: "Reasons (English)",
      type: "array",
      group: "en",
      of: [{ type: "object", fields: reasonFields("EN"), preview: reasonPreview }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "reasons_am",
      title: "Reasons (Amharic)",
      type: "array",
      group: "am",
      of: [{ type: "object", fields: reasonFields("AM"), preview: reasonPreview }],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
});
