'use client'
import Link from 'next/link'
import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useState} from 'react'
import {ChevronIcon, SearchIcon} from './Icons'

type Item = {label: string; href: string}

type Props = {
  kind: 'products' | 'projects'
  groups: Item[] // categories or locations
  /** Two-column sidebar on the 12-column grid: tighter spacing, and the search lives in the listing bar. */
  compact?: boolean
  /** Show the search box in the compact sidebar (detail pages). */
  search?: boolean
}

function Tt() {
  // decorative "tt" mark from the design, drawn in a slightly lighter olive
  return (
    <svg viewBox="0 0 170 470" className="pointer-events-none absolute right-0 bottom-0 h-[470px] max-lg:hidden" aria-hidden>
      <g fill="#3d3f2e">
        <path d="M70 0h56v60a40 40 0 0 0 40 40h4v72H70z" />
        <rect x="0" y="216" width="170" height="30" />
        <rect x="40" y="172" width="26" height="298" />
        <rect x="0" y="320" width="170" height="30" />
        <rect x="0" y="406" width="170" height="30" />
      </g>
    </svg>
  )
}

export default function SideNav({kind, groups, compact, search}: Props) {
  const pathname = usePathname() || ''
  const params = useSearchParams()
  const router = useRouter()
  // The search box mirrors ?q= in the URL. When the URL changes elsewhere (the × on the search chip,
  // a sidebar link), copy the new value in, so the box never shows a search that is no longer applied.
  const urlQ = params.get('q') ?? ''
  const [q, setQ] = useState(urlQ)
  const [syncedQ, setSyncedQ] = useState(urlQ)
  if (urlQ !== syncedQ) {
    setSyncedQ(urlQ)
    setQ(urlQ)
  }
  const [navOpen, setNavOpen] = useState(false) // below 1024px the link tree is collapsed

  const base = `/${kind}/`
  const isProducts = kind === 'products'
  const newHref = isProducts ? '/products/new/' : '/projects/?status=ongoing'
  // the filter popup can select several locations: ?location=jakarta,bali
  const locs = (params.get('location') ?? '').split(',').filter(Boolean)

  const isNewActive = isProducts ? pathname.startsWith('/products/new') : params.get('status') === 'ongoing' && !locs.length
  const isGroupActive = (href: string) =>
    isProducts ? pathname.startsWith(href) : locs.some((l) => href.endsWith(`location=${l}`))
  const isAllActive = !isNewActive && !groups.some((g) => isGroupActive(g.href))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const term = q.trim()
    router.push(term ? `${base}?q=${encodeURIComponent(term)}` : base)
  }

  const top = 'block text-lg font-bold text-white hover:text-gold'
  const sub = (active: boolean) => `block text-lg ${active ? 'font-bold text-gold' : 'text-white hover:text-gold'}`

  // The sub-links sit under the section being browsed: under Products on product pages and under
  // Projects on project pages (designer's revision).
  const tree = (
    <div className={`space-y-[26px] ${compact ? 'pl-5' : 'pl-14'}`}>
      <Link href={newHref} className={sub(isNewActive)}>
        New {isProducts ? 'Product' : 'Project'}
      </Link>
      <Link href={base} className={sub(isAllActive)}>
        All {isProducts ? 'Products' : 'Projects'}
      </Link>
      <ul className={`space-y-5 border-l border-white/40 ${compact ? 'ml-1 pl-5' : 'ml-4 pl-7'}`}>
        {groups.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className={sub(isGroupActive(g.href))}>
              {g.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <aside
      className={`relative self-start overflow-hidden rounded-t-base bg-olive max-lg:self-stretch ${
        compact ? 'col-span-2 max-xl:col-span-3 max-lg:col-span-full' : 'w-[477px] shrink-0 max-xl:w-[340px] max-lg:w-full'
      }`}
    >
      <div className="flex h-[83px] bg-mist max-md:h-14">
        <div className={`flex ${compact ? 'w-full max-lg:w-[170px]' : 'w-[239px] max-xl:w-[170px]'} items-center justify-center rounded-tl-base bg-gradient-to-b from-[#585a4d] to-olive text-sm font-bold tracking-[0.5em] text-white uppercase`}>
          {kind}
        </div>
      </div>
      <div className={`relative pt-11 pb-14 max-lg:py-6 max-md:px-5 ${compact ? 'pr-5 pl-11 max-xl:px-9' : 'px-16 max-xl:px-9'}`}>
        {(!compact || search) && (
        <form onSubmit={submit} className={`flex h-[45px] overflow-hidden rounded-base bg-white max-xl:w-full ${compact ? 'mb-10 w-full max-lg:mb-0' : 'w-[345px]'}`} role="search">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={compact ? 'Search…' : 'looking for something?'}
            aria-label={`Search ${kind}`}
            className={`min-w-0 flex-1 text-sm max-md:px-4 max-md:text-base text-ink placeholder:text-muted/70 focus:outline-none ${compact ? 'px-4' : 'px-10'}`}
          />
          <button type="submit" aria-label="Search" className={`grid place-items-center bg-[#d9d9d9] text-white ${compact ? 'w-12' : 'w-[73px]'}`}>
            <SearchIcon className="size-4" />
          </button>
        </form>
        )}

        <button
          type="button"
          onClick={() => setNavOpen((o) => !o)}
          aria-expanded={navOpen}
          aria-controls="catalog-nav"
          className={`flex w-full items-center justify-between text-lg font-bold text-white lg:hidden ${compact && !search ? '' : 'mt-5'}`}
        >
          Browse {isProducts ? 'categories' : 'locations'}
          <ChevronIcon dir={navOpen ? 'up' : 'down'} className="size-5" />
        </button>
        <nav id="catalog-nav" className={`relative z-10 space-y-[26px] max-lg:mt-6 ${compact ? '' : 'mt-10'} ${navOpen ? '' : 'max-lg:hidden'}`}>
          <Link href="/" className={top}>
            Home
          </Link>
          <Link href="/products/" className={top}>
            Products
          </Link>
          {isProducts && tree}
          <Link href="/projects/" className={top}>
            Projects
          </Link>
          {!isProducts && tree}
          <Link href="/about/" className={top}>
            About
          </Link>
          <Link href="/contact/" className={top}>
            Contact
          </Link>
        </nav>
        {!compact && <Tt />}
      </div>
    </aside>
  )
}
