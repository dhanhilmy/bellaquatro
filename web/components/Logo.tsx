/* eslint-disable @next/next/no-img-element */
// The designer's wordmark (web/public/brand/logo-type.png, trimmed from "Logo Type.png"): white
// letters with the gold "ttr", so it sits on the olive header and footer. Size it by height.
const RATIO = 1197 / 200

export default function Logo({className = 'h-[34px]', name = 'Bellaquattro'}: {className?: string; name?: string}) {
  return <img src="/brand/logo-type.png" alt={name} width={Math.round(34 * RATIO)} height={34} className={`block w-auto ${className}`} />
}
