import { fetchContactSection, ContactSectionData } from "@/lib/contact";
import ContactSection from "@/app/[lang]/contact/ContactSection";

const amFallback = {
  heading: "የእውቂያ መረጃ",
  subheading:
    "በቀጥታ ለመገናኘት ከታች ያሉትን መረጃዎች ይጠቀሙ ወይም በማህበራዊ ሚዲያ ይገናኙን።",
  address: "አዲስ አበባ፣ ኢትዮጵያ",
  availability: "በየቀኑ ከ9:00 እስከ 17:00",
};

export default async function ContactSectionWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data: ContactSectionData | null = await fetchContactSection();

  if (!data) return null;

  const amIsBroken =
    (data.heading_am || "").trim().toLowerCase() === "selam" ||
    (data.subheading_am || "").includes("የድውሉልን") ||
    (data.availability_am || "").includes("ሰኛ") ||
    (data.address_am || "").includes("ኢትዮያ");

  return (
    <ContactSection
      address={
        lang === "am"
          ? amIsBroken
            ? amFallback.address
            : data.address_am
          : data.address_en
      }
      availability={
        lang === "am"
          ? amIsBroken
            ? amFallback.availability
            : data.availability_am
          : data.availability_en
      }
      email={data.email}
      heading={
        lang === "am"
          ? amIsBroken
            ? amFallback.heading
            : data.heading_am
          : data.heading_en
      }
      lang={lang}
      phone={data.phone}
      subheading={
        lang === "am"
          ? amIsBroken
            ? amFallback.subheading
            : data.subheading_am
          : data.subheading_en
      }
    />
  );
}
