import {CogIcon, EnvelopeIcon, HomeIcon, ImagesIcon, InfoOutlineIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

const card = (name: string, withImage = false) =>
  defineArrayMember({
    type: 'object',
    name,
    fields: [
      defineField({name: 'title', type: 'string'}),
      defineField({name: 'text', type: 'text', rows: 2}),
      ...(withImage ? [defineField({name: 'image', type: 'imageWithAlt'})] : []),
    ],
    preview: {select: {title: 'title', subtitle: 'text', media: 'image'}},
  })

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'sections', title: 'Sections'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'heroTitle', type: 'string', group: 'hero'}),
    defineField({name: 'heroImage', type: 'imageWithAlt', group: 'hero', description: 'Shown while the video loads, and instead of it when the visitor prefers reduced motion.'}),
    defineField({
      name: 'heroVideo',
      type: 'file',
      group: 'hero',
      options: {accept: 'video/mp4,video/webm'},
      description: 'Plays silently on a loop behind the title. MP4 without sound, 1920×1080, ideally under 8 MB.',
    }),
    defineField({
      name: 'heroMusic',
      type: 'file',
      group: 'hero',
      options: {accept: 'audio/mpeg,audio/mp4,audio/aac,.m4a,.mp3'},
      description: 'Optional music for the hero. Visitors turn it on with the sound button; it loads only then. MP3 or M4A, ideally under 3 MB.',
    }),
    defineField({name: 'heroButtonLabel', type: 'string', group: 'hero'}),
    defineField({name: 'heroButtonLink', type: 'string', group: 'hero', description: 'e.g. /products/, or #spaces to scroll down to Spaces We’ve Shaped'}),
    defineField({
      name: 'projectsTitle',
      title: '"Spaces We’ve Shaped" title',
      type: 'string',
      group: 'sections',
      description: 'Projects marked "Show on Home" appear in this slider.',
    }),
    defineField({name: 'projectsText', type: 'text', rows: 2, group: 'sections'}),
    defineField({name: 'partnersTitle', type: 'string', group: 'sections'}),
    defineField({
      name: 'whatsNewTitle',
      title: '"What’s New" title',
      type: 'string',
      group: 'sections',
      description: 'Shows products marked "new". Also used as the header of /products/new.',
    }),
    defineField({name: 'whatsNewText', type: 'text', rows: 2, group: 'sections'}),
    defineField({
      name: 'designersPickTitle',
      title: '"Designer’s Pick" title',
      type: 'string',
      group: 'sections',
      description: 'Shows products marked "Designer’s Pick". Also used as the header of /products.',
    }),
    defineField({name: 'designersPickText', type: 'text', rows: 2, group: 'sections'}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})

export const projectsPage = defineType({
  name: 'projectsPage',
  title: 'Projects page',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'text', type: 'text', rows: 2}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Projects page'})},
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  icon: InfoOutlineIcon,
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'reasons', title: 'Why us'},
    {name: 'service', title: 'Installation service'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'heroTitle', type: 'string', group: 'hero'}),
    defineField({name: 'heroText', type: 'text', rows: 4, group: 'hero'}),
    defineField({name: 'heroImage', type: 'imageWithAlt', group: 'hero'}),
    defineField({
      name: 'stats',
      type: 'array',
      group: 'hero',
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'stat',
          fields: [
            defineField({name: 'value', title: 'Value (e.g. 120+)', type: 'string'}),
            defineField({name: 'label', type: 'string'}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
    defineField({name: 'featureImage', type: 'imageWithAlt', group: 'hero'}),
    defineField({name: 'reasonsTitle', type: 'string', group: 'reasons'}),
    defineField({name: 'reasonsText', type: 'text', rows: 3, group: 'reasons'}),
    defineField({
      name: 'reasons',
      type: 'array',
      group: 'reasons',
      of: [card('reason')],
      validation: (r) => r.max(4),
    }),
    defineField({name: 'serviceTitle', type: 'string', group: 'service'}),
    defineField({name: 'serviceText', type: 'text', rows: 2, group: 'service'}),
    defineField({
      name: 'services',
      type: 'array',
      group: 'service',
      of: [card('service', true)],
      validation: (r) => r.max(4),
    }),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'About page'})},
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact page',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({name: 'mapTitle', title: 'Map card title', type: 'string'}),
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'intro', type: 'text', rows: 4}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({name: 'successMessage', type: 'string'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Contact page'})},
})

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'contact', title: 'Contact & WhatsApp'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({name: 'siteName', type: 'string', group: 'general', validation: (r) => r.required()}),
    defineField({name: 'tagline', type: 'string', group: 'general'}),
    defineField({name: 'ctaTitle', title: 'Call-to-action banner title', type: 'string', group: 'general'}),
    defineField({name: 'ctaButton', title: 'Call-to-action button label', type: 'string', group: 'general'}),
    defineField({name: 'copyright', type: 'string', group: 'general'}),
    defineField({
      name: 'footerNote',
      type: 'string',
      group: 'general',
      initialValue: 'Concept project — not an official company website.',
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp number (international, digits only, e.g. 6281200000000)',
      type: 'string',
      group: 'contact',
      validation: (r) => r.required().regex(/^\d{8,15}$/),
    }),
    defineField({
      name: 'whatsappTemplate',
      title: 'WhatsApp order message template',
      type: 'text',
      rows: 4,
      group: 'contact',
      description: 'Placeholders: {product}, {type}, {option}, {url}',
    }),
    defineField({name: 'whatsappGeneral', title: 'General WhatsApp message', type: 'string', group: 'contact'}),
    defineField({name: 'address', type: 'text', rows: 3, group: 'contact'}),
    defineField({
      name: 'openingHours',
      type: 'array',
      group: 'contact',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'hours',
          fields: [
            defineField({name: 'days', type: 'string'}),
            defineField({name: 'time', type: 'string'}),
          ],
          preview: {select: {title: 'days', subtitle: 'time'}},
        }),
      ],
    }),
    defineField({name: 'email', type: 'string', group: 'contact'}),
    defineField({name: 'instagram', title: 'Instagram handle', type: 'string', group: 'contact'}),
    defineField({name: 'mapsUrl', title: 'Google Maps link', type: 'url', group: 'contact'}),
    defineField({name: 'mapsEmbedUrl', title: 'Google Maps embed URL', type: 'url', group: 'contact'}),
    defineField({name: 'seo', title: 'Default SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
