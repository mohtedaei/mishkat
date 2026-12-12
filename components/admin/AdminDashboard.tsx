'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  Feather,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  LayoutDashboard,
  Library,
  List,
  LogOut,
  Menu,
  MessageSquare,
  Palette,
  RefreshCw,
  ShieldCheck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  auth,
  consumeGoogleRedirectResult,
  logOut,
  signInWithGoogle,
  signInWithGoogleRedirect,
} from '@/lib/firebase';
import {
  loadAdminPrivateData,
  loadPublicCmsOverlay,
  mergeCmsOverlay,
  purgeSiteCache,
  recordAdminAudit,
  saveSiteSettings,
  subscribeAdminAuditLogs,
  subscribeAdminInquiries,
  verifyIsAdminUser,
  type AdminActor,
} from '@/lib/cms-store';
import type {
  AdminUserItem,
  AuditAction,
  CmsAuditLogItem,
  CmsInquiryItem,
  CmsScholarLectureCompact,
  CmsSiteSettings,
  PublicCmsOverlay,
} from '@/lib/cms-types';
import { AdminLoginScreen } from './AdminLoginScreen';
import { AdminMenusAppearance } from './AdminMenusAppearance';
import {
  BooksManager,
  HawzaManager,
  PlatformsManager,
  ScholarsManager,
} from './AdminCatalogManagers';
import {
  AuditLogViewer,
  formatRelativeArabicTime,
  InquiriesManager,
  MediaManager,
} from './AdminOperationsManagers';

type AdminTab =
  | 'overview'
  | 'menus'
  | 'appearance'
  | 'platforms'
  | 'scholars'
  | 'books'
  | 'hawza'
  | 'media'
  | 'inquiries'
  | 'audit';

const EMPTY_OVERLAY: PublicCmsOverlay = {
  settings: null,
  platforms: {},
  scholars: {},
  books: {},
  hawza: {},
  media: [],
};

