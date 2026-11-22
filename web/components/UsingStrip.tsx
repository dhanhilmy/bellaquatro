import ProductCard from './ProductCard'
import type {ProductCard as P} from '@/lib/types'

// "What We're Using" tab + grey band that bleeds to the right edge of the viewport
export default function UsingStrip({title, products}: {title: string; products: P[]}) {
  if (!products.length) return null
  return (
    <section className="relative mt-10">
      <div className="absolute top-[22px] right-[calc(50%-50vw/var(--zoom))] bottom-0 left-[-16px] bg-mist" />
      <div className="relative">
        <h2 className="inline-flex h-[45px] w-[276px] items-center justify-center rounded-t-[3px] bg-olive text-sm font-bold text-white">
          {title}
        </h2>
        <div className="flex flex-wrap gap-2 pt-3.5 pb-5">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} size="sm" />
          ))}
        </div>
      </div>
    </section>
  )
}
