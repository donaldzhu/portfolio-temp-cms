import { defineArrayMember, defineField, defineType } from 'sanity'

import { CogIcon } from '@sanity/icons'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      hidden: true,
      initialValue: 'Site Settings',
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'socials',
      title: 'Socials',
      type: 'array',
      of: [defineArrayMember({ type: 'social' })],
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram',
      type: 'url',
    }),
    defineField({
      name: 'mediaContents',
      title: 'Media contents',
      type: 'array',
      of: [defineArrayMember({ type: 'media' })],
    }),
    defineField({
      name: 'oldSiteThumbnail',
      title: 'Old site thumbnail',
      type: 'image',
    }),
    defineField({
      name: 'newSiteThumbnail',
      title: 'New site thumbnail',
      type: 'image',
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare({ title }) {
      return {
        title: title || 'Site Settings',
      }
    },
  },
})
