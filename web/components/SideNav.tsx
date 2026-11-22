'use client'
import Link from 'next/link'
import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useState} from 'react'
import {ChevronIcon, SearchIcon} from './Icons'

type Item = {label: string; href: string}

type Props = {
  kind: 'products' | 'projects'
  groups: Item[] // categories or locations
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

export default function SideNav({kind, groups}: Props) {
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

  return (
    <aside className="relative w-[477px] shrink-0 self-start overflow-hidden rounded-t-base bg-olive max-xl:w-[340px] max-lg:w-full max-lg:self-stretch">
      <div className="flex h-[83px] bg-mist max-md:h-14">
        <div className="flex w-[239px] max-xl:w-[170px] items-center justify-center rounded-tl-base bg-gradient-to-b from-[#585a4d] to-olive text-sm font-bold tracking-[0.5em] text-white uppercase">
          {kind}
        </div>
      </div>
      <div className="relative px-16 pt-11 pb-14 max-xl:px-9 max-lg:py-6 max-md:px-5">
        <form onSubmit={submit} className="flex h-[45px] w-[345px] overflow-hidden rounded-base bg-white max-xl:w-full" role="search">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="looking for something?"
            aria-label={`Search ${kind}`}
            className="min-w-0 flex-1 px-10 text-sm max-md:px-4 max-md:text-base text-ink placeholder:text-muted/70 focus:outline-none"
          />
          <button type="submit" aria-label="Search" className="grid w-[73px] place-items-center bg-[#d9d9d9] text-white">
            <SearchIcon className="size-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={() => setNavOpen((o) => !o)}
          aria-expanded={navOpen}
          aria-controls="catalog-nav"
          className="mt-5 flex w-full items-center justify-between text-lg font-bold text-white lg:hidden"
        >
          Browse {isProducts ? 'categories' : 'locations'}
          <ChevronIcon dir={navOpen ? 'up' : 'down'} className="size-5" />
        </button>
        <nav id="catalog-nav" className={`relative z-10 mt-10 space-y-[26px] max-lg:mt-6 ${navOpen ? '' : 'max-lg:hidden'}`}>
          <Link href="/" className={top}>
            Home
          </Link>
          <Link href="/products/" className={top}>
            Products
          </Link>
          <Link href="/projects/" className={top}>
            Projects
          </Link>
          <div className="space-y-[26px] pl-14">
            <Link href={newHref} className={sub(isNewActive)}>
              New {isProducts ? 'Product' : 'Project'}
            </Link>
            <Link href={base} className={sub(isAllActive)}>
              All {isProducts ? 'Products' : 'Projects'}
            </Link>
            <ul className="ml-4 space-y-5 border-l border-white/40 pl-7">
              {groups.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className={sub(isGroupActive(g.href))}>
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/about/" className={top}>
            About
          </Link>
          <Link href="/contact/" className={top}>
            Contact
          </Link>
        </nav>
        <Tt />
      </div>
    </aside>
  )
}
