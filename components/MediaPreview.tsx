import {useClient} from 'sanity'
import {useEffect, useState} from 'react'
import type {PreviewProps} from 'sanity'

// crop = center-crop to fill (like object-fit: cover); requires width + height
const MUX_THUMB_URL = (playbackId: string) =>
  `https://image.mux.com/${playbackId}/thumbnail.png?width=80&height=80&fit_mode=crop`

type MediaPreviewProps = PreviewProps & {
  image?: {asset?: {_ref?: string}}
  videoAssetRef?: string
  playbackId?: string
}

export function MediaPreview(props: MediaPreviewProps) {
  const {image, videoAssetRef, playbackId: playbackIdFromSelect, renderDefault, ...rest} =
    props as MediaPreviewProps
  const client = useClient({apiVersion: '2024-01-01'})
  const [fetchedPlaybackId, setFetchedPlaybackId] = useState<string | null>(null)

  const playbackId = playbackIdFromSelect ?? fetchedPlaybackId

  useEffect(() => {
    if (playbackIdFromSelect || !videoAssetRef || image) return

    let cancelled = false
    // Fetch by id; ref may be with or without "drafts." prefix
    const id = videoAssetRef.replace(/^drafts\./, '')
    client
      .fetch<{playbackId?: string} | null>(
        `*[_id == $id || _id == $draftId][0]{ playbackId }`,
        {id, draftId: `drafts.${id}`},
      )
      .then((doc) => {
        if (cancelled || !doc?.playbackId) return
        setFetchedPlaybackId(doc.playbackId)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [client, videoAssetRef, image, playbackIdFromSelect])

  const media = image
    ? image
    : playbackId ? (
        <img
          src={MUX_THUMB_URL(playbackId)}
          alt=""
          style={{width: 40, height: 40, objectFit: 'cover', borderRadius: 2}}
        />
      ) : undefined

  return renderDefault({
    ...rest,
    media,
  })
}
