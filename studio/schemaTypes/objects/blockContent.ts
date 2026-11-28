// schemas/blockContent.ts
import { defineType, defineArrayMember } from "sanity";
import markdownTable from "../blocks/markdownTable";
import promotionBlock from "../blocks/promotionBlock";
import checklistBlock from "../blocks/checklistBlock";
import youtubeVideo from "../blocks/youtubeVideo";
import { BodyInput } from "../../components/pte/BodyInput";

const blockContent = defineType({
  title: "Block Content",
  name: "blockContent",
  type: "array",
  // Adds the outline / reusable-block panel beside every body field.
  // The input only ever receives Portable Text props at runtime; the schema
  // typing for array inputs is narrower than that.
  components: { input: BodyInput as any },
  of: [
    defineArrayMember({
      type: "block",
      // Explicit so the style menu always offers body text next to the
      // headings and the quote, with readable labels.
      styles: [
        { title: "Normal text", value: "normal" },
        { title: "Heading 1", value: "h1" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Heading 5", value: "h5" },
        { title: "Heading 6", value: "h6" },
        { title: "Quote", value: "blockquote" },
      ],
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative text",
          description: "Important for SEO and accessibility.",
        },
        {
          name: "caption",
          type: "string",
          title: "Caption",
          description: "Optional image caption.",
        },
      ],
    }),
   defineArrayMember({ type: "markdownTable" }), 
    defineArrayMember({
      type: "tip",
    }),
 defineArrayMember({ type: "youtubeVideo" }), // <-- Add this line
    defineArrayMember({ type: "promotionBlock" }),
    defineArrayMember({ type: "checklistBlock" }),

    // ...other custom blocks
  ],
});

export default blockContent;
