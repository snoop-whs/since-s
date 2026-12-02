// Copyright (c) 2026 Hussien Almlky. All rights reserved.
import { compareAssetPaths, preferWebpImages } from './imageUtils'

const entries = preferWebpImages([
  ...Object.entries(
    import.meta.glob('../../assets/Nursing Law/*.{jpeg,jpg,png,webp,avif}', { eager: true, import: 'default' }),
  ),
  ...Object.entries(
    import.meta.glob('../../assets/ed/*.{jpeg,jpg,png,webp,avif}', { eager: true, import: 'default' }),
  ),
  ...Object.entries(
    import.meta.glob('../../assets/sd/*.{jpeg,jpg,png,webp,avif}', { eager: true, import: 'default' }),
  ),
])
  .sort(([firstPath], [secondPath]) => compareAssetPaths(firstPath, secondPath))

export const nursingLawImages = entries.map(([path, src]) => ({ path, src }))
