'use client';

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Edit3,
  ExternalLink,
  GraduationCap,
  Library,
  Plus,
  Search,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  PLATFORM_CATEGORIES,
  type BookPlatform,
  type PlatformCategory,
} from '@/data/platforms';
import {
  HAWZA_STAGES,
  type HawzaCourse,
  type HawzaStage,
} from '@/data/hawza';
import {
  SCHOLAR_REGIONS,
  SCHOLAR_SPECIALTIES,
  type Scholar,
  type ScholarRegion,
  type ScholarSpecialty,
} from '@/data/scholars';
import type {
  CmsBookOverride,
  CmsHawzaOverride,
  CmsPlatformOverride,
  CmsScholarLectureCompact,
  CmsScholarOverride,
  ManagedBookRow,
} from '@/lib/cms-types';
import {
  createGeneratedId,
  deleteCmsBook,
  deleteCmsHawza,
  deleteCmsPlatform,
  deleteCmsScholar,
  upsertCmsBook,
  upsertCmsHawza,
  upsertCmsPlatform,
  upsertCmsScholar,
  type AdminActor,
} from '@/lib/cms-store';
import { sanitizeAssetUrl, sanitizeExternalUrl } from '@/lib/url-safety';
import { ResilientImage } from '@/components/ResilientImage';

// =========================================================================
// 1. Platforms CRUD Manager
// =========================================================================

interface PlatformsManagerProps {
  platforms: BookPlatform[];
  customIds: Set<string>;
  actor: AdminActor;
  onChanged: (message: string) => Promise<void>;
}

