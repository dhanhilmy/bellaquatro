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
      {/* panel + photo on 9 of the article's 10 columns (page 3–11), types and thumbnails on page column 12 */}
      <div className="grid grid-cols-[1fr_calc((100%-9*var(--grid-gutter))/10)] gap-[var(--grid-gutter)] max-xl:grid-cols-1 max-xl:gap-6">
        {/* the stats panel spans two page columns (of the nine here, with their gutter) */}
        <div className="grid h-[474px] grid-cols-[calc((100%-8*var(--grid-gutter))/9*2+var(--grid-gutter))_1fr] overflow-hidden rounded-base max-xl:grid-cols-[240px_1fr] max-lg:h-[420px] max-md:h-auto max-md:grid-cols-1">
          {panel}
          <button onClick={() => lb.open(0)} className="block overflow-hidden max-md:order-first max-md:h-[260px]" aria-label="Open photo gallery">
            <Picture img={images[0]} w={900} ratio={474 / 701} priority className="size-full" />
          </button>
        </div>
        <div className="flex flex-col">
          <p className="text-center text-sm font-bold max-xl:text-left">Project Type</p>
          <div className="mt-4 space-y-3.5 max-xl:flex max-xl:flex-wrap max-xl:gap-3 max-xl:space-y-0">
            {types?.map((t) => (
              <span key={t} className="flex h-[45px] items-center justify-center rounded-base border-2 border-gold text-sm font-bold text-gold max-xl:px-6">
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
