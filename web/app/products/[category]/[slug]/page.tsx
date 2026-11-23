import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import CatalogLayout, {productGroups} from '@/components/CatalogLayout'
import ProductGallery from '@/components/ProductGallery'
import {productTitle} from '@/components/ProductCard'
import RichText from '@/components/RichText'
import UsingStrip from '@/components/UsingStrip'
import {getCategories, getProduct, getProducts, getSettings} from '@/lib/data'
import {imgSrc} from '@/lib/image'
import {buildOrderLink} from '@/lib/whatsapp'
import {productHref, SITE_URL} from '@/lib/site'
import type {Specs} from '@/lib/types'

type Params = Promise<{category: string; slug: string}>

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({category: p.category.slug, slug: p.slug}))
}

export async function generateMetadata({params}: {params: Params}): Promise<Metadata> {
  const {category, slug} = await params
  const p = await getProduct(category, slug)
  if (!p) return {}
  const desc = p.description?.[0]?.children?.map((c) => ('text' in c ? c.text : '')).join('') as string | undefined
  return {
    title: productTitle(p),
    description: desc,
    openGraph: {images: p.gallery[0] ? [imgSrc(p.gallery[0], {w: 1200, h: 630})] : []},
  }
}

const SPEC_ORDER: [keyof Specs, string][] = [
  ['materials', 'Materials'],
  ['type', 'Type'],
  ['color', 'Color'],
  ['installation', 'Installation'],
  ['weight', 'Weight'],
  ['thickness', 'Thickness'],
  ['finishing', 'Finishing'],
]

export default async function ProductPage({params}: {params: Params}) {
  const {category, slug} = await params
  const [product, categories, settings] = await Promise.all([getProduct(category, slug), getCategories(), getSettings()])
  if (!product) notFound()

  const title = productTitle(product)
  const url = `${SITE_URL}${productHref(product)}`
  const specs = SPEC_ORDER.filter(([k]) => product.specs?.[k])
  const order = (option: 'product' | 'install') =>
    buildOrderLink(settings, {product: product.name, type: product.typeLabel, option, url})

  return (
    <CatalogLayout grid sidebarSearch kind="products" groups={productGroups(categories)}>
      {/* columns 3–12 */}
      <article className="col-span-10 min-w-0 max-xl:col-span-5 max-lg:col-span-full">
        <header className="flex items-center gap-7 max-md:gap-4">
          <h1 className="title-gold">{title}</h1>
          <div className="bar-fade h-[79px] flex-1 rounded-base max-xl:min-w-12 max-md:h-12" />
        </header>
        <nav className="mt-3 text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/products/" className="hover:text-gold">
            Products
          </Link>{' '}
          /{' '}
          <Link href={`/products/${product.category.slug}/`} className="hover:text-gold">
            {product.category.name}
          </Link>{' '}
          / <span className="text-ink">{title}</span>
        </nav>

        <div className="mt-6">
          <ProductGallery
            images={product.gallery}
            isNew={product.isNew}
            below={<RichText value={product.description} className="mt-12 max-w-[780px] text-lg leading-[1.75] text-ink/90 max-xl:mt-10 max-md:text-base" />}
            aside={
              <>
                <div className="mt-6 flex items-center gap-4">
                  <h2 className="shrink-0 text-sm font-bold">Product Overview</h2>
                  <span className="h-0.5 flex-1 bg-gold" />
                </div>
                <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-base border-2 border-mist">
                  {specs.map(([k, label]) => (
                    <div key={k} className="border-mist px-3 py-5 text-center text-sm odd:border-r-2 [&:not(:nth-last-child(-n+2))]:border-b-2">
                      <dt className="font-bold">{label}</dt>
                      <dd className="mt-3 text-ink/80">{product.specs?.[k]}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={order('product')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold mt-4 h-[60px] w-full rounded-base text-sm"
                >
                  Buy Product Only
                </a>
                <a
                  href={order('install')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold-gradient mt-3.5 flex h-[60px] w-full items-center justify-center rounded-base text-sm font-bold text-white hover:brightness-105"
                >
                  Buy Product + Installation
                </a>
                <Link href="/about/" className="mt-2 block text-center text-[10px] text-muted underline hover:text-gold">
                  Still unsure? Learn more about what makes us different
                </Link>
              </>
            }
          />
        </div>

        <UsingStrip title="Related Products" products={product.relatedProducts} />

        {product.projects.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold">Used in Our Projects</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {product.projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}/`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-base border-2 border-gold px-5 py-2 text-sm font-bold text-gold hover:bg-gold hover:text-white"
                  >
                    {p.name} <span className="font-normal opacity-80">· {p.location}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </CatalogLayout>
  )
}
