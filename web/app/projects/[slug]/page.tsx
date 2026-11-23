import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import CatalogLayout, {projectGroups} from '@/components/CatalogLayout'
import CtaBanner from '@/components/CtaBanner'
import ProjectGallery from '@/components/ProjectGallery'
import RichText from '@/components/RichText'
import StatusBadge from '@/components/StatusBadge'
import UsingStrip from '@/components/UsingStrip'
import {CalendarIcon, PinSolidIcon} from '@/components/Icons'
import {getLocations, getProject, getProjects, getSettings} from '@/lib/data'
import {imgSrc} from '@/lib/image'
import {formatDate} from '@/lib/site'

type Params = Promise<{slug: string}>

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({slug: p.slug}))
}

export async function generateMetadata({params}: {params: Params}): Promise<Metadata> {
  const p = await getProject((await params).slug)
  if (!p) return {}
  return {
    title: p.name,
    // e.g. "Hotel, Restaurant project in Bali", or "Project in Bali" when no types are set
    description: p.projectTypes?.length ? `${p.projectTypes.join(', ')} project in ${p.location.name}` : `Project in ${p.location.name}`,
    openGraph: {images: p.gallery[0] ? [imgSrc(p.gallery[0], {w: 1200, h: 630})] : []},
  }
}

function Stat({label, value, unit}: {label: string; value?: number; unit: string}) {
  if (value === undefined || value === null) return null
  return (
    <div className="mt-5">
      <div className="flex items-center gap-3">
        <span className="shrink-0 text-[8px] font-bold">{label}</span>
        <span className="h-px flex-1 bg-gold" />
      </div>
      <p className="mt-1 flex items-baseline justify-center gap-3">
        <span className="text-[46px] leading-none font-bold max-md:text-[38px]">{value.toLocaleString('en-US')}</span>
        <span className="text-sm font-bold">{unit}</span>
      </p>
    </div>
  )
}

export default async function ProjectPage({params}: {params: Params}) {
  const {slug} = await params
  const [project, locations, settings] = await Promise.all([getProject(slug), getLocations(), getSettings()])
  if (!project) notFound()

  const panel = (
    <div className="flex flex-col bg-olive pt-[35px] pl-[61px] text-white max-xl:pr-6 max-xl:pl-8 max-md:px-6 max-md:pb-8">
      <StatusBadge status={project.status} />
      <p className="mt-10 flex items-center gap-3 text-sm font-bold">
        <CalendarIcon /> {formatDate(project.date)}
      </p>
      <p className="mt-3 flex items-center gap-3 text-sm font-bold">
        <PinSolidIcon /> {project.location.name}
      </p>
      <div className="mt-6 pr-0">
        <Stat label="total working area" value={project.workingArea} unit="sqm" />
        <Stat label="total area covered" value={project.areasCovered} unit="areas" />
        <Stat label="total working hours" value={project.workingHours} unit="hours" />
      </div>
    </div>
  )

  return (
    <>
      <CatalogLayout grid sidebarSearch kind="projects" groups={projectGroups(locations)}>
        {/* columns 3–12 */}
        <article className="col-span-10 min-w-0 max-xl:col-span-5 max-lg:col-span-full">
          <header className="flex items-center gap-12 max-md:gap-4">
            <h1 className="title-gold">{project.name}</h1>
            <div className="bar-fade h-[79px] min-w-[120px] flex-1 rounded-base max-xl:min-w-12 max-md:h-12" />
          </header>
          <div className="mt-9 max-md:mt-6">
            <ProjectGallery images={project.gallery} panel={panel} types={project.projectTypes} />
          </div>
          <RichText value={project.description} className="mt-12 max-w-[960px] text-lg leading-[1.75] text-ink/90 max-xl:mt-10 max-md:text-base" />
          <UsingStrip title="What We’re Using" products={project.productsUsed} />
        </article>
      </CatalogLayout>
      <CtaBanner title={settings.ctaTitle} button={settings.ctaButton} />
    </>
  )
}
