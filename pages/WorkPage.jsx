// Copyright (c) 2026 Hussien Almlky. All rights reserved.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { projectPillars } from '../data/siteData'
import { useLanguage } from '../i18n'

function LazyProjectVisual({ project, t }) {
  const elementRef = useRef(null)
  const [status, setStatus] = useState('pending')
  const overlay = 'linear-gradient(180deg, rgba(10, 15, 22, 0.1), rgba(7,11,18,0.38))'

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    let isCancelled = false
    let observer

    const loadImage = () => {
      setStatus('loading')
      const image = new window.Image()
      image.onload = () => {
        if (!isCancelled) setStatus('loaded')
      }
      image.onerror = () => {
        if (!isCancelled) setStatus('error')
      }
      image.src = project.image
    }

    if (!('IntersectionObserver' in window)) {
      loadImage()
    } else {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        loadImage()
      }, { rootMargin: '300px 0px' })
      observer.observe(element)
    }

    return () => {
      isCancelled = true
      observer?.disconnect()
    }
  }, [project.image])

  return (
    <div
      ref={elementRef}
      className={`project-visual ${project.slug === 'forensic-nursing-scientific-day' ? 'project-visual--poster' : ''}`}
      aria-busy={status === 'pending' || status === 'loading'}
      style={{
        backgroundImage: status === 'loaded' ? `${overlay}, url("${project.image}")` : undefined,
      }}
    >
      {status === 'error' && (
        <span
          role="alert"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            color: 'var(--muted)',
            textAlign: 'center',
          }}
        >
          {t('Image could not be loaded')}
        </span>
      )}
    </div>
  )
}

export default function WorkPage() {
  const { t } = useLanguage()

  return (
    <section className="page-shell section-wrap">
      <div className="section-heading">
        <p className="kicker">{t('OUR EVENTS')}</p>
        <h3>{t('Selected project environments.')}</h3>
      </div>

      <div className="project-grid page-grid--three">
        {projectPillars.map((project) => (
          <Link
            key={project.slug}
            className="project-card project-card--page"
            to={`/our-work/${project.slug}`}
            aria-label={`${t('View event:')} ${t(project.name)}`}
          >
            <div className="project-media">
              <LazyProjectVisual project={project} t={t} />
            </div>
            <div className="project-copy">
                <span className="status-tag">{t(project.status)}</span>
                <h4>{t(project.name)}</h4>
                <p>{t(project.label)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
