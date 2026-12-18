import type { Lang, WebCaseStudyData } from "@/content/webCaseStudy";
import { getWebCaseStudyUi } from "@/lib/webCaseStudy";

import LiveSitePreview from "../components/LiveSitePreview";
import CaseStudySectionNav, { type SectionNavItem } from "../web/CaseStudySectionNav";
import WebCaseStudyApproach from "../web/WebCaseStudyApproach";
import {
  WebCaseStudyCredits,
  WebCaseStudyCta,
  WebCaseStudyTestimonial,
} from "../web/WebCaseStudyClosing";
import WebCaseStudyGallery from "../web/WebCaseStudyGallery";
import WebCaseStudyGoal from "../web/WebCaseStudyGoal";
import WebCaseStudyHero from "../web/WebCaseStudyHero";
import WebCaseStudyOverview from "../web/WebCaseStudyOverview";
import WebCaseStudyResults from "../web/WebCaseStudyResults";

interface WebCaseStudyProps {
  data: WebCaseStudyData;
  lang: Lang;
}

/**
 * Web Design layout: brand hero with the browser mockup, the live site frame,
 * then the story, alternating build steps, gallery, results, testimonial,
 * team, and a closing call to action.
 */
export default function WebCaseStudy({ data, lang }: WebCaseStudyProps) {
  const ui = getWebCaseStudyUi(lang);
  const c = data.content;
  const preview = data.liveSitePreview;

  const showPreview =
    Boolean(data.liveSiteUrl && preview?.useLiveFrame !== false) ||
    Boolean(preview?.screenshotUrl);

  const showOverview = Boolean(
    c.overview.title || c.overview.description || c.overview.imageUrl,
  );
  const showGoal = Boolean(c.goal.title || c.goal.body);
  const showApproach = Boolean(
    c.approach.heading || c.approach.intro || c.approach.blocks.length > 0,
  );
  const showGallery = Boolean(
    c.gallery.heading || c.gallery.description || c.gallery.images.length > 0,
  );
  const showResults = Boolean(
    c.results.heading || c.results.body || c.results.stats.length > 0,
  );
  const showTestimonial = Boolean(
    c.testimonial?.quote && c.testimonial?.authorName,
  );
  const showTeam =
    data.teamMembers.length > 0 || data.techStack.length > 0;

  const navItems: SectionNavItem[] = [
    ...(showPreview ? [{ id: "live-preview", label: ui.nav.preview }] : []),
    ...(showOverview ? [{ id: "overview", label: ui.nav.overview }] : []),
    ...(showGoal ? [{ id: "goal", label: ui.nav.goal }] : []),
    ...(showApproach ? [{ id: "approach", label: ui.nav.approach }] : []),
    ...(showGallery ? [{ id: "screens", label: ui.nav.screens }] : []),
    ...(showResults ? [{ id: "results", label: ui.nav.results }] : []),
    ...(showTestimonial
      ? [{ id: "testimonial", label: ui.nav.testimonial }]
      : []),
    ...(showTeam ? [{ id: "team", label: ui.nav.team }] : []),
  ];

  return (
    <>
      <WebCaseStudyHero data={data} lang={lang} ui={ui} />

      <CaseStudySectionNav items={navItems} label={ui.nav.label} />

      <main
        className={`relative ${lang === "am" ? "font-amharicBody" : ""}`}
      >
        {showPreview && (
          <LiveSitePreview
            copy={ui.preview}
            heading={ui.preview.heading}
            label={preview?.browserLabel}
            posterAlt={preview?.screenshotAlt}
            posterUrl={preview?.screenshotUrl}
            url={data.liveSiteUrl}
            useLiveFrame={preview?.useLiveFrame !== false}
          />
        )}

        {showOverview && <WebCaseStudyOverview data={data} ui={ui} />}

        {showGoal && <WebCaseStudyGoal goal={c.goal} ui={ui} />}

        {showApproach && (
          <WebCaseStudyApproach approach={c.approach} ui={ui} />
        )}

        {showGallery && <WebCaseStudyGallery gallery={c.gallery} ui={ui} />}

        {showResults && <WebCaseStudyResults results={c.results} ui={ui} />}

        {showTestimonial && (
          <WebCaseStudyTestimonial testimonial={c.testimonial} ui={ui} />
        )}

        <WebCaseStudyCredits data={data} ui={ui} />

        <WebCaseStudyCta lang={lang} ui={ui} />
      </main>
    </>
  );
}
