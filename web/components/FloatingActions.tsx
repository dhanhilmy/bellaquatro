'use client'
import {useEffect, useState} from 'react'
import {ChevronIcon, WhatsAppIcon} from './Icons'

export default function FloatingActions({waHref}: {waHref: string}) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="fixed right-6 bottom-8 z-40 max-md:right-4 max-md:bottom-4 flex flex-col items-center gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid size-14 place-items-center rounded-full max-md:size-12 bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        className={`grid size-[72px] place-items-center rounded-base bg-gold max-md:size-12 text-white shadow-lg transition-all hover:bg-gold-dark ${
          show ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        <ChevronIcon className="size-9 max-md:size-6" dir="up" />
      </button>
    </div>
  )
}
