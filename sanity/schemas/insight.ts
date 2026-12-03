import { defineField, defineType } from 'sanity'

export const insight = defineType({
  name: 'insight',
  title: '洞察/文章',
  type: 'document',
  fields: [
    defineField({ name: 'titleZh', title: '标题', type: 'string' }),
    defineField({ name: 'titleEn', title: 'Title', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'titleZh' } }),
    defineField({ name: 'excerptZh', title: '摘要', type: 'text' }),
    defineField({ name: 'excerptEn', title: 'Excerpt', type: 'text' }),
    defineField({ name: 'contentZh', title: '正文', type: 'array', of: [{ type: 'block' }, { type: 'image' }] }),
    defineField({ name: 'contentEn', title: 'Content', type: 'array', of: [{ type: 'block' }, { type: 'image' }] }),
    defineField({ name: 'coverImage', title: '封面图', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'categoryZh', title: '分类', type: 'string' }),
    defineField({ name: 'categoryEn', title: 'Category', type: 'string' }),
    defineField({ name: 'tags', title: '标签', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'publishedAt', title: '发布时间', type: 'datetime' }),
    defineField({ name: 'featured', title: '推荐', type: 'boolean' }),
  ],
})