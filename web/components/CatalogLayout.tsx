import {Suspense} from 'react'
import SideNav from './SideNav'

type Props = {kind: 'products' | 'projects'; groups: {label: string; href: string}[]; children: React.ReactNode}

export default function CatalogLayout({kind, groups, children}: Props) {
  return (
    <section className="wrap flex items-start gap-[75px] pt-12 pb-9">
      <Suspense fallback={<div className="w-[477px] shrink-0" />}>
        <SideNav kind={kind} groups={groups} />
      </Suspense>
      <Suspense fallback={<div className="flex-1" />}>{children}</Suspense>
    </section>
  )
}

export const productGroups = (cats: {slug: string; name: string}[]) =>
  cats.map((c) => ({label: c.name, href: `/products/${c.slug}/`}))

export const projectGroups = (locs: {slug: string; name: string}[]) =>
  locs.map((l) => ({label: l.name, href: `/projects/?location=${l.slug}`}))
