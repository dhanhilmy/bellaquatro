import Link from 'next/link'
import Picture from './Picture'
import {productHref} from '@/lib/site'
import type {ProductCard as P} from '@/lib/types'

export const productTitle = (p: {name: string; typeLabel?: string}) => (p.typeLabel ? `${p.name} Type ${p.typeLabel}` : p.name)

export default function ProductCard({product, size = 'lg'}: {product: P; size?: 'lg' | 'sm'}) {
  const sm = size === 'sm'
  return (
    <Link
      href={productHref(product)}
      className={`group relative block overflow-hidden rounded-[3px] ${sm ? 'h-[172px] w-[138px]' : 'aspect-[260/320]'}`}
    >
      <Picture
        img={product.image}
        w={sm ? 140 : 320}
        ratio={320 / 260}
        className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
      />
      <div className="card-shade absolute inset-0" />
      {product.isNew && !sm && (
        <span className="absolute top-[22px] right-0 rounded-l-[3px] bg-gold px-3.5 py-2 text-xs max-md:top-3 max-md:px-2.5 max-md:py-1.5 font-bold text-white">
          new
        </span>
      )}
      <span
        className={`absolute font-bold text-white ${
          sm ? 'bottom-3 left-4 max-w-[100px] text-[9px] leading-tight' : 'inset-x-8 bottom-7 max-w-[180px] text-lg leading-tight max-md:inset-x-4 max-md:bottom-4 max-md:text-[15px]'
        }`}
      >
        {productTitle(product)}
      </span>
    </Link>
  )
}
