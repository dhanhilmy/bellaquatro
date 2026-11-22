'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import Logo from './Logo'

const NAV = [
  {href: '/', label: 'Home'},
  {href: '/products/', label: 'Product'},
  {href: '/projects/', label: 'Project'},
  {href: '/about/', label: 'About'},
  {href: '/contact/', label: 'Contact'},
]

export default function Header({siteName}: {siteName: string}) {
  const pathname = usePathname() || '/'
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  return (
    <header className="sticky top-0 z-40 bg-olive shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
      <div className="wrap flex h-28 items-center justify-between">
        <Link href="/" aria-label={`${siteName} home`}>
          <Logo name={siteName} />
        </Link>
        <nav className="flex gap-[4.5rem] text-xl">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? 'page' : undefined}
              className={`transition-colors hover:text-gold ${isActive(n.href) ? 'font-bold text-gold' : 'text-white'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
