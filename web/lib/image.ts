import imageUrlBuilder from '@sanity/image-url'
import type {Img} from './types'

type Opts = {w: number; h?: number; q?: number}

// Sanity images go through the official URL builder. It reads the crop and hotspot the editor set in
// the Studio and adds a `rect` param, so a cropped thumbnail keeps the hotspot in frame instead of
// always cutting around the centre. The project and dataset only form the URL; nothing is fetched.
const builder = imageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'w6gdd0ds',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
})

export function imgSrc(img: Img | undefined, opts: Opts = {w: 1200}) {
  if (!img?.url) return ''
  if (!/^https?:/.test(img.url)) return img.url // local file (e.g. /partners/x.svg)

  if (img.assetId) {
    let b = builder
      .image({asset: {_ref: img.assetId}, crop: img.crop, hotspot: img.hotspot})
      .width(opts.w)
      .auto('format')
      .quality(opts.q ?? 75)
    if (opts.h) b = b.height(opts.h).fit('crop')
    return b.url()
  }

  // Unsplash (local seed) accepts the same resize params
  const u = new URL(img.url)
  u.searchParams.set('w', String(opts.w))
  if (opts.h) {
    u.searchParams.set('h', String(opts.h))
    u.searchParams.set('fit', 'crop')
  }
  u.searchParams.set('auto', 'format')
  u.searchParams.set('q', String(opts.q ?? 75))
  return u.toString()
}

export function imgSrcSet(img: Img | undefined, w: number, ratio?: number) {
  if (!img?.url || !/^https?:/.test(img.url)) return undefined
  return [1, 2]
    .map((d) => `${imgSrc(img, {w: w * d, h: ratio ? Math.round(w * d * ratio) : undefined})} ${d}x`)
    .join(', ')
}
