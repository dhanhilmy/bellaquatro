import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes, singletonTypes} from './schemaTypes'
import {structure} from './structure'
import {theme} from './theme'
import {StudioIcon} from './components/StudioIcon'
import {dashboardTool} from './tools/dashboard'

export default defineConfig({
  name: 'default',
  title: 'Bellaquattro',
  icon: StudioIcon,
  theme,
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'w6gdd0ds',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({structure}), visionTool()],
  // Dashboard comes first, so it is the page the Studio opens on
  tools: (prev) => [dashboardTool, ...prev],
  schema: {
    types: schemaTypes,
    // Singletons cannot be created from the "new document" menu
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
