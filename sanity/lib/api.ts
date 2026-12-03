import { sanityFetch } from './client'
import { queries } from './queries'

export async function getHero() {
  return sanityFetch({ query: queries.hero, tags: ['hero'] })
}

export async function getSolutions() {
  return sanityFetch({ query: queries.solutions, tags: ['solutions'] })
}

export async function getSolutionBySlug(slug: string) {
  return sanityFetch({ query: queries.solutionBySlug, params: { slug }, tags: [`solution:${slug}`] })
}

export async function getCaseStudies() {
  return sanityFetch({ query: queries.caseStudies, tags: ['caseStudies'] })
}

export async function getCaseStudyBySlug(slug: string) {
  return sanityFetch({ query: queries.caseStudyBySlug, params: { slug }, tags: [`caseStudy:${slug}`] })
}

export async function getInsights() {
  return sanityFetch({ query: queries.insights, tags: ['insights'] })
}

export async function getInsightBySlug(slug: string) {
  return sanityFetch({ query: queries.insightBySlug, params: { slug }, tags: [`insight:${slug}`] })
}

export async function getSiteSettings() {
  return sanityFetch({ query: queries.siteSettings, tags: ['siteSettings'] })
}

export async function getNavigation() {
  return sanityFetch({ query: queries.navigation, tags: ['navigation'] })
}