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
      {/* Below 1280px the side column (project types + thumbnails) moves under the photo.
          On phones the stats panel also moves under the photo. */}
      <div className="grid grid-cols-[1fr_122px] gap-4 max-xl:grid-cols-1 max-xl:gap-6">
        <div className="grid h-[474px] grid-cols-[265px_1fr] overflow-hidden rounded-[3px] max-xl:grid-cols-[240px_1fr] max-lg:h-[420px] max-md:h-auto max-md:grid-cols-1">
          {panel}
          <button onClick={() => lb.open(0)} className="block overflow-hidden max-md:order-first max-md:h-[260px]" aria-label="Open photo gallery">
            <Picture img={images[0]} w={900} ratio={474 / 701} priority className="size-full" />
          </button>
        </div>
        <div className="flex flex-col">
          <p className="text-center text-sm font-bold max-xl:text-left">Project Type</p>
          <div className="mt-4 space-y-3.5 max-xl:flex max-xl:flex-wrap max-xl:gap-3 max-xl:space-y-0">
            {types?.map((t) => (
              <span key={t} className="flex h-[45px] items-center justify-center rounded-[3px] border-2 border-gold text-sm font-bold text-gold max-xl:px-6">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-auto max-xl:mt-6 max-xl:grid max-xl:grid-cols-6 max-xl:gap-3 max-md:grid-cols-3">
            <div className="mb-5 h-0.5 bg-gold max-xl:hidden" />
            {images[1] && <Thumb img={images[1]} onClick={() => lb.open(1)} className="block aspect-[122/117] w-full" />}
            {rest > 0 && <MoreTile count={rest} onClick={() => lb.open(2)} className="mt-5 aspect-[122/117] w-full max-xl:mt-0" />}
          </div>
        </div>
      </div>
      <Lightbox images={images} state={lb} />
    </>
  )
}
