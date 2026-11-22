export default function StatusBadge({status, size = 'md'}: {status: 'ongoing' | 'finished'; size?: 'sm' | 'md' | 'lg'}) {
  const cls = {
    sm: 'h-[22px] px-4 text-[7px] tracking-[0.4em]',
    md: 'h-[44px] w-[204px] text-[11px] tracking-[0.5em]',
    lg: 'h-[44px] w-[186px] text-sm tracking-[0.5em]',
  }[size]
  return (
    <span
      className={`inline-flex items-center justify-center font-bold text-white uppercase ${cls} ${
        status === 'ongoing' ? 'bg-gold' : 'bg-black'
      }`}
    >
      {status}
    </span>
  )
}
