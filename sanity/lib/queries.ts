import { groq } from 'next-sanity'

export const queries = {
  hero: groq`*[_type == "hero"][0] {
    titleZh, titleEn, subtitleZh, subtitleEn,
    ctaTextZh, ctaTextEn, ctaLink,
    backgroundImage { asset->{ _id, url } }
  }`,

  solutions: groq`*[_type == "solution"] | order(order asc) {
    _id, titleZh, titleEn, shortDescriptionZh, shortDescriptionEn,
    descriptionZh, descriptionEn, icon, slug, order, featured,
    image { asset->{ _id, url } }
  }`,

  solutionBySlug: groq`*[_type == "solution" && slug.current == $slug][0] {
    _id, titleZh, titleEn, shortDescriptionZh, shortDescriptionEn,
    descriptionZh, descriptionEn, icon, slug, order, featured,
    image { asset->{ _id, url } }
  }`,

  caseStudies: groq`*[_type == "caseStudy"] | order(order asc) {
    _id, titleZh, titleEn, slug, clientZh, clientEn,
    shortDescriptionZh, shortDescriptionEn, coverImage { asset->{ _id, url } },
    tags, featured, order
  }`,

  caseStudyBySlug: groq`*[_type == "caseStudy" && slug.current == $slug][0] {
    _id, titleZh, titleEn, slug, clientZh, clientEn, industryZh, industryEn,
    shortDescriptionZh, shortDescriptionEn, challengeZh, challengeEn,
    solutionZh, solutionEn, resultsZh, resultsEn,
    coverImage { asset->{ _id, url } }, gallery[] { asset->{ _id, url } },
    tags, featured, order
  }`,

  insights: groq`*[_type == "insight"] | order(publishedAt desc) {
    _id, titleZh, titleEn, slug, excerptZh, excerptEn,
    coverImage { asset->{ _id, url } }, categoryZh, categoryEn,
    tags, publishedAt, featured
  }`,

  insightBySlug: groq`*[_type == "insight" && slug.current == $slug][0] {
    _id, titleZh, titleEn, slug, excerptZh, excerptEn,
    contentZh, contentEn, coverImage { asset->{ _id, url } },
    categoryZh, categoryEn, tags, publishedAt, featured
  }`,

  siteSettings: groq`*[_type == "siteSettings"][0] {
    siteNameZh, siteNameEn, logo { asset->{ _id, url } },
    logoDark { asset->{ _id, url } }, favicon { asset->{ _id, url } },
    defaultTitleZh, defaultTitleEn, defaultDescriptionZh, defaultDescriptionEn,
    defaultOgImage { asset->{ _id, url } }, keywordsZh, keywordsEn,
    googleAnalyticsId, googleTagManagerId
  }`,

  navigation: groq`*[_type == "navigation"] {
    _id, titleZh, titleEn, location,
    items[] { labelZh, labelEn, url, children[] { labelZh, labelEn, url } }
  }`,
}