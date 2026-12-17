import { defineType, defineField } from "sanity";

export default defineType({
  name: "aboutClosingCta",
  title: "Closing CTA Section (About Page)",
  type: "document",
  fieldsets: [
    { name: "en", title: "English", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: "badge_en", title: "Badge Text (English)", type: "string", fieldset: "en", initialValue: "Let's talk" }),
    defineField({ name: "heading_en", title: "Heading (English)", type: "string", fieldset: "en", initialValue: "Ready to build a brand that moves people?" }),
    defineField({ name: "subheading_en", title: "Subheading (English)", type: "text", rows: 2, fieldset: "en", initialValue: "Tell us your goal. We will map the next step together — free." }),
    defineField({ name: "primaryButtonText_en", title: "Primary Button Text (English)", type: "string", fieldset: "en", initialValue: "Book a Free Strategy Call" }),
    defineField({ name: "secondaryButtonText_en", title: "Secondary Button Text (English)", type: "string", fieldset: "en", initialValue: "See our work" }),
    defineField({ name: "note_en", title: "Small Note (English)", type: "string", fieldset: "en", initialValue: "No pressure. No long sales pitch." }),

    defineField({ name: "badge_am", title: "Badge Text (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "heading_am", title: "Heading (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "subheading_am", title: "Subheading (Amharic)", type: "text", rows: 2, fieldset: "am" }),
    defineField({ name: "primaryButtonText_am", title: "Primary Button Text (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "secondaryButtonText_am", title: "Secondary Button Text (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "note_am", title: "Small Note (Amharic)", type: "string", fieldset: "am" }),

    // Shared links
    defineField({
      name: "primaryButtonUrl",
      title: "Primary Button Link",
      type: "string",
      initialValue: "/strategy-session",
      description: 'For example "/strategy-session".',
    }),
    defineField({
      name: "secondaryButtonUrl",
      title: "Secondary Button Link",
      type: "string",
      initialValue: "/works",
      description: 'For example "/works".',
    }),
  ],
  preview: {
    prepare() {
      return { title: "Closing CTA Section (About Page)" };
    },
  },
});
