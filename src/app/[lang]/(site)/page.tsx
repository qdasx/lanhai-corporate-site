import { Hero } from "@/components/Hero";
import { OnePartner } from "@/components/OnePartner";
import { ChannelShowcase } from "@/components/ChannelShowcase";
import { Differentiation } from "@/components/Differentiation";
import { Capabilities } from "@/components/Capabilities";
import { GrowthSystem } from "@/components/GrowthSystem";
import { IndustryExplorer } from "@/components/IndustryExplorer";
import { CaseStudies } from "@/components/CaseStudies";
import { Results } from "@/components/Results";
import { AboutSection } from "@/components/AboutSection";
import { InsightsSection } from "@/components/InsightsSection";
import { FinalCTA } from "@/components/FinalCTA";
import { getHero, getSolutions, getCaseStudies, getInsights, getSiteSettings, getNavigation } from "@/sanity/lib/api";

export default async function Home() {
  const [hero, solutions, caseStudies, insights, siteSettings, navigation] = await Promise.all([
    getHero(),
    getSolutions(),
    getCaseStudies(),
    getInsights(),
    getSiteSettings(),
    getNavigation(),
  ]);

  return (
    <>
      <Hero data={hero} />
      <OnePartner />
      <ChannelShowcase />
      <Differentiation />
      <Capabilities solutions={solutions} />
      <GrowthSystem />
      <IndustryExplorer />
      <CaseStudies caseStudies={caseStudies} />
      <Results />
      <AboutSection />
      <InsightsSection insights={insights} />
      <FinalCTA />
    </>
  );
}