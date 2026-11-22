import type {Metadata} from 'next'
import Link from 'next/link'
import CtaBanner from '@/components/CtaBanner'
import Picture from '@/components/Picture'
import {getAboutPage, getSettings} from '@/lib/data'
import {pageMetadata} from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const a = await getAboutPage()
  return pageMetadata(a.seo, {title: 'About', description: a.heroText})
}

export default async function AboutPage() {
  const [a, settings] = await Promise.all([getAboutPage(), getSettings()])
  return (
    <>
      {/* Hero + stats */}
      <section className="relative">
        <div className="relative h-[690px] overflow-hidden max-lg:h-auto max-lg:pb-[200px]">
          <Picture img={a.heroImage} w={1920} priority className="absolute inset-0 size-full" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="wrap relative pt-[140px] text-white max-lg:pt-20 max-md:pt-14">
            <div className="pl-[140px] max-xl:pl-16 max-lg:pl-0">
              <h1 className="text-[60px] leading-tight font-bold max-lg:text-5xl max-md:text-[38px]">{a.heroTitle}</h1>
              <p className="mt-9 max-w-[960px] text-lg leading-[1.75] max-md:mt-5 max-md:text-base">{a.heroText}</p>
            </div>
          </div>
        </div>
        <div className="wrap relative -mt-[140px]">
          <div className="flex gap-[86px] pl-[140px] max-xl:gap-6 max-xl:pl-0 max-md:flex-col max-md:gap-4">
            {a.stats.map((s) => (
              <div
                key={s.label}
                className="bg-gold-gradient flex h-[232px] rounded-base w-[397px] flex-col max-xl:w-auto max-xl:flex-1 max-lg:h-[180px] max-md:h-[140px] items-center justify-center text-white shadow-[0_6px_16px_rgba(0,0,0,0.2)]"
              >
                <span className="text-[100px] leading-none font-bold max-lg:text-[72px] max-md:text-[56px]">{s.value}</span>
                <span className="mt-4 text-2xl max-lg:mt-2 max-lg:text-xl max-md:text-lg">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature image over the grey band */}
      <section className="relative mt-[54px] max-md:mt-10">
        <div className="absolute inset-x-0 top-[305px] bottom-0 bg-mist max-xl:top-[22vw]" aria-hidden />
        <div className="wrap relative">
          <div className="pl-[140px] max-xl:pl-0">
            <Picture img={a.featureImage} w={1400} ratio={612 / 1376} className="aspect-[1376/612] w-full max-w-[1376px] rounded-base" />
          </div>
          {/* Reasons */}
          <div className="grid grid-cols-[1fr_820px] gap-12 pt-[54px] pb-[54px] max-xl:grid-cols-1 max-xl:gap-10 max-md:pt-10 max-md:pb-10">
            <div className="flex flex-col">
              <h2 className="title-gold max-w-[560px]">{a.reasonsTitle}</h2>
              <p className="mt-14 max-w-[680px] text-lg leading-[1.75] max-xl:mt-6 max-md:text-base">{a.reasonsText}</p>
              <Link href="/projects/" className="btn-outline-gold mt-auto h-20 w-[276px] text-lg max-xl:mt-8 max-md:h-14 max-md:w-[220px] max-md:text-base">
                see our projects
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
              {a.reasons.map((r) => (
                <div key={r.title} className="flex min-h-[232px] flex-col justify-center bg-white px-14 py-8 max-lg:px-8 max-md:min-h-0 max-md:px-6 max-md:py-6">
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="mt-5 text-lg leading-[1.75] text-ink/90 max-md:mt-3 max-md:text-base">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Installation service */}
      <section className="wrap pt-[66px] pb-[54px] text-center max-md:pt-12 max-md:pb-10">
        <h2 className="title-gold">{a.serviceTitle}</h2>
        <p className="mx-auto mt-9 max-w-[720px] text-lg leading-[1.75] max-md:mt-5 max-md:text-base">{a.serviceText}</p>
        <div className="mt-6 grid grid-cols-4 gap-4 max-xl:grid-cols-2 max-sm:grid-cols-1">
          {a.services.map((s) => (
            <div key={s.title} className="group relative aspect-[397/664] overflow-hidden rounded-base text-white max-xl:aspect-[4/5]">
              <Picture img={s.image} w={500} ratio={664 / 397} className="absolute inset-0 size-full transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-olive/95" />
              <div className="absolute inset-x-8 bottom-[58px] max-lg:bottom-10 max-md:inset-x-6 max-md:bottom-8">
                <h3 className="text-2xl font-bold max-md:text-xl">{s.title}</h3>
                <p className="mx-auto mt-6 max-w-[300px] text-lg leading-[1.75] max-md:mt-3 max-md:text-base">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner title={settings.ctaTitle} button={settings.ctaButton} />
    </>
  )
}
