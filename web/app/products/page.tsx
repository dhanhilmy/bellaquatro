import type {Metadata} from 'next'
import PageIntro from '@/components/PageIntro'
import CategoryTiles from '@/components/CategoryTiles'
import CatalogLayout, {productGroups} from '@/components/CatalogLayout'
import ProductCatalog from '@/components/ProductCatalog'
import {getCategories, getHomePage, getProductCards} from '@/lib/data'

export const metadata: Metadata = {title: 'Products'}

export default async function ProductsPage() {
  const [home, categories, products] = await Promise.all([getHomePage(), getCategories(), getProductCards()])
  return (
    <>
      <PageIntro grid title={home.designersPickTitle} text={home.designersPickText} />
      <CategoryTiles categories={categories} />
      <CatalogLayout grid kind="products" groups={productGroups(categories)}>
        <ProductCatalog title="All Products" products={products} categories={categories} />
      </CatalogLayout>
    </>
  )
}
