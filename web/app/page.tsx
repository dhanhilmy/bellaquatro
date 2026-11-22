import Link from 'next/link'
import Picture from '@/components/Picture'
import HomeProjectSlider from '@/components/HomeProjectSlider'
import PartnerMarquee from '@/components/PartnerMarquee'
import {productTitle} from '@/components/ProductCard'
import {getHomePage, getPartners, getProductCards, getProducts, getProjects, toCard} from '@/lib/data'
import {productHref} from '@/lib/site'
import type {ProductCard} from '@/lib/types'

const seeAll = 'btn-outline-gold h-20 w-[276px] text-lg'

function Tile({p}: {p: ProductCard}) {
  return (
    <Link href={productHref(p)} className="group relative block aspect-[537/447] overflow-hidden rounded-[3px]">
      <Picture img={p.image} w={700} ratio={447 / 537} className="size-full transition-transform duration-700 group-hover:scale-105" />
      <span className="card-shade absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="absolute bottom-6 left-7 translate-y-2 text-lg font-bold text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
        {productTitle(p)}
      </span>
    </Link>
  )
}

export default async function Home() {
  const [home, projects, partners, products, full] = await Promise.all([
    getHomePage(),
    getProjects(),
    getPartners(),
    getProductCards(),
    getProducts(),
  ])
  const featured = projects.filter((p) => p.showOnHome)
  const fresh = products.filter((p) => p.isNew).slice(0, 2)
  const designerPicks = full.filter((p) => p.isDesignersPick).slice(0, 2).map(toCard)

  return (
    <>
      {/* Hero */}
      <section className="relative h-[clamp(640px,calc(100vh-112px),963px)] overflow-hidden">
        <Picture img={home.heroImage} w={1920} priority className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
        <div className="wrap relative flex h-full flex-col justify-center">
          <div className="pl-[140px]">
            <h1 className="max-w-[420px] text-[60px] leading-[1.1] font-bold whitespace-pre-line text-white">{home.heroTitle}</h1>
            {home.heroButtonLabel && (
              <Link
                href={home.heroButtonLink || '/products/'}
                className="mt-7 inline-flex h-[72px] w-[246px] items-center justify-center bg-gold text-base font-bold text-white transition-colors hover:bg-gold-dark"
              >
                {home.heroButtonLabel}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Spaces We've Shaped */}
      <section className="overflow-x-clip">
        <div className="wrap flex items-center gap-16 pt-[42px] pb-10">
          <h2 className="title-gold shrink-0 text-[56px]">{home.projectsTitle}</h2>
          <p className="max-w-[560px] text-[22px] leading-[1.45]">{home.projectsText}</p>
          <Link href="/projects/" className={`${seeAll} ml-auto shrink-0`}>
            see all here
          </Link>
        </div>
        <div className="relative">
          <div className="absolute inset-x-0 top-1/2 bottom-0 bg-olive" aria-hidden />
          <div className="wrap relative">
            <HomeProjectSlider projects={featured} />
          </div>
        </div>
      </section>

      <PartnerMarquee title={home.partnersTitle} partners={partners} />

      {/* Explore What's New */}
      <section className="wrap pt-[66px]">
        <div className="grid grid-cols-[1fr_1fr_1fr] items-start gap-[43px]">
          {fresh.map((p) => (
            <Tile key={p.slug} p={p} />
          ))}
          <div className="pl-[52px]">
            <h2 className="title-gold">{home.whatsNewTitle}</h2>
            <p className="mt-14 text-[22px] leading-[1.45]">{home.whatsNewText}</p>
            <Link href="/products/new/" className={`${seeAll} mt-14`}>
              see all here
            </Link>
          </div>
        </div>
        <hr className="mt-[66px] border-t-2 border-gold" />
      </section>

      {/* Designer's Pick */}
      <section className="wrap pt-[66px] pb-[42px]">
        <div className="grid grid-cols-[1fr_1fr_1fr] items-start gap-[43px]">
          <div>
            <h2 className="title-gold">{home.designersPickTitle}</h2>
            <p className="mt-[72px] text-[22px] leading-[1.45]">{home.designersPickText}</p>
            <Link href="/products/" className={`${seeAll} mt-14`}>
              see all here
            </Link>
          </div>
          {designerPicks.map((p) => (
            <Tile key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </>
  )
}
