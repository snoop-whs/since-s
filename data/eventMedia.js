// Copyright (c) 2026 Hussien Almlky. All rights reserved.
import forensicNursingCover from '../assets/aas/WhatsApp Image 2026-10-07 at 11.34.35 AM.webp'
import patientSafetyCover from '../assets/pshe/b8a924f9-2922-44e0-ada6-8885a7fd1cf2.webp'
import heartprintCover from '../assets/H-d/WhatsApp Image 2026-10-17 at 5.09.56 AM.webp'
import heartprintAwareness from '../assets/H-d/heartprint-awareness-2026.webp'
import heartprintShareJoy from '../assets/H-d/heartprint-share-joy-2026.webp'
import heartprintAnnouncement from '../assets/H-d/heartprint-see-you-2026.webp'
import worldDiabetesDayCover from '../assets/wdd/WhatsApp Image 2026-10-13 at 6.18.14 PM.webp'
import diabetesInFocusLogo from '../assets/wdd-site/diabetes-in-focus-logo.webp'
import diabetesConferencePhoto from '../assets/wdd-site/conference-care.webp'
import diabetesCardiovascular from '../assets/wdd-site/cardiovascular.webp'
import diabetesKidney from '../assets/wdd-site/kidney.webp'
import diabetesComplications from '../assets/wdd-site/preventing-complications.webp'
import diabetesInsulin from '../assets/wdd-site/insulin-therapy.webp'
import diabetesSglt2 from '../assets/wdd-site/sglt2-inhibitors.webp'
import diabetesGlp1 from '../assets/wdd-site/glp1-agonists.webp'
import diabetesMedications from '../assets/wdd-site/new-medications.webp'
import diabetesDyslipidemia from '../assets/wdd-site/dyslipidemia.webp'
import diabetesHypertension from '../assets/wdd-site/hypertension.webp'
import diabetesFoot from '../assets/wdd-site/diabetic-foot.webp'
import diabetesEyeHealth from '../assets/wdd-site/eye-health.webp'
import diabetesObesity from '../assets/wdd-site/obesity.webp'
import diabetesPrevention from '../assets/wdd-site/diabetes-prevention.webp'
import diabetesFutureCare from '../assets/wdd-site/future-care.webp'
import diabetes2026 from '../assets/wdd-site/diabetes-2026.webp'
import womensHealthPoster from '../assets/whs/WhatsApp Image 2026-11-11 at 9.45.55 AM.jpeg'
import womensHealthSummitFlyer from '../assets/whs/WhatsApp Image 2026-11-11 at 9.45.55 AM (1).jpeg'
import womensHealthTracksPoster from '../assets/whs/WhatsApp Image 2026-11-11 at 9.45.55 AM (2).jpeg'
import womensHealthSummitBrochure from '../assets/whs/WhatsApp Image 2026-11-11 at 9.45.55 AM (3).jpeg'
import aqoctPoster from '../assets/vedio/AQOCT7UX8nUXqFbQc1WDCAbprhkkTRzKwVokIOTxVoyuNboCHhhdzLZ5DwF_nA-GVa9nBQJ0UpKCej0-fZE1-HU8MIl56Zz1-poster.webp'
import patientSafetyPosterOne from '../assets/pshe/WhatsApp Video 2026-10-11 at 5.06.08 PM (1)-poster.webp'
import patientSafetyPosterTwo from '../assets/pshe/WhatsApp Video 2026-10-11 at 5.06.08 PM-poster.webp'
import patientSafetyPosterThree from '../assets/pshe/WhatsApp Video 2026-10-11 at 5.06.10 PM-poster.webp'
import { compareAssetPaths } from './eventMedia/imageUtils'

const createCachedLoader = (loader) => {
  let promise
  return () => {
    promise ??= loader()
    return promise
  }
}

const heartprintPostImages = [
  {
    src: heartprintAwareness,
    alt: 'إعلان فعالية هارت برنت بيوم القلب العالمي بمشاركة الأستاذ الدكتور جمال شعبان',
    caption: 'A doctor’s touch, a lasting impact',
  },
  {
    src: heartprintShareJoy,
    alt: 'تصميم حملة افرح وفرّح قلب من هارت برنت',
    caption: 'Share joy. Touch a heart.',
  },
  {
    src: heartprintAnnouncement,
    alt: 'تذكير بموعد فعالية هارت برنت في اليوم العالمي للقلب',
    caption: 'See you tomorrow',
  },
]

const loadGreenHeartImageEntries = createCachedLoader(() => import('./eventMedia/greenHeartImages'))
const loadNursingLawImages = createCachedLoader(() =>
  import('./eventMedia/nursingLawImages').then((module) => module.nursingLawImages))
const loadPatientSafetyImages = createCachedLoader(async () => {
  const { patientSafetyImages } = await import('./eventMedia/patientSafetyImages')
  return [
    ...patientSafetyImages,
    {
      path: '../../assets/pshe/b8a924f9-2922-44e0-ada6-8885a7fd1cf2.webp',
      src: patientSafetyCover,
    },
  ].sort(({ path: firstPath }, { path: secondPath }) => compareAssetPaths(firstPath, secondPath))
})

