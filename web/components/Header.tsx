'use client'
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useRef, useState} from 'react'
import Logo from './Logo'
import {CloseIcon, MenuIcon} from './Icons'

const NAV = [
  {href: '/', label: 'Home'},
  {href: '/products/', label: 'Product'},
  {href: '/projects/', label: 'Project'},
  {href: '/about/', label: 'About'},
  {href: '/contact/', label: 'Contact'},
]

const COLLAPSE_AT = 120 // px scrolled before the bar folds into the icon
const REOPEN_FOR = 200 // after the icon is clicked, the bar stays open for this much more scrolling

// Designer's revision: while the page is scrolled down, the bar folds into the "ttr" logo icon and
// unfolds again when the icon is clicked. The animation lives in globals.css under header[data-collapsed].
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

  const [collapsed, setCollapsed] = useState(false)
  const pinnedAt = useRef<number | null>(null) // scroll position where the icon was clicked
  const header = useRef<HTMLElement>(null)
  const slot = useRef<HTMLDivElement>(null)

  // How far left of the wordmark the icon sits (0 at the content edge, more on desktop where the icon is
  // out in the margin), so the folding "ttr" glides exactly onto it. In CSS pixels, undoing the zoom.
  useEffect(() => {
    const measure = () => {
      const h = header.current, logo = h?.querySelector('.hdr-logo'), s = slot.current
      if (!h || !logo || !s) return
      const zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1
      const shift = (logo.getBoundingClientRect().left - s.getBoundingClientRect().left) / zoom
      h.style.setProperty('--icon-shift', `${Math.max(0, Math.round(shift))}px`)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      if (y < COLLAPSE_AT) {
        pinnedAt.current = null
        setCollapsed(false)
      } else if (pinnedAt.current === null || Math.abs(y - pinnedAt.current) > REOPEN_FOR) {
        pinnedAt.current = null
        setCollapsed(true)
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    // a bar opened from the icon folds up again on Escape or a click elsewhere
    const fold = () => {
      if (pinnedAt.current === null) return
      pinnedAt.current = null
      setCollapsed(window.scrollY >= COLLAPSE_AT)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && fold()
    const onDown = (e: MouseEvent | TouchEvent) => !header.current?.contains(e.target as Node) && fold()
    update()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('touchstart', onDown, {passive: true})
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('touchstart', onDown)
    }
  }, [])

  useEffect(() => {
    if (collapsed) setOpen(false)
  }, [collapsed])

  const unfold = () => {
    pinnedAt.current = window.scrollY
    setCollapsed(false)
  }

  return (
    <header ref={header} data-collapsed={collapsed ? '' : undefined} className="site-header sticky top-0 z-40">
      {/* olive bar; it shrinks into a circle behind the icon when collapsed */}
      <div className="hdr-bg absolute inset-0 bg-olive shadow-[0_4px_12px_rgba(0,0,0,0.25)]" aria-hidden />
      <div inert={collapsed} className="wrap relative flex h-28 items-center justify-between max-lg:h-20 max-md:h-16">
        <Link href="/" aria-label={`${siteName} home`} className="hdr-logo">
          <Logo name={siteName} className="h-[34px] max-md:h-[26px]" />
        </Link>
        <nav className="flex gap-[4.5rem] text-lg max-xl:gap-12 max-lg:hidden">
          {NAV.map((n, i) => (
            <span key={n.href} className="hdr-item" style={{'--i': i} as React.CSSProperties}>
              <Link href={n.href} aria-current={isActive(n.href) ? 'page' : undefined} className={linkClass(n.href)}>
                {n.label}
              </Link>
            </span>
          ))}
        </nav>
        <span className="hdr-item lg:hidden" style={{'--i': 4} as React.CSSProperties}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 grid size-11 place-items-center text-white transition-colors hover:text-gold"
          >
            {open ? <CloseIcon className="size-7" /> : <MenuIcon className="size-7" />}
          </button>
        </span>
      </div>
      {/* the "ttr" icon that stands in for the bar while scrolled */}
      <div ref={slot} className="hdr-icon-slot pointer-events-none absolute top-0 flex h-28 items-center max-lg:h-20 max-md:h-16">
        <button type="button" onClick={unfold} inert={!collapsed} aria-label="Show menu" aria-expanded={!collapsed} className="hdr-icon">
          <img src="/brand/logo-icon.png" alt="" width={56} height={56} className="size-full rounded-full" />
        </button>
      </div>
      {open && (
        // overlays the page instead of pushing it down, so opening it never shifts the scroll position
        <nav id="mobile-menu" className="animate-fade absolute inset-x-0 top-full border-t border-gold/40 bg-olive shadow-[0_8px_16px_rgba(0,0,0,0.25)] lg:hidden">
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
