import {Suspense} from 'react'
import SideNav from './SideNav'

type Props = {kind: 'products' | 'projects'; groups: {label: string; href: string}[]; children: React.ReactNode}

export default function CatalogLayout({kind, groups, children}: Props) {
  return (
    <section className="wrap flex items-start gap-[75px] pt-12 pb-9 max-xl:gap-10 max-lg:flex-col max-lg:items-stretch max-lg:gap-8 max-md:pt-8">
      <Suspense fallback={<div className="w-[477px] shrink-0 max-xl:w-[340px] max-lg:w-full" />}>
        <SideNav kind={kind} groups={groups} />
      </Suspense>
      <Suspense fallback={<div className="flex-1 max-lg:w-full" />}>{children}</Suspense>
    </section>
  )
}

export const productGroups = (cats: {slug: string; name: string}[]) =>
  cats.map((c) => ({label: c.name, href: `/products/${c.slug}/`}))

export const projectGroups = (locs: {slug: string; name: string}[]) =>
  locs.map((l) => ({label: l.name, href: `/projects/?location=${l.slug}`}))
