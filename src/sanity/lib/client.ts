import { createClient } from 'next-sanity'
import { createImageUrlBuilder, type SanityImageSource } from '@/sanity-image-url'

export const projectId = 'pcvr4mby'
export const dataset = 'production'
export const apiVersion = '2024-01-01'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === 'production',
  perspective: 'published',
})

const builder = createImageUrlBuilder({ projectId, dataset })

export function urlFor(source: any) {
  return builder.image(source)
}

export interface HeroData {
  titleZh?: string
  titleEn?: string
  subtitleZh?: string
  subtitleEn?: string
  ctaTextZh?: string
  ctaTextEn?: string
  ctaLink?: string
  backgroundImage?: { asset?: { _ref?: string } }
}

export interface Solution {
  _id?: string
  num?: string
  verbZh?: string
  verbEn?: string
  titleZh?: string
  titleEn?: string
  itemsZh?: string[]
  itemsEn?: string[]
  href?: string
  order?: number
}

export interface CaseStudy {
  _id?: string
  titleZh?: string
  titleEn?: string
  slug?: { current: string }
  clientZh?: string
  clientEn?: string
  shortDescriptionZh?: string
  shortDescriptionEn?: string
  coverImage?: { asset?: { _ref?: string } }
  tags?: string[]
  featured?: boolean
  order?: number
  industryZh?: string
  industryEn?: string
  challengeZh?: string
  challengeEn?: string
  solutionZh?: string
  solutionEn?: string
  resultsZh?: string
  resultsEn?: string
  gallery?: Array<{ asset?: { _ref?: string } }>
}

export interface Insight {
  _id?: string
  titleZh?: string
  titleEn?: string
  slug?: { current: string }
  excerptZh?: string
  excerptEn?: string
  coverImage?: { asset?: { _ref?: string } }
  categoryZh?: string
  categoryEn?: string
  tags?: string[]
  publishedAt?: string
  featured?: boolean
  contentZh?: string
  contentEn?: string
  readTimeZh?: string
  readTimeEn?: string
}

export interface SiteSettings {
  siteNameZh?: string
  siteNameEn?: string
  logo?: { asset?: { _ref?: string } }
  logoDark?: { asset?: { _ref?: string } }
  favicon?: { asset?: { _ref?: string } }
  defaultTitleZh?: string
  defaultTitleEn?: string
  defaultDescriptionZh?: string
  defaultDescriptionEn?: string
  defaultOgImage?: { asset?: { _ref?: string } }
  keywordsZh?: string[]
  keywordsEn?: string[]
  googleAnalyticsId?: string
  googleTagManagerId?: string
}

export interface Navigation {
  _id?: string
  titleZh?: string
  titleEn?: string
  location?: string
  items?: Array<{
    labelZh?: string
    labelEn?: string
    url?: string
    children?: Array<{ labelZh?: string; labelEn?: string; url?: string }>
  }>
}

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  tags = [],
}: {
  query: string
  params?: Record<string, unknown>
  tags?: string[]
}) {
  return client.fetch<QueryResponse>(query, params, {
    next: { revalidate: process.env.NODE_ENV === 'production' ? 60 : 0, tags },
  })
}

export async function getHero(): Promise<HeroData | undefined> {
  return sanityFetch({
    query: `*[_type == "hero"][0] {
      titleZh, titleEn, subtitleZh, subtitleEn,
      ctaTextZh, ctaTextEn, ctaLink,
      backgroundImage { asset->{ _ref } }
    }`,
    tags: ['hero'],
  })
}

export async function getSolutions(): Promise<Solution[]> {
  return sanityFetch({
    query: `*[_type == "solution"] | order(order asc) {
      _id, num, verbZh, verbEn, titleZh, titleEn,
      itemsZh, itemsEn, href, order, featured
    }`,
    tags: ['solutions'],
  })
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return sanityFetch({
    query: `*[_type == "caseStudy"] | order(order asc) {
      _id, titleZh, titleEn, slug, clientZh, clientEn,
      shortDescriptionZh, shortDescriptionEn, coverImage { asset->{ _ref } },
      tags, featured, order
    }`,
    tags: ['caseStudies'],
  })
}

export async function getInsights(): Promise<Insight[]> {
  return sanityFetch({
    query: `*[_type == "insight"] | order(publishedAt desc) {
      _id, titleZh, titleEn, slug, excerptZh, excerptEn,
      coverImage { asset->{ _ref } }, categoryZh, categoryEn,
      tags, publishedAt, featured
    }`,
    tags: ['insights'],
  })
}

export async function getSiteSettings(): Promise<any> {
  return sanityFetch({
    query: `*[_type == "siteSettings"][0] {
      siteNameZh, siteNameEn, logo { asset->{ _ref } },
      logoDark { asset->{ _ref } }, favicon { asset->{ _ref } },
      defaultTitleZh, defaultTitleEn, defaultDescriptionZh, defaultDescriptionEn,
      defaultOgImage { asset->{ _ref } }, keywordsZh, keywordsEn,
      googleAnalyticsId, googleTagManagerId
    }`,
    tags: ['siteSettings'],
  })
}

export async function getNavigation(): Promise<any> {
  return sanityFetch({
    query: `*[_type == "navigation"] {
      _id, titleZh, titleEn, location,
      items[] { labelZh, labelEn, url, children[] { labelZh, labelEn, url } }
    }`,
    tags: ['navigation'],
  })
}