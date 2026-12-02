// Copyright (c) 2026 Hussien Almlky. All rights reserved.
import { compareAssetPaths } from './imageUtils'

const greenHeartAllImages = Object.entries(
  import.meta.glob('../../assets/gren h/*.webp', { eager: true, import: 'default' }),
).sort(([firstPath], [secondPath]) => compareAssetPaths(firstPath, secondPath))

export const greenHeartImages = greenHeartAllImages
  .filter(([path]) => !/2026-10-26/i.test(path))
  .map(([path, src], index) => ({
    path,
    src,
    alt: `HEARTPRINT gallery image ${index + 1}`,
    caption: 'HEARTPRINT',
  }))

export const innovationUniversityImages = greenHeartAllImages
  .filter(([path]) => /2026-10-26/i.test(path))
  .map(([path, src], index) => ({
    path,
    src,
    alt: `جامعة الابتكار صورة ${index + 1}`,
    caption: 'جامعة الابتكار',
  }))
