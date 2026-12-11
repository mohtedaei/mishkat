const TRUSTED_EMBED_HOSTS = new Set([
  'www.youtube-nocookie.com',
  'www.youtube.com',
  'youtube.com',
  'docs.google.com',
  'archive.org',
  'lib.eshia.ir',
  'ar.lib.eshia.ir',
  'shiaonlinelibrary.com',
  'alfeker.net',
  'ablibrary.net',
  'research.rafed.net',
  'books.rafed.net',
  'www.al-islam.org',
  'al-islam.org',
]);

const EMAIL_PATTERN = /^[^\s@<>?\r\n]+@[^\s@<>?\r\n]+\.[^\s@<>?\r\n]+$/;
const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{6,20}$/;

/**
 * Allows only safe http(s) URLs. Blocks javascript:, data:, vbscript:, file:, and protocol-relative links.
 */
export function sanitizeExternalUrl(raw: string | null | undefined, fallback = '#'): string {
  const value = (raw ?? '').trim();
  if (!value) return fallback;
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Allows local /images/... paths (without traversal) or http(s) URLs.
 */
export function sanitizeAssetUrl(
  raw: string | null | undefined,
  fallback = '/images/hero-library.jpg'
): string {
  const value = (raw ?? '').trim();
  if (!value) return fallback;
  if (value.startsWith('/images/') && !value.includes('..') && !value.includes('\\')) {
    return value;
  }
  return sanitizeExternalUrl(value, fallback);
}

/**
 * Restricts embedded iframes strictly to HTTPS URLs on trusted digital library & video hosts.
 */
export function sanitizeEmbedUrl(raw: string | null | undefined): string | null {
  const value = (raw ?? '').trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      TRUSTED_EMBED_HOSTS.has(host) ||
      host.endsWith('.archive.org') ||
      host.endsWith('.eshia.ir') ||
      host.endsWith('.ablibrary.net')
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeYoutubeId(raw: string | null | undefined): string {
  const value = (raw ?? '').trim();
  return YOUTUBE_ID_PATTERN.test(value) ? value : '';
}

export function sanitizeEmailAddress(raw: string | null | undefined): string {
  const value = (raw ?? '').trim();
  if (!value || value.length > 200) return '';
  return EMAIL_PATTERN.test(value) ? value : '';
}
