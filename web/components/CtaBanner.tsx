import Link from 'next/link'

export default function CtaBanner({title, button}: {title?: string; button?: string}) {
  if (!title) return null
  return (
    <section className="bg-gold-gradient text-white">
      <div className="wrap flex h-[135px] items-center justify-between gap-6 max-lg:h-auto max-lg:py-10 max-md:flex-col max-md:items-start">
        <h2 className="text-[34px] font-bold max-lg:text-[28px] max-md:text-[26px] max-md:leading-tight">{title}</h2>
        <Link
          href="/contact/"
          className="inline-flex h-20 w-[276px] shrink-0 items-center justify-center rounded-base border-2 max-md:h-14 max-md:w-[220px] max-md:text-lg border-white text-xl font-bold transition-colors hover:bg-white hover:text-gold"
        >
          {button}
        </Link>
      </div>
    </section>
  )
}
