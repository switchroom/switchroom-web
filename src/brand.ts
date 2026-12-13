import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// The CDN caches public files by URL. Keep stable filenames for downloads,
// with a new cache key only when the artwork or kit actually changes.
function brandUrl(file: string) {
  const bytes = readFileSync('public/brand/' + file);
  const version = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  return '/brand/' + file + '?v=' + version;
}

export const shareImage = brandUrl('og-image.png');
export const brandKit = brandUrl('switchroom-brand-pack.zip');
