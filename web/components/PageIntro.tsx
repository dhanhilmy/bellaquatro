export default function PageIntro({title, text}: {title?: string; text?: string}) {
  return (
    <section className="wrap flex items-start justify-between gap-16 py-[72px] max-lg:flex-col max-lg:gap-5 max-lg:py-12 max-md:py-10">
      <h1 className="title-gold">{title}</h1>
      {text && <p className="max-w-[640px] pt-2 text-[26px] leading-[1.4] max-lg:pt-0 max-lg:text-[22px] max-md:text-lg text-ink/90">{text}</p>}
    </section>
  )
}
