export default function PageIntro({title, text}: {title?: string; text?: string}) {
  return (
    <section className="wrap flex items-start justify-between gap-16 py-[72px]">
      <h1 className="title-gold">{title}</h1>
      {text && <p className="max-w-[640px] pt-2 text-[26px] leading-[1.4] text-ink/90">{text}</p>}
    </section>
  )
}
