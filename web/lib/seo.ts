import type {Metadata} from 'next'
import {imgSrc} from './image'
import type {Seo} from './types'

// Metadata for a page that has an SEO group in the Studio. Fields an editor leaves empty fall back to
// the page's own content, so every page still gets a sensible title and description.
export function pageMetadata(seo: Seo | undefined, fallback: {title: string; description?: string}): Metadata {
  const image = imgSrc(seo?.image, {w: 1200, h: 630})
  return {
    title: seo?.title || fallback.title,
    description: seo?.description || fallback.description,
    ...(image && {openGraph: {images: [image]}}),
  }
}
