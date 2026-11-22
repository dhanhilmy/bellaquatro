'use client'
import Picture from './Picture'
import {Lightbox, MoreTile, Thumb, useLightbox} from './Gallery'
import type {Img} from '@/lib/types'

export default function ProjectGallery({
  images,
  panel,
  types,
}: {
  images: Img[]
  panel: React.ReactNode
  types?: string[]
}) {
  const lb = useLightbox(images.length)
  const rest = images.length - 2
  return (
    <>
      <div className="grid grid-cols-[1fr_122px] gap-4">
        <div className="grid h-[474px] grid-cols-[265px_1fr] overflow-hidden rounded-[3px]">
          {panel}
          <button onClick={() => lb.open(0)} className="block overflow-hidden" aria-label="Open photo gallery">
            <Picture img={images[0]} w={900} ratio={474 / 701} priority className="size-full" />
          </button>
        </div>
        <div className="flex flex-col">
          <p className="text-center text-sm font-bold">Project Type</p>
          <div className="mt-4 space-y-3.5">
            {types?.map((t) => (
              <span key={t} className="flex h-[45px] items-center justify-center rounded-[3px] border-2 border-gold text-sm font-bold text-gold">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-auto">
            <div className="mb-5 h-0.5 bg-gold" />
            {images[1] && <Thumb img={images[1]} onClick={() => lb.open(1)} className="block aspect-[122/117] w-full" />}
            {rest > 0 && <MoreTile count={rest} onClick={() => lb.open(2)} className="mt-5 aspect-[122/117] w-full" />}
          </div>
        </div>
      </div>
      <Lightbox images={images} state={lb} />
    </>
  )
}
