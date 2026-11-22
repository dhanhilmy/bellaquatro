export default function Logo({className = 'text-[34px]', name = 'Bellaquatro'}: {className?: string; name?: string}) {
  // Text wordmark: the last three letters are set in gold, echoing the design's logo.
  const head = name.slice(0, -3)
  const tail = name.slice(-3)
  return (
    <span className={`font-bold tracking-tight text-white ${className}`}>
      {head}
      <span className="text-gold">{tail}</span>
    </span>
  )
}
