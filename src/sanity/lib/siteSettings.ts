import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: '站点设置',
  type: 'document',
  fields: [
    defineField({ name: 'siteNameZh', title: '站点名称', type: 'string' }),
    defineField({ name: 'siteNameEn', title: 'Site Name', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'logoDark', title: '深色 Logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'favicon', title: 'Favicon', type: 'file' }),
    defineField({ name: 'defaultTitleZh', title: '默认标题', type: 'string' }),
    defineField({ name: 'defaultTitleEn', title: 'Default Title', type: 'string' }),
    defineField({ name: 'defaultDescriptionZh', title: '默认描述', type: 'text' }),
    defineField({ name: 'defaultDescriptionEn', title: 'Default Description', type: 'text' }),
    defineField({ name: 'defaultOgImage', title: '默认 OG 图', type: 'image' }),
    defineField({ name: 'keywordsZh', title: '关键词', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'keywordsEn', title: 'Keywords', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'googleAnalyticsId', title: 'GA ID', type: 'string' }),
    defineField({ name: 'googleTagManagerId', title: 'GTM ID', type: 'string' }),
  ],
})