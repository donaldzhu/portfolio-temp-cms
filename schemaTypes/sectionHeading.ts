import {defineType, defineField} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons'

export const sectionHeading = defineType({
  name: 'sectionHeading',
  title: 'Section heading',
  type: 'object',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'displayText',
      title: 'Display text',
      type: 'string',
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
    }),
  ],
})
