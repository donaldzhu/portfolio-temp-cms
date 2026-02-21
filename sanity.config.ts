import { defineConfig } from 'sanity'
import { muxInput } from 'sanity-plugin-mux-input'
import { schemaTypes } from './schemaTypes'
import { structure } from './structure'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'

export default defineConfig({
  name: 'default',
  title: 'Portfolio-Temp',

  projectId: '8efsl0wk',
  dataset: 'production',

  plugins: [structureTool({ structure }), visionTool(), muxInput()],

  schema: {
    types: schemaTypes,
  },
})
