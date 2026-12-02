// Copyright (c) 2026 Hussien Almlky. All rights reserved.
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { eventGalleryPhotos, loadEventMedia } from '../data/eventMedia'
import { projectPillars } from '../data/siteData'
import { useLanguage } from '../i18n'
import './EventGalleryPage.css'

function GalleryPhoto({ photo, index, t }) {
  const [hasError, setHasError] = useState(false)
  const [retryCount, setRetryCount] = useState(0)

  return (
    <figure className={`event-photo-item${hasError ? ' event-photo-item--error' : ''}`}>
      {hasError && (
        <span className="event-photo-status" role="alert">
          {t('Image could not be loaded')}
          <button
            type="button"
            className="event-photo-retry"
            onClick={() => {
              setHasError(false)
              setRetryCount((current) => current + 1)
            }}
          >
            {t('Retry')}
          </button>
        </span>
      )}
      <img
        key={retryCount}
        src={photo.src}
        alt={photo.alt ? t(photo.alt) : `${t('Event photo')} ${index + 1}`}
        loading={index < 2 ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={index === 0 ? 'high' : 'auto'}
        onLoad={() => setHasError(false)}
        onError={() => setHasError(true)}
      />
    </figure>
  )
}

export default function EventGalleryPage() {
  const { t } = useLanguage()
  const { projectSlug } = useParams()
  const project = projectPillars.find((item) => item.slug === projectSlug)
  const photoData = eventGalleryPhotos[projectSlug]
  const [galleryState, setGalleryState] = useState({ projectSlug: null, photos: null, status: 'loading' })

  useEffect(() => {
    let isCancelled = false
    setGalleryState({ projectSlug, photos: null, status: 'loading' })

    if (!photoData) return () => {
      isCancelled = true
    }

    loadEventMedia(photoData).then((photos) => {
      if (!isCancelled) setGalleryState({ projectSlug, photos, status: 'loaded' })
    }).catch((error) => {
      console.error('Failed to load event gallery images', error)
      if (!isCancelled) setGalleryState({ projectSlug, photos: null, status: 'error' })
    })

    return () => {
      isCancelled = true
    }
  }, [photoData, projectSlug])

  const photos = galleryState.projectSlug === projectSlug ? galleryState.photos : null

  if (!project || !photoData) {
    return <Navigate to="/our-work" replace />
  }

  return (
    <section className="page-shell section-wrap">
      <Link className="detail-back" to={`/our-work/${projectSlug}`}>
        {t('Back to event')}
      </Link>

      <div className="section-heading">
        <p className="kicker">{t('EVENT PHOTO GALLERY')}</p>
        <h3>{t(project.eventTitle ?? project.name)}</h3>
      </div>

      {galleryState.status === 'error' && (
        <p role="alert">{t('Event photos could not be loaded.')}</p>
      )}
      {!photos && galleryState.status !== 'error' && (
        <p role="status" aria-busy="true">{t('Loading event photos…')}</p>
      )}
      {photos && (
        <div className="event-photo-grid">
          {photos.map((photo, index) => (
            <GalleryPhoto key={`${photo.src}-${index}`} photo={photo} index={index} t={t} />
          ))}
        </div>
      )}
    </section>
  )
}