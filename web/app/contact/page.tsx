import type {Metadata} from 'next'
import ContactForm from '@/components/ContactForm'
import Picture from '@/components/Picture'
import {CalendarIcon, PinSolidIcon} from '@/components/Icons'
import {getContactPage, getSettings} from '@/lib/data'
import {waLink} from '@/lib/whatsapp'

export const metadata: Metadata = {title: 'Contact'}

export default async function ContactPage() {
  const [c, s] = await Promise.all([getContactPage(), getSettings()])
  return (
    <>
      {/* Map + "See Us Directly" card */}
      <section className="wrap relative py-[46px]">
        <div className="ml-[407px] h-[564px] overflow-hidden rounded-[3px] bg-mist">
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
        <div className="absolute top-[82px] left-[calc(2.5rem+139px)] w-[536px] bg-olive px-[62px] pt-[50px] pb-[52px] text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <h1 className="pl-[62px] text-[38px] font-bold text-gold">{c.mapTitle}</h1>
          <div className="mt-9 flex gap-11">
            <PinSolidIcon className="mt-8 size-4 shrink-0" />
            <p className="text-lg leading-[1.65] whitespace-pre-line">{s.address}</p>
          </div>
          <div className="mt-9 flex gap-11">
            <CalendarIcon className="mt-1.5 size-4 shrink-0" />
            <dl className="grid grid-cols-[auto_auto] gap-x-10 gap-y-1 text-lg leading-[1.65]">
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
            className="mt-6 ml-[61px] inline-flex h-20 w-[260px] items-center justify-center rounded-[3px] border-2 border-white text-lg font-bold transition-colors hover:border-gold hover:bg-gold"
          >
            Connect by WhatsApp
          </a>
        </div>
      </section>

      {/* Form */}
      <section className="bg-mist">
        <div className="wrap grid grid-cols-[536px_1fr] gap-[154px] py-[100px] pl-[calc(2.5rem+139px)]">
          <div>
            <h2 className="title-gold text-[52px]">{c.title}</h2>
            <p className="mt-14 text-lg leading-[1.75]">{c.intro}</p>
            <Picture img={c.image} w={600} ratio={545 / 536} className="mt-16 aspect-[536/545] w-full rounded-[3px]" />
          </div>
          <div className="max-w-[674px]">
            <ContactForm successMessage={c.successMessage} />
          </div>
        </div>
      </section>
    </>
  )
}
