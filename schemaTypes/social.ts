import { defineField, defineType } from 'sanity'

import { LinkIcon } from '@sanity/icons'

export const social = defineType({
  name: 'social',
  title: 'Social',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'displayText',
      title: 'Display text',
      type: 'string',
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'string',
    }),
    defineField({
      name: 'copyOnClick',
      title: 'Copy on click',
      type: 'boolean',
    }),
  ],
})
