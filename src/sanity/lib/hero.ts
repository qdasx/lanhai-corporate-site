import { defineField, defineType } from 'sanity'

export const hero = defineType({
  name: 'hero',
  title: '首页 Hero 区块',
  type: 'document',
  fields: [
    defineField({ name: 'titleZh', title: '标题', type: 'string' }),
    defineField({ name: 'titleEn', title: 'Title', type: 'string' }),
    defineField({ name: 'subtitleZh', title: '副标题', type: 'text' }),
    defineField({ name: 'subtitleEn', title: 'Subtitle', type: 'text' }),
    defineField({ name: 'ctaTextZh', title: 'CTA 按钮文字', type: 'string' }),
    defineField({ name: 'ctaTextEn', title: 'CTA Button Text', type: 'string' }),
    defineField({ name: 'ctaLink', title: 'CTA 链接', type: 'string' }),
    defineField({ name: 'backgroundImage', title: '背景图', type: 'image', options: { hotspot: true } }),
  ],
})