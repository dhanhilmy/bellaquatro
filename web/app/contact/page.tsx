import type {Metadata} from 'next'
import ContactForm from '@/components/ContactForm'
import Picture from '@/components/Picture'
import {CalendarIcon, PinSolidIcon} from '@/components/Icons'
import {getContactPage, getSettings} from '@/lib/data'
import {waLink} from '@/lib/whatsapp'
import {pageMetadata} from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContactPage()
  return pageMetadata(c.seo, {title: 'Contact', description: c.intro})
}

export default async function ContactPage() {
  const [c, s] = await Promise.all([getContactPage(), getSettings()])
  return (
    <>
      {/* "See Us Directly" card on columns 2–5 beside the map on 7–12, lined up with the text and form
          below. Below 1280px the card sits above the map. */}
      <section className="wrap grid-12 py-[46px] max-xl:flex max-xl:flex-col-reverse max-md:py-8">
        <div className="col-span-6 col-start-7 row-start-1 h-[564px] overflow-hidden rounded-base bg-mist max-xl:h-[420px] max-xl:rounded-t-none max-md:h-[300px]">
          {s.mapsEmbedUrl && (
            <iframe
              src={s.mapsEmbedUrl}
              title="Showroom location on Google Maps"
              className="size-full grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
        <div className="col-span-4 col-start-2 row-start-1 flex flex-col justify-center rounded-base bg-olive px-[62px] py-[50px] text-white max-xl:rounded-b-none max-md:px-6 max-md:py-8">
          <h1 className="pl-[62px] text-[38px] font-bold text-gold max-md:pl-0 max-md:text-[30px]">{c.mapTitle}</h1>
          <div className="mt-9 flex gap-11 max-md:mt-6 max-md:gap-5">
            <PinSolidIcon className="mt-8 size-4 shrink-0" />
            <p className="text-lg leading-[1.65] whitespace-pre-line max-md:text-base">{s.address}</p>
          </div>
          <div className="mt-9 flex gap-11 max-md:mt-6 max-md:gap-5">
            <CalendarIcon className="mt-1.5 size-4 shrink-0" />
            <dl className="grid grid-cols-[auto_auto] gap-x-10 gap-y-1 text-lg leading-[1.65] max-md:gap-x-5 max-md:text-base">
              {s.openingHours.map((h) => (
                <div key={h.days} className="contents">
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <a
            href={waLink(s.whatsappNumber, s.whatsappGeneral)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 ml-[61px] inline-flex h-20 w-[260px] items-center max-md:ml-0 max-md:h-14 max-md:w-full justify-center rounded-base border-2 border-white text-lg font-bold transition-colors hover:border-gold hover:bg-gold"
          >
            Connect by WhatsApp
          </a>
        </div>
      </section>

      {/* Form */}
      <section className="bg-mist">
        {/* text on columns 2–5, form on 7–12 */}
        <div className="wrap grid-12 gap-y-12 py-[100px] max-md:py-12">
          <div className="col-span-4 col-start-2 max-xl:col-span-3 max-xl:col-start-1 max-lg:col-span-full">
            <h2 className="title-gold text-[52px] max-lg:text-5xl max-md:text-4xl">{c.title}</h2>
            <p className="mt-14 text-lg leading-[1.75] max-xl:mt-6 max-md:text-base">{c.intro}</p>
            <Picture img={c.image} w={600} ratio={545 / 536} className="mt-16 aspect-[536/545] w-full rounded-base max-xl:mt-8 max-lg:hidden" />
          </div>
          <div className="col-span-6 col-start-7 max-xl:col-span-5 max-xl:col-start-4 max-lg:col-span-full max-lg:col-start-1">
            <ContactForm successMessage={c.successMessage} />
          </div>
        </div>
      </section>
    </>
  )
}
