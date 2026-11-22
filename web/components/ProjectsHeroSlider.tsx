'use client'
import Link from 'next/link'
import Picture from './Picture'
import SliderNav from './SliderNav'
import StatusBadge from './StatusBadge'
import {productTitle} from './ProductCard'
import {useSlider} from './useSlider'
import {formatDate, projectHref} from '@/lib/site'
import type {Project} from '@/lib/types'

export default function ProjectsHeroSlider({projects}: {projects: Project[]}) {
  const {i, go, pause, resume} = useSlider(projects.length)
  const p = projects[i]
  if (!p) return null
  return (
    <section className="relative pb-[60px]" onMouseEnter={pause} onMouseLeave={resume}>
      <div className="bg-gold-gradient absolute inset-x-0 top-[250px] bottom-0" />
      <div className="wrap relative">
        <Link href={projectHref(p.slug)} className="relative block h-[500px] overflow-hidden rounded-[3px]" aria-label={p.name}>
          <Picture key={`img-${p.slug}`} img={p.gallery[0]} w={1700} ratio={500 / 1640} priority className="animate-fade size-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
          <span className="absolute top-[44px] right-[45px]">
            <StatusBadge status={p.status} size="md" />
          </span>
          <div key={`text-${p.slug}`} className="animate-fade absolute top-[88px] left-[139px] text-white">
            <h2 className="max-w-[420px] text-[54px] leading-[1.1] font-bold">{p.name}</h2>
            <p className="mt-14 text-lg font-bold">Product Featured</p>
            <p className="mt-1 max-w-[360px] text-lg leading-snug">{p.productsUsed.map(productTitle).join(', ')}</p>
            <p className="mt-6 text-lg">
              {formatDate(p.date)} <span className="mx-1">|</span> {p.location.name}
            </p>
          </div>
        </Link>
        <div className="mt-10 flex justify-center">
          <SliderNav i={i} count={projects.length} go={go} />
        </div>
      </div>
    </section>
  )
}
