/* eslint-disable @next/next/no-img-element */
import {imgSrc, imgSrcSet} from '@/lib/image'
import type {Img} from '@/lib/types'

type Props = {
  img?: Img
  w: number
  ratio?: number // height / width, crops when set
  className?: string
  priority?: boolean
  alt?: string
}

export default function Picture({img, w, ratio, className = '', priority, alt}: Props) {
  if (!img?.url) return <div className={`bg-mist ${className}`} />
  return (
    <img
      src={imgSrc(img, {w, h: ratio ? Math.round(w * ratio) : undefined})}
      srcSet={imgSrcSet(img, w, ratio)}
      alt={alt ?? img.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`object-cover ${className}`}
    />
  )
}
