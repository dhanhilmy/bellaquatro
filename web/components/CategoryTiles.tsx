import Link from 'next/link'
import type {Category} from '@/lib/types'

export default function CategoryTiles({categories, active}: {categories: Category[]; active?: string}) {
  return (
    <section className="bg-mist py-[59px] max-md:py-8">
      {/* below 1280px the tiles become a row you can swipe sideways */}
      <div className="wrap flex gap-4 max-xl:snap-x max-xl:overflow-x-auto max-xl:pb-3 max-md:gap-3">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/products/${c.slug}/`}
            aria-current={active === c.slug ? 'page' : undefined}
            className={`flex h-[110px] flex-1 items-center max-xl:min-w-[200px] max-xl:snap-start max-md:h-[72px] max-md:min-w-[150px] max-md:text-lg justify-center rounded-[3px] px-3 text-center text-2xl font-bold shadow-[0_3px_6px_rgba(0,0,0,0.16)] transition-colors ${
              active === c.slug ? 'bg-gold text-white' : 'bg-white text-gold hover:bg-gold hover:text-white'
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>
    </section>
  )
}
