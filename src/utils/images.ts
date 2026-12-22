/**
 * Derives the matching 640w WebP variant generated under /public/images/*-640.webp
 * so mobile and card viewports avoid downloading full 1200x1800 studio plates.
 */
export function toMobileSrc(src: string): string {
  if (!src.startsWith('/images/') || !src.endsWith('.webp') || src.endsWith('-640.webp')) {
    return src;
  }
  return src.replace(/\.webp$/, '-640.webp');
}

export function buildImageSrcSet(src: string): string {
  const mobile = toMobileSrc(src);
  if (mobile === src) return src;
  return `${mobile} 640w, ${src} 1200w`;
}
