import type { ImageMetadata } from 'astro';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/menu/*.{jpg,jpeg,png,webp}', { eager: true });

/** The photo of a dish: src/assets/menu/<slug>.(jpg|jpeg|png|webp) */
export const photo = (slug: string) => Object.entries(photos).find(([p]) => p.includes(`/${slug}.`))?.[1].default;
