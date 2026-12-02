// Copyright (c) 2026 Hussien Almlky. All rights reserved.
export const preferWebpImages = (entries) => {
  const paths = new Set(entries.map(([path]) => path))

  return entries.flatMap(([path, src]) => {
    if (/\.webp$/i.test(path)) {
      const originalPath = ['.jpeg', '.jpg', '.png']
        .map((extension) => path.replace(/\.webp$/i, extension))
        .find((candidate) => paths.has(candidate))
      return [[originalPath ?? path, src]]
    }

    if (/\.(?:jpe?g|png)$/i.test(path) && paths.has(path.replace(/\.(?:jpe?g|png)$/i, '.webp'))) {
      return []
    }

    return [[path, src]]
  })
}

export const compareAssetPaths = (firstPath, secondPath) =>
  firstPath < secondPath ? -1 : firstPath > secondPath ? 1 : 0
