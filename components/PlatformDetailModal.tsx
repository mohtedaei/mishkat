'use client';

import React from 'react';
import { Bookmark, BookOpen, ExternalLink, Globe, X } from 'lucide-react';
import type { BookPlatform } from '@/data/platforms';
import { sanitizeExternalUrl } from '@/lib/url-safety';
import { ResilientImage } from './ResilientImage';

interface PlatformDetailModalProps {
  platform: BookPlatform | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export const PlatformDetailModal: React.FC<PlatformDetailModalProps> = ({
  platform,
  isSaved,
  onToggleSave,
  onClose,
}) => {
  if (!platform) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="platform-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-stone-200 bg-[#F8F6F1] shadow-2xl dark:border-stone-800 dark:bg-stone-950 md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto my-2.5 h-1.5 w-10 rounded-full bg-stone-300 dark:bg-stone-700 md:hidden" />

        <div className="relative h-44 w-full overflow-hidden bg-stone-900">
          <ResilientImage
            src="/images/manuscript-desk.jpg"
            alt={platform.name}
            fallbackTitle={platform.name}
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل المنصة"
            className="absolute left-4 top-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-xs text-stone-300">
              {platform.category} · {platform.institution}
            </p>
            <h3
              id="platform-modal-title"
              className="mt-1 font-display text-2xl font-bold text-white"
            >
              {platform.name}
            </h3>
          </div>
        </div>

        <div className="space-y-6 p-5 md:p-7">
          <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
            {platform.description}
          </p>

          <dl className="grid grid-cols-1 gap-4 border-y border-stone-200 py-4 text-sm dark:border-stone-800 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-stone-500 dark:text-stone-400">حجم المحتوى</dt>
              <dd className="mt-1 font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                {platform.bookCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-stone-400">صيغة التصفح</dt>
              <dd className="mt-1 font-semibold text-stone-900 dark:text-stone-100">
                {platform.format}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-stone-400">اللغات المتاحة</dt>
              <dd className="mt-1 font-semibold text-stone-900 dark:text-stone-100">
                {platform.languages.join('، ')}
              </dd>
            </div>
          </dl>

          <div>
            <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              أبرز مميزات المنصة
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
              {platform.highlights.map((hl) => (
                <li key={hl} className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={sanitizeExternalUrl(platform.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
            >
              <Globe className="h-4 w-4" />
              <span>زيارة المنصة الرسمية</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => onToggleSave(platform.id)}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                isSaved
                  ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              <span>{isSaved ? 'محفوظة في المفضلة' : 'حفظ المنصة'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
