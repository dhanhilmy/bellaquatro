export default function PageIntro({title, text, grid}: {title?: string; text?: string; grid?: boolean}) {
  if (grid)
    // title on columns 1–7, text on 8–12 (designer's revision)
    return (
      <section className="wrap grid-12 items-start gap-y-5 py-[72px] max-lg:py-12 max-md:py-10">
        <h1 className="title-gold col-span-7 max-lg:col-span-full">{title}</h1>
        {text && <p className="col-span-5 pt-2 text-[26px] leading-[1.4] text-ink/90 max-lg:col-span-full max-lg:max-w-[640px] max-lg:pt-0 max-lg:text-[22px] max-md:text-lg">{text}</p>}
      </section>
    )
  return (
    <section className="wrap flex items-start justify-between gap-16 py-[72px] max-lg:flex-col max-lg:gap-5 max-lg:py-12 max-md:py-10">
      <h1 className="title-gold">{title}</h1>
      {text && <p className="max-w-[640px] pt-2 text-[26px] leading-[1.4] max-lg:pt-0 max-lg:text-[22px] max-md:text-lg text-ink/90">{text}</p>}
    </section>
  )
}
