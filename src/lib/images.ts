import type { ImageMetadata } from 'astro';

// Every image in src/assets/images, by file name (e.g. "brakes.jpg").
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/*.{jpg,jpeg,png,webp}', { eager: true });

const byName = new Map<string, ImageMetadata>(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!, mod.default]),
);

/** The image with this file name, or undefined when the file has not been added yet. */
export function findImage(name: string): ImageMetadata | undefined {
  return byName.get(name);
}

/** The image with this file name; fails the build when it is missing. */
export function getImageFile(name: string): ImageMetadata {
  const img = byName.get(name);
  if (!img) throw new Error(`Missing image src/assets/images/${name}`);
  return img;
}
