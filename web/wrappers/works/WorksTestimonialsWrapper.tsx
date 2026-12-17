import { fetchWorksTestimonials } from "@/lib/works";
import { worksFallbacks } from "@/lib/worksFallbacks";
import ClientVoices from "@/components/work-section/ClientVoices";

export default async function WorksTestimonialsWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const data = await fetchWorksTestimonials();

  if (!data) return null;

  const testimonials =
    lang === "am"
      ? data.testimonials_am?.length
        ? data.testimonials_am
        : (data.testimonials_en ?? [])
      : (data.testimonials_en ?? []);

  if (testimonials.length === 0) return null;

  const heading =
    (lang === "am" ? data.sectionHeading_am : data.sectionHeading_en)?.trim() ||
    worksFallbacks[lang].voicesHeading;
  const accentText =
    (lang === "am" ? data.accentText_am : data.accentText_en)?.trim() ||
    worksFallbacks[lang].voicesAccent;

  return (
    <div className="section-deferred">
      <ClientVoices
        accentText={accentText}
        heading={heading}
        testimonials={testimonials.slice(0, 9)}
      />
    </div>
  );
}
