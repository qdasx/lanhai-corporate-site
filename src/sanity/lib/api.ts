import { sanityFetch } from './client'
import { queries } from './queries'
import type { HeroData, Solution, CaseStudy, Insight, SiteSettings, Navigation } from './client'

export async function getHero(): Promise<HeroData | undefined> {
  return sanityFetch<HeroData | undefined>({ query: queries.hero, tags: ['hero'] })
}

export async function getSolutions(): Promise<Solution[]> {
  return sanityFetch<Solution[]>({ query: queries.solutions, tags: ['solutions'] })
}

export async function getSolutionBySlug(slug: string): Promise<Solution | undefined> {
  return sanityFetch<Solution | undefined>({ query: queries.solutionBySlug, params: { slug }, tags: [`solution:${slug}`] })
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return sanityFetch<CaseStudy[]>({ query: queries.caseStudies, tags: ['caseStudies'] })
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
  return sanityFetch<CaseStudy | undefined>({ query: queries.caseStudyBySlug, params: { slug }, tags: [`caseStudy:${slug}`] })
}

export async function getInsights(): Promise<Insight[]> {
  return sanityFetch<Insight[]>({ query: queries.insights, tags: ['insights'] })
}

export async function getInsightBySlug(slug: string): Promise<Insight | undefined> {
  return sanityFetch<Insight | undefined>({ query: queries.insightBySlug, params: { slug }, tags: [`insight:${slug}`] })
}

export async function getSiteSettings(): Promise<SiteSettings | undefined> {
  return sanityFetch<SiteSettings | undefined>({ query: queries.siteSettings, tags: ['siteSettings'] })
}

export async function getNavigation(): Promise<Navigation[]> {
  return sanityFetch<Navigation[]>({ query: queries.navigation, tags: ['navigation'] })
}