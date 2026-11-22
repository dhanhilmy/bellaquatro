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
    <Link href={productHref(p)} className="group relative col-span-4 block aspect-[537/447] overflow-hidden rounded-base">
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
      <section className="relative h-[clamp(640px,calc(100vh/var(--zoom)-112px),963px)] overflow-hidden max-md:h-[clamp(480px,calc(100svh-64px),640px)]">
        <Picture img={home.heroImage} w={1920} priority className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
        <div className="wrap grid-12 relative h-full content-center">
          <div className="col-start-2 col-end-[-1] max-lg:col-span-full">
            <h1 className="max-w-[420px] text-[60px] leading-[1.1] max-md:max-w-[300px] max-md:text-[40px] font-bold whitespace-pre-line text-white">{home.heroTitle}</h1>
            {home.heroButtonLabel && (
              <Link
                href={home.heroButtonLink || '/products/'}
                className="mt-7 inline-flex h-[72px] w-[246px] max-md:h-14 max-md:w-[200px] items-center justify-center rounded-base bg-gold text-base font-bold text-white transition-colors hover:bg-gold-dark"
              >
                {home.heroButtonLabel}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Spaces We've Shaped. The hero button can link here with "#spaces"; scroll-mt keeps the title below the sticky header. */}
      <section id="spaces" className="scroll-mt-28 overflow-x-clip max-lg:scroll-mt-20 max-md:scroll-mt-16">
        <div className="wrap grid-12 items-center pt-[42px] pb-10 max-xl:gap-y-6 max-xl:pt-12">
          <h2 className="title-gold col-span-5 text-[56px] max-xl:col-span-full max-lg:text-5xl max-md:text-4xl">{home.projectsTitle}</h2>
          <p className="col-span-4 text-[22px] leading-[1.45] max-xl:col-span-full max-xl:max-w-[560px] max-md:text-lg">{home.projectsText}</p>
          <Link href="/projects/" className={`${seeAll} col-span-3 justify-self-end max-xl:col-span-full max-xl:justify-self-start`}>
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
        <div className="grid-12 items-start gap-y-[var(--grid-gutter)]">
          {fresh.map((p) => (
            <Tile key={p.slug} p={p} />
          ))}
          <div className="col-span-4 max-xl:order-first max-xl:col-span-full">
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
        <div className="grid-12 items-start gap-y-[var(--grid-gutter)]">
          <div className="col-span-4 max-xl:col-span-full">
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
