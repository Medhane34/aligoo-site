import { fetchCaseStudies } from "@/lib/CaseStudies";
import WorkSection from "@/app/[lang]/works/WorkSection";

// Fetch all case studies on the server so the client can filter by service
// and paginate without calling Sanity from the browser.
const ALL_CASE_STUDIES_LIMIT = 100;

export default async function WorkSectionWrapper({
  lang = "en",
}: {
  lang?: "en" | "am";
}) {
  const POSTS_PER_PAGE = 6;

  const caseStudies = await fetchCaseStudies(ALL_CASE_STUDIES_LIMIT, 0);

  if (caseStudies.length === 0) {
    return <div className="text-center py-8">No case studies available.</div>;
  }

  return (
    <WorkSection
      caseStudies={caseStudies}
      lang={lang}
      postsPerPage={POSTS_PER_PAGE}
    />
  );
}
