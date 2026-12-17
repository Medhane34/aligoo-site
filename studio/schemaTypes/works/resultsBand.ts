import { defineType, defineField } from "sanity";

// The four numbers come from Sanity data counts. This schema controls the text labels.
export default defineType({
  name: "worksResultsBand",
  title: "Results Band (Works Page)",
  type: "document",
  fieldsets: [
    { name: "en", title: "English", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: "eyebrow_en", title: "Eyebrow Text (English)", type: "string", fieldset: "en", initialValue: "Proof, not promises" }),
    defineField({ name: "heading_en", title: "Heading (English)", type: "string", fieldset: "en", initialValue: "Real numbers from real projects." }),
    defineField({ name: "labelProjects_en", title: "Label: Projects (English)", type: "string", fieldset: "en", initialValue: "Projects delivered" }),
    defineField({ name: "labelIndustries_en", title: "Label: Industries (English)", type: "string", fieldset: "en", initialValue: "Industries served" }),
    defineField({ name: "labelWeb_en", title: "Label: Websites (English)", type: "string", fieldset: "en", initialValue: "Websites launched" }),
    defineField({ name: "labelCampaigns_en", title: "Label: Campaigns (English)", type: "string", fieldset: "en", initialValue: "Campaigns run" }),

    defineField({ name: "eyebrow_am", title: "Eyebrow Text (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "heading_am", title: "Heading (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "labelProjects_am", title: "Label: Projects (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "labelIndustries_am", title: "Label: Industries (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "labelWeb_am", title: "Label: Websites (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "labelCampaigns_am", title: "Label: Campaigns (Amharic)", type: "string", fieldset: "am" }),
  ],
  preview: {
    prepare() {
      return { title: "Results Band (Works Page)" };
    },
  },
});
