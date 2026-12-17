// components/contact/contactFormSchema.ts
import * as z from "zod";

const messages = {
  en: {
    fullName: "Full Name is required.",
    countryCode: "Please select a country code.",
    phoneRequired: "Phone Number is required.",
    phoneInvalid:
      "Invalid phone number format. Only numbers, spaces, hyphens, and parentheses allowed.",
    service: "Please select a service.",
    messageMin: "Message must be at least 10 characters.",
    messageMax: "Message cannot exceed 500 characters.",
    communication: "Please select a preferred communication method.",
  },
  am: {
    fullName: "ሙሉ ስም ያስፈልጋል።",
    countryCode: "የአገር ኮድ ይምረጡ።",
    phoneRequired: "የስልክ ቁጥር ያስፈልጋል።",
    phoneInvalid: "የስልክ ቁጥሩ ትክክል አይደለም። ቁጥሮችን ብቻ ይጠቀሙ።",
    service: "አገልግሎት ይምረጡ።",
    messageMin: "መልእክቱ ቢያንስ 10 ፊደሎች መሆን አለበት።",
    messageMax: "መልእክቱ ከ500 ፊደሎች መብለጥ አይችልም።",
    communication: "የመገናኛ ዘዴ ይምረጡ።",
  },
};

export function createContactFormSchema(lang: "en" | "am" = "en") {
  const m = messages[lang] ?? messages.en;

  return z.object({
    fullName: z.string().min(1, m.fullName),
    countryCode: z.string().min(1, m.countryCode),
    phoneNumber: z
      .string()
      .min(1, m.phoneRequired)
      .regex(/^[0-9\s\-()]*$/, m.phoneInvalid),
    companyName: z.string().optional().or(z.literal("")),
    serviceEnquiry: z.string().min(1, m.service),
    message: z.string().min(10, m.messageMin).max(500, m.messageMax),
    preferredCommunication: z.enum(
      ["whatsapp", "telegram", "email", "phone"],
      {
        required_error: m.communication,
      },
    ),
  });
}

export const contactFormSchema = createContactFormSchema("en");

export type ContactFormInputs = z.infer<typeof contactFormSchema>;
