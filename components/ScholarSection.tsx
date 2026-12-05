'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Headphones,
  Instagram,
  Play,
  Search,
  Video,
  X,
} from 'lucide-react';
import type { Scholar, ScholarLecture } from '@/data/scholars';
import { ResilientImage } from './ResilientImage';

interface ScholarSectionProps {
  scholar: Scholar;
  savedScholarIds: string[];
  savedLectureIds: string[];
  activeAudioId: string | null;
  onBack: () => void;
  onToggleSaveScholar: (id: string) => void;
  onToggleSaveLecture: (id: string) => void;
  onPlayAudio: (lecture: ScholarLecture, scholarName: string) => void;
  onOpenVideo: (lecture: ScholarLecture, scholarName: string) => void;
}

type ScholarTab = 'audio' | 'video' | 'books';

export const ScholarSection: React.FC<ScholarSectionProps> = ({
  scholar,
  savedScholarIds,
  savedLectureIds,
  activeAudioId,
  onBack,
  onToggleSaveScholar,
  onToggleSaveLecture,
  onPlayAudio,
  onOpenVideo,
}) => {
  const [activeTab, setActiveTab] = useState<ScholarTab>('audio');
  const [audioQuery, setAudioQuery] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('الكل');
  const [visibleAudioCount, setVisibleAudioCount] = useState(40);
  const [videoQuery, setVideoQuery] = useState('');
  const [videoType, setVideoType] = useState<'all' | 'full' | 'clips'>('all');
  const [visibleVideoCount, setVisibleVideoCount] = useState(12);
  const [expandedLectureId, setExpandedLectureId] = useState<string | null>(
    scholar.audioLectures[0]?.id ?? null
  );

  const uniqueSeries = useMemo(() => {
    const set = new Set<string>();
    for (const l of scholar.audioLectures) {
      if (l.series) set.add(l.series);
    }
    return ['الكل', ...Array.from(set)];
  }, [scholar.audioLectures]);

  const filteredAudioLectures = useMemo(() => {
    const q = audioQuery.trim().toLowerCase();
    return scholar.audioLectures.filter((l) => {
      const okSeries = selectedSeries === 'الكل' || l.series === selectedSeries;
      const okQ =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.series.toLowerCase().includes(q);
      return okSeries && okQ;
    });
  }, [scholar.audioLectures, audioQuery, selectedSeries]);

  const visibleAudioLectures = useMemo(
    () => filteredAudioLectures.slice(0, visibleAudioCount),
    [filteredAudioLectures, visibleAudioCount]
  );

  const filteredVideoLectures = useMemo(() => {
    const q = videoQuery.trim().toLowerCase();
    return scholar.videoLectures.filter((l) => {
      const okType =
        videoType === 'all' ||
        (videoType === 'full' && (l.durationSec >= 600 || l.durationSec === 0)) ||
        (videoType === 'clips' && l.durationSec > 0 && l.durationSec < 600);
      const okQ =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.series.toLowerCase().includes(q) ||
        l.topic.toLowerCase().includes(q);
      return okType && okQ;
    });
  }, [scholar.videoLectures, videoQuery, videoType]);

  const visibleVideoLectures = useMemo(
    () => filteredVideoLectures.slice(0, visibleVideoCount),
    [filteredVideoLectures, visibleVideoCount]
  );

  const isScholarSaved = savedScholarIds.includes(scholar.id);
  const shiavoiceArchiveUrl =
    scholar.shiavoiceUrl ||
    `https://shiavoice.com/search?q=${encodeURIComponent(scholar.name)}`;
  const googleBooksUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `كتب ومؤلفات ${scholar.name}`
  )}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 pb-32 sm:px-6 lg:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800 whitespace-nowrap"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة إلى قائمة العلماء</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleSaveScholar(scholar.id)}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
            isScholarSaved
              ? 'border-emerald-800 bg-emerald-900 text-white dark:border-emerald-600 dark:bg-emerald-700'
              : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>{isScholarSaved ? 'محفوظ في المفضلة' : 'حفظ قسم المحاضر'}</span>
        </button>
      </div>

      {/* Scholar Profile Header with Photo, Personal Website & Official Instagram */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                {scholar.specialty} · {scholar.city} · {scholar.eraLabel}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-4xl">
                {scholar.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-emerald-900 dark:text-emerald-400">
                {scholar.honorific}
              </p>
              <p className="mt-4 max-w-prose text-sm leading-relaxed text-stone-700 dark:text-stone-300 sm:text-base">
                {scholar.fullBio}
              </p>
            </div>

            {/* Official Personal Website & Instagram Info */}
            <dl
              className={`mt-6 grid grid-cols-1 gap-4 border-t border-stone-200 pt-5 text-sm dark:border-stone-800 ${
                scholar.websiteUrl ? 'sm:grid-cols-2' : 'sm:grid-cols-1'
              }`}
            >
              {scholar.websiteUrl ? (
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                  <div className="min-w-0">
                    <dt className="text-xs text-stone-500 dark:text-stone-400">
                      الموقع الشخصي / الرسمي
                    </dt>
                    <dd className="mt-0.5 truncate font-medium text-stone-900 dark:text-stone-100">
                      <a
                        href={scholar.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-emerald-900 hover:underline dark:text-emerald-300"
                      >
                        <span dir="ltr">{scholar.websiteLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </dd>
                  </div>
                </div>
              ) : null}

              <div className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                <div className="min-w-0">
                  <dt className="text-xs text-stone-500 dark:text-stone-400">
                    الحساب الرسمي في إنستغرام
                  </dt>
                  <dd className="mt-0.5 font-medium text-stone-900 dark:text-stone-100">
                    {scholar.instagramUrl ? (
                      <a
                        href={scholar.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-emerald-900 hover:underline dark:text-emerald-300"
                      >
                        <span dir="ltr">{scholar.instagramLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-xs text-stone-600 dark:text-stone-300">
                        {scholar.instagramLabel}
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 dark:border-stone-800">
              <a
                href={shiavoiceArchiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
              >
                <Headphones className="h-4 w-4" />
                <span>أرشيف صوت الشيعة</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <a
                href={scholar.youtubeChannelSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700 whitespace-nowrap"
              >
                <Video className="h-4 w-4" />
                <span>أرشيف يوتيوب</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
              <a
                href={scholar.officialArchiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700 whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4" />
                <span>{scholar.officialArchiveName}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-stone-900 lg:col-span-4">
            <ResilientImage
              src={scholar.photo}
              alt={scholar.name}
              fallbackTitle={scholar.name}
              fallbackSrc="/images/courtyard-arch.jpg"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="font-display text-lg font-bold">{scholar.name}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-200">
                <span className="tabular-nums">{scholar.audioCountLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{scholar.videoCountLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Three Clear Sections: Audio (ShiaVoice) / Video (YouTube) / Books (Google & Shia Libraries) */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="inline-flex w-full rounded-xl bg-stone-200/75 p-1 dark:bg-stone-900 sm:w-auto"
          role="tablist"
          aria-label="أقسام محتوى المحاضر الثلاثة"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'audio'}
            onClick={() => setActiveTab('audio')}
            className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap sm:flex-initial ${
              activeTab === 'audio'
                ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            <Headphones className="h-4 w-4" />
            <span>الصوتيات · صوت الشيعة</span>
            <span className="tabular-nums text-xs opacity-70">
              ({scholar.audioLectures.length})
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'video'}
            onClick={() => setActiveTab('video')}
            className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap sm:flex-initial ${
              activeTab === 'video'
                ? 'bg-white text-stone-900 shadow-sm dark:bg-white/10 dark:text-stone-50'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            <Video className="h-4 w-4" />
            <span>المرئيات · يوتيوب</span>
            <span className="tabular-nums text-xs opacity-70">
              ({scholar.videoLectures.length})
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'books'}
            onClick={() => setActiveTab('books')}
            className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap sm:flex-initial ${
              activeTab === 'books'
                ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>قسم الكتب</span>
            <span className="tabular-nums text-xs opacity-70">
              ({scholar.books.length})
            </span>
          </button>
        </div>

        <p className="text-xs text-stone-500 dark:text-stone-400">
          {activeTab === 'audio' &&
            'المصدر: أرشيف الصوتيات في موقع صوت الشيعة — اضغط «استماع» للتشغيل المباشر'}
          {activeTab === 'video' &&
            'المصدر: أرشيف المحاضرات المرئية في يوتيوب — اضغط «تشغيل» للمشاهدة داخل الموقع'}
          {activeTab === 'books' &&
            'المصدر: فهرس الكتب والمؤلفات عبر بحث قوقل والمكتبات الشيعية المعتمدة'}
        </p>
      </div>

      {/* Section 1: Audio Lectures (ShiaVoice) */}
      {activeTab === 'audio' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs text-stone-600 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300">
            <span>
              مصدر القسم الصوتي: <strong>موقع صوت الشيعة (shiavoice.com)</strong>
            </span>
            <a
              href={shiavoiceArchiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-emerald-900 hover:underline dark:text-emerald-400"
            >
              <span>تصفح كل صوتيات المحاضر في صوت الشيعة</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {scholar.audioLectures.length > 12 && (
            <div className="flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="search"
                  value={audioQuery}
                  onChange={(e) => {
                    setAudioQuery(e.target.value);
                    setVisibleAudioCount(40);
                  }}
                  placeholder={`ابحث في محاضرات ${scholar.name} (${scholar.audioLectures.length})...`}
                  aria-label="البحث في محاضرات المحاضر"
                  className="min-h-[42px] w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pl-9 pr-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
                {audioQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setAudioQuery('');
                      setVisibleAudioCount(40);
                    }}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {uniqueSeries.length > 2 && (
                <select
                  value={selectedSeries}
                  onChange={(e) => {
                    setSelectedSeries(e.target.value);
                    setVisibleAudioCount(40);
                  }}
                  aria-label="تصفية حسب السلسلة"
                  className="min-h-[42px] rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-800 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 sm:max-w-[260px]"
                >
                  {uniqueSeries.map((ser) => (
                    <option key={ser} value={ser}>
                      {ser === 'الكل' ? `جميع السلاسل (${uniqueSeries.length - 1})` : ser}
                    </option>
                  ))}
                </select>
              )}

              <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums whitespace-nowrap">
                عرض {visibleAudioLectures.length} من {filteredAudioLectures.length}
              </p>
            </div>
          )}

          {filteredAudioLectures.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center dark:border-stone-800 dark:bg-stone-900">
              <p className="font-display text-lg font-bold text-stone-900 dark:text-stone-100">
                لا توجد محاضرات مطابقة لبحثك
              </p>
              <button
                type="button"
                onClick={() => {
                  setAudioQuery('');
                  setSelectedSeries('الكل');
                  setVisibleAudioCount(40);
                }}
                className="mt-3 min-h-[40px] rounded-lg bg-emerald-900 px-4 py-2 text-xs font-medium text-white"
              >
                عرض كل المحاضرات
              </button>
            </div>
          ) : (
            visibleAudioLectures.map((lecture, idx) => {
              const isPlayingThis = activeAudioId === lecture.id;
              const isExpanded = expandedLectureId === lecture.id;
              const isSaved = savedLectureIds.includes(lecture.id);
              const lectureSourceUrl =
                lecture.sourceUrl ||
                (lecture.audioStreamUrl ? lecture.archiveUrl : lecture.youtubeSearchUrl);
              const lectureSourceLabel =
                lecture.audioStreamUrl || lecture.sourceName === 'موقع صوت الشيعة'
                  ? 'فتح المحاضرة في موقع صوت الشيعة'
                  : 'فتح المحاضرة على يوتيوب';

              return (
                <div
                  key={lecture.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 transition-colors dark:border-stone-800 dark:bg-stone-900"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                        <span className="tabular-nums font-medium">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{lecture.series}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lecture.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{lecture.duration}</span>
                        {lecture.sourceName && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-emerald-900 dark:text-emerald-400">
                              {lecture.sourceName}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                        {lecture.title}
                      </h3>
                      <p className="mt-2 max-w-prose text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                        {lecture.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                      <button
                        type="button"
                        onClick={() => onPlayAudio(lecture, scholar.name)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                          isPlayingThis
                            ? 'bg-amber-700 text-white hover:bg-amber-800'
                            : 'bg-emerald-900 text-white hover:bg-emerald-800'
                        }`}
                      >
                        <Play className="h-4 w-4" />
                        <span>{isPlayingThis ? 'قيد التشغيل' : 'تشغيل واستماع'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedLectureId(isExpanded ? null : lecture.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap"
                      >
                        <span>المحاور</span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSaveLecture(lecture.id)}
                        aria-label={isSaved ? 'إزالة من المفضلة' : 'حفظ المحاضرة'}
                        className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors ${
                          isSaved
                            ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 border-t border-stone-200 pt-4 dark:border-stone-800">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                          فهرس المحاضرة ({lecture.era})
                        </p>
                        <a
                          href={lectureSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-900 hover:underline dark:text-emerald-400"
                        >
                          <span>{lectureSourceLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {lecture.keyPoints.map((kp) => (
                          <li
                            key={kp.time}
                            className="flex items-center justify-between gap-2 rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-700 dark:bg-stone-800/70 dark:text-stone-300"
                          >
                            <span className="truncate">{kp.label}</span>
                            <span className="tabular-nums text-stone-500 dark:text-stone-400">
                              {kp.time}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })
          )}

          {visibleAudioLectures.length < filteredAudioLectures.length && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleAudioCount((c) => c + 40)}
                className="min-h-[44px] rounded-xl bg-emerald-900 px-5 py-2.5 text-xs font-medium text-white hover:bg-emerald-800"
              >
                عرض المزيد (+{Math.min(40, filteredAudioLectures.length - visibleAudioLectures.length)})
              </button>
              <button
                type="button"
                onClick={() => setVisibleAudioCount(filteredAudioLectures.length)}
                className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-xs font-medium text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              >
                عرض الكل ({filteredAudioLectures.length})
              </button>
            </div>
          )}
        </div>
      )}

      {/* Section 2: Video Lectures (YouTube) */}
      {activeTab === 'video' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs text-stone-600 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300">
            <span>
              مصدر القسم المرئي: <strong>منصة يوتيوب (YouTube)</strong>
            </span>
            <a
              href={scholar.youtubeChannelSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-emerald-900 hover:underline dark:text-emerald-400"
            >
              <span>فتح أرشيف المحاضر في يوتيوب</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {scholar.videoLectures.length > 4 && (
            <div className="flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="search"
                  value={videoQuery}
                  onChange={(e) => {
                    setVideoQuery(e.target.value);
                    setVisibleVideoCount(12);
                  }}
                  placeholder={`ابحث في مرئيات ${scholar.name} (${scholar.videoLectures.length})...`}
                  aria-label="البحث في المرئيات"
                  className="min-h-[42px] w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pl-9 pr-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
                {videoQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setVideoQuery('');
                      setVisibleVideoCount(12);
                    }}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all' as const, label: 'الكل' },
                  { id: 'full' as const, label: 'محاضرات كاملة' },
                  { id: 'clips' as const, label: 'مقاطع قصيرة' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setVideoType(opt.id);
                      setVisibleVideoCount(12);
                    }}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      videoType === opt.id
                        ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                        : 'border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums whitespace-nowrap">
                عرض {visibleVideoLectures.length} من {filteredVideoLectures.length}
              </p>
            </div>
          )}

          {scholar.videoLectures.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center dark:border-stone-800 dark:bg-stone-900">
              <Video className="mx-auto h-9 w-9 text-stone-400" />
              <p className="mt-3 font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                أرشيف المحاضرات المرئية على يوتيوب
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-stone-600 dark:text-stone-400">
                تم جلب كافة المحاضرات الصوتية لهذا المحاضر من موقع صوت الشيعة؛ وللانتقال إلى تسجيلاته المرئية على يوتيوب اضغط الزر أدناه.
              </p>
              <a
                href={scholar.youtubeChannelSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
              >
                <Search className="h-4 w-4" />
                <span>بحث عن مرئيات {scholar.name} في يوتيوب</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : filteredVideoLectures.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center dark:border-stone-800 dark:bg-stone-900">
              <p className="font-display text-lg font-bold text-stone-900 dark:text-stone-100">
                لا توجد مقاطع مرئية مطابقة لبحثك
              </p>
              <button
                type="button"
                onClick={() => {
                  setVideoQuery('');
                  setVideoType('all');
                  setVisibleVideoCount(12);
                }}
                className="mt-3 min-h-[40px] rounded-lg bg-emerald-900 px-4 py-2 text-xs font-medium text-white"
              >
                عرض كل المرئيات
              </button>
            </div>
          ) : (
          <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleVideoLectures.map((lecture) => {
              const isSaved = savedLectureIds.includes(lecture.id);
              const thumbUrl = `https://i.ytimg.com/vi/${lecture.youtubeId}/hqdefault.jpg`;
              return (
                <article
                  key={lecture.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
                    <ResilientImage
                      src={thumbUrl}
                      alt={lecture.title}
                      fallbackTitle={lecture.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                      <span className="text-xs text-stone-200">
                        {lecture.series} ·{' '}
                        <span className="tabular-nums">{lecture.duration}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenVideo(lecture, scholar.name)}
                        aria-label={`تشغيل ${lecture.title}`}
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-emerald-800 text-white shadow-md transition-colors hover:bg-emerald-700"
                      >
                        <Play className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        {lecture.topic} · {lecture.era} · يوتيوب
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                        {lecture.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                        {lecture.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenVideo(lecture, scholar.name)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                        >
                          <Play className="h-4 w-4" />
                          <span>تشغيل المحاضرة المرئية</span>
                        </button>
                        <a
                          href={lecture.youtubeSearchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap"
                        >
                          <span>يوتيوب</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleSaveLecture(lecture.id)}
                        aria-label={isSaved ? 'إزالة من المفضلة' : 'حفظ المحاضرة'}
                        className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border transition-colors ${
                          isSaved
                            ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {visibleVideoLectures.length < filteredVideoLectures.length && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleVideoCount((c) => c + 12)}
                className="min-h-[44px] rounded-xl bg-emerald-900 px-5 py-2.5 text-xs font-medium text-white hover:bg-emerald-800"
              >
                عرض المزيد (+{Math.min(12, filteredVideoLectures.length - visibleVideoLectures.length)})
              </button>
              <button
                type="button"
                onClick={() => setVisibleVideoCount(filteredVideoLectures.length)}
                className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-xs font-medium text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              >
                عرض الكل ({filteredVideoLectures.length})
              </button>
            </div>
          )}
          </>
          )}
        </div>
      )}

      {/* Section 3: Books (Verified Titles + Library & Google Search Links) */}
      {activeTab === 'books' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs text-stone-600 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300">
            <span>
              قسم الكتب والمؤلفات: <strong>فهرسة موثقة عبر قوقل ومنصات الكتب الشيعية</strong>
            </span>
            <a
              href={googleBooksUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-emerald-900 hover:underline dark:text-emerald-400"
            >
              <Search className="h-3.5 w-3.5" />
              <span>بحث شامل في قوقل عن كتب {scholar.name}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {scholar.books.map((book) => {
              const bookGoogleUrl = `https://www.google.com/search?q=${encodeURIComponent(
                `"${book.title}" ${scholar.name}`
              )}`;
              return (
                <div
                  key={book.title}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {book.category} · {book.platformName}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                      {book.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-stone-200 pt-3 dark:border-stone-800">
                    <a
                      href={book.platformUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>قراءة في المنصة</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>
                    <a
                      href={bookGoogleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2 text-xs font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700 whitespace-nowrap"
                    >
                      <Search className="h-3.5 w-3.5" />
                      <span>بحث قوقل</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
