import CaseStudyCredits from "../CaseStudyCredits";
import CaseStudyHero from "../CaseStudyHero";
import CaseStudyImageGallery from "../CaseStudyImageGallery";
import CaseStudyResults from "../CaseStudyResults";
import CaseStudyStrategy from "../CaseStudyStrategy";
import CaseStudyStrategyContent from "../CaseStudyStrategyContent";
import CaseStudyTestimonial from "../CaseStudyTestimonial";
import CaseStudyOverview from "../OverviewSection";

import type {
  CaseStudyCoreData,
  CaseStudyGoalData,
  CaseStudyImageGalleryData,
  CaseStudyOverviewData,
  CaseStudyResultsData,
  CaseStudyStrategyData,
  CaseStudyTestimonialData,
} from "@/types/CaseStudyTypes";

interface GeneralCaseStudyProps {
  coreData: CaseStudyCoreData;
  overviewData: CaseStudyOverviewData | null;
  goalData: CaseStudyGoalData | null;
  strategyData: CaseStudyStrategyData | null;
  imageGalleryData: CaseStudyImageGalleryData | null;
  resultsData: CaseStudyResultsData | null;
  testimonialData: CaseStudyTestimonialData | null;
}

/** The default layout, used by every service except Web Design and Facebook Ads. */
export default function GeneralCaseStudy({
  coreData,
  overviewData,
  goalData,
  strategyData,
  imageGalleryData,
  resultsData,
  testimonialData,
}: GeneralCaseStudyProps) {
  return (
    <>
      <CaseStudyHero
        liveSiteUrl={coreData.liveSiteUrl}
        mainImageUrl={coreData.mainImage}
        projectDuration={coreData.projectDuration}
        servicesList={coreData.servicesList}
        subtitle={coreData.service?.name}
        title={coreData.title}
      />

      <main className="relative max-w-7xl mx-auto px-4 py-12 lg:py-24 space-y-24">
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

        {/* Strategy Content */}
        {strategyData && (
          <CaseStudyStrategyContent strategyData={strategyData} />
        )}

        {/* Image Gallery */}
        {imageGalleryData && (
          <CaseStudyImageGallery imageGalleryData={imageGalleryData} />
        )}

        {/* Results */}
        {resultsData && <CaseStudyResults resultsData={resultsData} />}

        {/* Testimonial */}
        {testimonialData && (
          <CaseStudyTestimonial
            rating={testimonialData.rating}
            testimonialData={testimonialData}
          />
        )}

        {/* Credits & Tech Stack */}
        <CaseStudyCredits
          teamMembers={coreData.teamMembers}
          techStack={coreData.techStack}
        />
      </main>
    </>
  );
}
