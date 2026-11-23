import type {ComponentType, ReactNode} from 'react'
import {
  CaseIcon,
  CheckmarkIcon,
  DocumentIcon,
  LaunchIcon,
  PackageIcon,
  PinIcon,
  SparklesIcon,
  StarIcon,
  TagIcon,
  UsersIcon,
} from '@sanity/icons'
import * as S from './styles'

export const REBUILD_MINUTES = 3

export type DocItem = {_id: string; _type: string; _updatedAt: string; title?: string | null; img?: string | null}

export type Stats = {
  product: number
  isNew: number
  isDesignersPick: number
  category: number
  project: number
  location: number
  partner: number
  drafts: number
  hero: string | null
  draftList: DocItem[] | null
  recent: DocItem[] | null
}

type CountKey = 'product' | 'isNew' | 'isDesignersPick' | 'category' | 'project' | 'location' | 'partner' | 'drafts'
type Tile = {key: CountKey; label: string; icon: ComponentType; list?: string; note: string}

const TILES: Tile[] = [
  {key: 'product', label: 'Products', icon: PackageIcon, list: 'product', note: 'Across all categories'},
  {key: 'category', label: 'Categories', icon: TagIcon, list: 'category', note: 'Product groups'},
  {key: 'project', label: 'Projects', icon: CaseIcon, list: 'project', note: 'Portfolio entries'},
  {key: 'location', label: 'Locations', icon: PinIcon, list: 'location', note: 'Project filters'},
  {key: 'partner', label: 'Partners', icon: UsersIcon, list: 'partner', note: 'Logos on Home'},
  {key: 'isNew', label: 'New products', icon: SparklesIcon, list: 'product', note: "Shown in What's New"},
  {key: 'isDesignersPick', label: "Designer's Pick", icon: StarIcon, list: 'product', note: 'Shown on Home'},
  {key: 'drafts', label: 'Drafts', icon: DocumentIcon, note: 'Not on the live site yet'},
]

const TYPE_LABELS: Record<string, string> = {
  product: 'Product',
  category: 'Category',
  project: 'Project',
  location: 'Location',
  partner: 'Partner',
  homePage: 'Home page',
  projectsPage: 'Projects page',
  aboutPage: 'About page',
  contactPage: 'Contact page',
  siteSettings: 'Site settings',
}
export const typeLabel = (type: string) => TYPE_LABELS[type] || type

