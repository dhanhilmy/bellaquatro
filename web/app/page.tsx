import Link from 'next/link'
import Picture from '@/components/Picture'
import HomeProjectSlider from '@/components/HomeProjectSlider'
import PartnerMarquee from '@/components/PartnerMarquee'
import {productTitle} from '@/components/ProductCard'
import {getHomePage, getPartners, getProductCards, getProducts, getProjects, toCard} from '@/lib/data'
import {productHref} from '@/lib/site'
import type {ProductCard} from '@/lib/types'
import type {Metadata} from 'next'
import {imgSrc} from '@/lib/image'

// Home keeps the site-wide title from layout.tsx unless the Home page's SEO group says otherwise.
export async function generateMetadata(): Promise<Metadata> {
  const {seo} = await getHomePage()
  const image = imgSrc(seo?.image, {w: 1200, h: 630})
  return {
    ...(seo?.title && {title: {absolute: seo.title}}),
    ...(seo?.description && {description: seo.description}),
    ...(image && {openGraph: {images: [image]}}),
  }
}

const seeAll = 'btn-outline-gold h-20 w-[276px] text-lg max-md:h-14 max-md:w-[220px] max-md:text-base'

function Tile({p}: {p: ProductCard}) {
  return (
    <Link href={productHref(p)} className="group relative block aspect-[537/447] overflow-hidden rounded-[3px]">
      <Picture img={p.image} w={700} ratio={447 / 537} className="size-full transition-transform duration-700 group-hover:scale-105" />
      <span className="card-shade absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 max-lg:opacity-100" />
      <span className="absolute bottom-6 left-7 translate-y-2 text-lg font-bold text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100 max-md:bottom-4 max-md:left-5">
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
      <section className="relative h-[clamp(640px,calc(100vh-112px),963px)] overflow-hidden max-md:h-[clamp(480px,calc(100svh-64px),640px)]">
        <Picture img={home.heroImage} w={1920} priority className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
        <div className="wrap relative flex h-full flex-col justify-center">
          <div className="pl-[140px] max-xl:pl-16 max-lg:pl-0">
            <h1 className="max-w-[420px] text-[60px] leading-[1.1] max-md:max-w-[300px] max-md:text-[40px] font-bold whitespace-pre-line text-white">{home.heroTitle}</h1>
            {home.heroButtonLabel && (
              <Link
                href={home.heroButtonLink || '/products/'}
                className="mt-7 inline-flex h-[72px] w-[246px] max-md:h-14 max-md:w-[200px] items-center justify-center bg-gold text-base font-bold text-white transition-colors hover:bg-gold-dark"
              >
                {home.heroButtonLabel}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Spaces We've Shaped */}
      <section className="overflow-x-clip">
        <div className="wrap flex items-center gap-16 pt-[42px] pb-10 max-xl:flex-col max-xl:items-start max-xl:gap-6 max-xl:pt-12">
          <h2 className="title-gold shrink-0 text-[56px] max-lg:text-5xl max-md:text-4xl">{home.projectsTitle}</h2>
          <p className="max-w-[560px] text-[22px] leading-[1.45] max-md:text-lg">{home.projectsText}</p>
          <Link href="/projects/" className={`${seeAll} ml-auto shrink-0 max-xl:ml-0`}>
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
      <section className="wrap pt-[66px] max-md:pt-12">
        <div className="grid grid-cols-[1fr_1fr_1fr] items-start gap-[43px] max-xl:gap-8 max-lg:grid-cols-2 max-lg:gap-6 max-sm:grid-cols-1">
          {fresh.map((p) => (
            <Tile key={p.slug} p={p} />
          ))}
          <div className="pl-[52px] max-xl:pl-0 max-lg:order-first max-lg:col-span-2 max-sm:col-span-1">
            <h2 className="title-gold">{home.whatsNewTitle}</h2>
            <p className="mt-14 text-[22px] leading-[1.45] max-lg:mt-6 max-md:text-lg">{home.whatsNewText}</p>
            <Link href="/products/new/" className={`${seeAll} mt-14 max-lg:mt-8`}>
              see all here
            </Link>
          </div>
        </div>
        <hr className="mt-[66px] border-t-2 border-gold max-md:mt-12" />
      </section>

      {/* Designer's Pick */}
      <section className="wrap pt-[66px] pb-[42px] max-md:pt-12">
        <div className="grid grid-cols-[1fr_1fr_1fr] items-start gap-[43px] max-xl:gap-8 max-lg:grid-cols-2 max-lg:gap-6 max-sm:grid-cols-1">
          <div className="max-lg:col-span-2 max-sm:col-span-1">
            <h2 className="title-gold">{home.designersPickTitle}</h2>
            <p className="mt-[72px] text-[22px] leading-[1.45] max-lg:mt-6 max-md:text-lg">{home.designersPickText}</p>
            <Link href="/products/" className={`${seeAll} mt-14 max-lg:mt-8`}>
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
