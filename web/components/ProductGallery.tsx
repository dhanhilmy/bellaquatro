'use client'
import Picture from './Picture'
import {Lightbox, MoreTile, Thumb, useLightbox} from './Gallery'
import type {Img} from '@/lib/types'

type Props = {images: Img[]; isNew?: boolean; below: React.ReactNode; aside: React.ReactNode}

export default function ProductGallery({images, isNew, below, aside}: Props) {
  const lb = useLightbox(images.length)
  const rest = images.length - 2
  return (
    <>
      {/* Below 1280px the two columns collapse into one: photo, thumbnails + specs, then the description.
          `contents` lets the left column's children join the grid so `order` can rearrange them. */}
      {/* photo on 8 of the article's 10 columns, thumbnails and specs on the last 2 (page columns 11–12) */}
      <div className="grid grid-cols-[1fr_calc((100%-9*var(--grid-gutter))/5+var(--grid-gutter))] gap-[var(--grid-gutter)] max-xl:grid-cols-1 max-xl:gap-4">
        <div className="max-xl:contents">
          <button onClick={() => lb.open(0)} className="relative block w-full overflow-hidden rounded-base max-xl:order-1" aria-label="Open photo gallery">
            <Picture img={images[0]} w={1000} ratio={452 / 812} priority className="aspect-[812/452] w-full" />
            {isNew && (
              <span className="absolute top-[30px] right-0 rounded-l-base bg-gold px-3.5 py-2 text-xs font-bold text-white max-md:top-4">new</span>
            )}
          </button>
          <div className="max-xl:order-3">{below}</div>
        </div>
        <div className="max-xl:order-2">
          <div className="grid grid-cols-2 gap-4 max-xl:grid-cols-4 max-md:grid-cols-3 max-md:gap-3">
            {images[1] ? <Thumb img={images[1]} onClick={() => lb.open(1)} className="aspect-[122/117]" /> : <div />}
            {rest > 0 && <MoreTile count={rest} onClick={() => lb.open(2)} className="aspect-[122/117]" />}
          </div>
          {aside}
        </div>
      </div>
      <Lightbox images={images} state={lb} />
    </>
  )
}
