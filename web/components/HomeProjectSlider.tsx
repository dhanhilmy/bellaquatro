'use client'
import Link from 'next/link'
import Picture from './Picture'
import SliderNav from './SliderNav'
import StatusBadge from './StatusBadge'
import {productTitle} from './ProductCard'
import {useSlider} from './useSlider'
import {formatDate, projectHref} from '@/lib/site'
import type {Project} from '@/lib/types'

export default function HomeProjectSlider({projects}: {projects: Project[]}) {
  const {i, go, pause, resume} = useSlider(projects.length)
  const p = projects[i]
  if (!p) return null
  return (
    <div className="grid-12 h-[449px] max-lg:h-[380px] max-md:h-auto" onMouseEnter={pause} onMouseLeave={resume}>
      <Link href={projectHref(p.slug)} className="relative col-span-7 block overflow-hidden rounded-l-base max-md:rounded-l-none max-md:rounded-t-base max-xl:col-span-5 max-md:col-span-full max-md:h-[240px]" aria-label={p.name}>
        <Picture key={p.slug} img={p.gallery[0]} w={1000} ratio={449 / 980} className="animate-fade size-full" />
        <span className="absolute top-[30px] right-[30px] max-md:top-4 max-md:right-4">
          <StatusBadge status={p.status} size="lg" />
        </span>
      </Link>
      {/* Spans its columns plus the gutter before it, so it touches the photo. Dark to light, so the white
          text sits on the dark end (designer's revision). */}
      <div className="relative col-span-5 -ml-[var(--grid-gutter)] max-xl:col-span-3 max-md:col-span-full max-md:ml-0 bg-[linear-gradient(90deg,#9a6a38_0%,#c79c6e_100%)] pt-[58px] pr-10 pl-[54px] text-white max-lg:pt-10 max-lg:pl-10 max-md:px-6 max-md:pt-8 max-md:pb-24">
        <div className="absolute inset-y-0 left-full w-[calc(50vw/var(--zoom))] bg-[#c79c6e] max-md:hidden" aria-hidden />
        <div key={p.slug} className="animate-fade">
          <Link href={projectHref(p.slug)} className="block max-w-[300px] text-[28px] leading-tight font-bold hover:underline max-md:text-2xl">
            {p.name}
          </Link>
          <p className="mt-10 text-lg font-bold max-lg:mt-6">Product Featured</p>
          <p className="mt-1 max-w-[300px] text-[15px] leading-snug">{p.productsUsed.map(productTitle).join(', ')}</p>
          <p className="mt-6 text-[15px]">
            {formatDate(p.date)} <span className="mx-1">|</span> {p.location.name}
          </p>
        </div>
        <div className="absolute bottom-[42px] left-[54px] max-lg:bottom-8 max-lg:left-10 max-md:left-6">
          <SliderNav i={i} count={projects.length} go={go} />
        </div>
      </div>
    </div>
  )
}
