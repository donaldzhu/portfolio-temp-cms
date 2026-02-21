import {defineType, defineField} from 'sanity'
import {DocumentIcon} from '@sanity/icons'

export const view = defineType({
  name: 'view',
  title: 'View',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Name this view (e.g. Landing, Bio, Old, New) so you can identify it when assigning refs on Home Page.',
    }),
    defineField({
      name: 'heading1',
      title: 'Heading 1',
      type: 'string',
    }),
    defineField({
      name: 'heading2',
      title: 'Heading 2',
      type: 'string',
    }),
    defineField({
      name: 'heading3',
      title: 'Heading 3',
      type: 'sectionHeading',
    }),
    defineField({
      name: 'heading4',
      title: 'Heading 4',
      type: 'sectionHeading',
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare({title}) {
      return {
        title: title || 'Untitled view',
      }
    },
  },
})
