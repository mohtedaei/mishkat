'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Download,
  ExternalLink,
  Eye,
  Globe,
  GraduationCap,
  Headphones,
  Home,
  Instagram,
  Library,
  Mail,
  Moon,
  Search,
  Sun,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  BOOK_PLATFORMS,
  PLATFORM_CATEGORIES,
  type BookPlatform,
  type PlatformCategory,
} from '@/data/platforms';
import {
  HAWZA_COURSES,
  HAWZA_STAGES,
  type HawzaCourse,
  type HawzaStage,
} from '@/data/hawza';
import {
  SCHOLARS,
  SCHOLAR_REGIONS,
  SCHOLAR_SPECIALTIES,
  type Scholar,
  type ScholarLecture,
  type ScholarRegion,
  type ScholarSpecialty,
} from '@/data/scholars';
import { useSavedItems } from '@/hooks/useSavedItems';
import { subscribeAndCountVisitor } from '@/lib/firebase';
import { AudioPlayerBar } from './AudioPlayerBar';
import { HawzaSection } from './HawzaSection';
import { OfflineIndicator } from './OfflineIndicator';
import { PlatformDetailModal } from './PlatformDetailModal';
import { PWAInstallButton } from './PWAInstallButton';
import { ResilientImage } from './ResilientImage';
import { ScholarSection } from './ScholarSection';
import { VideoLectureModal } from './VideoLectureModal';

type AppView = 'home' | 'platforms' | 'scholars' | 'hawza' | 'saved';

const TOTAL_SCHOLAR_AUDIO = SCHOLARS.reduce(
  (sum, s) => sum + s.audioLectures.length,
  0
);

const TOTAL_SCHOLAR_VIDEO = SCHOLARS.reduce(
  (sum, s) => sum + s.videoLectures.length,
  0
);

const TOTAL_SCHOLAR_LECTURES = TOTAL_SCHOLAR_AUDIO + TOTAL_SCHOLAR_VIDEO;

const TOTAL_HAWZA_LESSONS = HAWZA_COURSES.reduce(
  (sum, c) =>
    sum + c.teachers.reduce((tSum, t) => tSum + t.lessons.length, 0),
  0
);

const TOTAL_HAWZA_TEACHERS = new Set(
  HAWZA_COURSES.flatMap((c) => c.teachers.map((t) => t.name))
).size;

