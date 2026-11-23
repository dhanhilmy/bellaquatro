import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import PageIntro from '@/components/PageIntro'
import CategoryTiles from '@/components/CategoryTiles'
import CatalogLayout, {productGroups} from '@/components/CatalogLayout'
import ProductCatalog from '@/components/ProductCatalog'
import {getCategories, getProductCards} from '@/lib/data'

type Params = Promise<{category: string}>

export async function generateStaticParams() {
  // "new" has its own static route
  return (await getCategories()).filter((c) => c.slug !== 'new').map((c) => ({category: c.slug}))
}

export async function generateMetadata({params}: {params: Params}): Promise<Metadata> {
  const {category} = await params
  const c = (await getCategories()).find((x) => x.slug === category)
  return {title: c?.name, description: c?.description}
}

export default async function CategoryPage({params}: {params: Params}) {
  const {category} = await params
  const [categories, products] = await Promise.all([getCategories(), getProductCards()])
  const cat = categories.find((c) => c.slug === category)
  if (!cat) notFound()
  return (
    <>
      <PageIntro grid title={cat.name} text={cat.description} />
      <CategoryTiles categories={categories} active={cat.slug} />
      <CatalogLayout grid kind="products" groups={productGroups(categories)}>
        <ProductCatalog title={cat.name} products={products.filter((p) => p.category.slug === cat.slug)} categories={categories} />
      </CatalogLayout>
    </>
  )
}
