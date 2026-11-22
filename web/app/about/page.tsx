import type {Metadata} from 'next'
import Link from 'next/link'
import CtaBanner from '@/components/CtaBanner'
import Picture from '@/components/Picture'
import {getAboutPage, getSettings} from '@/lib/data'

export const metadata: Metadata = {title: 'About'}

export default async function AboutPage() {
  const [a, settings] = await Promise.all([getAboutPage(), getSettings()])
  return (
    <>
      {/* Hero + stats */}
      <section className="relative">
        <div className="relative h-[690px] overflow-hidden">
          <Picture img={a.heroImage} w={1920} priority className="absolute inset-0 size-full" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="wrap relative pt-[140px] text-white">
            <div className="pl-[140px]">
              <h1 className="text-[60px] leading-tight font-bold">{a.heroTitle}</h1>
              <p className="mt-9 max-w-[960px] text-lg leading-[1.75]">{a.heroText}</p>
            </div>
          </div>
        </div>
        <div className="wrap relative -mt-[140px]">
          <div className="flex gap-[86px] pl-[140px]">
            {a.stats.map((s) => (
              <div
                key={s.label}
                className="bg-gold-gradient flex h-[232px] w-[397px] flex-col items-center justify-center text-white shadow-[0_6px_16px_rgba(0,0,0,0.2)]"
              >
                <span className="text-[100px] leading-none font-bold">{s.value}</span>
                <span className="mt-4 text-2xl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature image over the grey band */}
      <section className="relative mt-[54px]">
        <div className="absolute inset-x-0 top-[305px] bottom-0 bg-mist" aria-hidden />
        <div className="wrap relative">
          <div className="pl-[140px]">
            <Picture img={a.featureImage} w={1400} ratio={612 / 1376} className="aspect-[1376/612] w-full max-w-[1376px] rounded-[3px]" />
          </div>
          {/* Reasons */}
          <div className="grid grid-cols-[1fr_820px] gap-12 pt-[54px] pb-[54px]">
            <div className="flex flex-col">
              <h2 className="title-gold max-w-[560px]">{a.reasonsTitle}</h2>
              <p className="mt-14 max-w-[680px] text-lg leading-[1.75]">{a.reasonsText}</p>
              <Link href="/projects/" className="btn-outline-gold mt-auto h-20 w-[276px] text-lg">
                see our projects
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {a.reasons.map((r) => (
                <div key={r.title} className="flex min-h-[232px] flex-col justify-center bg-white px-14 py-8">
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="mt-5 text-lg leading-[1.75] text-ink/90">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Installation service */}
      <section className="wrap pt-[66px] pb-[54px] text-center">
        <h2 className="title-gold">{a.serviceTitle}</h2>
        <p className="mx-auto mt-9 max-w-[720px] text-lg leading-[1.75]">{a.serviceText}</p>
        <div className="mt-6 grid grid-cols-4 gap-4">
          {a.services.map((s) => (
            <div key={s.title} className="group relative aspect-[397/664] overflow-hidden rounded-[3px] text-white">
              <Picture img={s.image} w={500} ratio={664 / 397} className="absolute inset-0 size-full transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-olive/95" />
              <div className="absolute inset-x-8 bottom-[58px]">
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="mx-auto mt-6 max-w-[300px] text-lg leading-[1.75]">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner title={settings.ctaTitle} button={settings.ctaButton} />
    </>
  )
}
