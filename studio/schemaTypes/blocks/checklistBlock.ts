import { defineArrayMember, defineField, defineType } from "sanity";

const MIN_ITEMS = 1;
const MAX_ITEMS = 30;
const GROUP_HINT_THRESHOLD = 8;

type ChecklistParent = {
  heading_en?: string;
  description_en?: string;
  completionMessage_en?: string;
  items?: { text_en?: string; group_en?: string }[];
};

const missingAmharic = (english?: string) =>
  Boolean(english) ? "Empty Amharic text — the English version will be shown." : true;

export default defineType({
  name: "checklistBlock",
  title: "Interactive Checklist",
  type: "object",
  description:
    "A checklist readers can tick off inside the article. Progress lives in the reader's browser only and is never stored in Sanity.",
  fields: [
    defineField({
      name: "heading_en",
      title: "Heading (English)",
      type: "string",
      validation: (rule) =>
        rule.required().error("Add a heading for the checklist."),
    }),
    defineField({
      name: "heading_am",
      title: "Heading (Amharic)",
      type: "string",
      validation: (rule) =>
        rule
          .custom((value, context) =>
            value ? true : missingAmharic((context.parent as ChecklistParent)?.heading_en),
          )
          .warning(),
    }),
    defineField({
      name: "description_en",
      title: "Description (English)",
      type: "text",
      rows: 3,
      description:
        "Optional. Plain text; line breaks are preserved. Keep it to one or two sentences.",
    }),
    defineField({
      name: "description_am",
      title: "Description (Amharic)",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule
          .custom((value, context) =>
            value
              ? true
              : missingAmharic((context.parent as ChecklistParent)?.description_en),
          )
          .warning(),
    }),

    // ----- Layout ----------------------------------------------------------
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      description:
        "Card draws a highlighted box. Inline drops the box and background so the checklist reads as part of the article — use it when the same post already has card-style blocks.",
      options: {
        layout: "radio",
        list: [
          { title: "Card — highlighted box", value: "card" },
          { title: "Inline — part of the article", value: "inline" },
        ],
      },
      initialValue: "card",
      validation: (rule) => rule.required().error("Choose a layout."),
    }),

    // ----- Items -----------------------------------------------------------
    defineField({
      name: "items",
      title: "Checklist items",
      type: "array",
      description: `Between ${MIN_ITEMS} and ${MAX_ITEMS} items, in reading order. Long checklists should be split into sections: give consecutive items the same section name and they are rendered under one numbered heading.`,
      of: [
        defineArrayMember({
          name: "checklistItem",
          title: "Checklist item",
          type: "object",
          fields: [
            defineField({
              name: "text_en",
              title: "Text (English)",
              type: "string",
              validation: (rule) =>
                rule.required().error("Add the item text."),
            }),
            defineField({
              name: "text_am",
              title: "Text (Amharic)",
              type: "string",
              validation: (rule) =>
                rule
                  .custom((value, context) => {
                    const parent = context.parent as
                      | { text_en?: string }
                      | undefined;

                    return value ? true : missingAmharic(parent?.text_en);
                  })
                  .warning(),
            }),
            defineField({
              name: "detail_en",
              title: "Hint (English)",
              type: "string",
              description:
                "Optional supporting line under the item — a short “why this matters”.",
            }),
            defineField({
              name: "detail_am",
              title: "Hint (Amharic)",
              type: "string",
            }),
            defineField({
              name: "group_en",
              title: "Section (English)",
              type: "string",
              description:
                "Optional. Items with the same section name, placed next to each other, are shown together under one heading. Leave empty for an ungrouped list.",
            }),
            defineField({
              name: "group_am",
              title: "Section (Amharic)",
              type: "string",
              validation: (rule) =>
                rule
                  .custom((value, context) => {
                    const parent = context.parent as
                      | { group_en?: string }
                      | undefined;

                    return value ? true : missingAmharic(parent?.group_en);
                  })
                  .warning(),
            }),
          ],
          preview: {
            select: {
              title: "text_en",
              subtitle: "detail_en",
              group: "group_en",
            },
            prepare(selection: Record<string, any>) {
              return {
                title: selection.title || "Untitled item",
                subtitle: [selection.group, selection.subtitle]
                  .filter(Boolean)
                  .join(" · "),
              };
            },
          },
        }),
      ],
      validation: (rule) => [
        rule
          .custom((value) => {
            const items = Array.isArray(value)
              ? (value as NonNullable<ChecklistParent["items"]>)
              : [];

            if (items.length < MIN_ITEMS) {
              return "Add at least one checklist item.";
            }
            if (items.length > MAX_ITEMS) {
              return `Keep checklists to ${MAX_ITEMS} items or fewer so the block stays readable.`;
            }

            const blankIndex = items.findIndex(
              (item) => !item?.text_en || !item.text_en.trim(),
            );
            if (blankIndex !== -1) {
              return `Item ${blankIndex + 1} needs English text.`;
            }

            return true;
          })
          .error(),
        rule
          .custom((value) => {
            const items = Array.isArray(value)
              ? (value as NonNullable<ChecklistParent["items"]>)
              : [];

            if (items.length <= GROUP_HINT_THRESHOLD) return true;

            const grouped = items.some((item) =>
              Boolean(item?.group_en?.trim()),
            );

            return grouped
              ? true
              : `This checklist has ${items.length} items. Add a section name to consecutive items so readers can scan it.`;
          })
          .warning(),
      ],
    }),

    // ----- Completion ------------------------------------------------------
    defineField({
      name: "completionMessage_en",
      title: "Completion message (English)",
      type: "string",
      description:
        "Shown when every item is ticked. Use it to point at a next step, e.g. “All set — book a strategy call.”",
    }),
    defineField({
      name: "completionMessage_am",
      title: "Completion message (Amharic)",
      type: "string",
      validation: (rule) =>
        rule
          .custom((value, context) =>
            value
              ? true
              : missingAmharic(
                  (context.parent as ChecklistParent)?.completionMessage_en,
                ),
          )
          .warning(),
    }),

    // ----- Analytics -------------------------------------------------------
    defineField({
      name: "checklistId",
      title: "Checklist ID",
      type: "string",
      description:
        "Optional stable ID used in analytics (e.g. facebook-ads-launch). Defaults to the block key. Lowercase letters, numbers and dashes.",
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true;

          return /^[a-z0-9][a-z0-9-]*$/i.test(value)
            ? true
            : "Use letters, numbers and dashes only.";
        }),
    }),
  ],
  preview: {
    select: { heading: "heading_en", items: "items", layout: "layout" },
    prepare(selection: Record<string, any>) {
      const count = Array.isArray(selection.items)
        ? selection.items.length
        : 0;
      const grouped = Array.isArray(selection.items)
        ? selection.items.some((item: any) => Boolean(item?.group_en?.trim()))
        : false;

      return {
        title: selection.heading || "Interactive checklist",
        subtitle: [
          `${count} ${count === 1 ? "item" : "items"}`,
          grouped ? "sections" : null,
          selection.layout === "inline" ? "inline" : "card",
        ]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
});
