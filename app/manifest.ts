import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'مشكاة المعرفة — المكتبة والمنبر الشيعي',
    short_name: 'مشكاة المعرفة',
    description: 'دليل شامل لمنصات الكتب الشيعية وقسم خاص لكل عالم ومحاضر يضم محاضراته الصوتية والمرئية.',
    start_url: '/',
    scope: '/',
    dir: 'rtl',
    lang: 'ar',
    display: 'standalone',
    background_color: '#F8F6F1',
    theme_color: '#14532D',
    icons: [
      {
        src: '/pwa-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
