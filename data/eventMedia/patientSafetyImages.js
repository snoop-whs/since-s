// Copyright (c) 2026 Hussien Almlky. All rights reserved.
import { compareAssetPaths, preferWebpImages } from './imageUtils'

const entries = preferWebpImages(
  Object.entries(
    import.meta.glob([
      '../../assets/pshe/*.{jpeg,jpg,png,webp,avif}',
      '!../../assets/pshe/*-poster.webp',
      '!../../assets/pshe/b8a924f9-2922-44e0-ada6-8885a7fd1cf2.webp',
    ], { eager: true, import: 'default' }),
  ),
).sort(([firstPath], [secondPath]) => compareAssetPaths(firstPath, secondPath))

export const patientSafetyImages = entries.map(([path, src]) => ({ path, src }))
