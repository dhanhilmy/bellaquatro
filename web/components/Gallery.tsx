'use client'
import {useCallback, useEffect, useState} from 'react'
import Picture from './Picture'
import {ChevronIcon, CloseIcon} from './Icons'
import type {Img} from '@/lib/types'

// Main image + one thumbnail + "N+" tile, matching the design. Any of them opens the lightbox.
export function useLightbox(count: number) {
  const [index, setIndex] = useState<number | null>(null)
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + count) % count)), [count])
  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, go])
  return {index, open: setIndex, close: () => setIndex(null), go}
}

export function Lightbox({images, state}: {images: Img[]; state: ReturnType<typeof useLightbox>}) {
  if (state.index === null) return null
  const img = images[state.index]
  return (
    <div
      className="animate-fade fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
      onClick={state.close}
    >
      <button className="absolute top-6 right-8 text-white hover:text-gold max-md:top-4 max-md:right-4" aria-label="Close" onClick={state.close}>
        <CloseIcon className="size-9" />
      </button>
      <button
        className="absolute left-8 grid size-14 place-items-center max-md:bottom-6 max-md:left-[calc(50%-64px)] max-md:size-12 rounded-full border-2 border-white text-white hover:border-gold hover:text-gold"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation()
          state.go(-1)
        }}
      >
        <ChevronIcon dir="left" className="size-7" />
      </button>
      <figure className="flex max-h-[calc(86vh/var(--zoom))] max-w-[calc(78vw/var(--zoom))] flex-col items-center max-md:max-w-full max-md:px-4" onClick={(e) => e.stopPropagation()}>
        <Picture key={img.url} img={img} w={1800} priority className="animate-fade max-h-[calc(80vh/var(--zoom))] min-h-[calc(40vh/var(--zoom))] w-auto max-w-full object-contain max-md:max-h-[70vh] max-md:min-h-0" />
        <figcaption className="mt-4 text-sm text-white/80">
          {state.index + 1} / {images.length}
          {img.alt ? ` · ${img.alt}` : ''}
        </figcaption>
      </figure>
      <button
        className="absolute right-8 grid size-14 place-items-center max-md:right-[calc(50%-64px)] max-md:bottom-6 max-md:size-12 rounded-full border-2 border-white text-white hover:border-gold hover:text-gold"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation()
          state.go(1)
        }}
      >
        <ChevronIcon className="size-7" />
      </button>
    </div>
  )
}

export function MoreTile({count, onClick, className = ''}: {count: number; onClick: () => void; className?: string}) {
  return (
    <button
      onClick={onClick}
      className={`grid place-items-center rounded-[3px] bg-black text-[26px] font-bold text-white transition-colors hover:bg-olive ${className}`}
      aria-label={`View all ${count} more photos`}
    >
      {count}+
    </button>
  )
}

export function Thumb({img, onClick, className = ''}: {img: Img; onClick: () => void; className?: string}) {
  return (
    <button onClick={onClick} className={`overflow-hidden rounded-[3px] ${className}`} aria-label="Open photo">
      <Picture img={img} w={260} ratio={1} className="size-full transition-transform duration-500 hover:scale-105" />
    </button>
  )
}