export function timeAgo(iso: string, now: number) {
  const minutes = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} h ago`
  const days = Math.round(hours / 24)
  if (days < 7) return days === 1 ? 'yesterday' : `${days} days ago`
  return new Date(iso).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'})
}

// Sanity CDN resizes on the fly; seed images are 2000px wide.
const sized = (url: string | null | undefined, w: number, h: number) =>
  url ? `${url}?w=${w}&h=${h}&fit=crop&auto=format` : undefined

// Singletons have no name field; other documents without one are new and untitled.
const SINGLETONS = new Set(['homePage', 'projectsPage', 'aboutPage', 'contactPage', 'siteSettings'])
const titleOf = (doc: DocItem) =>
  doc.title || (SINGLETONS.has(doc._type) ? typeLabel(doc._type) : `Untitled ${typeLabel(doc._type).toLowerCase()}`)

export type ViewProps = {
  userName?: string
  stats: Stats | null
  error: string | null
  now: number
  siteUrl: string
  /** Link to a document type's list in the Structure tool */
  TypeLink: ComponentType<{type: string; children: ReactNode; className?: string}>
  /** Link that opens one document */
  DocLink: ComponentType<{id: string; type: string; children: ReactNode; className?: string}>
}

export function DashboardView({userName, stats, error, now, siteUrl, TypeLink, DocLink}: ViewProps) {
  const last = stats?.recent?.[0]
  const rebuilding = last ? now - new Date(last._updatedAt).getTime() < REBUILD_MINUTES * 60000 : false
  const firstName = userName?.trim().split(/\s+/)[0]
  const today = new Date(now).toLocaleDateString('en-GB', {day: '2-digit', month: 'long', year: 'numeric'})

  return (
    <S.Page>
      <S.Content>
        <S.Eyebrow>Overview</S.Eyebrow>
        <S.TitleLine>
          <div>
            <S.H1>{firstName ? `Welcome back, ${firstName}.` : 'Welcome back.'}</S.H1>
            <S.Sub>Here’s an overview of your content today.</S.Sub>
          </div>
          <S.Sub>{today}</S.Sub>
        </S.TitleLine>

        <S.Hero $image={sized(stats?.hero, 1600, 400)}>
          <S.HeroText>
            <S.Eyebrow $light>Bellaquattro · Content Studio</S.Eyebrow>
            <h2>Curate your world of materials.</h2>
            <p>Publishing rebuilds the website automatically. Changes go live in about 2 minutes.</p>
            <S.HeroActions>
              <S.GoldButton href={siteUrl} target="_blank" rel="noopener noreferrer">
                Open live site <LaunchIcon />
              </S.GoldButton>
              {last && (
                <span>
                  Last published: <strong>{titleOf(last)}</strong> · {timeAgo(last._updatedAt, now)}
                </span>
              )}
              {/* An estimate from the last publish time: the Studio cannot see the Cloudflare build itself. */}
              {rebuilding && <S.Badge>Rebuild likely in progress</S.Badge>}
            </S.HeroActions>
          </S.HeroText>
        </S.Hero>

        {error && <S.Notice $error>Could not load the dashboard: {error}</S.Notice>}
        {!stats && !error && <S.Notice>Loading…</S.Notice>}

        {stats && (
          <>
            <S.Stats aria-label="Content counts">
              {TILES.map((tile) => {
                const Icon = tile.icon
                const inner = (
                  <>
                    <S.StatHead>
                      <span>{tile.label}</span>
                      <Icon />
                    </S.StatHead>
                    <S.StatNum>{stats[tile.key]}</S.StatNum>
                    <S.StatFoot>{tile.note}</S.StatFoot>
                  </>
                )
                return tile.list ? (
                  <S.StatLink as={TypeLink} type={tile.list} key={tile.key}>
                    {inner}
                  </S.StatLink>
                ) : (
                  <S.StatBox key={tile.key}>{inner}</S.StatBox>
                )
              })}
            </S.Stats>

            <S.Panels>
              <S.Panel>
                <S.PanelHead>
                  <h3>Unpublished drafts</h3>
                  <S.Sub>Edits saved in the Studio but not on the website yet.</S.Sub>
                </S.PanelHead>
                {stats.draftList?.length ? (
                  stats.draftList.map((doc) => (
                    <S.Row as={DocLink} id={doc._id} type={doc._type} key={doc._id}>
                      <S.Thumb $src={sized(doc.img, 108, 96)} />
                      <S.RowText>
                        <S.Eyebrow>{typeLabel(doc._type)}</S.Eyebrow>
                        <strong>{titleOf(doc)}</strong>
                        <S.Meta>Edited {timeAgo(doc._updatedAt, now)}</S.Meta>
                      </S.RowText>
                      <S.Badge>Draft</S.Badge>
                    </S.Row>
                  ))
                ) : (
                  <S.Empty>Nothing waiting. All changes are live.</S.Empty>
                )}
              </S.Panel>

              <S.Panel>
                <S.PanelHead>
                  <h3>Recently published</h3>
                  <S.Sub>The latest changes on the website.</S.Sub>
                </S.PanelHead>
                {stats.recent?.length ? (
                  stats.recent.map((doc) => (
                    <S.Row as={DocLink} id={doc._id} type={doc._type} key={doc._id}>
                      <S.Dot>
                        <CheckmarkIcon />
                      </S.Dot>
                      <S.RowText>
                        <strong>“{titleOf(doc)}” was published</strong>
                        <S.Meta>
                          {typeLabel(doc._type)} · {timeAgo(doc._updatedAt, now)}
                        </S.Meta>
                      </S.RowText>
                    </S.Row>
                  ))
                ) : (
                  <S.Empty>Nothing published yet.</S.Empty>
                )}
              </S.Panel>
            </S.Panels>
          </>
        )}
      </S.Content>
    </S.Page>
  )
}
