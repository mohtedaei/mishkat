'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Image as ImageIcon,
  Mail,
  MessageSquare,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AuditAction,
  CmsAuditLogItem,
  CmsInquiryItem,
  CmsMediaItem,
  CmsSiteSettings,
  InquiryStatus,
  MediaSlot,
} from '@/lib/cms-types';
import {
  createGeneratedId,
  deleteCmsInquiry,
  deleteCmsMedia,
  saveSiteSettings,
  updateInquiryStatus,
  upsertCmsMedia,
  type AdminActor,
} from '@/lib/cms-store';
import { sanitizeAssetUrl, sanitizeEmailAddress } from '@/lib/url-safety';
import { ResilientImage } from '@/components/ResilientImage';

export function formatRelativeArabicTime(ms: number): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return 'منذ لحظات';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `منذ ${diffMin} دقيقة`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `منذ ${diffHr} ساعة`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `منذ ${diffDay} يوم`;
  return new Date(ms).toLocaleDateString('ar-IQ');
}

// =========================================================================
// 1. Media Library Manager
// =========================================================================

interface MediaManagerProps {
  mediaLibrary: CmsMediaItem[];
  settings: CmsSiteSettings;
  actor: AdminActor;
  onChanged: (message: string) => Promise<void>;
}

const SLOT_LABELS: Record<MediaSlot, string> = {
  hero: 'الواجهة الرئيسية',
  platforms_banner: 'غلاف المنصات',
  platform_modal: 'نافذة تفاصيل المنصات',
  scholar_fallback: 'صورة بديلة للعلماء',
  gallery: 'المكتبة العامة',
};

