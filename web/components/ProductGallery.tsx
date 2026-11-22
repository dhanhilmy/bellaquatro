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
      <div className="grid grid-cols-[1fr_260px] gap-4">
        <div>
          <button onClick={() => lb.open(0)} className="relative block w-full overflow-hidden rounded-[3px]" aria-label="Open photo gallery">
            <Picture img={images[0]} w={1000} ratio={452 / 812} priority className="aspect-[812/452] w-full" />
            {isNew && (
              <span className="absolute top-[30px] right-0 rounded-l-[3px] bg-gold px-3.5 py-2 text-xs font-bold text-white">new</span>
            )}
          </button>
          {below}
        </div>
        <div>
          <div className="grid grid-cols-2 gap-4">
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
