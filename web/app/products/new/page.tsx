import type {Metadata} from 'next'
import PageIntro from '@/components/PageIntro'
import CatalogLayout, {productGroups} from '@/components/CatalogLayout'
import ProductCatalog from '@/components/ProductCatalog'
import {getCategories, getHomePage, getProductCards} from '@/lib/data'

export const metadata: Metadata = {title: 'New Products'}

export default async function NewProductsPage() {
  const [home, categories, products] = await Promise.all([getHomePage(), getCategories(), getProductCards()])
  return (
    <>
      <PageIntro grid title={home.whatsNewTitle} text={home.whatsNewText} />
      <CatalogLayout grid kind="products" groups={productGroups(categories)}>
        <ProductCatalog title="New Product" products={products.filter((p) => p.isNew)} categories={categories} />
      </CatalogLayout>
    </>
  )
}
