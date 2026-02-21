import {defineType, defineField} from 'sanity'
import {HomeIcon} from '@sanity/icons'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      hidden: true,
      initialValue: 'Home Page',
    }),
    defineField({
      name: 'landing',
      title: 'Landing',
      type: 'reference',
      to: [{type: 'view'}],
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'reference',
      to: [{type: 'view'}],
    }),
    defineField({
      name: 'old',
      title: 'Old',
      type: 'reference',
      to: [{type: 'view'}],
    }),
    defineField({
      name: 'new',
      title: 'New',
      type: 'reference',
      to: [{type: 'view'}],
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare({title}) {
      return {
        title: title || 'Home Page',
      }
    },
  },
})
