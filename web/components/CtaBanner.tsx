import Link from 'next/link'

export default function CtaBanner({title, button}: {title?: string; button?: string}) {
  if (!title) return null
  return (
    <section className="bg-gold-gradient text-white">
      <div className="wrap flex h-[135px] items-center justify-between">
        <h2 className="text-[34px] font-bold">{title}</h2>
        <Link
          href="/contact/"
          className="inline-flex h-20 w-[276px] items-center justify-center border-2 border-white text-xl font-bold transition-colors hover:bg-white hover:text-gold"
        >
          {button}
        </Link>
      </div>
    </section>
  )
}
