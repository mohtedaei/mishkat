import type { Metadata } from 'next';
import { FirebaseErrorBoundary } from '@/components/FirebaseErrorBoundary';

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
      className="min-h-screen bg-[#F4F6F8] font-['Cairo',var(--font-sans-arabic),sans-serif] text-slate-900"
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap"
      />
      <FirebaseErrorBoundary>{children}</FirebaseErrorBoundary>
    </div>
  );
}
