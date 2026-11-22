'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useState} from 'react'
import Logo from './Logo'
import {CloseIcon, MenuIcon} from './Icons'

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
  const linkClass = (href: string) =>
    `transition-colors hover:text-gold ${isActive(href) ? 'font-bold text-gold' : 'text-white'}`

  // Mobile menu: closes when the page changes or Escape is pressed.
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-olive shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
      <div className="wrap flex h-28 items-center justify-between max-lg:h-20 max-md:h-16">
        <Link href="/" aria-label={`${siteName} home`}>
          <Logo name={siteName} className="text-[34px] max-md:text-[26px]" />
        </Link>
        <nav className="flex gap-[4.5rem] text-xl max-xl:gap-12 max-lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined} className={linkClass(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 grid size-11 place-items-center text-white transition-colors hover:text-gold lg:hidden"
        >
          {open ? <CloseIcon className="size-7" /> : <MenuIcon className="size-7" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="animate-fade border-t border-gold/40 bg-olive lg:hidden">
          <ul className="wrap py-2 text-xl">
            {NAV.map((n) => (
              <li key={n.href} className="border-b border-white/10 last:border-0">
                <Link href={n.href} aria-current={isActive(n.href) ? 'page' : undefined} className={`block py-4 ${linkClass(n.href)}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
