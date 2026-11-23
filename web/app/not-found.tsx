import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[calc(60vh/var(--zoom))] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-bold tracking-[0.5em] text-muted uppercase">404</p>
      <h1 className="title-gold mt-4">Page not found</h1>
      <p className="mt-6 text-base text-ink/80">The page you are looking for has moved or never existed.</p>
      <Link href="/" className="btn-outline-gold mt-10 h-16 w-[240px] max-md:h-14 max-md:w-[220px]">
        Back to Home
      </Link>
    </section>
  )
}
