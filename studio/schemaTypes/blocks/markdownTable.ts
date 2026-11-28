import { defineField, defineType } from "sanity";

type TableParent = {
  caption_en?: string;
};

const missingAmharic = (english?: string) =>
  Boolean(english) ? "Empty Amharic text — the English version will be shown." : true;

export default defineType({
  name: "markdownTable",
  title: "Table (Markdown)",
  type: "object",
  description:
    "A data table readers can scan and copy. Write it in Markdown; the card, header treatment and copy button are applied automatically.",
  fields: [
    defineField({
      name: "markdown",
      title: "Markdown Table",
      type: "text",
      rows: 8,
      description:
        "Paste or write a Markdown table. Example:\n\n| Channel | Spend | Leads |\n| --- | ---: | ---: |\n| Meta | $8,400 | 212 |\n| Google | $6,100 | 168 |\n\nKeep the header row and the --- separator row.",
      validation: (rule) => rule.required().error("Add the table in Markdown."),
    }),

    // ----- Caption ---------------------------------------------------------
    defineField({
      name: "caption_en",
      title: "Caption (English)",
      type: "string",
      description:
        "Optional. Shown above the table, e.g. “Q4 channel performance”. The copy button sits on the same line.",
    }),
    defineField({
      name: "caption_am",
      title: "Caption (Amharic)",
      type: "string",
      validation: (rule) =>
        rule
          .custom((value, context) =>
            value
              ? true
              : missingAmharic((context.parent as TableParent)?.caption_en),
          )
          .warning(),
    }),
    defineField({
      name: "source",
      title: "Source",
      type: "string",
      description:
        "Optional attribution shown under the caption, e.g. “Client dashboards, Oct–Dec 2026”.",
    }),

    // ----- Presentation ----------------------------------------------------
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      description:
        "Card wraps the table in a box. Inline drops the box so the table reads as part of the article — use it when the post already has card-style blocks.",
      options: {
        layout: "radio",
        list: [
          { title: "Card — boxed table", value: "card" },
          { title: "Inline — part of the article", value: "inline" },
        ],
      },
      initialValue: "card",
      validation: (rule) => rule.required().error("Choose a layout."),
    }),
    defineField({
      name: "highlightRow",
      title: "Highlight row",
      type: "number",
      description:
        "Optional. The data row to accent, counted from 1 and excluding the header — e.g. 4 for a totals row. Leave empty for no highlight.",
      validation: (rule) =>
        rule
          .integer()
          .min(1)
          .error("Use a whole number of 1 or more (the header is not counted)."),
    }),
  ],
  preview: {
    select: { caption: "caption_en", markdown: "markdown", layout: "layout" },
    prepare(selection: Record<string, any>) {
      const lines = String(selection.markdown ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
      const dataRows = Math.max(0, lines.length - 2);
      const columns = lines[0]
        ? lines[0].split("|").filter((cell) => cell.trim()).length
        : 0;

      return {
        title: selection.caption || "Markdown table",
        subtitle: [
          columns > 0 ? `${columns} columns` : null,
          `${dataRows} ${dataRows === 1 ? "row" : "rows"}`,
          selection.layout === "inline" ? "inline" : "card",
        ]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
});
