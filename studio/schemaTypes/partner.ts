import {UsersIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {orderField} from './objects'

export const partner = defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'logo', type: 'image', validation: (r) => r.required()}),
    defineField({name: 'url', type: 'url'}),
    orderField,
  ],
  orderings: [{title: 'Sort order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', media: 'logo'}},
})
