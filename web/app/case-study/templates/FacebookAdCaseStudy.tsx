import type {
  FacebookAdCaseStudyData,
  Lang,
} from "@/content/facebookAdCaseStudy";
import { getFacebookAdCaseStudyUi } from "@/lib/facebookAdCaseStudy";

import CaseStudySectionNav, {
  type SectionNavItem,
} from "../web/CaseStudySectionNav";
import {
  FacebookCaseStudyCta,
  FacebookCaseStudyTestimonial,
} from "../facebook/FacebookCaseStudyClosing";
import FacebookCaseStudyChallengeGoal from "../facebook/FacebookCaseStudyChallengeGoal";
import FacebookCaseStudyCreatives from "../facebook/FacebookCaseStudyCreatives";
import FacebookCaseStudyHero from "../facebook/FacebookCaseStudyHero";
import FacebookCaseStudyOverview from "../facebook/FacebookCaseStudyOverview";
import FacebookCaseStudyResults from "../facebook/FacebookCaseStudyResults";
import FacebookCaseStudyStrategy from "../facebook/FacebookCaseStudyStrategy";

interface FacebookAdCaseStudyProps {
  data: FacebookAdCaseStudyData;
  lang: Lang;
}

/**
 * Facebook Ads layout: campaign hero, overview, challenge and goal, strategy
 * blocks with campaign images, ad creative gallery with a lightbox, animated
 * results, an optional client review, and a closing call to action.
 */
export default function FacebookAdCaseStudy({
  data,
  lang,
}: FacebookAdCaseStudyProps) {
  const ui = getFacebookAdCaseStudyUi(lang);
  const c = data.content;

  const showOverview = Boolean(
    c.overview.title || c.overview.description || c.overview.imageUrl,
  );
  const showChallenge = Boolean(c.challenge.title || c.challenge.body);
  const showGoal = Boolean(c.goal.title || c.goal.body);
  const showStrategy = Boolean(
    c.strategy.heading || c.strategy.intro || c.strategy.blocks.length > 0,
  );
  const showCreatives = Boolean(
    c.creatives.heading ||
      c.creatives.description ||
      c.creatives.images.length > 0,
  );
  const showResults = Boolean(
    c.results.heading || c.results.body || c.results.stats.length > 0,
  );
  const showTestimonial = Boolean(
    c.testimonial?.quote && c.testimonial?.authorName,
  );

  const navItems: SectionNavItem[] = [
    ...(showOverview ? [{ id: "overview", label: ui.nav.overview }] : []),
    ...(showChallenge ? [{ id: "challenge", label: ui.nav.challenge }] : []),
    ...(showGoal ? [{ id: "goal", label: ui.nav.goal }] : []),
    ...(showStrategy ? [{ id: "strategy", label: ui.nav.strategy }] : []),
    ...(showCreatives ? [{ id: "creatives", label: ui.nav.creatives }] : []),
    ...(showResults ? [{ id: "results", label: ui.nav.results }] : []),
    ...(showTestimonial
      ? [{ id: "testimonial", label: ui.nav.testimonial }]
      : []),
  ];

  return (
    <div className={lang === "am" ? "font-amharicBody" : ""}>
      <FacebookCaseStudyHero data={data} lang={lang} ui={ui} />

      <CaseStudySectionNav items={navItems} label={ui.nav.label} />

      <main className="relative">
        {showOverview && <FacebookCaseStudyOverview data={data} ui={ui} />}

        {(showChallenge || showGoal) && (
          <FacebookCaseStudyChallengeGoal
            challenge={c.challenge}
            goal={c.goal}
            ui={ui}
          />
        )}

        {showStrategy && (
          <FacebookCaseStudyStrategy strategy={c.strategy} ui={ui} />
        )}

        {showCreatives && (
          <FacebookCaseStudyCreatives creatives={c.creatives} ui={ui} />
        )}

        {showResults && (
          <FacebookCaseStudyResults results={c.results} ui={ui} />
        )}

        {showTestimonial && (
          <FacebookCaseStudyTestimonial
            testimonial={c.testimonial}
            ui={ui}
          />
        )}

        <FacebookCaseStudyCta lang={lang} ui={ui} />
      </main>
    </div>
  );
}