const nursingLawSlideCaptions = [
  'Event setup',
  'Main stage',
  'Registration',
  'Branding',
  'Audience',
  'Scientific sessions',
  'Speakers',
  'Certificates',
  'Catering',
  'Event highlights',
]

const nursingLawVideos = Object.entries(
  import.meta.glob('../assets/vedio/*-compressed.mp4', { eager: true, import: 'default' }),
)
  .sort(([firstPath], [secondPath]) => compareAssetPaths(firstPath, secondPath))
  .map(([path, src]) => ({
    path,
    src,
    poster: aqoctPoster,
  }))

const patientSafetyVideos = Object.entries(
  import.meta.glob('../assets/pshe/*-compressed.mp4', { eager: true, import: 'default' }),
)
  .sort(([firstPath], [secondPath]) => compareAssetPaths(firstPath, secondPath))
  .map(([path, src]) => ({
    path,
    src,
    poster: path.includes('5.06.08 PM (1)-compressed.mp4')
      ? patientSafetyPosterOne
      : path.includes('5.06.08 PM-compressed.mp4')
        ? patientSafetyPosterTwo
        : patientSafetyPosterThree,
  }))

const diabetesTopicImages = [
  { src: diabetesCardiovascular, title: 'Diabetes and Cardiovascular Disease' },
  { src: diabetesKidney, title: 'Diabetes and Kidney Disease' },
  { src: diabetesComplications, title: 'Preventing Diabetes Complications' },
  { src: diabetesInsulin, title: 'Insulin Therapy: When and How?' },
  { src: diabetesSglt2, title: 'SGLT2 Inhibitors: Beyond Diabetes' },
  { src: diabetesGlp1, title: 'GLP-1 Receptor Agonists: Beyond Glucose Control' },
  { src: diabetesMedications, title: 'New Medications in Diabetes: What’s New?' },
  { src: diabetesDyslipidemia, title: 'Diabetes and Dyslipidemia' },
  { src: diabetesHypertension, title: 'Diabetes and Hypertension' },
  { src: diabetesFoot, title: 'Diabetic Foot: Prevention Saves Limbs' },
  { src: diabetesEyeHealth, title: 'Diabetes and Eye Health' },
  { src: diabetesObesity, title: 'Obesity and Diabetes: Two Epidemics, One Challenge' },
  { src: diabetesPrevention, title: 'Diabetes Prevention: From Risk to Action' },
  { src: diabetesFutureCare, title: 'The Future of Diabetes Care' },
  { src: diabetes2026, title: 'Diabetes 2026: Where Are We Now?' },
].map(({ src, title }) => ({
  src,
  alt: title,
  caption: title,
}))

const diabetesConferenceImages = [
  {
    src: diabetesInFocusLogo,
    alt: 'World Diabetes Day 2026 – Diabetes in Focus conference logo',
    caption: 'World Diabetes Day 2026',
  },
  {
    src: diabetesConferencePhoto,
    alt: 'Diabetes in Focus conference invitation and event details',
    caption: '15 November 2026 · Semiramis InterContinental Cairo',
  },
  ...diabetesTopicImages,
]

const womensHealthSummitImages = [
  {
    src: womensHealthPoster,
    alt: 'Women’s Health Summit – Third Edition event poster',
    caption: 'Women’s Health Summit – Third Edition',
  },
  {
    src: womensHealthSummitFlyer,
    alt: 'Women’s Health Summit dates and Cairo Marriott Hotel venue',
    caption: '5–6 December 2026 · Cairo Marriott Hotel – Zamalek',
  },
  {
    src: womensHealthTracksPoster,
    alt: 'Women’s Health Summit scientific themes and 21 tracks',
    caption: '21 Scientific Tracks',
  },
  {
    src: womensHealthSummitBrochure,
    alt: 'Women’s Health Summit overview, objectives, and scientific tracks',
    caption: 'Summit overview and scientific tracks',
  },
]

export const eventVideos = {
  'forensic-nursing-scientific-day': nursingLawVideos.map(({ src, poster }, index) => ({
    src,
    poster,
    alt: `Nursing Law & Forensic Science Day video ${index + 1}`,
  })),
  'patient-safety-health-economics-scientific-day': patientSafetyVideos.map(({ src, poster }, index) => ({
    src,
    poster,
    alt: `Patient Safety & Health Economics Scientific Day video ${index + 1}`,
  })),
}

const prioritizeGalleryPreviews = (highlights, galleryPhotos) => {
  const previews = galleryPhotos.slice(0, 2)
  const previewSources = new Set(previews.map(({ src }) => src))
  const captionsBySource = new Map(highlights.map(({ src, caption }) => [src, caption]))

  return [
    ...previews.map((photo) => ({
      ...photo,
      caption: captionsBySource.get(photo.src) ?? 'Event highlights',
    })),
    ...highlights.filter(({ src }) => !previewSources.has(src)),
  ]
}

