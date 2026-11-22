import type {Metadata} from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingActions from '@/components/FloatingActions'
import {getSettings} from '@/lib/data'
import {SITE_URL} from '@/lib/site'
import {waLink} from '@/lib/whatsapp'
import {imgSrc} from '@/lib/image'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return {
    metadataBase: new URL(SITE_URL),
    title: {default: s.seo?.title || s.siteName, template: `%s | ${s.siteName}`},
    description: s.seo?.description,
    openGraph: {siteName: s.siteName, type: 'website', images: s.seo?.image ? [imgSrc(s.seo.image, {w: 1200, h: 630})] : []},
    robots: {index: false, follow: false}, // concept project
  }
}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const settings = await getSettings()
  return (
    <html lang="en">
      <body className="overflow-x-clip">
        <Header siteName={settings.siteName} />
        <main className="overflow-x-clip">{children}</main>
        <Footer settings={settings} />
        <FloatingActions waHref={waLink(settings.whatsappNumber, settings.whatsappGeneral)} />
      </body>
    </html>
  )
}
