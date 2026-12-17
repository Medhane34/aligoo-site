import { defineType, defineField } from "sanity";

const stepTypes = [
  { title: "Short Text", value: "text" },
  { title: "Long Text", value: "textarea" },
  { title: "Email", value: "email" },
  { title: "Phone", value: "phone" },
  { title: "Radio Options", value: "radio" },
  { title: "Select Options", value: "select" },
];

export default defineType({
  name: "strategySession",
  title: "Strategy Session Page",
  type: "document",
  fieldsets: [
    { name: "en", title: "English Copy", options: { collapsible: true, collapsed: false } },
    { name: "am", title: "Amharic Copy", options: { collapsible: true, collapsed: true } },
    { name: "form", title: "Form Labels (English / Amharic)", options: { collapsible: true, collapsed: true } },
    { name: "exit", title: "Exit Intent (English / Amharic)", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: "badge_en", title: "Badge (English)", type: "string", fieldset: "en", initialValue: "Free Strategy Session" }),
    defineField({ name: "badge_am", title: "Badge (Amharic)", type: "string", fieldset: "am", initialValue: "ነጻ የስትራቴጂ ክፍለ ጊዜ" }),
    defineField({ name: "heading_en", title: "Heading (English)", type: "string", fieldset: "en", validation: (Rule) => Rule.required() }),
    defineField({ name: "heading_am", title: "Heading (Amharic)", type: "string", fieldset: "am" }),
    defineField({ name: "subheading_en", title: "Subheading (English)", type: "text", rows: 3, fieldset: "en" }),
    defineField({ name: "subheading_am", title: "Subheading (Amharic)", type: "text", rows: 3, fieldset: "am" }),
    defineField({ name: "timeEstimate_en", title: "Time Estimate (English)", type: "string", fieldset: "en", description: "e.g., About 2 minutes" }),
    defineField({ name: "timeEstimate_am", title: "Time Estimate (Amharic)", type: "string", fieldset: "am" }),
    defineField({
      name: "benefits_en",
      title: "What You Get (English)",
      type: "array",
      fieldset: "en",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Description", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "benefits_am",
      title: "What You Get (Amharic)",
      type: "array",
      fieldset: "am",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Description", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "trust_en",
      title: "Trust Points (English)",
      type: "array",
      fieldset: "en",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "trust_am",
      title: "Trust Points (Amharic)",
      type: "array",
      fieldset: "am",
      of: [{ type: "string" }],
    }),

    // Form labels
    defineField({ name: "next_en", title: "Next Button (English)", type: "string", fieldset: "form", initialValue: "Continue" }),
    defineField({ name: "next_am", title: "Next Button (Amharic)", type: "string", fieldset: "form", initialValue: "ቀጥል" }),
    defineField({ name: "back_en", title: "Back Button (English)", type: "string", fieldset: "form", initialValue: "Back" }),
    defineField({ name: "back_am", title: "Back Button (Amharic)", type: "string", fieldset: "form", initialValue: "ተመለስ" }),
    defineField({ name: "skip_en", title: "Skip Button (English)", type: "string", fieldset: "form", initialValue: "Skip" }),
    defineField({ name: "skip_am", title: "Skip Button (Amharic)", type: "string", fieldset: "form", initialValue: "ዝለል" }),
    defineField({ name: "review_en", title: "Review Button (English)", type: "string", fieldset: "form", initialValue: "Review answers" }),
    defineField({ name: "review_am", title: "Review Button (Amharic)", type: "string", fieldset: "form", initialValue: "መልሶችን ይመልከቱ" }),
    defineField({ name: "submit_en", title: "Submit Button (English)", type: "string", fieldset: "form", initialValue: "Submit 🚀" }),
    defineField({ name: "submit_am", title: "Submit Button (Amharic)", type: "string", fieldset: "form", initialValue: "ላክ 🚀" }),
    defineField({ name: "submitting_en", title: "Submitting Text (English)", type: "string", fieldset: "form", initialValue: "Sending..." }),
    defineField({ name: "submitting_am", title: "Submitting Text (Amharic)", type: "string", fieldset: "form", initialValue: "በመላክ ላይ..." }),
    defineField({ name: "requiredError_en", title: "Required Error (English)", type: "string", fieldset: "form", initialValue: "This field is required." }),
    defineField({ name: "requiredError_am", title: "Required Error (Amharic)", type: "string", fieldset: "form", initialValue: "ይህ መስክ ያስፈልጋል።" }),
    defineField({ name: "invalidEmail_en", title: "Invalid Email Error (English)", type: "string", fieldset: "form", initialValue: "Please enter a valid email address." }),
    defineField({ name: "invalidEmail_am", title: "Invalid Email Error (Amharic)", type: "string", fieldset: "form", initialValue: "ትክክለኛ ኢሜይል ያስገቡ።" }),
    defineField({ name: "invalidPhone_en", title: "Invalid Phone Error (English)", type: "string", fieldset: "form", initialValue: "Please enter a valid phone number." }),
    defineField({ name: "invalidPhone_am", title: "Invalid Phone Error (Amharic)", type: "string", fieldset: "form", initialValue: "ትክክለኛ የስልክ ቁጥር ያስገቡ።" }),
    defineField({ name: "reviewTitle_en", title: "Review Title (English)", type: "string", fieldset: "form", initialValue: "Almost done! Review your answers." }),
    defineField({ name: "reviewTitle_am", title: "Review Title (Amharic)", type: "string", fieldset: "form", initialValue: "ሊጨርሱ ቀርቷል! መልሶችዎን ይመልከቱ።" }),
    defineField({ name: "reviewSubtitle_en", title: "Review Subtitle (English)", type: "string", fieldset: "form", initialValue: "Check your answers and edit anything before you send." }),
    defineField({ name: "reviewSubtitle_am", title: "Review Subtitle (Amharic)", type: "string", fieldset: "form", initialValue: "ከመላክ በፊት መልሶችዎን ያረጋግጡ።" }),
    defineField({ name: "edit_en", title: "Edit Button (English)", type: "string", fieldset: "form", initialValue: "Edit" }),
    defineField({ name: "edit_am", title: "Edit Button (Amharic)", type: "string", fieldset: "form", initialValue: "አስተካክል" }),
    defineField({ name: "emptyAnswer_en", title: "Empty Answer (English)", type: "string", fieldset: "form", initialValue: "Not answered" }),
    defineField({ name: "emptyAnswer_am", title: "Empty Answer (Amharic)", type: "string", fieldset: "form", initialValue: "አልተመለሰም" }),
    defineField({ name: "stepOf_en", title: "Step Counter (English)", type: "string", fieldset: "form", initialValue: "Step {current} of {total}" }),
    defineField({ name: "stepOf_am", title: "Step Counter (Amharic)", type: "string", fieldset: "form", initialValue: "ደረጃ {current} ከ{total}" }),
    defineField({ name: "savedNotice_en", title: "Saved Notice (English)", type: "string", fieldset: "form", initialValue: "Your progress is saved on this device." }),
    defineField({ name: "savedNotice_am", title: "Saved Notice (Amharic)", type: "string", fieldset: "form", initialValue: "ሂደትዎ በዚህ መሳሪያ ላይ ተቀምጧል።" }),
    defineField({ name: "startOver_en", title: "Start Over Button (English)", type: "string", fieldset: "form", initialValue: "Start over" }),
    defineField({ name: "startOver_am", title: "Start Over Button (Amharic)", type: "string", fieldset: "form", initialValue: "ከመጀመሪያ ጀምር" }),
    defineField({ name: "successTitle_en", title: "Success Title (English)", type: "string", fieldset: "form", initialValue: "You're all set!" }),
    defineField({ name: "successTitle_am", title: "Success Title (Amharic)", type: "string", fieldset: "form", initialValue: "ተጠናቀቀ!" }),
    defineField({ name: "successText_en", title: "Success Text (English)", type: "text", rows: 3, fieldset: "form", initialValue: "We've received your info and will be in touch within 5–15 minutes." }),
    defineField({ name: "successText_am", title: "Success Text (Amharic)", type: "text", rows: 3, fieldset: "form", initialValue: "መረጃዎን ተቀብለናል። በ5–15 ደቂቃ ውስጥ እናገኝዎታለን።" }),
    defineField({ name: "privacyNote_en", title: "Privacy Note (English)", type: "string", fieldset: "form", initialValue: "Your answers stay private. We use them only to prepare your session." }),
    defineField({ name: "privacyNote_am", title: "Privacy Note (Amharic)", type: "string", fieldset: "form", initialValue: "መልሶችዎ በምስጢር ይቀመጣሉ። ክፍለ ጊዜዎን ለማዘጋጀት ብቻ እንጠቀማቸዋለን።" }),

    // Exit intent
    defineField({ name: "exitTitle_en", title: "Exit Title (English)", type: "string", fieldset: "exit", initialValue: "Wait — you're almost done, {name}!" }),
    defineField({ name: "exitTitle_am", title: "Exit Title (Amharic)", type: "string", fieldset: "exit", initialValue: "ቆይ — ሊጨርሱ ቀርቷል {name}!" }),
    defineField({ name: "exitText_en", title: "Exit Text (English)", type: "text", rows: 3, fieldset: "exit", initialValue: "You're {progress}% done. Your answers are saved, so you can pick up where you stopped." }),
    defineField({ name: "exitText_am", title: "Exit Text (Amharic)", type: "text", rows: 3, fieldset: "exit", initialValue: "{progress}% ተጠናቅቋል። መልሶችዎ ተቀምጠዋል፤ ከቆሙበት መቀጠል ይችላሉ።" }),
    defineField({ name: "exitStay_en", title: "Stay Button (English)", type: "string", fieldset: "exit", initialValue: "Continue my session" }),
    defineField({ name: "exitStay_am", title: "Stay Button (Amharic)", type: "string", fieldset: "exit", initialValue: "ክፍለ ጊዜዬን ቀጥል" }),
    defineField({ name: "exitSave_en", title: "Save & Finish Later Button (English)", type: "string", fieldset: "exit", initialValue: "Save & finish on WhatsApp" }),
    defineField({ name: "exitSave_am", title: "Save & Finish Later Button (Amharic)", type: "string", fieldset: "exit", initialValue: "በዋትስአፕ ቀጥል" }),
    defineField({ name: "exitLeave_en", title: "Leave Anyway Link (English)", type: "string", fieldset: "exit", initialValue: "Leave anyway" }),
    defineField({ name: "exitLeave_am", title: "Leave Anyway Link (Amharic)", type: "string", fieldset: "exit", initialValue: "በለዚያ ልሂድ" }),
    defineField({ name: "exitSaved_en", title: "Saved Confirmation (English)", type: "string", fieldset: "exit", initialValue: "Saved! You can come back anytime." }),
    defineField({ name: "exitSaved_am", title: "Saved Confirmation (Amharic)", type: "string", fieldset: "exit", initialValue: "ተቀምጧል! በፈለጉት ጊዜ መመለስ ይችላሉ።" }),
    defineField({ name: "whatsappMessage_en", title: "WhatsApp Prefill (English)", type: "text", rows: 2, fieldset: "exit", initialValue: "Hi Aligoo, I started the strategy session and want to finish later." }),
    defineField({ name: "whatsappMessage_am", title: "WhatsApp Prefill (Amharic)", type: "text", rows: 2, fieldset: "exit", initialValue: "ሰላም አሊጎ፣ የስትራቴጂ ክፍለ ጊዜውን ጀምሬ በኋላ መጨረስ እፈልጋለሁ።" }),

    // Steps
    defineField({
      name: "steps",
      title: "Form Steps",
      type: "array",
      description: "Add, remove, or reorder questions. Each step is one question.",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "fieldKey",
              title: "Field Key",
              type: "string",
              description: "Unique key like name, email, phone. Letters, numbers, and underscores only.",
              validation: (Rule) =>
                Rule.required().regex(/^[a-zA-Z0-9_]+$/, {
                  name: "fieldKey",
                  invert: false,
                }),
            }),
            defineField({
              name: "type",
              title: "Answer Type",
              type: "string",
              options: { list: stepTypes, layout: "radio" },
              initialValue: "text",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "required",
              title: "Required",
              type: "boolean",
              initialValue: true,
            }),
            defineField({ name: "label_en", title: "Question (English)", type: "text", rows: 2, validation: (Rule) => Rule.required() }),
            defineField({ name: "label_am", title: "Question (Amharic)", type: "text", rows: 2 }),
            defineField({ name: "placeholder_en", title: "Placeholder (English)", type: "string" }),
            defineField({ name: "placeholder_am", title: "Placeholder (Amharic)", type: "string" }),
            defineField({ name: "helper_en", title: "Helper Text (English)", type: "string" }),
            defineField({ name: "helper_am", title: "Helper Text (Amharic)", type: "string" }),
            defineField({
              name: "options",
              title: "Options (for radio/select)",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "value", title: "Value", type: "string", validation: (Rule) => Rule.required() }),
                    defineField({ name: "label_en", title: "Label (English)", type: "string" }),
                    defineField({ name: "label_am", title: "Label (Amharic)", type: "string" }),
                  ],
                },
              ],
            }),
          ],
          preview: {
            select: { title: "label_en", subtitle: "type" },
          },
        },
      ],
    }),
  ],
});
