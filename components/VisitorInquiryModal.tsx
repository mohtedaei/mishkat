'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Mail, Send, X } from 'lucide-react';
import type { InquiryCategory } from '@/lib/cms-types';
import { submitVisitorInquiry } from '@/lib/cms-store';
import { sanitizeEmailAddress } from '@/lib/url-safety';

interface VisitorInquiryModalProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORIES: InquiryCategory[] = [
  'استفسار عام',
  'اقتراح كتاب أو عالم',
  'تصحيح معلومة',
  'دعم فني',
];

export const VisitorInquiryModal: React.FC<VisitorInquiryModalProps> = ({
  open,
  onClose,
}) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [category, setCategory] = useState<InquiryCategory>('اقتراح كتاب أو عالم');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleClose = useCallback(() => {
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Silent honeypot rejection for automated spam bots
    if (companyWebsite.trim().length > 0) {
      setSubmitted(true);
      setCompanyWebsite('');
      return;
    }

    try {
      const lastSent = Number(window.sessionStorage.getItem('mishkat_inq_last_ts') || '0');
      if (lastSent && Date.now() - lastSent < 10_000) {
        setErrorMsg('يرجى الانتظار ١٠ ثوانٍ قبل إرسال رسالة جديدة.');
        return;
      }
    } catch {
      // ignore storage errors
    }

    if (senderName.trim().length < 2) {
      setErrorMsg('يرجى كتابة الاسم الكامل (حرفان على الأقل).');
      return;
    }
    const cleanEmail = sanitizeEmailAddress(senderEmail);
    if (!cleanEmail) {
      setErrorMsg('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    if (subject.trim().length < 2) {
      setErrorMsg('يرجى إدخال عنوان الموضوع (حرفان على الأقل).');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('يرجى كتابة نص الرسالة (٥ أحرف على الأقل).');
      return;
    }

    setSubmitting(true);
    try {
      await submitVisitorInquiry({
        senderName,
        senderEmail: cleanEmail,
        category,
        subject,
        message,
      });
      try {
        window.sessionStorage.setItem('mishkat_inq_last_ts', String(Date.now()));
      } catch {
        // ignore storage errors
      }
      setSubmitted(true);
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg('تعذر إرسال الرسالة حالياً؛ يرجى التحقق من الاتصال بالإنترنت والمحاولة مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="visitor-inquiry-title"
      onClick={handleClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-stone-200 bg-[#F8F6F1] p-6 shadow-2xl dark:border-stone-800 dark:bg-stone-950 md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-4 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-white dark:bg-emerald-700">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <h3
                id="visitor-inquiry-title"
                className="font-display text-xl font-bold text-stone-900 dark:text-stone-50"
              >
                التواصل والاقتراحات
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                ترسل رسالتك مباشرة إلى قائمة الرسائل والاستفسارات في لوحة التحكم
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="إغلاق نافذة التواصل"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700 dark:text-emerald-400" />
            <h4 className="mt-3 font-display text-xl font-bold text-stone-900 dark:text-stone-50">
              تم إرسال رسالتك إلى لوحة التحكم بنجاح
            </h4>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
              شكراً لتواصلك مع فريق مشكاة المعرفة؛ أُدرجت رسالتك الآن في قسم الرسائل والاستفسارات في لوحة الإدارة للمراجعة والرد.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 min-h-[44px] rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
            >
              العودة للموقع
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="mishkat-inq-hp">Website</label>
              <input
                id="mishkat-inq-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  required
                  maxLength={150}
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="مثال: علي حسين"
                  className="min-h-[42px] w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  required
                  maxLength={200}
                  dir="ltr"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="min-h-[42px] w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                  نوع الرسالة
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as InquiryCategory)}
                  className="min-h-[42px] w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                  الموضوع
                </label>
                <input
                  type="text"
                  required
                  maxLength={220}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="عنوان مختصر للرسالة"
                  className="min-h-[42px] w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                نص الرسالة أو الاقتراح
              </label>
              <textarea
                rows={4}
                required
                maxLength={3000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اكتب رسالتك أو اسم الكتاب / العالم المقترح..."
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-800 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              />
            </div>

            {errorMsg && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[42px] rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{submitting ? 'جارٍ الإرسال...' : 'إرسال للإدارة'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
