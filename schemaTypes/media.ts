import { defineField, defineType } from 'sanity'

import { ImageIcon } from '@sanity/icons'

import { MediaPreview } from '../components/MediaPreview'

export const media = defineType({
  name: 'media',
  title: 'Media',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
    }),
    defineField({
      name: 'video',
      title: 'Mux Video',
      type: 'mux.video',
    }),
  ],
  preview: {
    select: {
      image: 'image',
      video: 'video',
    },
    prepare({ image, video }) {
      const videoAssetRef =
        typeof video?.asset === 'object' && video?.asset !== null && '_ref' in video.asset
          ? (video.asset as {_ref?: string})._ref
          : undefined
      const hasVideo = Boolean(videoAssetRef)
      return {
        title: image ? 'Image' : hasVideo ? 'Video' : 'Media',
        subtitle: image ? 'Image' : hasVideo ? 'Mux video' : 'Empty',
        image,
        videoAssetRef,
      }
    },
  },
  components: {
    preview: MediaPreview,
  },
})
