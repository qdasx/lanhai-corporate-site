import { defineField, defineType } from 'sanity'

export const caseStudy = defineType({
  name: 'caseStudy',
  title: '案例研究',
  type: 'document',
  fields: [
    defineField({ name: 'titleZh', title: '标题', type: 'string' }),
    defineField({ name: 'titleEn', title: 'Title', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'titleZh' } }),
    defineField({ name: 'clientZh', title: '客户名称', type: 'string' }),
    defineField({ name: 'clientEn', title: 'Client Name', type: 'string' }),
    defineField({ name: 'industryZh', title: '行业', type: 'string' }),
    defineField({ name: 'industryEn', title: 'Industry', type: 'string' }),
    defineField({ name: 'shortDescriptionZh', title: '简短描述', type: 'text' }),
    defineField({ name: 'shortDescriptionEn', title: 'Short Description', type: 'text' }),
    defineField({ name: 'challengeZh', title: '挑战', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'challengeEn', title: 'Challenge', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'solutionZh', title: '解决方案', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'solutionEn', title: 'Solution', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'resultsZh', title: '成果', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'resultsEn', title: 'Results', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'coverImage', title: '封面图', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'gallery', title: '画廊', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'tags', title: '标签', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'featured', title: '推荐', type: 'boolean' }),
    defineField({ name: 'order', title: '排序', type: 'number' }),
  ],
})