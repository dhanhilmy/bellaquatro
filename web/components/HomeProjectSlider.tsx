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
    <div className="grid h-[449px] grid-cols-[980px_1fr]" onMouseEnter={pause} onMouseLeave={resume}>
      <Link href={projectHref(p.slug)} className="relative block overflow-hidden" aria-label={p.name}>
        <Picture key={p.slug} img={p.gallery[0]} w={1000} ratio={449 / 980} className="animate-fade size-full" />
        <span className="absolute top-[30px] right-[30px]">
          <StatusBadge status={p.status} size="lg" />
        </span>
      </Link>
      <div className="relative bg-[linear-gradient(90deg,#b5875a_0%,#c99f72_100%)] pt-[58px] pr-10 pl-[54px] text-white">
        <div className="absolute inset-y-0 left-full w-[50vw] bg-[#c99f72]" aria-hidden />
        <div key={p.slug} className="animate-fade">
          <Link href={projectHref(p.slug)} className="block max-w-[300px] text-[42px] leading-[1.18] font-bold hover:underline">
            {p.name}
          </Link>
          <p className="mt-10 text-lg font-bold">Product Featured</p>
          <p className="mt-1 max-w-[300px] text-[15px] leading-snug">{p.productsUsed.map(productTitle).join(', ')}</p>
          <p className="mt-6 text-[15px]">
            {formatDate(p.date)} <span className="mx-1">|</span> {p.location.name}
          </p>
        </div>
        <div className="absolute bottom-[42px] left-[54px]">
          <SliderNav i={i} count={projects.length} go={go} />
        </div>
      </div>
    </div>
  )
}
