import Link from 'next/link'
import Logo from './Logo'
import {InstagramIcon, MailIcon, PhoneIcon} from './Icons'
import {waLink} from '@/lib/whatsapp'
import {DESIGNER, DEVELOPER} from '@/lib/site'
import type {Settings} from '@/lib/types'

const COLS = [
  {
    title: 'Explore',
    links: [
      ['Home', '/'],
      ['About', '/about/'],
      ['Contact', '/contact/'],
    ],
  },
  {
    title: 'Products',
    links: [
      ['New Arrival', '/products/new/'],
      ['All Products', '/products/'],
    ],
  },
  {
    title: 'Projects',
    links: [
      ['New Projects', '/projects/?status=ongoing'],
      ['All Projects', '/projects/'],
    ],
  },
]

export default function Footer({settings: s}: {settings: Settings}) {
  const social = [
    {label: 'WhatsApp', href: waLink(s.whatsappNumber, s.whatsappGeneral), Icon: PhoneIcon},
    {label: 'Email', href: `mailto:${s.email}`, Icon: MailIcon},
    {label: 'Instagram', href: `https://instagram.com/${s.instagram}`, Icon: InstagramIcon},
  ]
  return (
    <footer className="bg-olive text-white">
      <div className="wrap pt-12">
        <div className="grid grid-cols-[552px_auto_1fr] items-start">
          <div className="pt-10">
            <Logo name={s.siteName} className="text-[56px] leading-none" />
            <p className="mt-2 pl-12 text-xl text-gold">{s.tagline}</p>
          </div>
          <div className="flex gap-9">
            {COLS.map((c) => (
              <div key={c.title} className="min-w-[102px]">
                <h3 className="text-xl font-bold">{c.title}</h3>
                <ul className="mt-6 space-y-[22px] text-xl">
                  {c.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="hover:text-gold">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-right">
            <h3 className="text-xl font-bold">Visit Our Showroom</h3>
            <p className="mt-14 text-xl leading-[1.5] whitespace-pre-line">{s.address}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t-2 border-gold">
          <div className="flex items-center gap-6">
            <p className="bg-gold px-2 py-7 pr-8 text-lg">
              © {s.copyright || s.siteName} {new Date().getFullYear()}
            </p>
            <p className="max-w-md text-sm text-white/60">
              {s.footerNote} Designed by {DESIGNER} · Developed by {DEVELOPER}.
            </p>
          </div>
          <div className="flex items-center gap-[84px]">
            <span className="text-xl font-bold">Let’s Connect</span>
            <div className="flex gap-3">
              {social.map(({label, href, Icon}) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-[52px] place-items-center rounded-full border-2 border-white transition-colors hover:border-gold hover:bg-gold"
                >
                  <Icon className="size-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
