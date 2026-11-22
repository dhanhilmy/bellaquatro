import {PinIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {orderField} from './objects'

export const location = defineType({
  name: 'location',
  title: 'Project location',
  type: 'document',
  icon: PinIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'name'}, validation: (r) => r.required()}),
    orderField,
  ],
  orderings: [{title: 'Sort order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
})