export const MediaManager: React.FC<MediaManagerProps> = ({
  mediaLibrary,
  settings,
  actor,
  onChanged,
}) => {
  const [editing, setEditing] = useState<CmsMediaItem | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditing({
      id: createGeneratedId('media'),
      title: '',
      url: '',
      alt: '',
      slot: 'gallery',
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim() || !editing.url.trim()) return;
    setSaving(true);
    try {
      await upsertCmsMedia(editing, actor);
      if (editing.slot === 'hero') {
        await saveSiteSettings(
          { ...settings, heroImageUrl: editing.url },
          actor,
          `تعيين صورة الواجهة: ${editing.title}`
        );
      } else if (editing.slot === 'platforms_banner') {
        await saveSiteSettings(
          { ...settings, platformsBannerUrl: editing.url },
          actor,
          `تعيين غلاف المنصات: ${editing.title}`
        );
      }
      setEditing(null);
      await onChanged('تم حفظ الصورة في المكتبة وتحديث الموقع.');
    } finally {
      setSaving(false);
    }
  };

  const handleApplyToSlot = async (item: CmsMediaItem, target: 'hero' | 'platforms_banner') => {
    setSaving(true);
    try {
      const nextSettings: CmsSiteSettings =
        target === 'hero'
          ? { ...settings, heroImageUrl: item.url }
          : { ...settings, platformsBannerUrl: item.url };
      await saveSiteSettings(
        nextSettings,
        actor,
        `تطبيق الصورة "${item.title}" على ${
          target === 'hero' ? 'الواجهة الرئيسية' : 'غلاف المنصات'
        }`
      );
      await onChanged('تم تطبيق الصورة على الموقع الرئيسي بنجاح.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: CmsMediaItem) => {
    if (item.isBuiltIn) return;
    setSaving(true);
    try {
      await deleteCmsMedia(item, actor);
      await onChanged(`تم حذف الوسيط "${item.title}".`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
            <ImageIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              مكتبة الصور والوسائط ({mediaLibrary.length})
            </h2>
            <p className="text-xs text-slate-500">
              إدارة الصور التراثية وروابط البنرات المعروضة في الصفحة الرئيسية وصفحة المنصات.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#D4A338] px-4 py-2 text-xs font-bold text-[#0A2423] shadow-xs hover:bg-[#C2922B]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة صورة جديدة</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mediaLibrary.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
          >
            <div className="relative h-44 w-full bg-slate-100">
              <ResilientImage
                src={sanitizeAssetUrl(item.url)}
                alt={item.alt || item.title}
                fallbackTitle={item.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-3 top-3 rounded-lg bg-[#0A3634]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                {SLOT_LABELS[item.slot]}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p
                  dir="ltr"
                  className="mt-1 truncate text-[11px] text-slate-500"
                >
                  {item.url}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleApplyToSlot(item, 'hero')}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    تعيين للواجهة
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleApplyToSlot(item, 'platforms_banner')}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    غلاف المنصات
                  </button>
                </div>
                {!item.isBuiltIn && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleDelete(item)}
                      className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                إضافة / تعديل صورة في المكتبة
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  عنوان الصورة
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
                  رابط الصورة (URL أو مسار /images/...)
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
                  موضع الاستخدام
                </label>
                <select
                  value={editing.slot}
                  onChange={(e) =>
                    setEditing({ ...editing, slot: e.target.value as MediaSlot })
                  }
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                >
                  {(Object.keys(SLOT_LABELS) as MediaSlot[]).map((slot) => (
                    <option key={slot} value={slot}>
                      {SLOT_LABELS[slot]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  النص البديل (Alt)
                </label>
                <input
                  value={editing.alt}
                  onChange={(e) => setEditing({ ...editing, alt: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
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
                className="min-h-[40px] rounded-xl bg-[#D4A338] px-5 text-xs font-bold text-[#0A2423] hover:bg-[#C2922B]"
              >
                {saving ? 'جارٍ الحفظ...' : 'حفظ الصورة'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 2. Inquiries & Visitor Messages Manager
// =========================================================================

interface InquiriesManagerProps {
  inquiries: CmsInquiryItem[];
  actor: AdminActor;
  onRefresh: (message: string) => Promise<void>;
}

const STATUS_META: Record<
  InquiryStatus,
  { label: string; badgeClass: string }
> = {
  new: { label: 'جديدة بانتظار الرد', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  reviewed: { label: 'تمت المراجعة', badgeClass: 'bg-blue-50 text-blue-800 border-blue-200' },
  replied: { label: 'تم الرد', badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
};

export const InquiriesManager: React.FC<InquiriesManagerProps> = ({
  inquiries,
  actor,
  onRefresh,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [selected, setSelected] = useState<CmsInquiryItem | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [nextStatus, setNextStatus] = useState<InquiryStatus>('reviewed');
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (statusFilter === 'all') return inquiries;
    return inquiries.filter((i) => i.status === statusFilter);
  }, [inquiries, statusFilter]);

  const openItem = (item: CmsInquiryItem) => {
    setActionError(null);
    setSelected(item);
    setNoteInput(item.adminNote);
    setNextStatus(item.status === 'new' ? 'reviewed' : item.status);
  };

  const handleSaveStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setActionError(null);
    try {
      await updateInquiryStatus(selected, nextStatus, noteInput, actor);
      setSelected(null);
      await onRefresh('تم تحديث حالة الاستفسار وتسجيل الملاحظة الإدارية.');
    } catch {
      setActionError('تعذر حفظ التحديث حالياً؛ يرجى المحاولة مرة أخرى.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: CmsInquiryItem) => {
    setSaving(true);
    setActionError(null);
    try {
      await deleteCmsInquiry(item, actor);
      if (selected?.id === item.id) setSelected(null);
      await onRefresh('تم حذف الرسالة بنجاح.');
    } catch {
      setActionError('تعذر حذف الرسالة حالياً؛ يرجى المحاولة مرة أخرى.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              الرسائل والاستفسارات الواردة ({inquiries.length})
            </h2>
            <p className="text-xs text-slate-500">
              الرسائل المرسلة من زوار الموقع عبر نموذج التواصل والاقتراحات.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all' as const, label: 'الكل' },
            { id: 'new' as const, label: 'جديدة' },
            { id: 'reviewed' as const, label: 'تمت المراجعة' },
            { id: 'replied' as const, label: 'تم الرد' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setStatusFilter(opt.id)}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                statusFilter === opt.id
                  ? 'bg-[#0A3634] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {actionError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-800">
          {actionError}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
          <Mail className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-800">
            لا توجد استفسارات في هذا التصنيف حالياً
          </p>
          <p className="mt-1 text-xs text-slate-500">
            عند إرسال أي زائر لرسالة من نموذج التواصل في الموقع، ستظهر هنا فوراً.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const meta = STATUS_META[item.status] ?? STATUS_META.new;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      · {formatRelativeArabicTime(item.createdAtMs)}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900">
                    {item.subject}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                    {item.message}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    المرسل: <strong>{item.senderName}</strong> (
                    <span dir="ltr">{item.senderEmail}</span>)
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openItem(item)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0A3634] px-3.5 text-xs font-semibold text-white hover:bg-[#0D4643]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A338]" />
                    <span>معالجة ورد</span>
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleDelete(item)}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-3 text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveStatus}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                تفاصيل الرسالة ومعالجتها
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3.5">
                <p className="font-bold text-slate-900">{selected.subject}</p>
                <p className="mt-1 text-slate-500">
                  من: {selected.senderName} (<span dir="ltr">{selected.senderEmail}</span>)
                </p>
                <p className="mt-2.5 whitespace-pre-wrap leading-relaxed text-slate-700">
                  {selected.message}
                </p>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  حالة المتابعة
                </label>
                <select
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value as InquiryStatus)}
                  className="min-h-[40px] w-full rounded-xl border border-slate-200 px-3 text-sm"
                >
                  <option value="new">جديدة</option>
                  <option value="reviewed">تمت المراجعة</option>
                  <option value="replied">تم الرد</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  ملاحظة الإدارة / ملخص الرد
                </label>
                <textarea
                  rows={3}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="أضف ملاحظة داخلية أو ملخص الإجراء المتخذ..."
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
              {sanitizeEmailAddress(selected.senderEmail) ? (
                <a
                  href={`mailto:${sanitizeEmailAddress(selected.senderEmail)}?subject=${encodeURIComponent(`رد: ${selected.subject}`)}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-[#0A3634] hover:bg-slate-50"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>الرد عبر البريد</span>
                </a>
              ) : (
                <span className="text-[11px] text-slate-400">البريد غير صالح للرد</span>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="min-h-[38px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700"
                >
                  إغلاق
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[38px] rounded-xl bg-[#D4A338] px-5 text-xs font-bold text-[#0A2423] hover:bg-[#C2922B]"
                >
                  {saving ? 'جارٍ الحفظ...' : 'حفظ الحالة'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. Audit Log Viewer
// =========================================================================

const ACTION_LABELS: Record<
  AuditAction,
  { label: string; style: string }
> = {
  create: { label: 'إضافة', style: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  update: { label: 'تعديل', style: 'bg-blue-50 text-blue-800 border-blue-200' },
  delete: { label: 'حذف', style: 'bg-rose-50 text-rose-800 border-rose-200' },
  cache_purge: {
    label: 'تفريغ الكاش',
    style: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  login: { label: 'دخول إداري', style: 'bg-slate-100 text-slate-700 border-slate-200' },
};

export const AuditLogViewer: React.FC<{ logs: CmsAuditLogItem[] }> = ({ logs }) => {
  const [queryText, setQueryText] = useState('');
  const [actionFilter, setActionFilter] = useState<'all' | AuditAction>('all');

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return logs.filter((item) => {
      if (actionFilter !== 'all' && item.action !== actionFilter) return false;
      if (!q) return true;
      return (
        item.targetTitle.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.actorEmail.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q)
      );
    });
  }, [logs, queryText, actionFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0A3634]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              سجل النشاطات والعمليات الرقابية (Audit Log)
            </h2>
            <p className="text-xs text-slate-500">
              توثيق زمني غير قابل للتعديل لكل عمليات الإضافة، التعديل، الحذف، وتفريغ الكاش.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="ابحث في السجل بالعنصر، القسم، أو البريد..."
            className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-slate-50 pr-9 pl-3 text-xs focus:border-[#0A3634] focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value as 'all' | AuditAction)}
          className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700"
        >
          <option value="all">كل العمليات</option>
          <option value="create">إضافة</option>
          <option value="update">تعديل</option>
          <option value="delete">حذف</option>
          <option value="cache_purge">تفريغ الكاش</option>
          <option value="login">تسجيل دخول</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
          <Clock className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-800">
            لا توجد سجلات مطابقة للفلتر المحدد
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
          <div className="divide-y divide-slate-100">
            {filtered.map((log) => {
              const meta = ACTION_LABELS[log.action] ?? ACTION_LABELS.update;
              return (
                <div
                  key={log.id}
                  className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.style}`}
                      >
                        {meta.label}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {log.targetTitle}
                      </span>
                      <span className="text-[11px] font-semibold text-[#0A3634]">
                        · {log.section}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{log.details}</p>
                  </div>
                  <div className="shrink-0 text-left sm:text-left">
                    <p className="text-[11px] font-semibold text-slate-700">
                      مشرف النظام
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                      {formatRelativeArabicTime(log.createdAtMs)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
