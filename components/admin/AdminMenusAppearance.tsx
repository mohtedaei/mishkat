'use client';

import React, { useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Image as ImageIcon,
  LayoutTemplate,
  List,
  Palette,
  Save,
  Sparkles,
} from 'lucide-react';
import type { HawzaCourse } from '@/data/hawza';
import type { Scholar } from '@/data/scholars';
import type { CmsMediaItem, CmsSiteSettings } from '@/lib/cms-types';

interface AdminMenusAppearanceProps {
  mode: 'menus' | 'appearance';
  settings: CmsSiteSettings;
  scholars: Scholar[];
  hawzaCourses: HawzaCourse[];
  mediaLibrary: CmsMediaItem[];
  saving: boolean;
  onSave: (next: CmsSiteSettings, auditLabel: string) => Promise<void>;
}

export const AdminMenusAppearance: React.FC<AdminMenusAppearanceProps> = ({
  mode,
  settings,
  scholars,
  hawzaCourses,
  mediaLibrary,
  saving,
  onSave,
}) => {
  const [draft, setDraft] = useState<CmsSiteSettings>(settings);
  const [scholarPickerQuery, setScholarPickerQuery] = useState('');

  const handleToggleNav = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      navItems: prev.navItems.map((item) =>
        item.id === id ? { ...item, visible: !item.visible } : item
      ),
    }));
  };

  const handleNavLabelChange = (id: string, label: string) => {
    setDraft((prev) => ({
      ...prev,
      navItems: prev.navItems.map((item) =>
        item.id === id ? { ...item, label } : item
      ),
    }));
  };

  const toggleFeaturedScholar = (id: string) => {
    setDraft((prev) => {
      const exists = prev.featuredScholarIds.includes(id);
      if (exists) {
        return {
          ...prev,
          featuredScholarIds: prev.featuredScholarIds.filter((s) => s !== id),
        };
      }
      if (prev.featuredScholarIds.length >= 10) return prev;
      return {
        ...prev,
        featuredScholarIds: [...prev.featuredScholarIds, id],
      };
    });
  };

  const toggleFeaturedHawza = (id: string) => {
    setDraft((prev) => {
      const exists = prev.featuredHawzaIds.includes(id);
      if (exists) {
        return {
          ...prev,
          featuredHawzaIds: prev.featuredHawzaIds.filter((h) => h !== id),
        };
      }
      if (prev.featuredHawzaIds.length >= 8) return prev;
      return {
        ...prev,
        featuredHawzaIds: [...prev.featuredHawzaIds, id],
      };
    });
  };

  const scholarCandidates = scholarPickerQuery.trim()
    ? scholars
        .filter((s) =>
          s.name.toLowerCase().includes(scholarPickerQuery.trim().toLowerCase())
        )
        .slice(0, 12)
    : scholars.slice(0, 12);

  if (mode === 'menus') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
              <List className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                إدارة القوائم والنصوص الرئيسية
              </h2>
              <p className="text-xs text-slate-500">
                تحكم في مسميات القائمة العلوية، عنوان الواجهة الرئيسية، وبيانات التذييل — التعديل ينعكس فوراً في الموقع.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => void onSave(draft, 'تحديث القوائم والنصوص الرئيسية')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#D4A338] px-5 py-2 text-xs font-bold text-[#0A2423] shadow-xs transition-colors hover:bg-[#C2922B] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'جارٍ الحفظ...' : 'حفظ ونشر التعديلات'}</span>
          </button>
        </div>

        {/* Navigation Links Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900">
            عناصر القائمة العلوية (الأفقية)
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            يمكنك تعديل اسم كل رابط في الشريط العلوي أو إخفاؤه مؤقتاً من الظهور.
          </p>
          <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {draft.navItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 p-3.5"
              >
                <div className="flex min-w-[220px] flex-1 items-center gap-3">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    {item.id}
                  </span>
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => handleNavLabelChange(item.id, e.target.value)}
                    className="min-h-[38px] flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[#0A3634] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNav(item.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    item.visible
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  {item.visible ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>ظاهر في الموقع</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>مخفي</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Hero & Footer Copy */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2">
            <LayoutTemplate className="h-4 w-4 text-[#0A3634]" />
            <h3 className="text-sm font-bold text-slate-900">
              النصوص الرئيسية للواجهة والتذييل
            </h3>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                اسم الموقع
              </label>
              <input
                type="text"
                value={draft.siteName}
                onChange={(e) => setDraft({ ...draft, siteName: e.target.value })}
                className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#0A3634] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                البريد الإلكتروني للتواصل
              </label>
              <input
                type="email"
                dir="ltr"
                value={draft.contactEmail}
                onChange={(e) =>
                  setDraft({ ...draft, contactEmail: e.target.value })
                }
                className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#0A3634] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                الشريط التعريفي الصغير أعلى العنوان
              </label>
              <input
                type="text"
                value={draft.heroBadge}
                onChange={(e) => setDraft({ ...draft, heroBadge: e.target.value })}
                className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#0A3634] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                العنوان الرئيسي (Hero Headline)
              </label>
              <input
                type="text"
                value={draft.heroHeadline}
                onChange={(e) =>
                  setDraft({ ...draft, heroHeadline: e.target.value })
                }
                className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm font-semibold focus:border-[#0A3634] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                الوصف التمهيدي للواجهة
              </label>
              <textarea
                rows={3}
                value={draft.heroDescription}
                onChange={(e) =>
                  setDraft({ ...draft, heroDescription: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#0A3634] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                نبذة التذييل (Footer)
              </label>
              <input
                type="text"
                value={draft.footerSummary}
                onChange={(e) =>
                  setDraft({ ...draft, footerSummary: e.target.value })
                }
                className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#0A3634] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                الإهداء الثابت في أسفل الموقع
              </label>
              <input
                type="text"
                value={draft.footerDedication}
                onChange={(e) =>
                  setDraft({ ...draft, footerDedication: e.target.value })
                }
                className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#0A3634] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Appearance & Featured Slots Mode
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
            <Palette className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              إدارة المظهر والصور والعناصر المميزة
            </h2>
            <p className="text-xs text-slate-500">
              اختر صور الواجهة الرئيسية وبطاقات العلماء ودروس الحوزة المعروضة في الصفحة الأولى.
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={() => void onSave(draft, 'تحديث المظهر والصور المميزة')}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#D4A338] px-5 py-2 text-xs font-bold text-[#0A2423] shadow-xs transition-colors hover:bg-[#C2922B] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'جارٍ الحفظ...' : 'حفظ وتطبيق المظهر'}</span>
        </button>
      </div>

      {/* Banners & Default Mode */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-[#0A3634]" />
          <h3 className="text-sm font-bold text-slate-900">
            صور الواجهات والنمط الافتراضي
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              رابط صورة الواجهة الرئيسية (Hero)
            </label>
            <input
              type="text"
              dir="ltr"
              value={draft.heroImageUrl}
              onChange={(e) => setDraft({ ...draft, heroImageUrl: e.target.value })}
              className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#0A3634] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {mediaLibrary.slice(0, 4).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDraft({ ...draft, heroImageUrl: m.url })}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                >
                  {m.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              رابط غلاف قسم منصات الكتب
            </label>
            <input
              type="text"
              dir="ltr"
              value={draft.platformsBannerUrl}
              onChange={(e) =>
                setDraft({ ...draft, platformsBannerUrl: e.target.value })
              }
              className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#0A3634] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div>
            <p className="text-xs font-bold text-slate-900">
              تفعيل الوضع الليلي افتراضياً للزوار الجدد
            </p>
            <p className="text-[11px] text-slate-500">
              يطبّق تلقائياً إذا لم يختر الزائر وضعاً يدوياً في متصفحه.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setDraft({ ...draft, defaultDarkMode: !draft.defaultDarkMode })
            }
            className={`min-h-[36px] rounded-lg px-4 text-xs font-bold transition-colors ${
              draft.defaultDarkMode
                ? 'bg-[#0A3634] text-white'
                : 'border border-slate-300 bg-white text-slate-700'
            }`}
          >
            {draft.defaultDarkMode ? 'مفعّل (ليلي)' : 'معطّل (نهاري)'}
          </button>
        </div>
      </div>

      {/* Featured Scholars */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#D4A338]" />
            <h3 className="text-sm font-bold text-slate-900">
              العلماء المميزون في الصفحة الرئيسية ({draft.featuredScholarIds.length}/10)
            </h3>
          </div>
          <input
            type="search"
            value={scholarPickerQuery}
            onChange={(e) => setScholarPickerQuery(e.target.value)}
            placeholder="ابحث لاختيار عالم..."
            className="min-h-[36px] w-56 rounded-lg border border-slate-200 px-3 text-xs focus:border-[#0A3634] focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {draft.featuredScholarIds.map((id) => {
            const found = scholars.find((s) => s.id === id);
            if (!found) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleFeaturedScholar(id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A3634] px-3 py-1.5 text-xs font-semibold text-white"
              >
                <Check className="h-3.5 w-3.5 text-[#D4A338]" />
                <span>{found.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {scholarCandidates.map((s) => {
            const active = draft.featuredScholarIds.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleFeaturedScholar(s.id)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-right text-xs transition-colors ${
                  active
                    ? 'border-[#0A3634] bg-emerald-50 font-bold text-[#0A3634]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="truncate">{s.name}</span>
                <span className="shrink-0 text-[11px] text-slate-400">{s.region}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Hawza Courses */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900">
          المقررات الحوزوية المعروضة في الصفحة الرئيسية ({draft.featuredHawzaIds.length}/8)
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {hawzaCourses.slice(0, 15).map((course) => {
            const active = draft.featuredHawzaIds.includes(course.id);
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => toggleFeaturedHawza(course.id)}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-right text-xs transition-colors ${
                  active
                    ? 'border-[#0A3634] bg-emerald-50 font-bold text-[#0A3634]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="truncate">{course.title}</span>
                <span className="shrink-0 text-[11px] text-slate-400">
                  {course.stage}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
