'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Headphones,
  Play,
  Search,
  Users,
} from 'lucide-react';
import type { HawzaCourse } from '@/data/hawza';
import { sanitizeEmbedUrl, sanitizeExternalUrl } from '@/lib/url-safety';

interface HawzaSectionProps {
  course: HawzaCourse;
  isSaved: boolean;
  onBack: () => void;
  onToggleSave: (id: string) => void;
}

type ReaderMode = 'text' | 'pdf' | 'eshia';

export const HawzaSection: React.FC<HawzaSectionProps> = ({
  course,
  isSaved,
  onBack,
  onToggleSave,
}) => {
  const [teacherQuery, setTeacherQuery] = useState<string>('');
  const [lessonQuery, setLessonQuery] = useState<string>('');
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(
    course.teachers[0]?.id ?? ''
  );
  const activeTeacher =
    course.teachers.find((t) => t.id === selectedTeacherId) ?? course.teachers[0];

  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [autoPlayTrigger, setAutoPlayTrigger] = useState<boolean>(false);
  const [audioLoadError, setAudioLoadError] = useState<boolean>(false);

  const [readerMode, setReaderMode] = useState<ReaderMode>('text');
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [fontScale, setFontScale] = useState<number>(1);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const lessons = activeTeacher?.lessons ?? [];
  const activeLesson = lessons[selectedLessonIndex] ?? lessons[0];

  const filteredTeachers = teacherQuery.trim()
    ? course.teachers.filter((t) => {
        const q = teacherQuery.trim().toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.seriesTitle.toLowerCase().includes(q)
        );
      })
    : course.teachers;

  const indexedLessons = lessons.map((lesson, idx) => ({ lesson, idx }));
  const filteredLessons = lessonQuery.trim()
    ? indexedLessons.filter(({ lesson, idx }) => {
        const q = lessonQuery.trim().toLowerCase();
        return (
          lesson.title.toLowerCase().includes(q) ||
          String(idx + 1).includes(q)
        );
      })
    : indexedLessons;

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, activeLesson?.id]);

  const handleSelectTeacher = (teacherId: string) => {
    setSelectedTeacherId(teacherId);
    setSelectedLessonIndex(0);
    setLessonQuery('');
    setAudioLoadError(false);
    setAutoPlayTrigger(false);
  };

  const handleSelectLesson = (idx: number) => {
    setSelectedLessonIndex(idx);
    setAudioLoadError(false);
    setAutoPlayTrigger(true);
    // Automatically align chapter preview progressively with lesson index
    if (course.chapters.length > 0) {
      const mapped = Math.min(
        course.chapters.length - 1,
        Math.floor((idx / Math.max(1, lessons.length)) * course.chapters.length)
      );
      setActiveChapterIdx(mapped);
    }
  };

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
      const playPromise = audioRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Browser prevented programmatic autoplay; native controls remain active
        });
      }
    }
  }, [activeLesson?.streamUrl, autoPlayTrigger, playbackRate]);

  const fontSizeClass =
    fontScale === 0
      ? 'text-sm leading-relaxed'
      : fontScale === 1
      ? 'text-base leading-loose'
      : 'text-lg leading-loose';

  const activeChapter = course.chapters[activeChapterIdx] ?? course.chapters[0];
  const safeCoursePdfUrl = sanitizeExternalUrl(course.pdfUrl);
  const safeCourseEshiaUrl = sanitizeExternalUrl(course.eshiaUrl);
  const safeArchiveOpenUrl = sanitizeExternalUrl(
    course.archiveEmbedUrl.replace('/embed/', '/details/')
  );
  const safeArchiveEmbedUrl = sanitizeEmbedUrl(course.archiveEmbedUrl);
  const safeEshiaEmbedUrl = sanitizeEmbedUrl(course.eshiaUrl);
  const safeLessonStreamUrl = activeLesson ? sanitizeExternalUrl(activeLesson.streamUrl, '') : '';
  const safeLessonPlayUrl = activeLesson ? sanitizeExternalUrl(activeLesson.playUrl) : '#';

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 pb-28 sm:px-6 lg:py-10">
      {/* Navigation & Save Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800 whitespace-nowrap"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة إلى دروس الحوزة العلمية</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(course.id)}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
            isSaved
              ? 'border-emerald-800 bg-emerald-900 text-white dark:border-emerald-600 dark:bg-emerald-700'
              : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>{isSaved ? 'محفوظ في المفضلة' : 'حفظ المقرر الحوزوي'}</span>
        </button>
      </div>

      {/* Textbook & Course Overview + PDF Downloads */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              {course.stage} · {course.subject} ·{' '}
              <span className="tabular-nums">
                {new Set(course.teachers.map((t) => t.name)).size} أستاذ ·{' '}
                {course.teachers.length} سلسلة
              </span>
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-stone-50 sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-1 text-sm font-medium text-emerald-900 dark:text-emerald-400">
              {course.author}
            </p>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
              {course.shortDesc}
            </p>
          </div>

          {/* Dedicated Book PDF Download & Digital Library Actions */}
          <div className="flex flex-col gap-2.5 lg:w-80 lg:shrink-0">
            <a
              href={safeCoursePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>تحميل الكتاب PDF</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>

            <a
              href={safeCourseEshiaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2 text-xs font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700 whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              <span>صفحة الكتاب في مكتبة مدرسة الفقاهة</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </a>

            {course.pdfVolumes.length > 1 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {course.pdfVolumes.map((vol) => (
                  <a
                    key={vol.url}
                    href={sanitizeExternalUrl(vol.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-emerald-900 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800/70 dark:text-emerald-300 dark:hover:bg-stone-800 whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{vol.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Teacher Selector Strip */}
        <div className="mt-6 border-t border-stone-200 pt-5 dark:border-stone-800">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-700 dark:text-stone-200">
              <Users className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              <span>
                اختر أستاذ الدرس للاستماع لشرحه على هذا الكتاب ({course.teachers.length}):
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {course.teachers.length > 6 && (
                <div className="relative">
                  <Search className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={teacherQuery}
                    onChange={(e) => setTeacherQuery(e.target.value)}
                    placeholder="تصفية الأساتذة..."
                    className="min-h-[34px] w-48 rounded-lg border border-stone-200 bg-stone-50 pr-8 pl-2.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-emerald-700 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>
              )}
              {activeTeacher && (
                <a
                  href={sanitizeExternalUrl(activeTeacher.shiavoiceUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-900 hover:underline dark:text-emerald-400"
                >
                  <span>أرشيف الأستاذ الكامل في صوت الشيعة</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div
            className="flex max-h-[192px] flex-wrap gap-2 overflow-y-auto rounded-xl bg-stone-100 p-1.5 dark:bg-stone-950/60"
            role="tablist"
            aria-label="أساتذة الدرس"
          >
            {filteredTeachers.map((t) => {
              const active = t.id === activeTeacher?.id;
              const duplicateName =
                course.teachers.filter((other) => other.name === t.name).length > 1;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTeacher(t.id)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-emerald-900 text-white shadow-sm dark:bg-emerald-700'
                      : 'text-stone-700 hover:bg-white dark:text-stone-300 dark:hover:bg-stone-800'
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {duplicateName ? `${t.name} · ${t.seriesTitle}` : t.name}
                  </span>
                  <span className="tabular-nums opacity-80">({t.lessons.length})</span>
                </button>
              );
            })}
            {filteredTeachers.length === 0 && (
              <p className="px-3 py-2 text-xs text-stone-500 dark:text-stone-400">
                لا يوجد أستاذ مطابق للبحث.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Synchronized Split Study Desk: Audio Lesson + In-Lesson Book Browser */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Pane 1 (5 cols): Inline Audio Player + Sequential Lesson Playlist */}
        <div className="space-y-4 lg:col-span-5">
          {/* Synchronized Inline Audio Desk (Does NOT block the book reader) */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-emerald-900 dark:text-emerald-400">
                  الدرس الصوتي النشط · {activeTeacher?.name}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                  {activeLesson?.title ?? 'اختر درساً للبدء'}
                </h2>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  {activeTeacher?.seriesTitle} · يمكنك تصفح الكتاب بجانبه أثناء الاستماع
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-white dark:bg-emerald-700">
                <Headphones className="h-5 w-5" />
              </div>
            </div>

            {activeLesson && (
              <div className="mt-4 space-y-3">
                <audio
                  ref={audioRef}
                  key={safeLessonStreamUrl}
                  controls
                  autoPlay={autoPlayTrigger}
                  preload="metadata"
                  src={safeLessonStreamUrl || undefined}
                  onError={() => setAudioLoadError(true)}
                  className="h-11 w-full"
                >
                  متصفحك لا يدعم مشغل الصوت المباشر.
                </audio>

                {audioLoadError && (
                  <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                    تعذّر البث المباشر في المتصفح؛ يمكنك فتح حلقة الدرس مباشرة عبر رابط صوت الشيعة أدناه.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-3 dark:border-stone-800">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={selectedLessonIndex <= 0}
                      onClick={() => handleSelectLesson(selectedLessonIndex - 1)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                    >
                      <ChevronRight className="h-4 w-4" />
                      <span>السابق</span>
                    </button>
                    <button
                      type="button"
                      disabled={selectedLessonIndex >= lessons.length - 1}
                      onClick={() => handleSelectLesson(selectedLessonIndex + 1)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                    >
                      <span>التالي</span>
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg bg-stone-100 p-0.5 dark:bg-stone-800">
                    {[1, 1.25, 1.5].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setPlaybackRate(rate)}
                        className={`min-h-[32px] rounded-md px-2 text-xs font-medium tabular-nums transition-colors ${
                          playbackRate === rate
                            ? 'bg-white text-emerald-900 shadow-sm dark:bg-stone-700 dark:text-stone-100'
                            : 'text-stone-600 dark:text-stone-400'
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>

                  <a
                    href={safeLessonPlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-emerald-900 hover:underline dark:text-emerald-400 whitespace-nowrap"
                  >
                    <span>فتح في صوت الشيعة</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Lessons Queue */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
              <h3 className="font-display text-lg font-bold text-stone-900 dark:text-stone-100">
                حلقات الدرس ({lessons.length})
              </h3>
              {lessons.length > 12 ? (
                <div className="relative">
                  <Search className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={lessonQuery}
                    onChange={(e) => setLessonQuery(e.target.value)}
                    placeholder="بحث في الحلقات..."
                    className="min-h-[34px] w-40 rounded-lg border border-stone-200 bg-stone-50 pr-8 pl-2.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-emerald-700 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  />
                </div>
              ) : (
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  اضغط للتشغيل مع المتن
                </span>
              )}
            </div>

            <div className="max-h-[420px] space-y-2 overflow-y-auto pl-1">
              {filteredLessons.map(({ lesson, idx }) => {
                const isSelected = idx === selectedLessonIndex;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleSelectLesson(idx)}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-right transition-colors ${
                      isSelected
                        ? 'border-emerald-800 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-stone-50'
                        : 'border-stone-200 bg-stone-50/70 text-stone-800 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-950/40 dark:text-stone-200 dark:hover:bg-stone-800'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
                          isSelected
                            ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                            : 'bg-white text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="truncate text-sm font-medium">
                        {lesson.title}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-emerald-900 dark:text-emerald-400 whitespace-nowrap">
                      <Play className="h-3.5 w-3.5" />
                      <span>{isSelected ? 'نشط' : 'تشغيل'}</span>
                    </span>
                  </button>
                );
              })}
              {filteredLessons.length === 0 && (
                <p className="py-4 text-center text-xs text-stone-500 dark:text-stone-400">
                  لا توجد حلقة مطابقة للبحث.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Pane 2 (7 cols): In-Lesson Synchronized Book Browser */}
        <div className="rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 lg:col-span-7">
          {/* Reader Toolbar */}
          <div className="flex flex-col gap-3 border-b border-stone-200 p-4 dark:border-stone-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-emerald-900 dark:text-emerald-400" />
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-stone-100">
                متصفح الكتاب داخل الدرس
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-stone-100 p-1 dark:bg-stone-950/60">
              <button
                type="button"
                onClick={() => setReaderMode('text')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  readerMode === 'text'
                    ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                قراءة المتن والفصول
              </button>
              <button
                type="button"
                onClick={() => setReaderMode('pdf')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  readerMode === 'pdf'
                    ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                تصفح الصفحات المصورة
              </button>
              <button
                type="button"
                onClick={() => setReaderMode('eshia')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  readerMode === 'eshia'
                    ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                النص الرقمي الكامل
              </button>
            </div>
          </div>

          {/* Mode 1: Clean Built-in Classical Text & Chapters Reader */}
          {readerMode === 'text' && (
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {course.chapters.map((ch, idx) => (
                    <button
                      key={ch.title}
                      type="button"
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        activeChapterIdx === idx
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                      }`}
                    >
                      {ch.title}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 p-0.5 dark:border-stone-700 dark:bg-stone-800">
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.max(0, s - 1))}
                    aria-label="تصغير الخط"
                    className="min-h-[34px] min-w-[34px] rounded-md text-xs font-bold text-stone-700 hover:bg-white dark:text-stone-200 dark:hover:bg-stone-700"
                  >
                    أ-
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.min(2, s + 1))}
                    aria-label="تكبير الخط"
                    className="min-h-[34px] min-w-[34px] rounded-md text-xs font-bold text-stone-700 hover:bg-white dark:text-stone-200 dark:hover:bg-stone-700"
                  >
                    أ+
                  </button>
                </div>
              </div>

              {activeChapter && (
                <div className="mt-5 rounded-2xl border border-stone-200 bg-[#F8F6F1] p-5 dark:border-stone-800 dark:bg-stone-950/60 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
                    <h3 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
                      {activeChapter.title}
                    </h3>
                    <span className="text-xs font-medium text-emerald-900 dark:text-emerald-400">
                      {activeChapter.pageHint}
                    </span>
                  </div>

                  <p className={`mt-4 font-display text-stone-800 dark:text-stone-200 ${fontSizeClass}`}>
                    {activeChapter.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4 text-xs dark:border-stone-800">
                    <span className="text-stone-500 dark:text-stone-400">
                      للقراءة التفصيلية للكتاب كاملاً انتقل لتبويب «تصفح الصفحات المصورة» أو حمّل PDF
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setReaderMode('pdf')}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-emerald-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 dark:bg-emerald-700 whitespace-nowrap"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>فتح عارض الكتاب المصور</span>
                      </button>
                      <a
                        href={safeCoursePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 whitespace-nowrap"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>تحميل PDF</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mode 2: Embedded Scanned Book Page Flip Viewer (Archive.org) */}
          {readerMode === 'pdf' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-50 px-4 py-2.5 text-xs text-stone-600 dark:bg-stone-950/60 dark:text-stone-300">
                <span>تصفح صفحات الكتاب المصورة بالتزامن مع الدرس الصوتي</span>
                <div className="flex items-center gap-3">
                  <a
                    href={safeCoursePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center gap-1 font-medium text-emerald-900 hover:underline dark:text-emerald-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>تحميل مباشر PDF</span>
                  </a>
                  <a
                    href={safeArchiveOpenUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-stone-700 hover:underline dark:text-stone-300"
                  >
                    <span>فتح في نافذة مستقلة</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <div className="h-[540px] w-full overflow-hidden rounded-b-2xl bg-stone-100 dark:bg-stone-950">
                {safeArchiveEmbedUrl ? (
                  <iframe
                    src={safeArchiveEmbedUrl}
                    title={`متصفح كتاب ${course.title}`}
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <BookOpen className="h-9 w-9 text-emerald-900 dark:text-emerald-400" />
                    <p className="max-w-md text-sm text-stone-700 dark:text-stone-300">
                      رابط التضمين لهذا المقرر خارج النطاقات المعتمدة؛ يمكنك فتح الكتاب مباشرة أو تحميله بصيغة PDF.
                    </p>
                    <a
                      href={safeArchiveOpenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                    >
                      <span>فتح في نافذة مستقلة</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mode 3: Embedded Full Digitized Text Viewer (lib.eshia.ir) */}
          {readerMode === 'eshia' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-50 px-4 py-2.5 text-xs text-stone-600 dark:bg-stone-950/60 dark:text-stone-300">
                <span>النص المحقق الكامل عبر مكتبة مدرسة الفقاهة</span>
                <a
                  href={safeCourseEshiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-emerald-900 hover:underline dark:text-emerald-400"
                >
                  <span>فتح صفحة الكتاب في مكتبة الفقاهة</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="h-[540px] w-full overflow-hidden rounded-b-2xl bg-white">
                {safeEshiaEmbedUrl ? (
                  <iframe
                    src={safeEshiaEmbedUrl}
                    title={`النص الرقمي لكتاب ${course.title}`}
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <BookOpen className="h-9 w-9 text-emerald-900" />
                    <p className="max-w-md text-sm text-stone-700">
                      يمكنك مطالعة النص الرقمي الكامل للكتاب مباشرة في مكتبة مدرسة الفقاهة عبر الرابط أعلاه.
                    </p>
                    <a
                      href={safeCourseEshiaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                    >
                      <span>فتح صفحة الكتاب في مكتبة الفقاهة</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
