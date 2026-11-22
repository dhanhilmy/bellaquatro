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
      <div className="wrap py-12 max-md:pb-6">
        <div className="grid-12 items-start max-xl:gap-y-12 max-md:gap-y-10">
          <div className="col-span-4 pt-10 max-xl:col-span-full max-xl:pt-4">
            <Logo name={s.siteName} className="text-[56px] leading-none max-md:text-[40px]" />
            <p className="mt-2 pl-12 text-xl text-gold max-md:pl-8 max-md:text-lg">{s.tagline}</p>
          </div>
          <div className="col-span-5 flex gap-9 max-lg:col-span-full max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6 max-sm:gap-y-8">
            {COLS.map((c) => (
              <div key={c.title} className="min-w-[102px]">
                <h3 className="text-xl font-bold">{c.title}</h3>
                <ul className="mt-6 space-y-[22px] text-lg max-md:mt-4 max-md:space-y-3">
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
          <div className="col-span-3 text-right max-lg:col-span-full max-lg:text-left">
            <h3 className="text-xl font-bold">Visit Our Showroom</h3>
            <p className="mt-14 text-lg leading-[1.5] whitespace-pre-line max-xl:mt-6 max-md:mt-4">{s.address}</p>
          </div>
        </div>

        {/* same gap above the line as the footer's top padding (designer's revision) */}
        <div className="mt-12 flex items-center justify-between border-t-2 border-gold max-xl:mt-10 max-xl:flex-col-reverse max-xl:items-stretch">
          <div className="flex items-center gap-6 max-xl:mt-6 max-md:flex-col max-md:items-start max-md:gap-4">
            <p className="bg-gold px-2 py-7 pr-8 text-lg whitespace-nowrap max-md:py-4">
              © {s.copyright || s.siteName} {new Date().getFullYear()}
            </p>
            <p className="max-w-md text-sm text-white/60">
              {s.footerNote} Designed by {DESIGNER} · Developed by {DEVELOPER}.
            </p>
          </div>
          <div className="flex items-center gap-[84px] max-xl:justify-between max-xl:gap-6 max-xl:pt-6">
            <span className="text-xl font-bold">Let’s Connect</span>
            <div className="flex gap-3">
              {social.map(({label, href, Icon}) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-[52px] place-items-center max-md:size-11 rounded-full border-2 border-white transition-colors hover:border-gold hover:bg-gold"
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
