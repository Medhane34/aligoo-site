import { defineArrayMember, defineField, defineType } from "sanity";

/* ---------- small field helpers ---------- */

const text = (name: string, title: string) =>
  defineField({ name, title, type: "string" });

const paragraph = (name: string, title: string) =>
  defineField({ name, title, type: "text", rows: 3 });

const number = (name: string, title: string) =>
  defineField({ name, title, type: "number" });

const textList = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [defineArrayMember({ type: "string" })],
  });

const objectList = (name: string, title: string, fields: any[]) =>
  defineField({
    name,
    title,
    type: "array",
    of: [defineArrayMember({ type: "object", fields })],
  });

const object = (name: string, title: string, fields: any[]) =>
  defineField({
    name,
    title,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields,
  });

/* ---------- one language block ---------- */

export const webCareLocale = defineType({
  name: "webCareLocale",
  title: "Web Care content (one language)",
  type: "object",
  fields: [
    object("metadata", "Metadata (SEO)", [
      text("title", "Browser title"),
      paragraph("description", "Meta description"),
    ]),

    object("hero", "Hero", [
      text("eyebrow", "Eyebrow"),
      text("title", "Headline, first part"),
      text("titleAccent", "Headline, accent part"),
      paragraph("description", "Intro text"),
      text("primaryCta", "Primary button"),
      text("secondaryCta", "Secondary button"),
      text("note", "Small note under buttons"),
      text("cardTitle", "Health card title"),
      text("cardStatus", "Health card status"),
      objectList("cardRows", "Health card rows", [
        text("label", "Label"),
        text("value", "Value"),
      ]),
    ]),

    objectList("trust", "Trust strip", [
      text("value", "Value"),
      text("label", "Label"),
    ]),

    object("problem", "Problem section", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      objectList("cards", "Cards", [
        text("title", "Title"),
        paragraph("body", "Body"),
      ]),
      paragraph("closing", "Closing line"),
    ]),

    object("pillars", "Care pillars", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      objectList("items", "Pillars", [
        text("title", "Title"),
        paragraph("body", "Body"),
        textList("points", "Points"),
      ]),
    ]),

    object("pricing", "Pricing", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      text("monthlyLabel", "Monthly label"),
      text("annualLabel", "Annual label"),
      text("annualNote", "Annual note"),
      text("billingNote", "Billing note"),
      text("draftLabel", "Draft badge label"),
      paragraph("draftNote", "Draft price note"),
      text("onboardingNote", "Onboarding note"),
      text("perDayPrefix", "Per-day prefix"),
      text("cta", "Plan button"),
      text("featuredLabel", "Featured badge label"),
      text("compareHeading", "Comparison heading"),
      paragraph("compareNote", "Comparison note"),
      textList("columnTitles", "Plan column titles (3)"),
      objectList("plans", "Plans (3)", [
        text("key", "Key (essential / professional / premium)"),
        text("name", "Name"),
        text("subtitle", "Subtitle"),
        text("promise", "Promise line"),
        text("bestFor", "Best for"),
        number("monthly", "Monthly price (ETB)"),
        number("annual", "Annual price (ETB)"),
        text("perDay", "Per-day line"),
        textList("features", "Features"),
        defineField({ name: "featured", title: "Featured plan", type: "boolean" }),
      ]),
      objectList("comparison", "Comparison table", [
        text("group", "Group name"),
        objectList("rows", "Rows", [
          text("label", "Label"),
          textList("values", "Values (3, one per plan)"),
        ]),
      ]),
    ]),

    object("rules", "Clear rules", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      objectList("items", "Rules", [
        text("title", "Title"),
        paragraph("body", "Body"),
      ]),
    ]),

    object("addons", "Add-ons", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      objectList("items", "Add-ons", [
        text("title", "Title"),
        text("price", "Price"),
      ]),
      text("note", "Note"),
    ]),

    object("onboarding", "First 30 days", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      objectList("steps", "Steps", [
        text("day", "Day"),
        text("title", "Title"),
        paragraph("body", "Body"),
      ]),
    ]),

    object("threeAm", "3 AM test", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      objectList("steps", "Steps", [
        text("time", "Time"),
        text("title", "Title"),
        paragraph("body", "Body"),
      ]),
      paragraph("punchline", "Punchline"),
    ]),

    object("healthCheck", "Site health check", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      text("progressLabel", "Progress label"),
      text("resultLabel", "Result label"),
      text("resultCta", "Result button"),
      text("restart", "Restart label"),
      paragraph("disclaimer", "Disclaimer"),
      objectList("questions", "Questions", [
        text("question", "Question"),
        objectList("options", "Options", [
          text("label", "Label"),
          number("score", "Score"),
        ]),
      ]),
      objectList("bands", "Score bands (3)", [
        text("title", "Title"),
        text("range", "Range"),
        paragraph("body", "Body"),
        text("plan", "Recommended plan"),
      ]),
    ]),

    object("fit", "Who it fits", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      text("forTitle", "Good-fit title"),
      text("notForTitle", "Not-fit title"),
      textList("forItems", "Good-fit items"),
      textList("notForItems", "Not-fit items"),
      paragraph("closing", "Closing line"),
    ]),

    object("compare", "DIY vs Care", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      text("youTitle", "You column title"),
      text("usTitle", "Aligoo column title"),
      objectList("rows", "Rows", [
        text("task", "Task"),
        text("you", "You"),
        text("us", "Aligoo Care"),
      ]),
    ]),

    object("team", "Team", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      objectList("members", "Members", [
        text("role", "Role"),
        paragraph("note", "Note"),
      ]),
      text("line", "Team line"),
      text("placeholder", "Placeholder note"),
    ]),

    object("guarantee", "Guarantee", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      textList("items", "Guarantee items"),
    ]),

    object("faq", "FAQ", [
      text("eyebrow", "Eyebrow"),
      text("heading", "Heading"),
      paragraph("intro", "Intro text"),
      text("cta", "Button"),
      objectList("items", "Questions", [
        text("question", "Question"),
        paragraph("answer", "Answer"),
      ]),
    ]),

    object("finalCta", "Final call to action", [
      text("heading", "Heading"),
      paragraph("body", "Body"),
      text("primary", "Primary button"),
      text("secondary", "Secondary button"),
      text("note", "Note"),
    ]),
  ],
});

/* ---------- page document ---------- */

export const webCarePage = defineType({
  name: "webCarePage",
  title: "Web Care Page",
  type: "document",
  groups: [
    { name: "en", title: "English", default: true },
    { name: "am", title: "Amharic" },
  ],
  fields: [
    defineField({
      name: "en",
      title: "English content",
      type: "webCareLocale",
      group: "en",
    }),
    defineField({
      name: "am",
      title: "Amharic content",
      type: "webCareLocale",
      group: "am",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Web Care Page" }),
  },
});
