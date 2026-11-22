import type {StructureResolver} from 'sanity/structure'

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('product').title('Products'),
      S.documentTypeListItem('category').title('Product categories'),
      S.divider(),
      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('location').title('Project locations'),
      S.divider(),
      S.documentTypeListItem('partner').title('Partners'),
      S.divider(),
      singleton(S, 'homePage', 'Home page'),
      singleton(S, 'projectsPage', 'Projects page'),
      singleton(S, 'aboutPage', 'About page'),
      singleton(S, 'contactPage', 'Contact page'),
      singleton(S, 'siteSettings', 'Site settings'),
    ])
