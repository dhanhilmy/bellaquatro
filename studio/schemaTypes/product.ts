import {PackageIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {galleryMedia, galleryMediaSelect, orderField} from './objects'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  icon: PackageIcon,
  groups: [
    {name: 'main', title: 'Main', default: true},
    {name: 'specs', title: 'Specifications'},
    {name: 'flags', title: 'Highlight & relations'},
  ],
  fields: [
    defineField({name: 'name', type: 'string', group: 'main', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'main',
      options: {source: 'name'},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{type: 'category'}],
      group: 'main',
      validation: (r) => r.required(),
    }),
    defineField({name: 'typeLabel', title: 'Type (e.g. A, B, C)', type: 'string', group: 'main'}),
    defineField({name: 'description', type: 'blockContent', group: 'main'}),
    defineField({
      name: 'gallery',
      type: 'array',
      group: 'main',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
      // required() also blocks a gallery that was never added (an empty array is removed, so min(1) alone passes)
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'specs',
      title: 'Specifications',
      type: 'object',
      group: 'specs',
      fields: [
        defineField({name: 'materials', type: 'string'}),
        defineField({name: 'color', type: 'string'}),
        defineField({name: 'weight', type: 'string'}),
        defineField({name: 'type', type: 'string'}),
        defineField({name: 'installation', type: 'string'}),
        defineField({name: 'thickness', type: 'string'}),
        defineField({name: 'finishing', type: 'string'}),
      ],
    }),
    defineField({name: 'isNew', title: 'Mark as new', type: 'boolean', group: 'flags', initialValue: false}),
    defineField({
      name: 'isDesignersPick',
      title: "Designer's Pick (Home)",
      type: 'boolean',
      group: 'flags',
      initialValue: false,
    }),
    defineField({
      name: 'relatedProducts',
      type: 'array',
      group: 'flags',
      of: [defineArrayMember({type: 'reference', to: [{type: 'product'}]})],
    }),
    {...orderField, group: 'main'},
  ],
  orderings: [{title: 'Sort order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', type: 'typeLabel', category: 'category.name', ...galleryMediaSelect},
    prepare: ({title, type, category, ...media}) => ({
      title: type ? `${title} ${type}` : title,
      subtitle: category,
      media: galleryMedia(media),
    }),
  },
})
