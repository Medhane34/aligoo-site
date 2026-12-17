import { defineType, defineField } from "sanity";

const milestone = () => ({
  type: "object",
  name: "aboutJourneyMilestone",
  title: "Milestone",
  fields: [
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "year" },
  },
});

export default defineType({
  name: "aboutJourneySection",
  title: "About - Journey Section",
  type: "document",
  fieldsets: [
    { name: "en", title: "English", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({
      name: "heading_en",
      title: "Section Heading (English)",
      type: "string",
      fieldset: "en",
      initialValue: "Our Journey So Far",
    }),
    defineField({
      name: "accentText_en",
      title: "Accent Text (English)",
      type: "string",
      fieldset: "en",
      initialValue: "From one idea to a growing team",
    }),
    defineField({
      name: "milestones_en",
      title: "Milestones (English)",
      type: "array",
      fieldset: "en",
      of: [milestone()],
      validation: (Rule) => Rule.min(1),
    }),

    defineField({
      name: "heading_am",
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
      name: "milestones_am",
      title: "Milestones (Amharic)",
      type: "array",
      fieldset: "am",
      of: [milestone()],
    }),
  ],
  preview: {
    prepare() {
      return { title: "About - Journey Section" };
    },
  },
});
