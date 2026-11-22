'use client'
import Link from 'next/link'
import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useState} from 'react'
import {SearchIcon} from './Icons'

type Item = {label: string; href: string}

type Props = {
  kind: 'products' | 'projects'
  groups: Item[] // categories or locations
}

function Tt() {
  // decorative "tt" mark from the design, drawn in a slightly lighter olive
  return (
    <svg viewBox="0 0 170 470" className="pointer-events-none absolute right-0 bottom-0 h-[470px]" aria-hidden>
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
  const [q, setQ] = useState(params.get('q') ?? '')

  const base = `/${kind}/`
  const isProducts = kind === 'products'
  const newHref = isProducts ? '/products/new/' : '/projects/?status=ongoing'
  const loc = params.get('location')

  const isNewActive = isProducts ? pathname.startsWith('/products/new') : params.get('status') === 'ongoing' && !loc
  const isGroupActive = (href: string) =>
    isProducts ? pathname.startsWith(href) : loc !== null && href.endsWith(`location=${loc}`)
  const isAllActive = !isNewActive && !groups.some((g) => isGroupActive(g.href))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const term = q.trim()
    router.push(term ? `${base}?q=${encodeURIComponent(term)}` : base)
  }

  const top = 'block text-lg font-bold text-white hover:text-gold'
  const sub = (active: boolean) => `block text-lg ${active ? 'font-bold text-gold' : 'text-white hover:text-gold'}`

  return (
    <aside className="relative w-[477px] shrink-0 self-start overflow-hidden rounded-t-md bg-olive">
      <div className="flex h-[83px] bg-mist">
        <div className="flex w-[239px] items-center justify-center rounded-tl-md bg-gradient-to-b from-[#585a4d] to-olive text-sm font-bold tracking-[0.5em] text-white uppercase">
          {kind}
        </div>
      </div>
      <div className="relative px-16 pt-11 pb-14">
        <form onSubmit={submit} className="flex h-[45px] w-[345px] overflow-hidden rounded-[3px] bg-white" role="search">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="looking for something?"
            aria-label={`Search ${kind}`}
            className="min-w-0 flex-1 px-10 text-sm text-ink placeholder:text-muted/70 focus:outline-none"
          />
          <button type="submit" aria-label="Search" className="grid w-[73px] place-items-center bg-[#d9d9d9] text-white">
            <SearchIcon className="size-4" />
          </button>
        </form>

        <nav className="relative z-10 mt-10 space-y-[26px]">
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
