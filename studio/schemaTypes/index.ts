import {blockContent, imageWithAlt, seo} from './objects'
import {category} from './category'
import {product} from './product'
import {location} from './location'
import {project} from './project'
import {partner} from './partner'
import {aboutPage, contactPage, homePage, projectsPage, siteSettings} from './pages'

export const singletonTypes = new Set(['homePage', 'projectsPage', 'aboutPage', 'contactPage', 'siteSettings'])

export const schemaTypes = [
  imageWithAlt,
  blockContent,
  seo,
  category,
  product,
  location,
  project,
  partner,
  homePage,
  projectsPage,
  aboutPage,
  contactPage,
  siteSettings,
]
