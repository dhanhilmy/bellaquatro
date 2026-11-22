import type {Img} from './types'

// Both the Sanity image CDN and Unsplash accept the same resize params (w, h, fit, auto, q).
export function imgSrc(img: Img | undefined, opts: {w: number; h?: number; q?: number} = {w: 1200}) {
  if (!img?.url) return ''
  if (!/^https?:/.test(img.url)) return img.url // local file (e.g. /partners/x.svg)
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
