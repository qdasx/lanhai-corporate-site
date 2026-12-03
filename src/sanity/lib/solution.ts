import { defineField, defineType } from 'sanity'

export const solution = defineType({
  name: 'solution',
  title: '解决方案',
  type: 'document',
  fields: [
    defineField({ name: 'titleZh', title: '标题', type: 'string' }),
    defineField({ name: 'titleEn', title: 'Title', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'titleZh' } }),
    defineField({ name: 'shortDescriptionZh', title: '简短描述', type: 'text' }),
    defineField({ name: 'shortDescriptionEn', title: 'Short Description', type: 'text' }),
    defineField({ name: 'descriptionZh', title: '详细描述', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'descriptionEn', title: 'Detailed Description', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'icon', title: '图标', type: 'string' }),
    defineField({ name: 'image', title: '配图', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'order', title: '排序', type: 'number' }),
    defineField({ name: 'featured', title: '推荐', type: 'boolean' }),
  ],
})