export const MishkatApp: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [selectedScholarId, setSelectedScholarId] = useState<string | null>(null);
  const [selectedHawzaId, setSelectedHawzaId] = useState<string | null>(null);
  const [platformCategory, setPlatformCategory] = useState<PlatformCategory>('الكل');
  const [platformQuery, setPlatformQuery] = useState('');
  const [scholarRegion, setScholarRegion] = useState<ScholarRegion>('الكل');
  const [scholarSpecialty, setScholarSpecialty] = useState<ScholarSpecialty>('الكل');
  const [scholarQuery, setScholarQuery] = useState('');
  const [visibleScholarsCount, setVisibleScholarsCount] = useState(48);
  const [hawzaStage, setHawzaStage] = useState<HawzaStage>('الكل');
  const [hawzaQuery, setHawzaQuery] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  const [detailPlatform, setDetailPlatform] = useState<BookPlatform | null>(null);
  const [activeAudio, setActiveAudio] = useState<{
    lecture: ScholarLecture;
    scholarName: string;
  } | null>(null);
  const [activeVideo, setActiveVideo] = useState<{
    lecture: ScholarLecture;
    scholarName: string;
  } | null>(null);

  const {
    saved,
    togglePlatform,
    toggleLecture,
    toggleScholar,
    toggleHawza,
    totalCount: savedTotal,
  } = useSavedItems();

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      try {
        const savedTheme = window.localStorage.getItem('mishkat-theme');
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
          setIsDark(true);
        }
        const params = new URLSearchParams(window.location.search);
        const scholarParam = params.get('scholar');
        const hawzaParam = params.get('hawza');
        const viewParam = params.get('view') as AppView | null;
        if (scholarParam && SCHOLARS.some((s) => s.id === scholarParam)) {
          setSelectedScholarId(scholarParam);
          setView('scholars');
        } else if (hawzaParam && HAWZA_COURSES.some((c) => c.id === hawzaParam)) {
          setSelectedHawzaId(hawzaParam);
          setView('hawza');
        } else if (
          viewParam &&
          ['home', 'platforms', 'scholars', 'hawza', 'saved'].includes(viewParam)
        ) {
          setView(viewParam);
        }
      } catch {
        // ignore URL/storage issues
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeAndCountVisitor((count) => {
      setVisitorCount(count);
    });
    return () => unsubscribe();
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
      window.localStorage.setItem('mishkat-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      window.localStorage.setItem('mishkat-theme', 'light');
    }
  };

  const navigateTo = (
    nextView: AppView,
    scholarId: string | null = null,
    hawzaId: string | null = null
  ) => {
    setView(nextView);
    setSelectedScholarId(scholarId);
    setSelectedHawzaId(hawzaId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('scholar');
      url.searchParams.delete('hawza');
      url.searchParams.delete('view');
      if (scholarId) {
        url.searchParams.set('scholar', scholarId);
      } else if (hawzaId) {
        url.searchParams.set('hawza', hawzaId);
      } else if (nextView !== 'home') {
        url.searchParams.set('view', nextView);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  };

  const selectedScholar = useMemo(
    () => SCHOLARS.find((s) => s.id === selectedScholarId) ?? null,
    [selectedScholarId]
  );

  const selectedHawza = useMemo(
    () => HAWZA_COURSES.find((c) => c.id === selectedHawzaId) ?? null,
    [selectedHawzaId]
  );

  const filteredPlatforms = useMemo(() => {
    const q = platformQuery.trim().toLowerCase();
    return BOOK_PLATFORMS.filter((p) => {
      const matchesCat =
        platformCategory === 'الكل' || p.category === platformCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.institution.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [platformCategory, platformQuery]);

  const filteredScholars = useMemo(() => {
    const q = scholarQuery.trim().toLowerCase();
    return SCHOLARS.filter((s) => {
      const matchesReg =
        scholarRegion === 'الكل' || s.region === scholarRegion;
      const matchesSpec =
        scholarSpecialty === 'الكل' || s.specialty === scholarSpecialty;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q) ||
        s.shortBio.toLowerCase().includes(q) ||
        s.specialty.toLowerCase().includes(q) ||
        s.audioLectures.some((l) => l.title.toLowerCase().includes(q)) ||
        s.videoLectures.some((l) => l.title.toLowerCase().includes(q));
      return matchesReg && matchesSpec && matchesQuery;
    });
  }, [scholarRegion, scholarSpecialty, scholarQuery]);

  const filteredHawzaCourses = useMemo(() => {
    const q = hawzaQuery.trim().toLowerCase();
    return HAWZA_COURSES.filter((c) => {
      const matchesStage = hawzaStage === 'الكل' || c.stage === hawzaStage;
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.stage.toLowerCase().includes(q) ||
        c.shortDesc.toLowerCase().includes(q) ||
        c.teachers.some(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.seriesTitle.toLowerCase().includes(q)
        );
      return matchesStage && matchesQuery;
    });
  }, [hawzaStage, hawzaQuery]);

  const savedPlatformsList = useMemo(
    () => BOOK_PLATFORMS.filter((p) => saved.platforms.includes(p.id)),
    [saved.platforms]
  );

  const savedScholarsList = useMemo(
    () => SCHOLARS.filter((s) => saved.scholars.includes(s.id)),
    [saved.scholars]
  );

  const savedHawzaList = useMemo(
    () => HAWZA_COURSES.filter((c) => saved.hawza.includes(c.id)),
    [saved.hawza]
  );

  const savedLecturesList = useMemo(() => {
    if (saved.lectures.length === 0) return [];
    const savedSet = new Set(saved.lectures);
    const list: { lecture: ScholarLecture; scholar: Scholar }[] = [];
    for (const s of SCHOLARS) {
      for (const l of s.audioLectures) {
        if (savedSet.has(l.id)) list.push({ lecture: l, scholar: s });
      }
      for (const l of s.videoLectures) {
        if (savedSet.has(l.id)) list.push({ lecture: l, scholar: s });
      }
    }
    return list;
  }, [saved.lectures]);

  const renderHawzaCard = (course: HawzaCourse) => {
    const isSaved = saved.hawza.includes(course.id);
    const totalLessons = course.teachers.reduce(
      (acc, t) => acc + t.lessons.length,
      0
    );
    const uniqueTeachers = Array.from(new Set(course.teachers.map((t) => t.name)));
    return (
      <article
        key={course.id}
        className="flex h-full min-h-[292px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900"
      >
        <div className="min-w-0">
          <div className="min-h-[76px]">
            <p className="truncate text-xs text-stone-500 dark:text-stone-400">
              {course.stage} · {course.subject} ·{' '}
              <span className="tabular-nums">{uniqueTeachers.length} أساتذة</span>
            </p>
            <h3 className="mt-1 truncate font-display text-xl font-bold leading-snug text-stone-900 dark:text-stone-100">
              {course.title}
            </h3>
            <p className="mt-1 truncate text-xs font-medium text-emerald-900 dark:text-emerald-400">
              {course.author}
            </p>
          </div>
          <p className="mt-3 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            {course.shortDesc}
          </p>
          <div className="mt-3 flex min-h-[44px] flex-col justify-center gap-1 text-xs text-stone-500 dark:text-stone-400">
            <p className="truncate">
              الأساتذة: {uniqueTeachers.join(' · ')}
            </p>
            <p className="truncate tabular-nums">
              {totalLessons} درساً صوتياً · تصفح الكتاب + تحميل PDF داخل الدرس
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
          <div className="flex flex-1 items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => navigateTo('hawza', null, course.id)}
              className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 whitespace-nowrap"
            >
              <span className="truncate">دخول الدرس والكتاب</span>
              <ArrowLeft className="h-4 w-4 shrink-0" />
            </button>
            <a
              href={course.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => toggleHawza(course.id)}
            aria-label={isSaved ? 'إزالة من المفضلة' : 'حفظ المقرر الحوزوي'}
            className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border transition-colors ${
              isSaved
                ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
            }`}
          >
            <Bookmark className="h-4 w-4" />
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-stone-900 transition-colors dark:bg-[#0E1311] dark:text-stone-100">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-[#F8F6F1]/90 backdrop-blur-md dark:border-stone-800 dark:bg-[#0E1311]/90">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-xl font-bold tracking-tight text-emerald-950 dark:text-stone-50 whitespace-nowrap shrink-0"
          >
            مشكاة المعرفة
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            className="hidden items-center gap-6 text-sm font-medium md:flex"
            aria-label="التنقل الرئيسي"
          >
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                view === 'home' && !selectedScholar && !selectedHawza
                  ? 'border-b-2 border-emerald-900 text-emerald-950 dark:border-emerald-400 dark:text-stone-50'
                  : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              الرئيسية
            </button>
            <button
              type="button"
              onClick={() => navigateTo('platforms')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                view === 'platforms'
                  ? 'border-b-2 border-emerald-900 text-emerald-950 dark:border-emerald-400 dark:text-stone-50'
                  : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              منصات الكتب
            </button>
            <button
              type="button"
              onClick={() => navigateTo('scholars')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                view === 'scholars' || selectedScholar
                  ? 'border-b-2 border-emerald-900 text-emerald-950 dark:border-emerald-400 dark:text-stone-50'
                  : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              العلماء والمحاضرون
            </button>
            <button
              type="button"
              onClick={() => navigateTo('hawza')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                view === 'hawza' || selectedHawza
                  ? 'border-b-2 border-emerald-900 text-emerald-950 dark:border-emerald-400 dark:text-stone-50'
                  : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              دروس الحوزة
            </button>
            <button
              type="button"
              onClick={() => navigateTo('saved')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                view === 'saved'
                  ? 'border-b-2 border-emerald-900 text-emerald-950 dark:border-emerald-400 dark:text-stone-50'
                  : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              المحفوظات ({savedTotal})
            </button>
          </nav>

          {/* Zone 3: Site Visitor Counter */}
          <div className="flex items-center shrink-0">
            <div
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-800/25 bg-emerald-50/80 px-3.5 py-1.5 dark:border-emerald-700/50 dark:bg-emerald-950/40 whitespace-nowrap shrink-0"
              aria-label="عدد زوار الموقع"
            >
              <Eye className="h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-300" />
              <span className="text-xs font-medium text-stone-700 dark:text-stone-200 whitespace-nowrap">
                عدد زوار الموقع:
              </span>
              <span
                dir="ltr"
                className="font-display text-sm font-bold tabular-nums text-emerald-950 dark:text-emerald-300"
              >
                {visitorCount !== null ? visitorCount.toLocaleString('en-US') : '...'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Dedicated Hawza Course & Book Study Desk */}
        {selectedHawza ? (
          <HawzaSection
            key={selectedHawza.id}
            course={selectedHawza}
            isSaved={saved.hawza.includes(selectedHawza.id)}
            onBack={() => navigateTo('hawza')}
            onToggleSave={toggleHawza}
          />
        ) : selectedScholar ? (
          <ScholarSection
            key={selectedScholar.id}
            scholar={selectedScholar}
            savedScholarIds={saved.scholars}
            savedLectureIds={saved.lectures}
            activeAudioId={activeAudio?.lecture.id ?? null}
            onBack={() => navigateTo('scholars')}
            onToggleSaveScholar={toggleScholar}
            onToggleSaveLecture={toggleLecture}
            onPlayAudio={(lecture, scholarName) =>
              setActiveAudio({ lecture, scholarName })
            }
            onOpenVideo={(lecture, scholarName) =>
              setActiveVideo({ lecture, scholarName })
            }
          />
        ) : view === 'home' ? (
          <div className="mx-auto max-w-6xl px-4 py-10 pb-28 sm:px-6 lg:py-12">
            {/* Hero 2-Column Split */}
            <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900 sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    الموسوعة الشيعية الرقمية · الكتب والمحاضرات الصوتية والمرئية
                  </p>
                  <h1 className="mt-3 font-display text-3xl font-bold leading-snug text-stone-900 [text-wrap:balance] dark:text-stone-50 sm:text-5xl">
                    مكتبات التراث الشيعي ومنبر العلماء في مكان واحد
                  </h1>
                  <p className="mt-4 max-w-prose text-base leading-relaxed text-stone-600 dark:text-stone-300">
                    بوابة معرفية تجمع أهم منصات الكتب الشيعية، إلى جانب
                    قسم مستقل لكل عالم ومحاضر يضم محاضراته الصوتية، سلاسله المرئية، وأبرز
                    مؤلفاته.
                  </p>
                </div>

                <div className="mt-8 space-y-4 border-t border-stone-200 pt-6 dark:border-stone-800">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('scholars')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 whitespace-nowrap"
                    >
                      <Users className="h-4 w-4" />
                      <span>أقسام العلماء والمحاضرين</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('hawza')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-800/30 bg-emerald-50 px-5 py-2.5 text-sm font-medium text-emerald-950 transition-colors hover:bg-emerald-100 dark:border-emerald-700/60 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-950/70 whitespace-nowrap"
                    >
                      <GraduationCap className="h-4 w-4" />
                      <span>دروس الحوزة العلمية</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('platforms')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700 whitespace-nowrap"
                    >
                      <Library className="h-4 w-4" />
                      <span>دليل منصات الكتب</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700 whitespace-nowrap"
                    >
                      {isDark ? (
                        <>
                          <Sun className="h-4 w-4" />
                          <span>الوضع النهاري</span>
                        </>
                      ) : (
                        <>
                          <Moon className="h-4 w-4" />
                          <span>القراءة الليلية</span>
                        </>
                      )}
                    </button>
                    <PWAInstallButton />
                  </div>
                </div>
              </div>

              <div className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 lg:col-span-5">
                <div className="relative flex-1 min-h-[260px]">
                  <ResilientImage
                    src="/images/hero-library.jpg"
                    alt="قاعة مكتبة إسلامية تراثية تضم خزائن الكتب"
                    fallbackTitle="مشكاة المعرفة"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* Operational 4-Column Summary Strip */}
            <section className="mt-6 grid grid-cols-2 divide-x divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900 lg:grid-cols-4 lg:divide-y-0">
              <div className="p-5">
                <p className="font-display text-2xl font-bold tabular-nums text-emerald-950 dark:text-emerald-300">
                  {BOOK_PLATFORMS.length} منصة
                </p>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  مكتبات نصية وكتب PDF معتمدة
                </p>
              </div>
              <div className="p-5">
                <p className="font-display text-2xl font-bold tabular-nums text-emerald-950 dark:text-emerald-300">
                  {SCHOLARS.length} عالماً
                </p>
                <p className="mt-1 text-xs leading-relaxed tabular-nums text-stone-600 dark:text-stone-400">
                  قسم مستقل لكل عالم ومحاضر وخطيب · {TOTAL_SCHOLAR_LECTURES.toLocaleString('en-US')} محاضرة ({TOTAL_SCHOLAR_AUDIO.toLocaleString('en-US')} صوتية و{TOTAL_SCHOLAR_VIDEO.toLocaleString('en-US')} مرئية)
                </p>
              </div>
              <div className="p-5">
                <p className="font-display text-2xl font-bold tabular-nums text-emerald-950 dark:text-emerald-300">
                  {HAWZA_COURSES.length} مقرراً
                </p>
                <p className="mt-1 text-xs leading-relaxed tabular-nums text-stone-600 dark:text-stone-400">
                  تضم {TOTAL_HAWZA_LESSONS.toLocaleString('en-US')} درساً لـ{' '}
                  {TOTAL_HAWZA_TEACHERS.toLocaleString('en-US')} أستاذاً من المقدمات
                  إلى البحث الخارج، مع إمكانية متابعة الدرس على PDF
                </p>
              </div>
              <div className="p-5">
                <p className="font-display text-2xl font-bold tabular-nums text-emerald-950 dark:text-emerald-300">
                  {savedTotal} محفوظات
                </p>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  قائمتك الشخصية للكتب والمحاضرات
                </p>
              </div>
            </section>

            {/* Section 01: Featured Book Platforms */}
            <section className="mt-14">
              <div className="flex flex-col gap-3 border-b border-stone-200 pb-4 dark:border-stone-800 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    ٠١ · دليل المكتبات الرقمية الشيعية
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 dark:text-stone-50 sm:text-3xl">
                    أبرز منصات الكتب والموسوعات
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('platforms')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-emerald-900 hover:underline dark:text-emerald-400 whitespace-nowrap"
                >
                  <span>عرض المنصات الاثنتي عشرة كاملة</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {BOOK_PLATFORMS.filter((p) => p.featured).map((platform) => (
                  <article
                    key={platform.id}
                    className="flex h-full min-h-[292px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900"
                  >
                    <div className="min-w-0">
                      <div className="min-h-[76px]">
                        <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                          {platform.category} ·{' '}
                          <span className="tabular-nums">{platform.bookCount}</span>
                        </p>
                        <h3 className="mt-1 truncate font-display text-xl font-bold leading-snug text-stone-900 dark:text-stone-100">
                          {platform.name}
                        </h3>
                        <p className="mt-1 truncate text-xs font-medium text-emerald-900 dark:text-emerald-400">
                          {platform.institution}
                        </p>
                      </div>
                      <p className="mt-3 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                        {platform.description}
                      </p>
                      <div className="mt-3 flex min-h-[44px] flex-col justify-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                        <p className="truncate">
                          {platform.highlights.join(' · ')}
                        </p>
                        <p className="truncate tabular-nums">
                          {platform.format} · {platform.languages.join('، ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
                      <div className="flex items-center gap-2">
                        <a
                          href={platform.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                        >
                          <span>زيارة المنصة</span>
                          <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setDetailPlatform(platform)}
                          className="inline-flex min-h-[44px] items-center rounded-lg border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap"
                        >
                          التفاصيل
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => togglePlatform(platform.id)}
                        aria-label="حفظ المنصة"
                        className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          saved.platforms.includes(platform.id)
                            ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 02: Featured Scholars */}
            <section className="mt-14">
              <div className="flex flex-col gap-3 border-b border-stone-200 pb-4 dark:border-stone-800 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    ٠٢ · أقسام المحاضرين والعلماء
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 dark:text-stone-50 sm:text-3xl">
                    نخبة العلماء والخطباء — الصوتيات والمرئيات
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('scholars')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-emerald-900 hover:underline dark:text-emerald-400 whitespace-nowrap"
                >
                  <span>عرض جميع العلماء ({SCHOLARS.length})</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {[
                  'ahmed-alwaeli',
                  'isa-qassim',
                  'abdulazim-almuhtadi',
                  'ali-alsistani',
                  'muneer-alkhabbaz',
                  'abdullah-alghuraifi',
                ]
                  .map((id) => SCHOLARS.find((s) => s.id === id))
                  .filter((s): s is Scholar => Boolean(s))
                  .map((scholar) => {
                    const isSaved = saved.scholars.includes(scholar.id);
                    return (
                      <article
                        key={scholar.id}
                        className="flex h-full min-h-[292px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900"
                      >
                        <div className="min-w-0">
                          <div className="flex min-h-[76px] items-start gap-3.5">
                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-stone-700 dark:bg-stone-800">
                              <ResilientImage
                                src={scholar.photo}
                                alt={scholar.name}
                                fallbackTitle={scholar.name}
                                fallbackSrc="/images/courtyard-arch.jpg"
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                                {scholar.specialty} · {scholar.city}
                              </p>
                              <h3 className="mt-1 truncate font-display text-xl font-bold leading-snug text-stone-900 dark:text-stone-100">
                                {scholar.name}
                              </h3>
                              <p className="mt-1 truncate text-xs font-medium text-emerald-900 dark:text-emerald-400">
                                {scholar.honorific} · {scholar.eraLabel}
                              </p>
                            </div>
                          </div>

                          <p className="mt-3 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                            {scholar.shortBio}
                          </p>

                          <div className="mt-3 flex min-h-[44px] flex-col justify-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                            <div className="flex min-w-0 items-center gap-2">
                              {scholar.websiteUrl ? (
                                <>
                                  <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-900 dark:text-emerald-400" />
                                  <a
                                    href={scholar.websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    dir="ltr"
                                    className="min-w-0 truncate font-medium text-emerald-900 hover:underline dark:text-emerald-300"
                                  >
                                    {scholar.websiteLabel}
                                  </a>
                                  <span aria-hidden="true" className="shrink-0">·</span>
                                </>
                              ) : null}
                              <Instagram className="h-3.5 w-3.5 shrink-0 text-emerald-900 dark:text-emerald-400" />
                              {scholar.instagramUrl ? (
                                <a
                                  href={scholar.instagramUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  dir="ltr"
                                  className="min-w-0 truncate font-medium text-emerald-900 hover:underline dark:text-emerald-300"
                                >
                                  {scholar.instagramLabel}
                                </a>
                              ) : (
                                <span className="min-w-0 truncate">{scholar.instagramLabel}</span>
                              )}
                            </div>
                            <p className="truncate tabular-nums">
                              {scholar.audioCountLabel} · {scholar.videoCountLabel}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
                          <button
                            type="button"
                            onClick={() => navigateTo('scholars', scholar.id)}
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 whitespace-nowrap"
                          >
                            <span>دخول قسم الصوتيات والمرئيات</span>
                            <ArrowLeft className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleScholar(scholar.id)}
                            aria-label={isSaved ? 'إزالة من المفضلة' : 'حفظ المحاضر'}
                            className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isSaved
                                ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                            }`}
                          >
                            <Bookmark className="h-4 w-4" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
              </div>
            </section>

            {/* Section 03: Hawza Curriculum Preview */}
            <section className="mt-14">
              <div className="flex flex-col gap-3 border-b border-stone-200 pb-4 dark:border-stone-800 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    ٠٣ · الدراسة الحوزوية المتدرجة (من المقدمات إلى البحث الخارج)
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 dark:text-stone-50 sm:text-3xl">
                    دروس الحوزة العلمية — قراءة الكتاب والاستماع في آنٍ واحد
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('hawza')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-emerald-900 hover:underline dark:text-emerald-400 whitespace-nowrap"
                >
                  <span>عرض المنهج الحوزوي كاملاً ({HAWZA_COURSES.length})</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {[
                  'mantiq-almuzaffar',
                  'lumah-aldimashqiyyah',
                  'makasib-alansari',
                  'kharij-alusul',
                ]
                  .map((id) => HAWZA_COURSES.find((c) => c.id === id))
                  .filter((c): c is HawzaCourse => Boolean(c))
                  .map(renderHawzaCard)}
              </div>
            </section>
          </div>
        ) : view === 'platforms' ? (
          <div className="mx-auto max-w-6xl px-4 py-10 pb-28 sm:px-6 lg:py-12">
            {/* Platforms Header Banner */}
            <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 lg:grid-cols-12">
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  دليل المكتبات الرقمية والكتب الإلكترونية
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-stone-50 sm:text-4xl">
                  منصات الكتب الشيعية الإلكترونية
                </h1>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
                  تجميع موثق لأكبر المكتبات النصية ومواقع الكتب المصورة PDF ومكتبات العتبات
                  المقدسة ومراكز الأبحاث العقائدية والحوزوية.
                </p>
              </div>
              <div className="relative min-h-[260px] sm:min-h-[290px] lg:col-span-5">
                <ResilientImage
                  src="/images/grand_islamic_library_1796506544914.jpg"
                  alt="مكتبة إسلامية كبرى بتصميم معماري تراثي وأقواس مزخرفة"
                  fallbackTitle="منصات الكتب الشيعية"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            {/* Search & Filter Toolbar */}
            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-md">
                <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="search"
                  value={platformQuery}
                  onChange={(e) => setPlatformQuery(e.target.value)}
                  placeholder="ابحث باسم المنصة، الكتب، PDF، أو التخصص..."
                  aria-label="البحث في منصات الكتب"
                  className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
                {platformQuery && (
                  <button
                    type="button"
                    onClick={() => setPlatformQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-xl bg-stone-200/70 p-1 dark:bg-stone-900">
                {PLATFORM_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPlatformCategory(cat)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      platformCategory === cat
                        ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Platforms Grid */}
            {filteredPlatforms.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center dark:border-stone-800 dark:bg-stone-900">
                <p className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                  لا توجد منصات مطابقة لبحثك
                </p>
                <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                  جرّب مسح نص البحث أو اختيار تصنيف آخر.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPlatformQuery('');
                    setPlatformCategory('الكل');
                  }}
                  className="mt-4 min-h-[44px] rounded-xl bg-emerald-900 px-5 py-2 text-sm font-medium text-white"
                >
                  عرض جميع المنصات
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredPlatforms.map((platform) => {
                  const isSaved = saved.platforms.includes(platform.id);
                  return (
                    <article
                      key={platform.id}
                      className="flex h-full min-h-[292px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900"
                    >
                      <div className="min-w-0">
                        <div className="min-h-[76px]">
                          <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                            {platform.category} ·{' '}
                            <span className="tabular-nums">{platform.bookCount}</span>
                          </p>
                          <h2 className="mt-1 truncate font-display text-xl font-bold leading-snug text-stone-900 dark:text-stone-100">
                            {platform.name}
                          </h2>
                          <p className="mt-1 truncate text-xs font-medium text-emerald-900 dark:text-emerald-400">
                            {platform.institution}
                          </p>
                        </div>
                        <p className="mt-3 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                          {platform.description}
                        </p>
                        <div className="mt-3 flex min-h-[44px] flex-col justify-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                          <p className="truncate">
                            {platform.highlights.join(' · ')}
                          </p>
                          <p className="truncate tabular-nums">
                            {platform.format} · {platform.languages.join('، ')}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
                        <div className="flex items-center gap-2">
                          <a
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                          >
                            <span>زيارة المنصة</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setDetailPlatform(platform)}
                            className="inline-flex min-h-[44px] items-center rounded-lg border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap"
                          >
                            التفاصيل
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => togglePlatform(platform.id)}
                          aria-label={isSaved ? 'إزالة من المحفوظات' : 'حفظ المنصة'}
                          className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isSaved
                              ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                          }`}
                        >
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : view === 'scholars' ? (
          <div className="mx-auto max-w-6xl px-4 py-10 pb-28 sm:px-6 lg:py-12">
            <div className="border-b border-stone-200 pb-6 dark:border-stone-800">
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                أقسام العلماء والخطباء والمحاضرين
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-stone-50 sm:text-4xl">
                العلماء والمحاضرون الشيعة
              </h1>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
                موسوعة شاملة لعلماء الشيعة وخطبائهم في البحرين والعراق والخليج وإيران
                ولبنان ومختلف دول العالم — اختر أي عالم للدخول إلى قسم محاضراته
                ومؤلفاته.
              </p>
            </div>

            {/* Search & Specialty Filter */}
            <div className="mt-6 flex flex-col gap-4">
              <div className="relative max-w-lg">
                <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="search"
                  value={scholarQuery}
                  onChange={(e) => {
                    setScholarQuery(e.target.value);
                    setVisibleScholarsCount(48);
                  }}
                  placeholder="ابحث باسم العالم، المدينة، التخصص، أو عنوان المحاضرة..."
                  aria-label="البحث عن العلماء والمحاضرات"
                  className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
                {scholarQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setScholarQuery('');
                      setVisibleScholarsCount(48);
                    }}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-xl bg-stone-200/70 p-1 dark:bg-stone-900">
                {SCHOLAR_REGIONS.map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => {
                      setScholarRegion(reg);
                      setVisibleScholarsCount(48);
                    }}
                    className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      scholarRegion === reg
                        ? 'bg-emerald-900 text-white shadow-sm dark:bg-emerald-700'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                  >
                    {reg === 'الكل' ? 'جميع الدول' : reg}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-xl bg-stone-200/70 p-1 dark:bg-stone-900">
                {SCHOLAR_SPECIALTIES.map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => {
                      setScholarSpecialty(spec);
                      setVisibleScholarsCount(48);
                    }}
                    className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      scholarSpecialty === spec
                        ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>

            {filteredScholars.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center dark:border-stone-800 dark:bg-stone-900">
                <p className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                  لم يُعثر على محاضر مطابق لبحثك
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setScholarQuery('');
                    setScholarRegion('الكل');
                    setScholarSpecialty('الكل');
                    setVisibleScholarsCount(48);
                  }}
                  className="mt-4 min-h-[44px] rounded-xl bg-emerald-900 px-5 py-2 text-sm font-medium text-white"
                >
                  عرض جميع العلماء
                </button>
              </div>
            ) : (
              <>
              <div className="mt-4 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                <span className="tabular-nums">
                  عرض {Math.min(visibleScholarsCount, filteredScholars.length)} من أصل {filteredScholars.length} محاضراً
                </span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredScholars.slice(0, visibleScholarsCount).map((scholar) => {
                  const isSaved = saved.scholars.includes(scholar.id);
                  return (
                    <article
                      key={scholar.id}
                      className="flex h-full min-h-[292px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900"
                    >
                      <div className="min-w-0">
                        <div className="flex min-h-[76px] items-start gap-3.5">
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-stone-700 dark:bg-stone-800">
                            <ResilientImage
                              src={scholar.photo}
                              alt={scholar.name}
                              fallbackTitle={scholar.name}
                              fallbackSrc="/images/courtyard-arch.jpg"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                              {scholar.specialty} · {scholar.city}
                            </p>
                            <h2 className="mt-1 truncate font-display text-xl font-bold leading-snug text-stone-900 dark:text-stone-100">
                              {scholar.name}
                            </h2>
                            <p className="mt-1 truncate text-xs font-medium text-emerald-900 dark:text-emerald-400">
                              {scholar.honorific} · {scholar.eraLabel}
                            </p>
                          </div>
                        </div>

                        <p className="mt-3 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                          {scholar.shortBio}
                        </p>

                        <div className="mt-3 flex min-h-[44px] flex-col justify-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                          <div className="flex min-w-0 items-center gap-2">
                            {scholar.websiteUrl ? (
                              <>
                                <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-900 dark:text-emerald-400" />
                                <a
                                  href={scholar.websiteUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  dir="ltr"
                                  className="min-w-0 truncate font-medium text-emerald-900 hover:underline dark:text-emerald-300"
                                >
                                  {scholar.websiteLabel}
                                </a>
                                <span aria-hidden="true" className="shrink-0">·</span>
                              </>
                            ) : null}
                            <Instagram className="h-3.5 w-3.5 shrink-0 text-emerald-900 dark:text-emerald-400" />
                            {scholar.instagramUrl ? (
                              <a
                                href={scholar.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                dir="ltr"
                                className="min-w-0 truncate font-medium text-emerald-900 hover:underline dark:text-emerald-300"
                              >
                                {scholar.instagramLabel}
                              </a>
                            ) : (
                              <span className="min-w-0 truncate">{scholar.instagramLabel}</span>
                            )}
                          </div>
                          <p className="truncate tabular-nums">
                            {scholar.audioCountLabel} · {scholar.videoCountLabel}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
                        <button
                          type="button"
                          onClick={() => navigateTo('scholars', scholar.id)}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 whitespace-nowrap"
                        >
                          <span>دخول قسم الصوتيات والمرئيات</span>
                          <ArrowLeft className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleScholar(scholar.id)}
                          aria-label={isSaved ? 'إزالة من المفضلة' : 'حفظ المحاضر'}
                          className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isSaved
                              ? 'border-emerald-800 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : 'border-stone-200 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                          }`}
                        >
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
              {visibleScholarsCount < filteredScholars.length && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleScholarsCount((c) => c + 48)}
                    className="min-h-[44px] rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600"
                  >
                    عرض المزيد (+{Math.min(48, filteredScholars.length - visibleScholarsCount)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleScholarsCount(filteredScholars.length)}
                    className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
                  >
                    عرض جميع النتائج ({filteredScholars.length})
                  </button>
                </div>
              )}
              </>
            )}
          </div>
        ) : view === 'hawza' ? (
          <div className="mx-auto max-w-6xl px-4 py-10 pb-28 sm:px-6 lg:py-12">
            <div className="border-b border-stone-200 pb-6 dark:border-stone-800">
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                المنهج الحوزوي المتدرج · المقدمات · السطوح الوسطى · السطوح العليا · البحث الخارج
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-stone-50 sm:text-4xl">
                دروس الحوزة العلمية
              </h1>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
                مقررات الحوزة مرتبة حسب المراحل الدراسية؛ لكل كتاب عدة أساتذة، مع رابط
                تحميل الكتاب بصيغة PDF ومتصفح مدمج يتيح القراءة والاستماع في الوقت نفسه.
              </p>
            </div>

            {/* Search & Stage Filter */}
            <div className="mt-6 flex flex-col gap-4">
              <div className="relative max-w-lg">
                <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="search"
                  value={hawzaQuery}
                  onChange={(e) => setHawzaQuery(e.target.value)}
                  placeholder="ابحث باسم الكتاب، الأستاذ، المؤلف، أو المرحلة الحوزوية..."
                  aria-label="البحث في دروس الحوزة العلمية"
                  className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
                {hawzaQuery && (
                  <button
                    type="button"
                    onClick={() => setHawzaQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-xl bg-stone-200/70 p-1 dark:bg-stone-900">
                {HAWZA_STAGES.map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setHawzaStage(stage)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      hawzaStage === stage
                        ? 'bg-emerald-900 text-white shadow-sm dark:bg-emerald-700'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                  >
                    {stage === 'الكل' ? 'جميع المراحل الحوزوية' : stage}
                  </button>
                ))}
              </div>
            </div>

            {filteredHawzaCourses.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center dark:border-stone-800 dark:bg-stone-900">
                <p className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                  لم يُعثر على مقرر حوزوي مطابق لبحثك
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHawzaQuery('');
                    setHawzaStage('الكل');
                  }}
                  className="mt-4 min-h-[44px] rounded-xl bg-emerald-900 px-5 py-2 text-sm font-medium text-white"
                >
                  عرض جميع المقررات
                </button>
              </div>
            ) : hawzaStage === 'الكل' && !hawzaQuery.trim() ? (
              <div className="mt-8 space-y-10">
                {(
                  [
                    'المقدمات',
                    'السطوح الوسطى',
                    'السطوح العليا',
                    'البحث الخارج',
                  ] as const
                ).map((stageName, sIdx) => {
                  const stageList = filteredHawzaCourses.filter(
                    (c) => c.stage === stageName
                  );
                  if (stageList.length === 0) return null;
                  return (
                    <section key={stageName}>
                      <div className="flex items-end justify-between border-b border-stone-200 pb-3 dark:border-stone-800">
                        <div>
                          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                            المرحلة {sIdx + 1} · {stageList.length} مقررات
                          </p>
                          <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
                            {stageName}
                          </h2>
                        </div>
                      </div>
                      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                        {stageList.map(renderHawzaCard)}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredHawzaCourses.map(renderHawzaCard)}
              </div>
            )}
          </div>
        ) : (
          /* Saved / Bookmarks View */
          <div className="mx-auto max-w-6xl px-4 py-10 pb-28 sm:px-6 lg:py-12">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-6 dark:border-stone-800">
              <div>
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  المكتبة الشخصية المحفوظة على جهازك
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-stone-50 sm:text-4xl">
                  المحفوظات والمفضلة
                </h1>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800 whitespace-nowrap"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span>{isDark ? 'الوضع النهاري' : 'الوضع الليلي'}</span>
              </button>
            </div>

            {savedTotal === 0 ? (
              <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center dark:border-stone-800 dark:bg-stone-900">
                <BookOpen className="mx-auto h-10 w-10 text-stone-400" />
                <h2 className="mt-3 font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
                  قائمة المحفوظات فارغة حالياً
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-stone-600 dark:text-stone-400">
                  اضغط على أيقونة الحفظ بجانب أي منصة كتب أو عالم أو محاضرة لإضافتها إلى
                  مكتبتك الخاصة والرجوع إليها بسرعة.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('platforms')}
                    className="min-h-[44px] rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white"
                  >
                    استعراض منصات الكتب
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('scholars')}
                    className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                  >
                    تصفح المحاضرين
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-10">
                {savedPlatformsList.length > 0 && (
                  <section>
                    <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
                      منصات الكتب المحفوظة ({savedPlatformsList.length})
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {savedPlatformsList.map((platform) => (
                        <div
                          key={platform.id}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-stone-500 dark:text-stone-400">
                              {platform.category}
                            </p>
                            <h3 className="truncate font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                              {platform.name}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={platform.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white"
                            >
                              <span>فتح</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                            <button
                              type="button"
                              onClick={() => togglePlatform(platform.id)}
                              aria-label="إزالة المنصة"
                              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100 dark:border-stone-700"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {savedScholarsList.length > 0 && (
                  <section>
                    <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
                      العلماء والمحاضرون المحفوظون ({savedScholarsList.length})
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {savedScholarsList.map((scholar) => (
                        <div
                          key={scholar.id}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-stone-200 dark:border-stone-700">
                              <ResilientImage
                                src={scholar.photo}
                                alt={scholar.name}
                                fallbackTitle={scholar.name}
                                fallbackSrc="/images/courtyard-arch.jpg"
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs text-stone-500 dark:text-stone-400">
                                {scholar.specialty}
                              </p>
                              <h3 className="truncate font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                                {scholar.name}
                              </h3>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => navigateTo('scholars', scholar.id)}
                              className="min-h-[40px] rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white"
                            >
                              فتح القسم
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleScholar(scholar.id)}
                              aria-label="إزالة المحاضر"
                              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100 dark:border-stone-700"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {savedHawzaList.length > 0 && (
                  <section>
                    <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
                      المقررات الحوزوية المحفوظة ({savedHawzaList.length})
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {savedHawzaList.map((course) => (
                        <div
                          key={course.id}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-stone-500 dark:text-stone-400">
                              {course.stage} · {course.subject}
                            </p>
                            <h3 className="truncate font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                              {course.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => navigateTo('hawza', null, course.id)}
                              className="min-h-[40px] rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white"
                            >
                              دخول الدرس
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleHawza(course.id)}
                              aria-label="إزالة المقرر"
                              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100 dark:border-stone-700"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {savedLecturesList.length > 0 && (
                  <section>
                    <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
                      المحاضرات المحفوظة ({savedLecturesList.length})
                    </h2>
                    <div className="mt-4 space-y-3">
                      {savedLecturesList.map(({ lecture, scholar }) => (
                        <div
                          key={lecture.id}
                          className="flex flex-col justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900 sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-stone-500 dark:text-stone-400">
                              {scholar.name} ·{' '}
                              {lecture.type === 'audio' ? 'محاضرة صوتية' : 'محاضرة مرئية'} ·{' '}
                              <span className="tabular-nums">{lecture.duration}</span>
                            </p>
                            <h3 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-stone-100">
                              {lecture.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                lecture.type === 'audio'
                                  ? setActiveAudio({
                                      lecture,
                                      scholarName: scholar.name,
                                    })
                                  : setActiveVideo({
                                      lecture,
                                      scholarName: scholar.name,
                                    })
                              }
                              className="min-h-[40px] rounded-lg bg-emerald-900 px-4 py-2 text-xs font-medium text-white"
                            >
                              {lecture.type === 'audio' ? 'استماع' : 'مشاهدة'}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleLecture(lecture.id)}
                              aria-label="إزالة المحاضرة"
                              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100 dark:border-stone-700"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-stone-200 bg-white/60 px-4 py-10 pb-28 dark:border-stone-800 dark:bg-stone-950/60 md:py-12 md:pb-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-xs text-stone-500 dark:text-stone-400 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-stone-800 dark:text-stone-200">
              مشكاة المعرفة
            </p>
            <p className="mt-1">
              فهرس معرفي مفتوح لمنصات الكتب الشيعية ومحاضرات العلماء والخطباء.
            </p>
            <p className="mt-1.5 font-medium text-emerald-900 dark:text-emerald-400">
              يُهْدَى ثَوَابُ هَذَا الْعَمَلِ إِلَى أَرْوَاحِ جَمِيعِ مَنْ مَاتُوا عَلَى وِلَايَةِ أَمِيرِ الْمُؤْمِنِينَ عَلِيِّ بْنِ أَبِي طَالِبٍ (عَلَيْهِ السَّلَامُ).
            </p>
          </div>
          <div className="flex flex-col items-start gap-2.5 sm:items-end">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo('platforms')}
                className="hover:text-stone-900 dark:hover:text-stone-200"
              >
                منصات الكتب
              </button>
              <button
                type="button"
                onClick={() => navigateTo('scholars')}
                className="hover:text-stone-900 dark:hover:text-stone-200"
              >
                العلماء والمحاضرون
              </button>
              <button
                type="button"
                onClick={() => navigateTo('hawza')}
                className="hover:text-stone-900 dark:hover:text-stone-200"
              >
                دروس الحوزة
              </button>
              <button
                type="button"
                onClick={() => navigateTo('saved')}
                className="hover:text-stone-900 dark:hover:text-stone-200"
              >
                المحفوظات
              </button>
            </div>
            <p className="flex flex-wrap items-center gap-1.5 text-stone-600 dark:text-stone-300">
              <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-900 dark:text-emerald-400" />
              <span>للتواصل والاقتراحات:</span>
              <a
                href="mailto:mishkatalmarefa@gmail.com"
                dir="ltr"
                className="font-medium text-emerald-900 hover:underline dark:text-emerald-400"
              >
                mishkatalmarefa@gmail.com
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Thumb Zone) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 grid h-16 grid-cols-5 items-center border-t border-stone-200 bg-white/95 backdrop-blur-md pb-safe dark:border-stone-800 dark:bg-stone-950/95 md:hidden"
        aria-label="شريط التنقل للهواتف"
      >
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className={`flex h-full flex-col items-center justify-center gap-1 ${
            view === 'home' && !selectedScholar && !selectedHawza
              ? 'text-emerald-900 dark:text-emerald-400'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <Home className="h-5 w-5" />
          <span className="text-[11px] font-medium whitespace-nowrap">الرئيسية</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('platforms')}
          className={`flex h-full flex-col items-center justify-center gap-1 ${
            view === 'platforms'
              ? 'text-emerald-900 dark:text-emerald-400'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <Library className="h-5 w-5" />
          <span className="text-[11px] font-medium whitespace-nowrap">المنصات</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('scholars')}
          className={`flex h-full flex-col items-center justify-center gap-1 ${
            view === 'scholars' || selectedScholar
              ? 'text-emerald-900 dark:text-emerald-400'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <Users className="h-5 w-5" />
          <span className="text-[11px] font-medium whitespace-nowrap">المحاضرون</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('hawza')}
          className={`flex h-full flex-col items-center justify-center gap-1 ${
            view === 'hawza' || selectedHawza
              ? 'text-emerald-900 dark:text-emerald-400'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <GraduationCap className="h-5 w-5" />
          <span className="text-[11px] font-medium whitespace-nowrap">الحوزة</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('saved')}
          className={`flex h-full flex-col items-center justify-center gap-1 ${
            view === 'saved'
              ? 'text-emerald-900 dark:text-emerald-400'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <Bookmark className="h-5 w-5" />
          <span className="text-[11px] font-medium whitespace-nowrap">
            المحفوظات
          </span>
        </button>
      </nav>

      {/* Interactive Modals & Persistent Audio Player */}
      <AudioPlayerBar
        key={activeAudio?.lecture.id ?? 'audio-none'}
        lecture={activeAudio?.lecture ?? null}
        scholarName={activeAudio?.scholarName ?? ''}
        onClose={() => setActiveAudio(null)}
      />

      <VideoLectureModal
        key={activeVideo?.lecture.id ?? 'video-none'}
        lecture={activeVideo?.lecture ?? null}
        scholarName={activeVideo?.scholarName ?? ''}
        isSaved={
          activeVideo ? saved.lectures.includes(activeVideo.lecture.id) : false
        }
        onToggleSave={toggleLecture}
        onClose={() => setActiveVideo(null)}
      />

      <PlatformDetailModal
        platform={detailPlatform}
        isSaved={
          detailPlatform ? saved.platforms.includes(detailPlatform.id) : false
        }
        onToggleSave={togglePlatform}
        onClose={() => setDetailPlatform(null)}
      />

      <OfflineIndicator />
    </div>
  );
};