const loadNursingLawMedia = createCachedLoader(async () => {
  const nursingLawImages = await loadNursingLawImages()
  const nursingLawTeasers = nursingLawImages.slice(-2)
  const nursingLawGalleryPhotos = [
    ...nursingLawTeasers,
    ...nursingLawImages.filter(({ path }) => !nursingLawTeasers.some((teaser) => teaser.path === path)),
  ]
  const slides = nursingLawImages.map(({ src }, index) => ({
    src,
    alt: `Nursing Law & Forensic Science Day event image ${index + 1}`,
    caption: nursingLawSlideCaptions[index % nursingLawSlideCaptions.length],
  }))

  return {
    teasers: nursingLawTeasers.map(({ src }, index) => ({
      src,
      alt: `Nursing Law & Forensic Science Day gallery preview ${index + 1}`,
    })),
    galleryPhotos: nursingLawGalleryPhotos.map(({ src }, index) => ({
      src,
      alt: `Nursing Law & Forensic Science Day event image ${index + 1}`,
    })),
    highlights: prioritizeGalleryPreviews(slides, nursingLawGalleryPhotos),
  }
})

const loadPatientSafetyMedia = createCachedLoader(async () => {
  const patientSafetyImages = await loadPatientSafetyImages()
  const photos = patientSafetyImages.map(({ src }, index) => ({
    src,
    alt: `Patient Safety & Health Economics Scientific Day event image ${index + 1}`,
  }))
  const slides = patientSafetyImages.map(({ src }, index) => ({
    src,
    alt: `Patient Safety & Health Economics Scientific Day image ${index + 1}`,
    caption: 'Event highlights',
  }))

  return {
    teasers: patientSafetyImages.slice(-2).map(({ src }, index) => ({
      src,
      alt: `Patient Safety & Health Economics Scientific Day gallery preview ${index + 1}`,
    })),
    galleryPhotos: photos,
    highlights: prioritizeGalleryPreviews(slides, photos),
  }
})

export const eventGalleryTeasers = {
  'forensic-nursing-scientific-day': createCachedLoader(async () => (await loadNursingLawMedia()).teasers),
  'patient-safety-health-economics-scientific-day': createCachedLoader(async () => (await loadPatientSafetyMedia()).teasers),
}

export const eventGalleryPhotos = {
  'green-heart': createCachedLoader(async () => {
    const { greenHeartImages } = await loadGreenHeartImageEntries()
    return [
      ...heartprintPostImages.map(({ src, alt }) => ({ src, alt })),
      ...greenHeartImages.map(({ src, alt }) => ({ src, alt })),
      { src: heartprintCover, alt: 'Green Heart World Heart Day campaign artwork' },
    ]
  }),
  'innovation-university': createCachedLoader(async () => {
    const { innovationUniversityImages } = await loadGreenHeartImageEntries()
    return innovationUniversityImages.map(({ src, alt }) => ({ src, alt }))
  }),
  'world-diabetes-day-event': [
    {
      src: diabetesInFocusLogo,
      alt: 'World Diabetes Day 2026 – Diabetes in Focus conference logo',
    },
    {
      src: diabetesConferencePhoto,
      alt: 'Diabetes in Focus conference invitation and event details',
    },
    ...diabetesTopicImages.map(({ src, alt }) => ({ src, alt })),
    { src: worldDiabetesDayCover, alt: 'World Diabetes Day – Diabetes in Focus conference poster' },
  ],
  'egypt-womens-health-summit': womensHealthSummitImages.map(({ src, alt }) => ({ src, alt })),
  'forensic-nursing-scientific-day': createCachedLoader(async () => (await loadNursingLawMedia()).galleryPhotos),
  'patient-safety-health-economics-scientific-day': createCachedLoader(async () => (await loadPatientSafetyMedia()).galleryPhotos),
}

export const loadEventMedia = (media) =>
  typeof media === 'function' ? media() : Promise.resolve(media)

export const eventHighlights = {
  'forensic-nursing-scientific-day': createCachedLoader(async () => (await loadNursingLawMedia()).highlights),
  'patient-safety-health-economics-scientific-day': createCachedLoader(async () => (await loadPatientSafetyMedia()).highlights),
  'world-diabetes-day-event': prioritizeGalleryPreviews(
    diabetesConferenceImages,
    eventGalleryPhotos['world-diabetes-day-event'],
  ),
  'egypt-womens-health-summit': prioritizeGalleryPreviews(
    womensHealthSummitImages,
    eventGalleryPhotos['egypt-womens-health-summit'],
  ),
  'green-heart': createCachedLoader(async () => {
    const { greenHeartImages } = await loadGreenHeartImageEntries()
    return [
      ...heartprintPostImages,
      ...greenHeartImages,
      {
        src: heartprintCover,
        alt: 'Green Heart World Heart Day campaign artwork',
        caption: 'A Doctor’s Touch. A Lasting Impact.',
      },
    ]
  }),
  'innovation-university': createCachedLoader(async () => {
    const { innovationUniversityImages } = await loadGreenHeartImageEntries()
    return innovationUniversityImages
  }),
}
