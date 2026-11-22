import {ChevronIcon} from './Icons'

export default function SliderNav({i, count, go}: {i: number; count: number; go: (d: number) => void}) {
  if (count < 2) return null
  const btn = 'grid size-[37px] place-items-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-gold'
  return (
    <div className="flex items-center gap-4 text-white">
      <button onClick={() => go(-1)} aria-label="Previous project" className={btn}>
        <ChevronIcon dir="left" className="size-5" />
      </button>
      <span className="text-base font-bold" aria-live="polite">
        {i + 1}/{count}
      </span>
      <button onClick={() => go(1)} aria-label="Next project" className={btn}>
        <ChevronIcon className="size-5" />
      </button>
    </div>
  )
}
