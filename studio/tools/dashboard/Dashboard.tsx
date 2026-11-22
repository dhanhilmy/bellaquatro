import {useCallback, useEffect, useState, type ReactNode} from 'react'
import {useClient, useCurrentUser, useWorkspace} from 'sanity'
import {IntentLink, Link} from 'sanity/router'
import {DashboardView, type Stats} from './DashboardView'

const SITE_URL = process.env.SANITY_STUDIO_SITE_URL || 'https://bellaquatro.dhanhilmy.workers.dev'

// Published documents only: drafts ("drafts.") and release versions ("versions.") are excluded.
const PUBLISHED = '!(_id in path("drafts.**")) && !(_id in path("versions.**"))'
const CONTENT = '!(_type match "sanity.*") && !(_type match "system.*")'
const DOC_FIELDS = `_id, _type, _updatedAt,
  "title": coalesce(name, title),
  "img": coalesce(gallery[0], heroImage, coverImage, logo).asset->url`

export const QUERY = `{
  "product": count(*[_type == "product" && ${PUBLISHED}]),
  "isNew": count(*[_type == "product" && isNew == true && ${PUBLISHED}]),
  "isDesignersPick": count(*[_type == "product" && isDesignersPick == true && ${PUBLISHED}]),
  "category": count(*[_type == "category" && ${PUBLISHED}]),
  "project": count(*[_type == "project" && ${PUBLISHED}]),
  "location": count(*[_type == "location" && ${PUBLISHED}]),
  "partner": count(*[_type == "partner" && ${PUBLISHED}]),
  "drafts": count(*[_id in path("drafts.**")]),
  "hero": *[_id == "homePage"][0].heroImage.asset->url,
  "draftList": *[_id in path("drafts.**") && ${CONTENT}] | order(_updatedAt desc)[0...5]{${DOC_FIELDS}},
  "recent": *[${PUBLISHED} && ${CONTENT}] | order(_updatedAt desc)[0...5]{${DOC_FIELDS}}
}`
const LISTEN_FILTER = `*[${CONTENT}]`

export function Dashboard() {
  const client = useClient({apiVersion: '2025-01-01'})
  const user = useCurrentUser()
  const {basePath} = useWorkspace()
  const [stats, setStats] = useState<Stats | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [now, setNow] = useState(() => Date.now())

  const load = useCallback(() => {
    client
      .fetch<Stats>(QUERY)
      .then((data) => {
        setStats(data)
        setError(null)
        setNow(Date.now())
      })
      .catch((err: Error) => setError(err.message))
  }, [client])

  useEffect(() => {
    load()
    // Refetch when any document changes, so the numbers stay current while editors work.
    let timer: ReturnType<typeof setTimeout> | undefined
    const sub = client.listen(LISTEN_FILTER, {}, {includeResult: false, visibility: 'query'}).subscribe(() => {
      clearTimeout(timer)
      timer = setTimeout(load, 1000)
    })
    // Keep "x min ago" and the rebuild notice up to date.
    const clock = setInterval(() => setNow(Date.now()), 30000)
    return () => {
      sub.unsubscribe()
      clearTimeout(timer)
      clearInterval(clock)
    }
  }, [client, load])

  const root = basePath.replace(/\/$/, '')
  const TypeLink = useCallback(
    ({type, children, className}: {type: string; children: ReactNode; className?: string}) => (
      <Link href={`${root}/structure/${type}`} className={className}>
        {children}
      </Link>
    ),
    [root],
  )

  return (
    <DashboardView
      userName={user?.name}
      stats={stats}
      error={error}
      now={now}
      siteUrl={SITE_URL}
      TypeLink={TypeLink}
      DocLink={DocLink}
    />
  )
}

// Opens the document in the Structure tool; a draft opens under its published id.
function DocLink({id, type, children, className}: {id: string; type: string; children: ReactNode; className?: string}) {
  return (
    <IntentLink intent="edit" params={{id: id.replace(/^drafts\./, ''), type}} className={className}>
      {children}
    </IntentLink>
  )
}
