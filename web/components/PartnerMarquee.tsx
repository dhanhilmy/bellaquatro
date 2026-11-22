/* eslint-disable @next/next/no-img-element */
import {imgSrc} from '@/lib/image'
import type {Partner} from '@/lib/types'

export default function PartnerMarquee({title, partners}: {title?: string; partners: Partner[]}) {
  if (!partners.length) return null
  const row = [...partners, ...partners]
  return (
    <section className="bg-olive pt-[60px] pb-12">
      <h2 className="text-center text-2xl text-gold">{title}</h2>
      <div className="group mt-9 overflow-hidden" aria-label="Partner logos">
        <ul className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
          {row.map((p, idx) => (
            <li key={idx} className="flex h-[120px] w-[356px] shrink-0 items-center justify-center" aria-hidden={idx >= partners.length}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={idx >= partners.length ? -1 : 0}>
                <img
                  src={imgSrc(p.logo, {w: 400})}
                  alt={p.name}
                  className="max-h-[56px] w-auto opacity-90 brightness-0 invert transition-opacity hover:opacity-100"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
