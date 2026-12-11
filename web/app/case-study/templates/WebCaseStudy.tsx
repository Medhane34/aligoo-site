import CaseStudyCredits from "../CaseStudyCredits";
import CaseStudyHero from "../CaseStudyHero";
import CaseStudyImageGallery from "../CaseStudyImageGallery";
import CaseStudyResults from "../CaseStudyResults";
import CaseStudyStrategy from "../CaseStudyStrategy";
import CaseStudyStrategyContent from "../CaseStudyStrategyContent";
import CaseStudyTestimonial from "../CaseStudyTestimonial";
import CaseStudyOverview from "../OverviewSection";
import LiveSitePreview from "../components/LiveSitePreview";

import type {
  CaseStudyCoreData,
  CaseStudyGoalData,
  CaseStudyImageGalleryData,
  CaseStudyOverviewData,
  CaseStudyResultsData,
  CaseStudyStrategyData,
  CaseStudyTestimonialData,
} from "@/types/CaseStudyTypes";

interface WebCaseStudyProps {
  coreData: CaseStudyCoreData;
  overviewData: CaseStudyOverviewData | null;
  goalData: CaseStudyGoalData | null;
  strategyData: CaseStudyStrategyData | null;
  imageGalleryData: CaseStudyImageGalleryData | null;
  resultsData: CaseStudyResultsData | null;
  testimonialData: CaseStudyTestimonialData | null;
}

/**
 * Web Design layout: light hero, then the scrollable live site frame,
 * then the story, the screens, and the measured results.
 */
export default function WebCaseStudy({
  coreData,
  overviewData,
  goalData,
  strategyData,
  imageGalleryData,
  resultsData,
  testimonialData,
}: WebCaseStudyProps) {
  const preview = coreData.liveSitePreview;

  return (
    <>
      <CaseStudyHero
        browserLabel={preview?.browserLabel}
        clientName={coreData.clientName}
        excerpt={coreData.excerpt}
        liveSiteUrl={coreData.liveSiteUrl}
        mainImageUrl={coreData.mainImage}
        projectDuration={coreData.projectDuration}
        servicesList={coreData.servicesList}
        subtitle={coreData.service?.name}
        title={coreData.title}
        variant="web"
      />

      <main className="relative">
        {/* Live site inside a browser frame */}
        <LiveSitePreview
          heading="Explore the live site"
          label={preview?.browserLabel}
          posterAlt={preview?.screenshotAlt}
          posterUrl={preview?.screenshotUrl}
          url={coreData.liveSiteUrl}
          useLiveFrame={preview?.useLiveFrame !== false}
        />

        {/* Overview */}
        <div id="case-study-details">
          {overviewData && (
            <CaseStudyOverview
              heroImageAlt={overviewData.heroImageAlt}
              heroImageUrl={overviewData.heroImageUrl}
              overviewDescription={overviewData.overviewDescription}
              overviewTitle={overviewData.overviewTitle}
            />
          )}
        </div>

        {/* Goals */}
        {goalData && (
          <CaseStudyStrategy
            goalBody={goalData.goalBody}
            goalTitle={goalData.goalTitle}
          />
        )}

        {/* What we built */}
        {strategyData && (
          <CaseStudyStrategyContent strategyData={strategyData} />
        )}

        {/* Screens */}
        {imageGalleryData && (
          <CaseStudyImageGallery imageGalleryData={imageGalleryData} />
        )}

        {/* Performance and results */}
        {resultsData && <CaseStudyResults resultsData={resultsData} />}

        {/* Testimonial */}
        {testimonialData && (
          <CaseStudyTestimonial
            rating={testimonialData.rating}
            testimonialData={testimonialData}
          />
        )}

        {/* Stack, team and live link */}
        <CaseStudyCredits
          teamMembers={coreData.teamMembers}
          techStack={coreData.techStack}
        />
      </main>
    </>
  );
}
