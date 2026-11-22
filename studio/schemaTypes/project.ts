import {CaseIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {galleryMedia, galleryMediaSelect, orderField} from './objects'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'name'}, validation: (r) => r.required()}),
    defineField({name: 'location', type: 'reference', to: [{type: 'location'}], validation: (r) => r.required()}),
    defineField({name: 'date', type: 'date'}),
    defineField({
      name: 'status',
      type: 'string',
      options: {list: ['ongoing', 'finished'], layout: 'radio'},
      initialValue: 'finished',
    }),
    defineField({
      name: 'projectTypes',
      title: 'Project type (e.g. Hospitality, Dining)',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'workingArea', title: 'Total working area (sqm)', type: 'number'}),
    defineField({name: 'areasCovered', title: 'Total areas covered (number of areas)', type: 'number'}),
    defineField({name: 'workingHours', title: 'Total working hours', type: 'number'}),
    defineField({name: 'description', type: 'blockContent'}),
    defineField({
      name: 'gallery',
      type: 'array',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
      // required() also blocks a gallery that was never added (an empty array is removed, so min(1) alone passes)
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'productsUsed',
      title: "Products used (What We're Using)",
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'product'}]})],
    }),
    defineField({name: 'showOnHome', title: 'Show on Home', type: 'boolean', initialValue: false}),
    orderField,
  ],
  orderings: [
    {title: 'Newest', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]},
    {title: 'Sort order', name: 'order', by: [{field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'name', subtitle: 'location.name', ...galleryMediaSelect},
    prepare: ({title, subtitle, ...media}) => ({title, subtitle, media: galleryMedia(media)}),
  },
})
