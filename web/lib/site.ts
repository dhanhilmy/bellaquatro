export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
export const DESIGNER = process.env.NEXT_PUBLIC_DESIGNER_NAME || 'Gerdy Ade Irfandi'
export const DEVELOPER = process.env.NEXT_PUBLIC_DEVELOPER_NAME || 'Firdhan'

export const productHref = (p: {slug: string; category: {slug: string}}) => `/products/${p.category.slug}/${p.slug}/`
export const projectHref = (slug: string) => `/projects/${slug}/`

const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}

// "Sep 28th 2026", as in the design
export function formatDate(d?: string) {
  if (!d) return ''
  const date = new Date(`${d}T00:00:00`)
  const month = date.toLocaleDateString('en-US', {month: 'short'})
  return `${month} ${ordinal(date.getDate())} ${date.getFullYear()}`
}
