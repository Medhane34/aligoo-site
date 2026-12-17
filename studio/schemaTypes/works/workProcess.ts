import { defineType, defineField } from "sanity";

const stepItem = () => ({
  type: "object",
  name: "worksProcessStep",
  title: "Step",
  fields: [
    defineField({
      name: "title",
      title: "Step Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "description" },
  },
});

export default defineType({
  name: "worksProcessSection",
  title: "Process Section (Works Page)",
  type: "document",
  fieldsets: [
    { name: "en", title: "English", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: "heading_en", title: "Section Heading (English)", type: "string", fieldset: "en", initialValue: "How We Work Together" }),
    defineField({ name: "accentText_en", title: "Accent Text (English)", type: "string", fieldset: "en", initialValue: "Four steps. Zero guesswork." }),
    defineField({ name: "steps_en", title: "Steps (English)", type: "array", fieldset: "en", of: [stepItem()], validation: (Rule) => Rule.min(1) }),

    defineField({ name: "heading_am", title: "Section Heading (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "accentText_am", title: "Accent Text (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "steps_am", title: "Steps (Amharic)", type: "array", fieldset: "am", of: [stepItem()] }),
  ],
  preview: {
    prepare() {
      return { title: "Process Section (Works Page)" };
    },
  },
});