export const PlatformsManager: React.FC<PlatformsManagerProps> = ({
  platforms,
  customIds,
  actor,
  onChanged,
}) => {
  const [queryText, setQueryText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<PlatformCategory>('الكل');
  const [editing, setEditing] = useState<CmsPlatformOverride | null>(null);
  const [highlightsInput, setHighlightsInput] = useState('');
  const [languagesInput, setLanguagesInput] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return platforms.filter((p) => {
      const okCat = categoryFilter === 'الكل' || p.category === categoryFilter;
      const okQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.institution.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [platforms, queryText, categoryFilter]);

  const openNew = () => {
    setEditing({
      id: createGeneratedId('plat'),
      name: '',
      institution: '',
      category: 'موسوعات نصية',
      url: 'https://',
      description: '',
      highlights: ['بحث متقدم في المتون'],
      bookCount: '+1,000 كتاب',
      format: 'نصوص رقمية و PDF',
      languages: ['العربية'],
      featured: false,
      deleted: false,
      isCustom: true,
    });
    setHighlightsInput('بحث متقدم في المتون');
    setLanguagesInput('العربية');
  };

  const openEdit = (p: BookPlatform) => {
    setEditing({
      ...p,
      deleted: false,
      isCustom: customIds.has(p.id),
    });
    setHighlightsInput(p.highlights.join('، '));
    setLanguagesInput(p.languages.join('، '));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    setSaving(true);
    try {
      await upsertCmsPlatform(
        {
          ...editing,
          highlights: highlightsInput
            .split(/[،,]/)
            .map((s) => s.trim())
            .filter(Boolean),
          languages: languagesInput
            .split(/[،,]/)
            .map((s) => s.trim())
            .filter(Boolean),
        },
        actor
      );
      setEditing(null);
      await onChanged('تم حفظ بيانات المنصة وتحديث الموقع بنجاح.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: BookPlatform) => {
    setSaving(true);
    try {
      await deleteCmsPlatform(p, customIds.has(p.id), actor);
      await onChanged(`تم حذف المنصة "${p.name}" بنجاح.`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
            <Library className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              إدارة منصات الكتب والمكتبات الرقمية ({platforms.length})
            </h2>
            <p className="text-xs text-slate-500">
              إضافة، تعديل، تمييز، أو إخفاء المكتبات الرقمية المرتبطة بدليل الموقع.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#D4A338] px-4 py-2 text-xs font-bold text-[#0A2423] shadow-xs hover:bg-[#C2922B]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة منصة جديدة</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="ابحث باسم المنصة أو المؤسسة..."
            className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-slate-50 pr-9 pl-3 text-xs focus:border-[#0A3634] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PLATFORM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#0A3634] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-slate-500">
                    {p.category} · <span className="tabular-nums">{p.bookCount}</span>
                  </p>
                  <h3 className="mt-1 truncate text-base font-bold text-slate-900">
                    {p.name}
                  </h3>
                  <p className="truncate text-xs font-medium text-[#0A3634]">
                    {p.institution}
                  </p>
                </div>
                {p.featured && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span>رئيسية</span>
                  </span>
                )}
              </div>
              <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                {p.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <a
                href={sanitizeExternalUrl(p.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A3634] hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>فتح الرابط</span>
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleDelete(p)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>حذف</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editing.isCustom ? 'إضافة منصة رقمية جديدة' : `تعديل: ${editing.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  اسم المنصة
                </label>
                <input
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  المؤسسة الراعية
                </label>
                <input
                  value={editing.institution}
                  onChange={(e) =>
                    setEditing({ ...editing, institution: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  التصنيف
                </label>
                <select
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value as Exclude<PlatformCategory, 'الكل'>,
                    })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                >
                  {PLATFORM_CATEGORIES.filter((c) => c !== 'الكل').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  الرابط الرسمي
                </label>
                <input
                  required
                  dir="ltr"
                  value={editing.url}
                  onChange={(e) => setEditing({ ...editing, url: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  عدد المصادر (نص)
                </label>
                <input
                  value={editing.bookCount}
                  onChange={(e) =>
                    setEditing({ ...editing, bookCount: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  صيغة التصفح
                </label>
                <input
                  value={editing.format}
                  onChange={(e) => setEditing({ ...editing, format: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  المميزات (مفصولة بفاصلة)
                </label>
                <input
                  value={highlightsInput}
                  onChange={(e) => setHighlightsInput(e.target.value)}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  اللغات (مفصولة بفاصلة)
                </label>
                <input
                  value={languagesInput}
                  onChange={(e) => setLanguagesInput(e.target.value)}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="flex items-end">
                <label className="flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) =>
                      setEditing({ ...editing, featured: e.target.checked })
                    }
                  />
                  <span>عرض في الصفحة الرئيسية</span>
                </label>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  الوصف التعريفي
                </label>
                <textarea
                  rows={3}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="min-h-[40px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-[40px] rounded-xl bg-[#D4A338] px-5 text-xs font-bold text-[#0A2423] hover:bg-[#C2922B] disabled:opacity-60"
              >
                {saving ? 'جارٍ الحفظ...' : 'حفظ التعديلات'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 2. Scholars CRUD Manager (with Custom Lectures Editor)
// =========================================================================

interface ScholarsManagerProps {
  scholars: Scholar[];
  customIds: Set<string>;
  customLecturesMap: Record<string, CmsScholarLectureCompact[]>;
  actor: AdminActor;
  onChanged: (message: string) => Promise<void>;
}

export const ScholarsManager: React.FC<ScholarsManagerProps> = ({
  scholars,
  customIds,
  customLecturesMap,
  actor,
  onChanged,
}) => {
  const [queryText, setQueryText] = useState('');
  const [regionFilter, setRegionFilter] = useState<ScholarRegion>('الكل');
  const [specialtyFilter, setSpecialtyFilter] = useState<ScholarSpecialty>('الكل');
  const [visibleCount, setVisibleCount] = useState(24);
  const [editing, setEditing] = useState<CmsScholarOverride | null>(null);
  const [newLectureTitle, setNewLectureTitle] = useState('');
  const [newLectureType, setNewLectureType] = useState<'audio' | 'video'>('audio');
  const [newLectureUrl, setNewLectureUrl] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return scholars.filter((s) => {
      const okReg = regionFilter === 'الكل' || s.region === regionFilter;
      const okSpec = specialtyFilter === 'الكل' || s.specialty === specialtyFilter;
      const okQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.honorific.toLowerCase().includes(q);
      return okReg && okSpec && okQ;
    });
  }, [scholars, queryText, regionFilter, specialtyFilter]);

  const openNew = () => {
    setEditing({
      id: createGeneratedId('scholar'),
      name: '',
      honorific: 'عالم وباحث إسلامي',
      city: 'النجف الأشرف · العراق',
      region: 'العراق',
      specialty: 'الفقه والأصول',
      eraLabel: 'معاصر',
      photo: '/images/courtyard-arch.jpg',
      websiteLabel: '',
      websiteUrl: '',
      instagramLabel: '',
      instagramUrl: '',
      shortBio: '',
      fullBio: '',
      youtubeChannelSearch: '',
      shiavoiceUrl: '',
      officialArchiveUrl: 'https://ablibrary.net',
      officialArchiveName: 'مكتبة أهل البيت (ع)',
      audioCountLabel: 'محاضرات صوتية',
      videoCountLabel: 'محاضرات مرئية',
      customLectures: [],
      deleted: false,
      isCustom: true,
    });
  };

  const openEdit = (s: Scholar) => {
    setEditing({
      id: s.id,
      name: s.name,
      honorific: s.honorific,
      city: s.city,
      region: s.region,
      specialty: s.specialty,
      eraLabel: s.eraLabel,
      photo: s.photo,
      websiteLabel: s.websiteLabel,
      websiteUrl: s.websiteUrl ?? '',
      instagramLabel: s.instagramLabel,
      instagramUrl: s.instagramUrl ?? '',
      shortBio: s.shortBio,
      fullBio: s.fullBio,
      youtubeChannelSearch: s.youtubeChannelSearch,
      shiavoiceUrl: s.shiavoiceUrl ?? '',
      officialArchiveUrl: s.officialArchiveUrl,
      officialArchiveName: s.officialArchiveName,
      audioCountLabel: s.audioCountLabel,
      videoCountLabel: s.videoCountLabel,
      customLectures: customLecturesMap[s.id] ?? [],
      deleted: false,
      isCustom: customIds.has(s.id),
    });
  };

  const handleAddLecture = () => {
    if (!editing || !newLectureTitle.trim()) return;
    const item: CmsScholarLectureCompact = {
      id: createGeneratedId('lec'),
      title: newLectureTitle.trim(),
      series: 'إضافة الإدارة',
      type: newLectureType,
      duration: newLectureType === 'audio' ? 'صوت' : 'فيديو',
      topic: editing.specialty,
      url: newLectureUrl.trim(),
      youtubeId: '',
      summary: `محاضرة مضافة إلى أرشيف ${editing.name}`,
    };
    setEditing({
      ...editing,
      customLectures: [item, ...editing.customLectures],
    });
    setNewLectureTitle('');
    setNewLectureUrl('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    setSaving(true);
    try {
      await upsertCmsScholar(editing, actor);
      setEditing(null);
      await onChanged('تم حفظ ملف العالم ومحاضراته وتحديث الموقع.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (s: Scholar) => {
    setSaving(true);
    try {
      await deleteCmsScholar(s, customIds.has(s.id), actor);
      await onChanged(`تم حذف/إخفاء "${s.name}" بنجاح.`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              إدارة العلماء والمحاضرين ({scholars.length})
            </h2>
            <p className="text-xs text-slate-500">
              تعديل بيانات العلماء، المدن والأقاليم، الصور، وإضافة محاضرات صوتية ومرئية جديدة.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#D4A338] px-4 py-2 text-xs font-bold text-[#0A2423] shadow-xs hover:bg-[#C2922B]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة عالم أو محاضر</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => {
              setQueryText(e.target.value);
              setVisibleCount(24);
            }}
            placeholder="ابحث باسم العالم، المدينة، أو اللقب العلمي..."
            className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-slate-50 pr-9 pl-3 text-xs focus:border-[#0A3634] focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={regionFilter}
          onChange={(e) => {
            setRegionFilter(e.target.value as ScholarRegion);
            setVisibleCount(24);
          }}
          className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700"
        >
          {SCHOLAR_REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === 'الكل' ? 'جميع الأقاليم' : r}
            </option>
          ))}
        </select>
        <select
          value={specialtyFilter}
          onChange={(e) => {
            setSpecialtyFilter(e.target.value as ScholarSpecialty);
            setVisibleCount(24);
          }}
          className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700"
        >
          {SCHOLAR_SPECIALTIES.map((sp) => (
            <option key={sp} value={sp}>
              {sp === 'الكل' ? 'جميع التخصصات' : sp}
            </option>
          ))}
        </select>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.slice(0, visibleCount).map((s) => (
          <div
            key={s.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={sanitizeAssetUrl(s.photo, '/images/courtyard-arch.jpg')}
                  alt={s.name}
                  fallbackTitle={s.name}
                  fallbackSrc="/images/courtyard-arch.jpg"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold text-slate-500">
                  {s.region} · {s.specialty}
                </p>
                <h3 className="mt-0.5 truncate text-sm font-bold text-slate-900">
                  {s.name}
                </h3>
                <p className="truncate text-xs text-slate-500">{s.city}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500 tabular-nums">
              <span>
                {s.audioLectures.length} صوت · {s.videoLectures.length} فيديو ·{' '}
                {s.books.length} كتاب
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3 w-3" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleDelete(s)}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 24)}
            className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-800 shadow-xs hover:bg-slate-50"
          >
            عرض المزيد ({filtered.length - visibleCount} متبقٍ)
          </button>
        </div>
      )}

      {/* Scholar Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editing.isCustom ? 'إضافة عالم أو محاضر جديد' : `تعديل: ${editing.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  الاسم الكامل
                </label>
                <input
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  اللقب العلمي / الصفة
                </label>
                <input
                  value={editing.honorific}
                  onChange={(e) =>
                    setEditing({ ...editing, honorific: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  المدينة والبلد
                </label>
                <input
                  value={editing.city}
                  onChange={(e) => setEditing({ ...editing, city: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  التقسيم الجغرافي (الإقليم)
                </label>
                <select
                  value={editing.region}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      region: e.target.value as Exclude<ScholarRegion, 'الكل'>,
                    })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                >
                  {SCHOLAR_REGIONS.filter((r) => r !== 'الكل').map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  التخصص العلمي
                </label>
                <select
                  value={editing.specialty}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      specialty: e.target.value as Exclude<ScholarSpecialty, 'الكل'>,
                    })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                >
                  {SCHOLAR_SPECIALTIES.filter((s) => s !== 'الكل').map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  رابط الصورة الشخصية
                </label>
                <input
                  dir="ltr"
                  value={editing.photo}
                  onChange={(e) => setEditing({ ...editing, photo: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  الموقع الشخصي (اختياري)
                </label>
                <input
                  dir="ltr"
                  value={editing.websiteUrl}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      websiteUrl: e.target.value,
                      websiteLabel: e.target.value.replace(/^https?:\/\//, ''),
                    })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  الحقبة الزمنية
                </label>
                <input
                  value={editing.eraLabel}
                  onChange={(e) =>
                    setEditing({ ...editing, eraLabel: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  نبذة مختصرة (تظهر في البطاقة)
                </label>
                <textarea
                  rows={2}
                  value={editing.shortBio}
                  onChange={(e) =>
                    setEditing({ ...editing, shortBio: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  السيرة العلمية التفصيلية
                </label>
                <textarea
                  rows={3}
                  value={editing.fullBio}
                  onChange={(e) =>
                    setEditing({ ...editing, fullBio: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                />
              </div>
            </div>

            {/* Inline Custom Audio/Video Lecture Addition */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-900">
                إضافة محاضرة صوتية أو مرئية مباشرة لصفحة العالم ({editing.customLectures.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <input
                  type="text"
                  value={newLectureTitle}
                  onChange={(e) => setNewLectureTitle(e.target.value)}
                  placeholder="عنوان المحاضرة..."
                  className="min-h-[36px] flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs"
                />
                <select
                  value={newLectureType}
                  onChange={(e) =>
                    setNewLectureType(e.target.value as 'audio' | 'video')
                  }
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-white px-2.5 text-xs"
                >
                  <option value="audio">صوتية</option>
                  <option value="video">مرئية</option>
                </select>
                <input
                  type="url"
                  dir="ltr"
                  value={newLectureUrl}
                  onChange={(e) => setNewLectureUrl(e.target.value)}
                  placeholder="https://..."
                  className="min-h-[36px] flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddLecture}
                  className="min-h-[36px] rounded-lg bg-[#0A3634] px-3 text-xs font-semibold text-white"
                >
                  + إضافة
                </button>
              </div>
              {editing.customLectures.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {editing.customLectures.map((l) => (
                    <li
                      key={l.id}
                      className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 text-xs"
                    >
                      <span className="truncate font-medium text-slate-800">
                        [{l.type === 'audio' ? 'صوت' : 'فيديو'}] {l.title}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            customLectures: editing.customLectures.filter(
                              (x) => x.id !== l.id
                            ),
                          })
                        }
                        className="text-rose-600 hover:underline"
                      >
                        حذف
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="min-h-[40px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-[40px] rounded-xl bg-[#D4A338] px-5 text-xs font-bold text-[#0A2423] hover:bg-[#C2922B] disabled:opacity-60"
              >
                {saving ? 'جارٍ الحفظ...' : 'حفظ بيانات العالم'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. Books & Publications CRUD Manager
// =========================================================================

interface BooksManagerProps {
  books: ManagedBookRow[];
  scholars: Scholar[];
  actor: AdminActor;
  onChanged: (message: string) => Promise<void>;
}

export const BooksManager: React.FC<BooksManagerProps> = ({
  books,
  scholars,
  actor,
  onChanged,
}) => {
  const [queryText, setQueryText] = useState('');
  const [onlyDirectPdf, setOnlyDirectPdf] = useState(false);
  const [visibleCount, setVisibleCount] = useState(25);
  const [editing, setEditing] = useState<CmsBookOverride | null>(null);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return books.filter((b) => {
      if (onlyDirectPdf && !b.pdfUrl) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.scholarName.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.platformName.toLowerCase().includes(q)
      );
    });
  }, [books, queryText, onlyDirectPdf]);

  const openNew = () => {
    const firstScholar = scholars[0];
    setEditing({
      id: createGeneratedId('book'),
      scholarId: firstScholar?.id ?? 'ahmed-alwaeli',
      scholarName: firstScholar?.name ?? 'الشيخ الدكتور أحمد الوائلي',
      staticIndex: -1,
      title: '',
      category: 'العقائد والفكر',
      platformName: 'أرشيف الكتب الرقمي',
      platformUrl: 'https://archive.org',
      pdfUrl: '',
      readUrl: '',
      summary: '',
      deleted: false,
      isCustom: true,
    });
  };

  const openEdit = (b: ManagedBookRow) => {
    setEditing({
      id: b.docId,
      scholarId: b.scholarId,
      scholarName: b.scholarName,
      staticIndex: b.staticIndex,
      title: b.title,
      category: b.category,
      platformName: b.platformName,
      platformUrl: b.platformUrl,
      pdfUrl: b.pdfUrl ?? '',
      readUrl: b.readUrl ?? '',
      summary: b.summary ?? '',
      deleted: false,
      isCustom: b.isCustom,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    setSaving(true);
    try {
      const matchedScholar = scholars.find((s) => s.id === editing.scholarId);
      await upsertCmsBook(
        {
          ...editing,
          scholarName: matchedScholar?.name ?? editing.scholarName,
        },
        actor
      );
      setEditing(null);
      await onChanged('تم حفظ بيانات الكتاب وتحديث مكتبة العالم في الموقع.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (b: ManagedBookRow) => {
    setSaving(true);
    try {
      await deleteCmsBook(b, actor);
      await onChanged(`تم حذف الكتاب "${b.title}".`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              إدارة الكتب والمؤلفات ({books.length})
            </h2>
            <p className="text-xs text-slate-500">
              إدارة روابط التحميل PDF وروابط القراءة المباشرة داخل الموقع لكل عالم.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#D4A338] px-4 py-2 text-xs font-bold text-[#0A2423] shadow-xs hover:bg-[#C2922B]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة كتاب جديد</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => {
              setQueryText(e.target.value);
              setVisibleCount(25);
            }}
            placeholder="ابحث بعنوان الكتاب أو اسم المؤلف أو التصنيف..."
            className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-slate-50 pr-9 pl-3 text-xs focus:border-[#0A3634] focus:bg-white focus:outline-none"
          />
        </div>
        <label className="flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={onlyDirectPdf}
            onChange={(e) => setOnlyDirectPdf(e.target.checked)}
          />
          <span>كتب PDF مباشر فقط</span>
        </label>
      </div>

      {/* Books Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-bold">عنوان الكتاب</th>
                <th className="px-4 py-3 font-bold">العالم / المؤلف</th>
                <th className="px-4 py-3 font-bold">التصنيف والمنصة</th>
                <th className="px-4 py-3 font-bold">PDF / القراءة</th>
                <th className="px-4 py-3 font-bold">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.slice(0, visibleCount).map((b) => (
                <tr key={b.docId} className="hover:bg-slate-50/70">
                  <td className="max-w-xs px-4 py-3 font-bold text-slate-900">
                    <span className="line-clamp-1">{b.title}</span>
                  </td>
                  <td className="px-4 py-3 font-medium text-[#0A3634]">
                    {b.scholarName}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {b.category} · {b.platformName}
                  </td>
                  <td className="px-4 py-3">
                    {b.pdfUrl ? (
                      <span className="inline-flex rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                        PDF مباشر + قراءة
                      </span>
                    ) : (
                      <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                        رابط مصدر
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(b)}
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        <Edit3 className="h-3 w-3" />
                        <span>تعديل</span>
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => void handleDelete(b)}
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {visibleCount < filtered.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 25)}
            className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-800 shadow-xs hover:bg-slate-50"
          >
            عرض المزيد ({filtered.length - visibleCount} كتاب متبقٍ)
          </button>
        </div>
      )}

      {/* Book Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editing.isCustom ? 'إضافة كتاب جديد' : `تعديل: ${editing.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  المؤلف / العالم
                </label>
                <select
                  value={editing.scholarId}
                  disabled={!editing.isCustom}
                  onChange={(e) => {
                    const found = scholars.find((s) => s.id === e.target.value);
                    setEditing({
                      ...editing,
                      scholarId: e.target.value,
                      scholarName: found?.name ?? editing.scholarName,
                    });
                  }}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm disabled:bg-slate-50"
                >
                  {scholars.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  عنوان الكتاب
                </label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  التصنيف
                </label>
                <input
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({ ...editing, category: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  اسم المنصة المصدرية
                </label>
                <input
                  value={editing.platformName}
                  onChange={(e) =>
                    setEditing({ ...editing, platformName: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  رابط صفحة الكتاب في المصدر
                </label>
                <input
                  dir="ltr"
                  value={editing.platformUrl}
                  onChange={(e) =>
                    setEditing({ ...editing, platformUrl: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  رابط تحميل PDF المباشر (اختياري)
                </label>
                <input
                  dir="ltr"
                  value={editing.pdfUrl}
                  onChange={(e) => setEditing({ ...editing, pdfUrl: e.target.value })}
                  placeholder="https://archive.org/download/.../book.pdf"
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  رابط القراءة المدمجة داخل الموقع (اختياري)
                </label>
                <input
                  dir="ltr"
                  value={editing.readUrl}
                  onChange={(e) => setEditing({ ...editing, readUrl: e.target.value })}
                  placeholder="https://archive.org/embed/..."
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  وصف مختصر للكتاب
                </label>
                <textarea
                  rows={2}
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="min-h-[40px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-[40px] rounded-xl bg-[#D4A338] px-5 text-xs font-bold text-[#0A2423] hover:bg-[#C2922B] disabled:opacity-60"
              >
                {saving ? 'جارٍ الحفظ...' : 'حفظ الكتاب'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 4. Hawza Courses CRUD Manager
// =========================================================================

interface HawzaManagerProps {
  courses: HawzaCourse[];
  customIds: Set<string>;
  actor: AdminActor;
  onChanged: (message: string) => Promise<void>;
}

export const HawzaManager: React.FC<HawzaManagerProps> = ({
  courses,
  customIds,
  actor,
  onChanged,
}) => {
  const [queryText, setQueryText] = useState('');
  const [stageFilter, setStageFilter] = useState<HawzaStage>('الكل');
  const [editing, setEditing] = useState<CmsHawzaOverride | null>(null);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return courses.filter((c) => {
      const okStage = stageFilter === 'الكل' || c.stage === stageFilter;
      const okQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q);
      return okStage && okQ;
    });
  }, [courses, queryText, stageFilter]);

  const openNew = () => {
    setEditing({
      id: createGeneratedId('hawza'),
      stage: 'المقدمات',
      subject: 'الفقه',
      title: '',
      author: '',
      shortDesc: '',
      pdfUrl: '',
      archiveEmbedUrl: '',
      eshiaUrl: 'https://lib.eshia.ir',
      pdfVolumes: [],
      deleted: false,
      isCustom: true,
    });
  };

  const openEdit = (c: HawzaCourse) => {
    setEditing({
      id: c.id,
      stage: c.stage,
      subject: c.subject,
      title: c.title,
      author: c.author,
      shortDesc: c.shortDesc,
      pdfUrl: c.pdfUrl,
      archiveEmbedUrl: c.archiveEmbedUrl,
      eshiaUrl: c.eshiaUrl,
      pdfVolumes: c.pdfVolumes,
      deleted: false,
      isCustom: customIds.has(c.id),
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    setSaving(true);
    try {
      await upsertCmsHawza(editing, actor);
      setEditing(null);
      await onChanged('تم حفظ المقرر الحوزوي وتحديث الموقع.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (c: HawzaCourse) => {
    setSaving(true);
    try {
      await deleteCmsHawza(c, customIds.has(c.id), actor);
      await onChanged(`تم حذف المقرر "${c.title}".`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              إدارة دروس الحوزة العلمية ({courses.length})
            </h2>
            <p className="text-xs text-slate-500">
              تعديل المقررات الحوزوية والكتب المنهجية وروابط التحميل عبر المراحل الأربع.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#D4A338] px-4 py-2 text-xs font-bold text-[#0A2423] shadow-xs hover:bg-[#C2922B]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة مقرر حوزوي</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="ابحث باسم الكتاب الحوزوي أو المؤلف أو العلم..."
            className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-slate-50 pr-9 pl-3 text-xs focus:border-[#0A3634] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {HAWZA_STAGES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStageFilter(st)}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                stageFilter === st
                  ? 'bg-[#0A3634] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <div>
              <p className="text-[11px] font-semibold text-slate-500">
                {c.stage} · {c.subject}
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900">{c.title}</h3>
              <p className="mt-0.5 text-xs font-medium text-[#0A3634]">{c.author}</p>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                {c.shortDesc}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                {c.teachers.length} سلسلة أساتذة
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(c)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleDelete(c)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>حذف</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editing.isCustom ? 'إضافة مقرر حوزوي جديد' : `تعديل: ${editing.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  المرحلة الدراسية
                </label>
                <select
                  value={editing.stage}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      stage: e.target.value as Exclude<HawzaStage, 'الكل'>,
                    })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                >
                  {HAWZA_STAGES.filter((s) => s !== 'الكل').map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  العلم / المادة
                </label>
                <input
                  required
                  value={editing.subject}
                  onChange={(e) => setEditing({ ...editing, subject: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  عنوان المقرر / الكتاب
                </label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  المؤلف
                </label>
                <input
                  value={editing.author}
                  onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  رابط تحميل الكتاب PDF
                </label>
                <input
                  dir="ltr"
                  value={editing.pdfUrl}
                  onChange={(e) => setEditing({ ...editing, pdfUrl: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  رابط العارض المصور (Embed URL)
                </label>
                <input
                  dir="ltr"
                  value={editing.archiveEmbedUrl}
                  onChange={(e) =>
                    setEditing({ ...editing, archiveEmbedUrl: e.target.value })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  رابط مكتبة الفقاهة (eshia)
                </label>
                <input
                  dir="ltr"
                  value={editing.eshiaUrl}
                  onChange={(e) => setEditing({ ...editing, eshiaUrl: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  وصف مختصر للمقرر
                </label>
                <textarea
                  rows={3}
                  value={editing.shortDesc}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDesc: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="min-h-[40px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-[40px] rounded-xl bg-[#D4A338] px-5 text-xs font-bold text-[#0A2423] hover:bg-[#C2922B] disabled:opacity-60"
              >
                {saving ? 'جارٍ الحفظ...' : 'حفظ المقرر'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
