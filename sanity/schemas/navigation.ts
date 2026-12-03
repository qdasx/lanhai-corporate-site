import { defineField, defineType } from 'sanity'

export const navigation = defineType({
  name: 'navigation',
  title: '导航菜单',
  type: 'document',
  fields: [
    defineField({ name: 'titleZh', title: '菜单标题', type: 'string' }),
    defineField({ name: 'titleEn', title: 'Menu Title', type: 'string' }),
    defineField({ name: 'items', title: '菜单项', type: 'array', of: [
      defineType({
        name: 'navItem',
        type: 'object',
        fields: [
          defineField({ name: 'labelZh', title: '标签', type: 'string' }),
          defineField({ name: 'labelEn', title: 'Label', type: 'string' }),
          defineField({ name: 'url', title: '链接', type: 'string' }),
          defineField({ name: 'children', title: '子菜单', type: 'array', of: [{ type: 'reference', to: [{ type: 'navItem' }] }] }),
        ],
      })
    ]}),
    defineField({ name: 'location', title: '位置', type: 'string', options: { list: ['header', 'footer', 'mobile'] } }),
  ],
})