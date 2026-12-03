import type { Metadata, Viewport } from 'next';
import { Amiri, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-arabic',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#14532D',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'مشكاة المعرفة — منصة الكتب الشيعية والمحاضرات الدينية',
  description:
    'موسوعة رقمية شاملة تجمع منصات الكتب الشيعية المعتمدة وقسماً مستقلاً لكل عالم ومحاضر يضم محاضراته الصوتية والمرئية ومؤلفاته.',
  referrer: 'no-referrer',
  openGraph: {
    title: 'مشكاة المعرفة — منصة الكتب الشيعية والمحاضرات الدينية',
    description:
      'موسوعة رقمية شاملة تجمع منصات الكتب الشيعية المعتمدة وقسماً مستقلاً لكل عالم ومحاضر يضم محاضراته الصوتية والمرئية ومؤلفاته.',
    type: 'website',
    locale: 'ar_IQ',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مشكاة المعرفة — منصة الكتب الشيعية والمحاضرات الدينية',
    description:
      'دليل شامل لمنصات الكتب الشيعية وقسم خاص لكل عالم ومحاضر يضم محاضراته الصوتية والمرئية.',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'مشكاة المعرفة',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${ibmPlexArabic.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-emerald-900/15 selection:text-emerald-950 dark:selection:bg-emerald-400/20 dark:selection:text-emerald-100" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
