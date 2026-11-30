'use client';

import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Play,
  Video,
  X,
} from 'lucide-react';
import type { ScholarLecture } from '@/data/scholars';
import { ResilientImage } from './ResilientImage';

interface VideoLectureModalProps {
  lecture: ScholarLecture | null;
  scholarName: string;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export const VideoLectureModal: React.FC<VideoLectureModalProps> = ({
  lecture,
  scholarName,
  isSaved,
  onToggleSave,
  onClose,
}) => {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  if (!lecture) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-lecture-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-stone-200 bg-[#F8F6F1] shadow-2xl dark:border-stone-800 dark:bg-stone-950 md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto my-2.5 h-1.5 w-10 rounded-full bg-stone-300 dark:bg-stone-700 md:hidden" />

        <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
          <ResilientImage
            src="/images/lecture-hall.jpg"
            alt={lecture.title}
            fallbackTitle={lecture.title}
            className="h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة المحاضرة المرئية"
            className="absolute left-4 top-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-200">
              <span>{scholarName}</span>
              <span aria-hidden="true">·</span>
              <span>{lecture.series}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{lecture.duration}</span>
            </div>
            <h3
              id="video-lecture-title"
              className="mt-1.5 font-display text-2xl font-bold text-white md:text-3xl"
            >
              {lecture.title}
            </h3>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={lecture.youtubeSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
              >
                <Play className="h-4 w-4" />
                <span>مشاهدة الفيديو الكامل على يوتيوب</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <a
                href={lecture.archiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-black/40 px-4 py-2.5 text-sm font-medium text-stone-100 backdrop-blur-sm transition-colors hover:bg-black/60 whitespace-nowrap"
              >
                <Video className="h-4 w-4" />
                <span>الأرشيف الرسمي</span>
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-5 md:p-7">
          <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4 dark:border-stone-800">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                <span>التصنيف: {lecture.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{lecture.era}</span>
              </div>
              <p className="max-w-prose text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                {lecture.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleSave(lecture.id)}
              aria-label={isSaved ? 'إزالة من المحفوظات' : 'حفظ المحاضرة'}
              className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border transition-colors ${
                isSaved
                  ? 'border-emerald-800 bg-emerald-900 text-white dark:border-emerald-600 dark:bg-emerald-700'
                  : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark className="h-4 w-4" />
            </button>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              محاور المحاضرة المرئية
            </h4>
            <div className="mt-3 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
              {lecture.keyPoints.map((kp, index) => {
                const isSelected = activeChapterIdx === index;
                return (
                  <button
                    key={kp.time}
                    type="button"
                    onClick={() => setActiveChapterIdx(index)}
                    className={`flex w-full min-h-[48px] items-center justify-between gap-4 px-4 py-3 text-right transition-colors ${
                      isSelected
                        ? 'bg-emerald-950/5 text-emerald-950 dark:bg-emerald-900/20 dark:text-emerald-200'
                        : 'text-stone-700 hover:bg-stone-50 dark:text-stone-300 dark:hover:bg-stone-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          isSelected
                            ? 'text-emerald-800 dark:text-emerald-400'
                            : 'text-stone-400'
                        }`}
                      />
                      <span className="text-sm font-medium">{kp.label}</span>
                    </div>
                    <span className="tabular-nums text-xs text-stone-500 dark:text-stone-400">
                      {kp.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
