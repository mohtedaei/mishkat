'use client';

import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Headphones,
  X,
} from 'lucide-react';
import type { ScholarLecture } from '@/data/scholars';
import { sanitizeExternalUrl, sanitizeYoutubeId } from '@/lib/url-safety';

interface AudioPlayerBarProps {
  lecture: ScholarLecture | null;
  scholarName: string;
  onClose: () => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  lecture,
  scholarName,
  onClose,
}) => {
  const [minimized, setMinimized] = useState(false);
  const [streamFailed, setStreamFailed] = useState(false);

  if (!lecture) return null;

  const safeAudioStreamUrl = lecture.audioStreamUrl
    ? sanitizeExternalUrl(lecture.audioStreamUrl, '')
    : '';
  const hasDirectStream = Boolean(safeAudioStreamUrl) && !streamFailed;
  const externalHref = sanitizeExternalUrl(
    lecture.sourceUrl ||
      (lecture.audioStreamUrl ? lecture.archiveUrl : lecture.youtubeSearchUrl)
  );
  const externalLabel =
    hasDirectStream || lecture.sourceName === 'موقع صوت الشيعة'
      ? 'فتح في صوت الشيعة'
      : 'تشغيل على يوتيوب';
  const safeYoutubeId = sanitizeYoutubeId(lecture.youtubeId);
  const embedUrl = safeYoutubeId
    ? `https://www.youtube-nocookie.com/embed/${safeYoutubeId}?autoplay=1&rel=0`
    : '';

  return (
    <div
      className="fixed bottom-16 left-0 right-0 z-40 border-t border-stone-300 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/95 md:bottom-0"
      role="region"
      aria-label="مشغل المحاضرة الصوتية"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-900 text-amber-200 dark:bg-emerald-800">
              <Headphones className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
                {lecture.title}
              </p>
              <p className="truncate text-xs text-stone-600 dark:text-stone-400">
                {scholarName} · {lecture.series} ·{' '}
                <span className="tabular-nums">{lecture.duration}</span>
                {lecture.sourceName ? ` · ${lecture.sourceName}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 md:justify-end">
            <button
              type="button"
              onClick={() => setMinimized((m) => !m)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap"
            >
              {minimized ? (
                <>
                  <span>إظهار المشغل</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>تصغير المشغل</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>

            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
            >
              <span>{externalLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق المشغل"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-400 dark:hover:bg-stone-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Playable Lecture Stream: ShiaVoice Direct MP3 Audio or YouTube Fallback */}
        {hasDirectStream ? (
          <div
            className={`mt-3 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 dark:border-stone-800 dark:bg-stone-900 ${
              minimized ? 'hidden' : 'block'
            }`}
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <audio
                key={safeAudioStreamUrl}
                controls
                autoPlay
                preload="metadata"
                src={safeAudioStreamUrl}
                onError={() => setStreamFailed(true)}
                className="h-10 w-full"
              >
                متصفحك لا يدعم مشغل الصوت المباشر.
              </audio>
              {safeYoutubeId && (
                <button
                  type="button"
                  onClick={() => setStreamFailed(true)}
                  className="shrink-0 text-xs font-medium text-emerald-900 hover:underline dark:text-emerald-400 whitespace-nowrap"
                >
                  التبديل لمشغل يوتيوب
                </button>
              )}
            </div>
          </div>
        ) : embedUrl ? (
          <div
            className={`mt-3 overflow-hidden rounded-xl border border-stone-200 bg-black dark:border-stone-800 ${
              minimized ? 'h-0 border-0 mt-0' : 'h-36 sm:h-44'
            }`}
          >
            <iframe
              src={embedUrl}
              title={lecture.title}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        ) : (
          <div
            className={`mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 ${
              minimized ? 'hidden' : 'flex'
            }`}
          >
            <span>تعذر تشغيل البث المباشر داخل المتصفح لهذه المادة؛ يمكنك الاستماع مباشرة من الصفحة الأصلية.</span>
            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-900 hover:underline dark:text-emerald-400"
            >
              <span>{externalLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
