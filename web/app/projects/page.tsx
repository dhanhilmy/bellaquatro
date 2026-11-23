import type {Metadata} from 'next'
import PageIntro from '@/components/PageIntro'
import ProjectsHeroSlider from '@/components/ProjectsHeroSlider'
import CatalogLayout, {projectGroups} from '@/components/CatalogLayout'
import ProjectCatalog from '@/components/ProjectCatalog'
import {getLocations, getProjects, getProjectsPage} from '@/lib/data'
import {pageMetadata} from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getProjectsPage()
  return pageMetadata(page.seo, {title: 'Projects', description: page.text})
}

export default async function ProjectsPage() {
  const [page, projects, locations] = await Promise.all([getProjectsPage(), getProjects(), getLocations()])
  return (
    <>
      <PageIntro grid title={page.title} text={page.text} />
      <ProjectsHeroSlider projects={projects.filter((p) => p.showOnHome)} />
      <div className="pt-[50px]">
        <CatalogLayout grid kind="projects" groups={projectGroups(locations)}>
          <ProjectCatalog projects={projects} locations={locations} />
        </CatalogLayout>
      </div>
    </>
  )
}
