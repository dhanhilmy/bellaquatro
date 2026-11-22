import type {PreviewValue} from 'sanity'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  options: {hotspot: true},
  fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
})

export const blockContent = defineType({
  name: 'blockContent',
  title: 'Rich text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Heading', value: 'h3'},
      ],
      lists: [{title: 'Bullet', value: 'bullet'}],
    }),
  ],
})

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Share image', type: 'image'}),
  ],
})

export const orderField = defineField({
  name: 'order',
  title: 'Sort order',
  type: 'number',
  description: 'Lower numbers appear first',
  initialValue: 0,
})

// List previews for documents with a `gallery`: Sanity's preview store returns nothing for a path
// that ends on an array index (`gallery.0`), so select the image's parts and rebuild it.
// Keeping crop and hotspot makes the thumbnail match the Studio crop, like the website does.
export const galleryMediaSelect = {
  mediaAsset: 'gallery.0.asset',
  mediaCrop: 'gallery.0.crop',
  mediaHotspot: 'gallery.0.hotspot',
}
// PreviewValue types `media` as a React node, but Sanity also renders image objects (as with `media: 'logo'`).
export const galleryMedia = ({mediaAsset, mediaCrop, mediaHotspot}: Record<string, unknown>) =>
  (mediaAsset
    ? {_type: 'image', asset: mediaAsset, crop: mediaCrop, hotspot: mediaHotspot}
    : undefined) as unknown as PreviewValue['media']
