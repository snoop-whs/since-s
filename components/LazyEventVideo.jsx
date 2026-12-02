// Copyright (c) 2026 Hussien Almlky. All rights reserved.
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'

export default function LazyEventVideo({ video, isActive }) {
  const { t } = useLanguage()
  const videoRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = videoRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '200px 0px' })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={videoRef}
      src={isVisible && isActive ? video.src : undefined}
      poster={isVisible ? video.poster : undefined}
      controls
      playsInline
      preload={isVisible && isActive ? 'metadata' : 'none'}
      aria-label={video.alt}
    >
      {t('Your browser does not support the video tag.')}
    </video>
  )
}