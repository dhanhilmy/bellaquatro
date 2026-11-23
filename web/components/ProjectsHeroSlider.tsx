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
    <section className="relative pb-[60px] max-md:pb-8" onMouseEnter={pause} onMouseLeave={resume}>
      <div className="bg-gold-gradient absolute inset-x-0 top-[250px] bottom-0 max-md:top-1/2" />
      <div className="wrap relative">
        <Link href={projectHref(p.slug)} className="relative block h-[500px] overflow-hidden rounded-base max-lg:h-[420px] max-md:h-[460px]" aria-label={p.name}>
          <Picture key={`img-${p.slug}`} img={p.gallery[0]} w={1700} ratio={500 / 1640} priority className="animate-fade size-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent max-md:bg-gradient-to-t max-md:from-black/75 max-md:via-black/30" />
          <span className="absolute top-[44px] right-[45px] max-md:top-4 max-md:right-4">
            <StatusBadge status={p.status} size="md" />
          </span>
          <div key={`text-${p.slug}`} className="animate-fade absolute top-[88px] left-[139px] text-white max-xl:left-16 max-lg:top-14 max-lg:left-10 max-md:top-auto max-md:right-5 max-md:bottom-6 max-md:left-5">
            <h2 className="max-w-[420px] text-[54px] leading-[1.1] font-bold max-lg:text-[42px] max-md:text-[30px]">{p.name}</h2>
            <p className="mt-14 text-lg font-bold max-lg:mt-8 max-md:mt-4 max-md:text-base">Product Featured</p>
            <p className="mt-1 max-w-[360px] text-base leading-snug max-md:text-sm">{p.productsUsed.map(productTitle).join(', ')}</p>
            <p className="mt-6 text-base max-md:mt-3 max-md:text-sm">
              {formatDate(p.date)} <span className="mx-1">|</span> {p.location.name}
            </p>
          </div>
        </Link>
        <div className="mt-10 flex justify-center max-md:mt-6">
          <SliderNav i={i} count={projects.length} go={go} />
        </div>
      </div>
    </section>
  )
}
