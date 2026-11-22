import {TagIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {orderField} from './objects'

export const category = defineType({
  name: 'category',
  title: 'Product category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'name'}, validation: (r) => r.required()}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'coverImage', type: 'imageWithAlt'}),
    orderField,
  ],
  orderings: [{title: 'Sort order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', media: 'coverImage'}},
})