const AUDIT_BADGE: Record<AuditAction, { label: string; badgeClass: string }> = {
  create: { label: 'إضافة', badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  update: { label: 'تعديل', badgeClass: 'bg-blue-50 text-blue-800 border-blue-200' },
  delete: { label: 'حذف', badgeClass: 'bg-rose-50 text-rose-800 border-rose-200' },
  cache_purge: {
    label: 'تفريغ الكاش',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  login: { label: 'دخول', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200' },
};

export const AdminDashboard: React.FC = () => {
  const [authLoading, setAuthLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [unauthorizedDomainHost, setUnauthorizedDomainHost] = useState<string | null>(null);
  const [showRedirectFallback, setShowRedirectFallback] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [overlay, setOverlay] = useState<PublicCmsOverlay>(EMPTY_OVERLAY);
  const [inquiries, setInquiries] = useState<CmsInquiryItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<CmsAuditLogItem[]>([]);
  const [admins, setAdmins] = useState<AdminUserItem[]>([]);
  const [visitorCount, setVisitorCount] = useState(0);

  const [dataLoading, setDataLoading] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [purgingCache, setPurgingCache] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loginLoggedUidRef = useRef<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  }, []);

  const refreshAllData = useCallback(async () => {
    setDataLoading(true);
    try {
      const [pubResult, privResult] = await Promise.allSettled([
        loadPublicCmsOverlay(),
        loadAdminPrivateData(),
      ]);
      if (pubResult.status === 'fulfilled') {
        setOverlay(pubResult.value);
      }
      if (privResult.status === 'fulfilled') {
        setInquiries(privResult.value.inquiries);
        setAuditLogs(privResult.value.auditLogs);
        setAdmins(privResult.value.admins);
        setVisitorCount(privResult.value.visitorCount);
      } else {
        showToast('تعذر تحميل بعض بيانات الرسائل أو السجل الرقابي؛ يرجى التحديث.');
      }
    } finally {
      setDataLoading(false);
    }
  }, [showToast]);

  const mapAuthErrorToArabic = useCallback((err: unknown) => {
    const code =
      err && typeof err === 'object' && 'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : '';
    const msg = err instanceof Error ? err.message : '';
    const combined = `${code} ${msg}`.toLowerCase();

    if (combined.includes('unauthorized-domain')) {
      const host =
        typeof window !== 'undefined' ? window.location.hostname : 'هذا النطاق';
      setUnauthorizedDomainHost(host);
      setShowRedirectFallback(false);
      setAuthError(
        `النطاق الحالي (${host}) غير مضاف بعد إلى قائمة النطاقات المصرح بها في Firebase Authentication.`
      );
      return;
    }

    setUnauthorizedDomainHost(null);

    if (combined.includes('popup-blocked')) {
      setShowRedirectFallback(true);
      setAuthError(
        'حظر المتصفح نافذة تسجيل الدخول المنبثقة. يمكنك السماح بالنوافذ المنبثقة أو استخدام زر إعادة التوجيه بالأسفل.'
      );
      return;
    }

    if (combined.includes('popup-closed-by-user') || combined.includes('cancelled-popup-request')) {
      setAuthError('تم إغلاق نافذة تسجيل الدخول قبل إتمام المصادقة.');
      return;
    }

    if (combined.includes('operation-not-allowed')) {
      setAuthError('تسجيل الدخول بحساب Google غير مفعّل حالياً في إعدادات Firebase Authentication.');
      return;
    }

    if (combined.includes('network-request-failed')) {
      setAuthError('تعذر الاتصال بخدمة المصادقة. تحقق من اتصال الإنترنت ثم أعد المحاولة.');
      return;
    }

    setShowRedirectFallback(true);
    setAuthError(
      code
        ? `تعذر إتمام تسجيل الدخول (${code}). يرجى المحاولة مرة أخرى.`
        : 'تعذر إتمام تسجيل الدخول. يرجى المحاولة مرة أخرى.'
    );
  }, []);

  useEffect(() => {
    void consumeGoogleRedirectResult().catch((err) => {
      mapAuthErrorToArabic(err);
    });

    const unsub = onAuthStateChanged(auth, (user) => {
      void (async () => {
        if (!user) {
          setAuthUser(null);
          setIsAdmin(false);
          setIsUnauthorized(false);
          setAuthLoading(false);
          return;
        }
        const ok = await verifyIsAdminUser(user);
        if (!ok) {
          setAuthUser(null);
          setIsAdmin(false);
          setIsUnauthorized(true);
          setAuthLoading(false);
          return;
        }

        setAuthUser(user);
        setIsAdmin(true);
        setIsUnauthorized(false);
        setAuthError(null);
        setUnauthorizedDomainHost(null);
        setShowRedirectFallback(false);
        setAuthLoading(false);

        if (loginLoggedUidRef.current !== user.uid) {
          loginLoggedUidRef.current = user.uid;
          try {
            await recordAdminAudit(
              { uid: user.uid, email: user.email ?? '' },
              'login',
              'جلسة المشرف',
              user.uid,
              'دخول إداري موثق',
              'تسجيل دخول إداري موثق إلى لوحة التحكم'
            );
          } catch {
            // Best effort audit log on login
          }
        }
        await refreshAllData();
      })();
    });
    return () => {
      unsub();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [mapAuthErrorToArabic, refreshAllData]);

  useEffect(() => {
    if (!authUser || !isAdmin) return;
    const unsubInquiries = subscribeAdminInquiries(
      (liveInquiries) => {
        setInquiries(liveInquiries);
      },
      () => {
        showToast('تعذر المزامنة الفورية لقائمة الرسائل والاستفسارات.');
      }
    );
    const unsubAudit = subscribeAdminAuditLogs((liveLogs) => {
      setAuditLogs(liveLogs);
    });
    return () => {
      unsubInquiries();
      unsubAudit();
    };
  }, [authUser, isAdmin, showToast]);

  const handleGoogleLogin = async () => {
    setSigningIn(true);
    setAuthError(null);
    setUnauthorizedDomainHost(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      mapAuthErrorToArabic(err);
    } finally {
      setSigningIn(false);
    }
  };

  const handleGoogleRedirectLogin = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithGoogleRedirect();
    } catch (err) {
      mapAuthErrorToArabic(err);
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    loginLoggedUidRef.current = null;
    setIsUnauthorized(false);
    await logOut();
  };

  const merged = useMemo(() => mergeCmsOverlay(overlay), [overlay]);

  const customPlatformIds = useMemo(
    () =>
      new Set(
        Object.values(overlay.platforms)
          .filter((p) => p.isCustom)
          .map((p) => p.id)
      ),
    [overlay.platforms]
  );

  const customScholarIds = useMemo(
    () =>
      new Set(
        Object.values(overlay.scholars)
          .filter((s) => s.isCustom)
          .map((s) => s.id)
      ),
    [overlay.scholars]
  );

  const customHawzaIds = useMemo(
    () =>
      new Set(
        Object.values(overlay.hawza)
          .filter((h) => h.isCustom)
          .map((h) => h.id)
      ),
    [overlay.hawza]
  );

  const customLecturesMap = useMemo(() => {
    const map: Record<string, CmsScholarLectureCompact[]> = {};
    for (const [id, s] of Object.entries(overlay.scholars)) {
      if (s.customLectures.length > 0) {
        map[id] = s.customLectures;
      }
    }
    return map;
  }, [overlay.scholars]);

  const actor: AdminActor | null = authUser
    ? { uid: authUser.uid, email: authUser.email ?? 'admin@mishkat.site' }
    : null;

  if (authLoading || !isAdmin || !actor) {
    return (
      <AdminLoginScreen
        loading={authLoading}
        signingIn={signingIn}
        isUnauthorized={isUnauthorized}
        errorMessage={authError}
        unauthorizedDomainHost={unauthorizedDomainHost}
        showRedirectFallback={showRedirectFallback}
        onGoogleLogin={() => void handleGoogleLogin()}
        onGoogleRedirectLogin={() => void handleGoogleRedirectLogin()}
        onSignOut={() => void handleSignOut()}
      />
    );
  }

  const handleSaveSettings = async (next: CmsSiteSettings, auditLabel: string) => {
    setSavingSettings(true);
    try {
      await saveSiteSettings(next, actor, auditLabel);
      await refreshAllData();
      showToast('تم حفظ الإعدادات ونشر التعديل على الواجهة الأمامية فوراً.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handlePurgeCache = async () => {
    setPurgingCache(true);
    try {
      const next = await purgeSiteCache(actor);
      await refreshAllData();
      showToast(`تم تفريغ الكاش وتحديث بيانات الموقع (الإصدار ${next.cacheVersion}).`);
    } finally {
      setPurgingCache(false);
    }
  };

  const handleCatalogChanged = async (message: string) => {
    await refreshAllData();
    showToast(message);
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  const kpiCards = [
    {
      label: 'منصات الكتب',
      value: merged.platforms.length,
      actionLabel: 'إدارة المنصات ←',
      tab: 'platforms' as AdminTab,
      icon: Library,
      accent: 'text-[#0A3634]',
    },
    {
      label: 'العلماء والمحاضرون',
      value: merged.scholars.length,
      actionLabel: 'إدارة العلماء ←',
      tab: 'scholars' as AdminTab,
      icon: Users,
      accent: 'text-[#0A3634]',
    },
    {
      label: 'الكتب والمؤلفات',
      value: merged.booksCatalog.length,
      actionLabel: 'إدارة الكتب ←',
      tab: 'books' as AdminTab,
      icon: BookOpen,
      accent: 'text-[#0A3634]',
    },
    {
      label: 'دروس الحوزة',
      value: merged.hawzaCourses.length,
      actionLabel: 'إدارة الدروس ←',
      tab: 'hawza' as AdminTab,
      icon: GraduationCap,
      accent: 'text-[#0A3634]',
    },
    {
      label: 'استفسارات جديدة',
      value: newInquiriesCount,
      actionLabel: 'معالجة الرسائل ←',
      tab: 'inquiries' as AdminTab,
      icon: MessageSquare,
      accent: 'text-[#D4A338]',
    },
    {
      label: 'زيارات الموقع',
      value: visitorCount,
      actionLabel: 'إدارة المظهر ←',
      tab: 'appearance' as AdminTab,
      icon: Eye,
      accent: 'text-blue-600',
    },
  ];

  const renderSidebarButton = (
    tab: AdminTab,
    label: string,
    IconComponent: React.ComponentType<{ className?: string }>,
    badgeCount?: number
  ) => {
    const active = activeTab === tab;
    return (
      <button
        key={tab}
        type="button"
        onClick={() => selectTab(tab)}
        className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-right text-xs font-bold transition-colors ${
          active
            ? 'bg-[#D4A338] text-[#0A2423] shadow-xs'
            : 'text-emerald-100/85 hover:bg-white/10 hover:text-white'
        }`}
      >
        <span className="flex items-center gap-2.5">
          <IconComponent
            className={`h-4 w-4 shrink-0 ${active ? 'text-[#0A2423]' : 'text-emerald-200/80'}`}
          />
          <span>{label}</span>
        </span>
        {typeof badgeCount === 'number' && badgeCount > 0 && (
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums ${
              active
                ? 'bg-[#0A3634] text-white'
                : 'bg-[#D4A338] text-[#0A2423]'
            }`}
          >
            {badgeCount}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Right Navigation Sidebar (#0A3634) */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-64 shrink-0 flex-col bg-[#0A3634] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4A338] text-[#0A2423]">
              <Feather className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-white">لوحة الإدارة الذكية</p>
              <p className="truncate text-[11px] font-medium text-emerald-200/75">
                {merged.settings.siteName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-emerald-100 hover:bg-white/10 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          <div>{renderSidebarButton('overview', 'الرئيسية والإحصائيات', LayoutDashboard)}</div>

          <div>
            <p className="mb-2 px-2 text-[11px] font-semibold text-emerald-200/60">
              إدارة القوائم والمظهر
            </p>
            <div className="space-y-1">
              {renderSidebarButton('menus', 'القوائم والنصوص الرئيسية', List)}
              {renderSidebarButton('appearance', 'المظهر والعناصر المميزة', Palette)}
            </div>
          </div>

          <div>
            <p className="mb-2 px-2 text-[11px] font-semibold text-emerald-200/60">
              إدارة المحتوى
            </p>
            <div className="space-y-1">
              {renderSidebarButton('platforms', 'منصات الكتب الرقمية', Library)}
              {renderSidebarButton('scholars', 'العلماء والمحاضرون', Users)}
              {renderSidebarButton('books', 'الكتب والمؤلفات', BookOpen)}
              {renderSidebarButton('hawza', 'دروس الحوزة العلمية', GraduationCap)}
              {renderSidebarButton('media', 'مكتبة الصور والوسائط', ImageIcon)}
            </div>
          </div>

          <div>
            <p className="mb-2 px-2 text-[11px] font-semibold text-emerald-200/60">
              التواصل والرقابة
            </p>
            <div className="space-y-1">
              {renderSidebarButton(
                'inquiries',
                'الرسائل والاستفسارات',
                MessageSquare,
                newInquiriesCount
              )}
              {renderSidebarButton('audit', 'سجل النشاطات (Audit Log)', ShieldCheck)}
            </div>
          </div>
        </nav>

        {/* Admin Identity Footer */}
        <div className="border-t border-white/10 p-3.5">
          <div className="rounded-xl bg-white/5 px-3 py-2.5">
            <p className="text-[10px] font-semibold text-emerald-200/70">
              الجلسة الإدارية ({admins.length > 0 ? `${admins.length} مشرف` : 'حساب معتمد'})
            </p>
            <p className="mt-0.5 truncate text-xs font-semibold text-white">
              المشرف العام (البريد مخفي)
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="mt-2.5 flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 text-xs font-semibold text-emerald-100 transition-colors hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-1.5 text-xs font-bold text-[#0A3634] transition-colors hover:bg-emerald-100"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>معاينة الموقع الرئيسي</span>
            </a>

            <div className="hidden items-center gap-2 text-xs font-bold text-slate-700 sm:flex">
              <GraduationCap className="h-4 w-4 text-[#D4A338]" />
              <span>بوابة {merged.settings.siteName}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={dataLoading}
              onClick={() => void refreshAllData()}
              title="تحديث بيانات اللوحة"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${dataLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">تحديث</span>
            </button>

            <button
              type="button"
              disabled={purgingCache}
              onClick={() => void handlePurgeCache()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#D4A338] bg-amber-50/60 px-4 py-1.5 text-xs font-bold text-[#8A6412] transition-colors hover:bg-amber-100/70 disabled:opacity-60"
            >
              <Zap className="h-3.5 w-3.5 text-[#D4A338]" />
              <span>{purgingCache ? 'جارٍ التفريغ...' : 'تفريغ الكاش'}</span>
            </button>
          </div>
        </header>

        {/* Feedback Toast */}
        {toastMessage && (
          <div className="mx-4 mt-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900 sm:mx-6">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
              <span>{toastMessage}</span>
            </span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="rounded-md p-1 text-emerald-700 hover:bg-emerald-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Active View Body */}
        <main className="flex-1 p-4 sm:p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top Deep Emerald Welcome Banner (#0A3634) */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0A3634] px-6 py-6 text-white shadow-sm md:flex-row md:items-center">
                <div>
                  <p className="text-xs font-semibold text-[#D4A338]">
                    أهلاً بك في لوحة الإدارة
                  </p>
                  <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
                    إدارة منصة {merged.settings.siteName}
                  </h1>
                  <p className="mt-1.5 text-xs text-emerald-100/80">
                    منظومة إدارة المحتوى والعلماء والكتب ودروس الحوزة — نظام التحديث التلقائي مفعّل ونشط (إصدار الكاش{' '}
                    <span className="tabular-nums font-bold text-[#D4A338]">
                      #{merged.settings.cacheVersion}
                    </span>
                    ).
                  </p>
                </div>
                <button
                  type="button"
                  disabled={purgingCache}
                  onClick={() => void handlePurgeCache()}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D4A338] px-5 py-2.5 text-xs font-extrabold text-[#0A2423] shadow-xs transition-colors hover:bg-[#C2922B] disabled:opacity-60"
                >
                  <Zap className="h-4 w-4" />
                  <span>
                    {purgingCache
                      ? 'جارٍ تحديث الموقع...'
                      : 'تفريغ الكاش وتحديث الموقع'}
                  </span>
                </button>
              </div>

              {/* 6 Real-Data KPI Stat Cards */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
                {kpiCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-600">
                          {card.label}
                        </span>
                        <Icon className={`h-4 w-4 shrink-0 ${card.accent}`} />
                      </div>
                      <p
                        className={`mt-3 text-center text-3xl font-extrabold tabular-nums ${
                          card.label === 'استفسارات جديدة'
                            ? 'text-[#D4A338]'
                            : card.label === 'زيارات الموقع'
                              ? 'text-blue-600'
                              : 'text-slate-900'
                        }`}
                      >
                        {card.value}
                      </p>
                      <button
                        type="button"
                        onClick={() => selectTab(card.tab)}
                        className={`mt-3 text-center text-[11px] font-bold hover:underline ${
                          card.label === 'استفسارات جديدة'
                            ? 'text-[#B5821C]'
                            : 'text-slate-500 hover:text-[#0A3634]'
                        }`}
                      >
                        {card.actionLabel}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Bottom 2-Column Activity Panels */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Panel 1: Latest Visitor Inquiries */}
                <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-[#D4A338]" />
                      <h2 className="text-sm font-extrabold text-slate-900">
                        أحدث الاستفسارات الواردة
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectTab('inquiries')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0A3634] hover:underline"
                    >
                      <span>عرض الكل</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center py-12 text-center text-xs font-medium text-slate-500">
                      لا توجد استفسارات جديدة بانتظار الرد.
                    </div>
                  ) : (
                    <div className="mt-3 divide-y divide-slate-100">
                      {inquiries.slice(0, 5).map((inq) => (
                        <button
                          key={inq.id}
                          type="button"
                          onClick={() => selectTab('inquiries')}
                          className="flex w-full items-center justify-between gap-3 py-3 text-right transition-colors hover:bg-slate-50/80"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-slate-900">
                              {inq.subject}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-slate-500">
                              {inq.senderName} · {inq.category}
                            </p>
                          </div>
                          <div className="shrink-0 text-left">
                            <span
                              className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${
                                inq.status === 'new'
                                  ? 'bg-amber-50 text-amber-800'
                                  : inq.status === 'replied'
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : 'bg-blue-50 text-blue-800'
                              }`}
                            >
                              {inq.status === 'new'
                                ? 'جديدة'
                                : inq.status === 'replied'
                                  ? 'تم الرد'
                                  : 'تمت المراجعة'}
                            </span>
                            <p className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                              {formatRelativeArabicTime(inq.createdAtMs)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </section>

                {/* Panel 2: Audit Log */}
                <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-[#0A3634]" />
                      <h2 className="text-sm font-extrabold text-slate-900">
                        سجل النشاطات والعمليات الرقابية (Audit Log)
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectTab('audit')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0A3634] hover:underline"
                    >
                      <span>عرض السجل</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {auditLogs.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center py-12 text-center text-xs font-medium text-slate-500">
                      لا توجد عمليات مسجلة بعد.
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2.5">
                      {auditLogs.slice(0, 6).map((log) => {
                        const meta = AUDIT_BADGE[log.action] ?? AUDIT_BADGE.update;
                        return (
                          <div
                            key={log.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                                >
                                  {meta.label}
                                </span>
                                <span className="truncate text-xs font-bold text-slate-900">
                                  {log.targetTitle}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-[11px] text-slate-500">
                                {log.section} · {log.details}
                              </p>
                            </div>
                            <span className="shrink-0 text-[11px] font-medium text-slate-400 tabular-nums">
                              {formatRelativeArabicTime(log.createdAtMs)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>
            </div>
          )}

          {(activeTab === 'menus' || activeTab === 'appearance') && (
            <AdminMenusAppearance
              key={`${activeTab}-${merged.settings.dataVersion}-${merged.settings.cacheVersion}`}
              mode={activeTab}
              settings={merged.settings}
              scholars={merged.scholars}
              hawzaCourses={merged.hawzaCourses}
              mediaLibrary={merged.mediaLibrary}
              saving={savingSettings}
              onSave={handleSaveSettings}
            />
          )}

          {activeTab === 'platforms' && (
            <PlatformsManager
              platforms={merged.platforms}
              customIds={customPlatformIds}
              actor={actor}
              onChanged={handleCatalogChanged}
            />
          )}

          {activeTab === 'scholars' && (
            <ScholarsManager
              scholars={merged.scholars}
              customIds={customScholarIds}
              customLecturesMap={customLecturesMap}
              actor={actor}
              onChanged={handleCatalogChanged}
            />
          )}

          {activeTab === 'books' && (
            <BooksManager
              books={merged.booksCatalog}
              scholars={merged.scholars}
              actor={actor}
              onChanged={handleCatalogChanged}
            />
          )}

          {activeTab === 'hawza' && (
            <HawzaManager
              courses={merged.hawzaCourses}
              customIds={customHawzaIds}
              actor={actor}
              onChanged={handleCatalogChanged}
            />
          )}

          {activeTab === 'media' && (
            <MediaManager
              mediaLibrary={merged.mediaLibrary}
              settings={merged.settings}
              actor={actor}
              onChanged={handleCatalogChanged}
            />
          )}

          {activeTab === 'inquiries' && (
            <InquiriesManager
              inquiries={inquiries}
              actor={actor}
              onRefresh={handleCatalogChanged}
            />
          )}

          {activeTab === 'audit' && <AuditLogViewer logs={auditLogs} />}
        </main>
      </div>
    </div>
  );
};
