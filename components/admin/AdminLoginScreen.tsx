'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Feather,
  Loader2,
  LogIn,
  LogOut,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

interface AdminLoginScreenProps {
  loading: boolean;
  signingIn: boolean;
  isUnauthorized: boolean;
  errorMessage: string | null;
  unauthorizedDomainHost: string | null;
  showRedirectFallback: boolean;
  onGoogleLogin: () => void;
  onGoogleRedirectLogin: () => void;
  onSignOut: () => void;
}

export const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({
  loading,
  signingIn,
  isUnauthorized,
  errorMessage,
  unauthorizedDomainHost,
  showRedirectFallback,
  onGoogleLogin,
  onGoogleRedirectLogin,
  onSignOut,
}) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F6F8] p-4 sm:p-6">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        {/* Emerald Brand Header */}
        <div className="bg-[#0A3634] px-6 py-7 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4A338] text-[#0A2423]">
              <Feather className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#D4A338]">
                لوحة الإدارة الذكية
              </p>
              <h1 className="text-xl font-bold tracking-tight">
                بوابة مشكاة المعرفة
              </h1>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-emerald-100/80">
            منظومة إدارة المحتوى والعلماء والكتب ودروس الحوزة — الدخول مقصور على حسابات الإدارة المصرح لها فقط.
          </p>
        </div>

        {/* Auth Body */}
        <div className="p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-[#0A3634]" />
              <p className="mt-3 text-sm font-medium text-slate-600">
                جارٍ التحقق من جلسة المشرف...
              </p>
            </div>
          ) : isUnauthorized ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">هذا الحساب غير مصرح له بالدخول</p>
                  <p className="mt-1">
                    الحساب المسجل حالياً لا يملك صلاحية المشرف. يرجى تسجيل الخروج والدخول بحساب الإدارة المعتمد.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onSignOut}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0A3634] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D4643]"
              >
                <LogOut className="h-4 w-4" />
                <span>تسجيل الخروج والمحاولة بحساب آخر</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0A3634]" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold text-slate-900">تسجيل الدخول الآمن</p>
                  <p className="mt-1">
                    سجّل الدخول باستخدام حساب Google المصرح له بالإدارة للوصول إلى كافة أدوات التعديل والنشر الفوري.
                  </p>
                </div>
              </div>

              {errorMessage && (
                <div className="space-y-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs leading-relaxed font-medium text-rose-800">
                  <p>{errorMessage}</p>
                  {unauthorizedDomainHost && (
                    <div className="rounded-lg border border-rose-200/80 bg-white/80 p-2.5 text-[11px] text-slate-700">
                      <p className="font-bold text-slate-900">
                        خطوة تفعيل الدومين في Firebase:
                      </p>
                      <p className="mt-1">
                        أضف الدومين{' '}
                        <span dir="ltr" className="font-bold text-slate-900">
                          {unauthorizedDomainHost}
                        </span>{' '}
                        إلى قائمة Authorized domains داخل إعدادات Authentication في مشروع Firebase.
                      </p>
                      <a
                        href="https://console.firebase.google.com/project/ai-studio-applet-webapp-4603e/authentication/settings"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-bold text-[#0A3634] hover:underline"
                      >
                        <span>فتح إعدادات النطاقات في Firebase</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={onGoogleLogin}
                disabled={signingIn}
                className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#D4A338] px-4 py-2.5 text-sm font-bold text-[#0A2423] shadow-xs transition-colors hover:bg-[#C2922B] disabled:opacity-60"
              >
                {signingIn ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                <span>
                  {signingIn
                    ? 'جارٍ فتح نافذة تسجيل الدخول...'
                    : 'تسجيل الدخول بحساب المشرف (Google)'}
                </span>
              </button>

              {showRedirectFallback && (
                <button
                  type="button"
                  onClick={onGoogleRedirectLogin}
                  disabled={signingIn}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0A3634] transition-colors hover:bg-slate-50 disabled:opacity-60"
                >
                  <span>تسجيل الدخول عبر إعادة التوجيه (بديل عند حظر النوافذ)</span>
                </button>
              )}
            </div>
          )}

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A3634] hover:underline"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>العودة إلى واجهة الموقع الرئيسي</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
