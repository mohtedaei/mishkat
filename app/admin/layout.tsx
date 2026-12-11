import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import { FirebaseErrorBoundary } from '@/components/FirebaseErrorBoundary';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'لوحة الإدارة الذكية | مشكاة المعرفة',
  description: 'لوحة التحكم الإدارية لإدارة محتوى مشكاة المعرفة والعلماء والكتب ودروس الحوزة.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      dir="rtl"
      className={`${cairo.className} min-h-screen bg-[#F4F6F8] text-slate-900`}
    >
      <FirebaseErrorBoundary>{children}</FirebaseErrorBoundary>
    </div>
  );
}
