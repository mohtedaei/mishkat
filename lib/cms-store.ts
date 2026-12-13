'use client';

import { type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { BOOK_PLATFORMS, type BookPlatform } from '@/data/platforms';
import { HAWZA_COURSES, type HawzaCourse } from '@/data/hawza';
import {
  SCHOLARS,
  type Scholar,
  type ScholarBook,
  type ScholarLecture,
} from '@/data/scholars';
import {
  BUILTIN_MEDIA_ASSETS,
  DEFAULT_SITE_SETTINGS,
  type AdminUserItem,
  type AuditAction,
  type CmsAuditLogItem,
  type CmsBookOverride,
  type CmsHawzaOverride,
  type CmsInquiryItem,
  type CmsMediaItem,
  type CmsPlatformOverride,
  type CmsScholarLectureCompact,
  type CmsScholarOverride,
  type CmsSiteSettings,
  type InquiryCategory,
  type InquiryStatus,
  type ManagedBookRow,
  type MergedCmsData,
  type PublicCmsOverlay,
} from './cms-types';
import {
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import {
  sanitizeAssetUrl,
  sanitizeEmailAddress,
  sanitizeExternalUrl,
  sanitizeYoutubeId,
} from './url-safety';

export function toValidDocId(raw: string, prefix = 'item'): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 96);
  if (cleaned && /^[a-zA-Z0-9_-]+$/.test(cleaned)) {
    return cleaned;
  }
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`.slice(0, 128);
}

export function createGeneratedId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${Date.now().toString(36)}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function timestampToMs(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (val && typeof val === 'object' && 'seconds' in val) {
    const sec = (val as { seconds?: unknown }).seconds;
    if (typeof sec === 'number') return sec * 1000;
  }
  return Date.now();
}

export async function verifyIsAdminUser(user: User | null): Promise<boolean> {
  if (!user) return false;
  try {
    // Firestore security rules enforce isVerifiedAdmin() on /admins/{uid};
    // non-admin accounts receive permission-denied while verified admins succeed.
    await getDoc(doc(db, 'admins', user.uid));
    return true;
  } catch {
    return false;
  }
}

export function subscribeSiteSettings(
  onUpdate: (settings: CmsSiteSettings) => void
): Unsubscribe {
  const settingsRef = doc(db, 'cms_settings', 'site');
  return onSnapshot(
    settingsRef,
    (snap) => {
      if (!snap.exists()) {
        onUpdate(DEFAULT_SITE_SETTINGS);
        return;
      }
      const d = snap.data();
      onUpdate({
        ...DEFAULT_SITE_SETTINGS,
        siteName: typeof d.siteName === 'string' ? d.siteName : DEFAULT_SITE_SETTINGS.siteName,
        heroBadge: typeof d.heroBadge === 'string' ? d.heroBadge : DEFAULT_SITE_SETTINGS.heroBadge,
        heroHeadline:
          typeof d.heroHeadline === 'string' ? d.heroHeadline : DEFAULT_SITE_SETTINGS.heroHeadline,
        heroDescription:
          typeof d.heroDescription === 'string'
            ? d.heroDescription
            : DEFAULT_SITE_SETTINGS.heroDescription,
        heroImageUrl: sanitizeAssetUrl(
          typeof d.heroImageUrl === 'string' ? d.heroImageUrl : DEFAULT_SITE_SETTINGS.heroImageUrl,
          DEFAULT_SITE_SETTINGS.heroImageUrl
        ),
        platformsBannerUrl: sanitizeAssetUrl(
          typeof d.platformsBannerUrl === 'string'
            ? d.platformsBannerUrl
            : DEFAULT_SITE_SETTINGS.platformsBannerUrl,
          DEFAULT_SITE_SETTINGS.platformsBannerUrl
        ),
        contactEmail:
          sanitizeEmailAddress(
            typeof d.contactEmail === 'string' ? d.contactEmail : DEFAULT_SITE_SETTINGS.contactEmail
          ) || DEFAULT_SITE_SETTINGS.contactEmail,
        footerSummary:
          typeof d.footerSummary === 'string'
            ? d.footerSummary
            : DEFAULT_SITE_SETTINGS.footerSummary,
        footerDedication:
          typeof d.footerDedication === 'string'
            ? d.footerDedication
            : DEFAULT_SITE_SETTINGS.footerDedication,
        navItems: Array.isArray(d.navItems) ? d.navItems : DEFAULT_SITE_SETTINGS.navItems,
        featuredScholarIds: Array.isArray(d.featuredScholarIds)
          ? d.featuredScholarIds
          : DEFAULT_SITE_SETTINGS.featuredScholarIds,
        featuredHawzaIds: Array.isArray(d.featuredHawzaIds)
          ? d.featuredHawzaIds
          : DEFAULT_SITE_SETTINGS.featuredHawzaIds,
        defaultDarkMode:
          typeof d.defaultDarkMode === 'boolean'
            ? d.defaultDarkMode
            : DEFAULT_SITE_SETTINGS.defaultDarkMode,
        cacheVersion: typeof d.cacheVersion === 'number' ? d.cacheVersion : 1,
        dataVersion: typeof d.dataVersion === 'number' ? d.dataVersion : 1,
      });
    },
    (error) => {
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
        handleFirestoreError(error, OperationType.GET, 'cms_settings/site');
      }
    }
  );
}

export async function loadPublicCmsOverlay(): Promise<PublicCmsOverlay> {
  const empty: PublicCmsOverlay = {
    settings: null,
    platforms: {},
    scholars: {},
    books: {},
    hawza: {},
    media: [],
  };

  try {
    const [settingsSnap, platformsSnap, scholarsSnap, booksSnap, hawzaSnap, mediaSnap] =
      await Promise.all([
        getDoc(doc(db, 'cms_settings', 'site')),
        getDocs(query(collection(db, 'cms_platforms'), where('deleted', 'in', [false, true]), limit(200))),
        getDocs(query(collection(db, 'cms_scholars'), where('deleted', 'in', [false, true]), limit(500))),
        getDocs(query(collection(db, 'cms_books'), where('deleted', 'in', [false, true]), limit(600))),
        getDocs(query(collection(db, 'cms_hawza'), where('deleted', 'in', [false, true]), limit(200))),
        getDocs(
          query(
            collection(db, 'cms_media'),
            where('slot', 'in', ['hero', 'platforms_banner', 'platform_modal', 'scholar_fallback', 'gallery']),
            limit(150)
          )
        ),
      ]);

    if (settingsSnap.exists()) {
      const d = settingsSnap.data();
      empty.settings = {
        ...DEFAULT_SITE_SETTINGS,
        siteName: typeof d.siteName === 'string' ? d.siteName : DEFAULT_SITE_SETTINGS.siteName,
        heroBadge: typeof d.heroBadge === 'string' ? d.heroBadge : DEFAULT_SITE_SETTINGS.heroBadge,
        heroHeadline:
          typeof d.heroHeadline === 'string' ? d.heroHeadline : DEFAULT_SITE_SETTINGS.heroHeadline,
        heroDescription:
          typeof d.heroDescription === 'string'
            ? d.heroDescription
            : DEFAULT_SITE_SETTINGS.heroDescription,
        heroImageUrl: sanitizeAssetUrl(
          typeof d.heroImageUrl === 'string' ? d.heroImageUrl : DEFAULT_SITE_SETTINGS.heroImageUrl,
          DEFAULT_SITE_SETTINGS.heroImageUrl
        ),
        platformsBannerUrl: sanitizeAssetUrl(
          typeof d.platformsBannerUrl === 'string'
            ? d.platformsBannerUrl
            : DEFAULT_SITE_SETTINGS.platformsBannerUrl,
          DEFAULT_SITE_SETTINGS.platformsBannerUrl
        ),
        contactEmail:
          sanitizeEmailAddress(
            typeof d.contactEmail === 'string' ? d.contactEmail : DEFAULT_SITE_SETTINGS.contactEmail
          ) || DEFAULT_SITE_SETTINGS.contactEmail,
        footerSummary:
          typeof d.footerSummary === 'string'
            ? d.footerSummary
            : DEFAULT_SITE_SETTINGS.footerSummary,
        footerDedication:
          typeof d.footerDedication === 'string'
            ? d.footerDedication
            : DEFAULT_SITE_SETTINGS.footerDedication,
        navItems: Array.isArray(d.navItems) ? d.navItems : DEFAULT_SITE_SETTINGS.navItems,
        featuredScholarIds: Array.isArray(d.featuredScholarIds)
          ? d.featuredScholarIds
          : DEFAULT_SITE_SETTINGS.featuredScholarIds,
        featuredHawzaIds: Array.isArray(d.featuredHawzaIds)
          ? d.featuredHawzaIds
          : DEFAULT_SITE_SETTINGS.featuredHawzaIds,
        defaultDarkMode:
          typeof d.defaultDarkMode === 'boolean'
            ? d.defaultDarkMode
            : DEFAULT_SITE_SETTINGS.defaultDarkMode,
        cacheVersion: typeof d.cacheVersion === 'number' ? d.cacheVersion : 1,
        dataVersion: typeof d.dataVersion === 'number' ? d.dataVersion : 1,
      };
    }

    platformsSnap.forEach((docSnap) => {
      const d = docSnap.data();
      empty.platforms[docSnap.id] = {
        id: docSnap.id,
        name: String(d.name ?? ''),
        institution: String(d.institution ?? ''),
        category: d.category,
        url: sanitizeExternalUrl(String(d.url ?? '')),
        description: String(d.description ?? ''),
        highlights: Array.isArray(d.highlights) ? d.highlights : [],
        bookCount: String(d.bookCount ?? ''),
        format: String(d.format ?? ''),
        languages: Array.isArray(d.languages) ? d.languages : ['العربية'],
        featured: Boolean(d.featured),
        deleted: Boolean(d.deleted),
        isCustom: Boolean(d.isCustom),
      };
    });

    scholarsSnap.forEach((docSnap) => {
      const d = docSnap.data();
      empty.scholars[docSnap.id] = {
        id: docSnap.id,
        name: String(d.name ?? ''),
        honorific: String(d.honorific ?? ''),
        city: String(d.city ?? ''),
        region: d.region,
        specialty: d.specialty,
        eraLabel: String(d.eraLabel ?? ''),
        photo: d.photo ? sanitizeAssetUrl(String(d.photo), '/images/courtyard-arch.jpg') : '',
        websiteLabel: String(d.websiteLabel ?? ''),
        websiteUrl: d.websiteUrl ? sanitizeExternalUrl(String(d.websiteUrl), '') : '',
        instagramLabel: String(d.instagramLabel ?? ''),
        instagramUrl: d.instagramUrl ? sanitizeExternalUrl(String(d.instagramUrl), '') : '',
        shortBio: String(d.shortBio ?? ''),
        fullBio: String(d.fullBio ?? ''),
        youtubeChannelSearch: d.youtubeChannelSearch
          ? sanitizeExternalUrl(String(d.youtubeChannelSearch), '')
          : '',
        shiavoiceUrl: d.shiavoiceUrl ? sanitizeExternalUrl(String(d.shiavoiceUrl), '') : '',
        officialArchiveUrl: d.officialArchiveUrl
          ? sanitizeExternalUrl(String(d.officialArchiveUrl), '')
          : '',
        officialArchiveName: String(d.officialArchiveName ?? ''),
        audioCountLabel: String(d.audioCountLabel ?? ''),
        videoCountLabel: String(d.videoCountLabel ?? ''),
        customLectures: Array.isArray(d.customLectures) ? d.customLectures : [],
        deleted: Boolean(d.deleted),
        isCustom: Boolean(d.isCustom),
      };
    });

    booksSnap.forEach((docSnap) => {
      const d = docSnap.data();
      empty.books[docSnap.id] = {
        id: docSnap.id,
        scholarId: String(d.scholarId ?? ''),
        scholarName: String(d.scholarName ?? ''),
        staticIndex: typeof d.staticIndex === 'number' ? d.staticIndex : -1,
        title: String(d.title ?? ''),
        category: String(d.category ?? ''),
        platformName: String(d.platformName ?? ''),
        platformUrl: sanitizeExternalUrl(String(d.platformUrl ?? '')),
        pdfUrl: d.pdfUrl ? sanitizeExternalUrl(String(d.pdfUrl), '') : '',
        readUrl: d.readUrl ? sanitizeExternalUrl(String(d.readUrl), '') : '',
        summary: String(d.summary ?? ''),
        deleted: Boolean(d.deleted),
        isCustom: Boolean(d.isCustom),
      };
    });

    hawzaSnap.forEach((docSnap) => {
      const d = docSnap.data();
      empty.hawza[docSnap.id] = {
        id: docSnap.id,
        stage: d.stage,
        subject: String(d.subject ?? ''),
        title: String(d.title ?? ''),
        author: String(d.author ?? ''),
        shortDesc: String(d.shortDesc ?? ''),
        pdfUrl: d.pdfUrl ? sanitizeExternalUrl(String(d.pdfUrl), '') : '',
        archiveEmbedUrl: d.archiveEmbedUrl
          ? sanitizeExternalUrl(String(d.archiveEmbedUrl), '')
          : '',
        eshiaUrl: d.eshiaUrl ? sanitizeExternalUrl(String(d.eshiaUrl), '') : '',
        pdfVolumes: Array.isArray(d.pdfVolumes)
          ? d.pdfVolumes.map((vol: { label?: unknown; url?: unknown }) => ({
              label: String(vol?.label ?? ''),
              url: sanitizeExternalUrl(String(vol?.url ?? '')),
            }))
          : [],
        deleted: Boolean(d.deleted),
        isCustom: Boolean(d.isCustom),
      };
    });

    mediaSnap.forEach((docSnap) => {
      const d = docSnap.data();
      empty.media.push({
        id: docSnap.id,
        title: String(d.title ?? ''),
        url: sanitizeAssetUrl(String(d.url ?? '')),
        alt: String(d.alt ?? ''),
        slot: d.slot ?? 'gallery',
      });
    });

    return empty;
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
      handleFirestoreError(error, OperationType.LIST, 'cms_*');
    }
    return empty;
  }
}

function expandCustomLecture(
  raw: CmsScholarLectureCompact,
  scholarName: string,
  topic: string
): ScholarLecture {
  const safeRawUrl = sanitizeExternalUrl(raw.url, '');
  const extractedId =
    raw.youtubeId ||
    (safeRawUrl.includes('v=')
      ? new URLSearchParams(safeRawUrl.split('?')[1] ?? '').get('v') ?? ''
      : '');
  const youtubeId = sanitizeYoutubeId(extractedId);
  return {
    id: raw.id,
    title: raw.title,
    series: raw.series || 'إضافة الإدارة',
    type: raw.type,
    duration: raw.duration || (raw.type === 'audio' ? 'محاضرة صوتية' : 'محاضرة مرئية'),
    durationSec: 0,
    topic: raw.topic || topic,
    era: 'إدارة مشكاة المعرفة',
    summary: raw.summary || `محاضرة مضافة لـ ${scholarName}.`,
    keyPoints: [
      { time: '٠٠:٠٠', label: 'مقدمة المحاضرة' },
      { time: 'المحتوى', label: raw.title },
      { time: 'الختام', label: 'الخلاصة العلمية' },
    ],
    youtubeId,
    youtubeSearchUrl:
      raw.type === 'video' && safeRawUrl
        ? safeRawUrl
        : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${scholarName} ${raw.title}`)}`,
    archiveUrl: safeRawUrl,
    audioStreamUrl: raw.type === 'audio' ? safeRawUrl : undefined,
    sourceUrl: safeRawUrl,
    sourceName: raw.type === 'audio' ? 'رابط صوتي مضاف' : 'يوتيوب',
  };
}

export function mergeCmsOverlay(overlay: PublicCmsOverlay): MergedCmsData {
  const settings = overlay.settings ?? DEFAULT_SITE_SETTINGS;

  // 1. Merge Platforms
  const platformSeen = new Set<string>();
  const platforms: BookPlatform[] = [];
  for (const base of BOOK_PLATFORMS) {
    platformSeen.add(base.id);
    const ov = overlay.platforms[base.id];
    if (ov?.deleted) continue;
    platforms.push(
      ov
        ? {
            id: base.id,
            name: ov.name,
            institution: ov.institution,
            category: ov.category,
            url: ov.url,
            description: ov.description,
            highlights: ov.highlights,
            bookCount: ov.bookCount,
            format: ov.format,
            languages: ov.languages,
            featured: ov.featured,
          }
        : base
    );
  }
  for (const [id, ov] of Object.entries(overlay.platforms)) {
    if (!platformSeen.has(id) && !ov.deleted) {
      platforms.unshift({
        id,
        name: ov.name,
        institution: ov.institution,
        category: ov.category,
        url: ov.url,
        description: ov.description,
        highlights: ov.highlights,
        bookCount: ov.bookCount,
        format: ov.format,
        languages: ov.languages,
        featured: ov.featured,
      });
    }
  }

  // Group custom books by scholarId
  const customBooksByScholar = new Map<string, CmsBookOverride[]>();
  for (const b of Object.values(overlay.books)) {
    if (b.isCustom && !b.deleted && b.scholarId) {
      const list = customBooksByScholar.get(b.scholarId) ?? [];
      list.push(b);
      customBooksByScholar.set(b.scholarId, list);
    }
  }

  // 2. Merge Scholars & Books
  const scholarSeen = new Set<string>();
  const scholars: Scholar[] = [];
  const booksCatalog: ManagedBookRow[] = [];

  const mergeScholarBooks = (scholarId: string, scholarName: string, baseBooks: ScholarBook[]) => {
    const out: ScholarBook[] = [];
    baseBooks.forEach((bk, idx) => {
      const docId = `${scholarId}__s_${idx}`;
      const ov = overlay.books[docId];
      if (ov?.deleted) return;
      const merged: ScholarBook = ov
        ? {
            title: ov.title,
            category: ov.category,
            platformName: ov.platformName,
            platformUrl: ov.platformUrl,
            pdfUrl: ov.pdfUrl || undefined,
            readUrl: ov.readUrl || undefined,
            summary: ov.summary || undefined,
          }
        : bk;
      out.push(merged);
      booksCatalog.push({
        ...merged,
        docId,
        scholarId,
        scholarName,
        staticIndex: idx,
        isCustom: false,
        hasOverride: Boolean(ov),
      });
    });

    const customList = customBooksByScholar.get(scholarId) ?? [];
    for (const cb of customList) {
      const merged: ScholarBook = {
        title: cb.title,
        category: cb.category,
        platformName: cb.platformName,
        platformUrl: cb.platformUrl,
        pdfUrl: cb.pdfUrl || undefined,
        readUrl: cb.readUrl || undefined,
        summary: cb.summary || undefined,
      };
      out.unshift(merged);
      booksCatalog.unshift({
        ...merged,
        docId: cb.id,
        scholarId,
        scholarName,
        staticIndex: -1,
        isCustom: true,
        hasOverride: true,
      });
    }
    return out;
  };

  for (const base of SCHOLARS) {
    scholarSeen.add(base.id);
    const ov = overlay.scholars[base.id];
    if (ov?.deleted) continue;

    const mergedName = ov?.name ?? base.name;
    const mergedSpecialty = ov?.specialty ?? base.specialty;
    const extraAudio = (ov?.customLectures ?? [])
      .filter((l) => l.type === 'audio')
      .map((l) => expandCustomLecture(l, mergedName, mergedSpecialty));
    const extraVideo = (ov?.customLectures ?? [])
      .filter((l) => l.type === 'video')
      .map((l) => expandCustomLecture(l, mergedName, mergedSpecialty));

    const mergedBooks = mergeScholarBooks(base.id, mergedName, base.books);

    scholars.push(
      ov
        ? {
            ...base,
            name: ov.name,
            honorific: ov.honorific,
            city: ov.city,
            region: ov.region,
            specialty: ov.specialty,
            eraLabel: ov.eraLabel,
            photo: ov.photo || base.photo,
            websiteLabel: ov.websiteLabel,
            websiteUrl: ov.websiteUrl ? ov.websiteUrl : null,
            instagramLabel: ov.instagramLabel,
            instagramUrl: ov.instagramUrl ? ov.instagramUrl : null,
            shortBio: ov.shortBio,
            fullBio: ov.fullBio,
            youtubeChannelSearch: ov.youtubeChannelSearch || base.youtubeChannelSearch,
            shiavoiceUrl: ov.shiavoiceUrl || base.shiavoiceUrl,
            officialArchiveUrl: ov.officialArchiveUrl || base.officialArchiveUrl,
            officialArchiveName: ov.officialArchiveName || base.officialArchiveName,
            audioCountLabel: ov.audioCountLabel || base.audioCountLabel,
            videoCountLabel: ov.videoCountLabel || base.videoCountLabel,
            books: mergedBooks,
            audioLectures: [...extraAudio, ...base.audioLectures],
            videoLectures: [...extraVideo, ...base.videoLectures],
          }
        : {
            ...base,
            books: mergedBooks,
          }
    );
  }

  // Custom added scholars
  for (const [id, ov] of Object.entries(overlay.scholars)) {
    if (!scholarSeen.has(id) && !ov.deleted) {
      const mergedBooks = mergeScholarBooks(id, ov.name, []);
      const extraAudio = (ov.customLectures ?? [])
        .filter((l) => l.type === 'audio')
        .map((l) => expandCustomLecture(l, ov.name, ov.specialty));
      const extraVideo = (ov.customLectures ?? [])
        .filter((l) => l.type === 'video')
        .map((l) => expandCustomLecture(l, ov.name, ov.specialty));
      scholars.unshift({
        id,
        name: ov.name,
        honorific: ov.honorific,
        city: ov.city,
        region: ov.region,
        specialty: ov.specialty,
        eraLabel: ov.eraLabel,
        photo: ov.photo || '/images/courtyard-arch.jpg',
        websiteLabel: ov.websiteLabel,
        websiteUrl: ov.websiteUrl ? ov.websiteUrl : null,
        instagramLabel: ov.instagramLabel,
        instagramUrl: ov.instagramUrl ? ov.instagramUrl : null,
        shortBio: ov.shortBio,
        fullBio: ov.fullBio,
        youtubeChannelSearch:
          ov.youtubeChannelSearch ||
          `https://www.youtube.com/results?search_query=${encodeURIComponent(ov.name)}`,
        shiavoiceUrl: ov.shiavoiceUrl || undefined,
        officialArchiveUrl: ov.officialArchiveUrl || 'https://ablibrary.net',
        officialArchiveName: ov.officialArchiveName || 'مكتبة أهل البيت (ع)',
        audioCountLabel: ov.audioCountLabel || `${extraAudio.length} محاضرة صوتية`,
        videoCountLabel: ov.videoCountLabel || `${extraVideo.length} محاضرة مرئية`,
        books: mergedBooks,
        audioLectures: extraAudio,
        videoLectures: extraVideo,
      });
    }
  }

  // 3. Merge Hawza Courses
  const hawzaSeen = new Set<string>();
  const hawzaCourses: HawzaCourse[] = [];
  for (const base of HAWZA_COURSES) {
    hawzaSeen.add(base.id);
    const ov = overlay.hawza[base.id];
    if (ov?.deleted) continue;
    hawzaCourses.push(
      ov
        ? {
            ...base,
            stage: ov.stage,
            subject: ov.subject,
            title: ov.title,
            author: ov.author,
            shortDesc: ov.shortDesc,
            pdfUrl: ov.pdfUrl,
            archiveEmbedUrl: ov.archiveEmbedUrl,
            eshiaUrl: ov.eshiaUrl,
            pdfVolumes: ov.pdfVolumes.length > 0 ? ov.pdfVolumes : base.pdfVolumes,
          }
        : base
    );
  }
  for (const [id, ov] of Object.entries(overlay.hawza)) {
    if (!hawzaSeen.has(id) && !ov.deleted) {
      hawzaCourses.unshift({
        id,
        stage: ov.stage,
        subject: ov.subject,
        title: ov.title,
        author: ov.author,
        shortDesc: ov.shortDesc,
        pdfUrl: ov.pdfUrl,
        archiveEmbedUrl: ov.archiveEmbedUrl || ov.pdfUrl,
        eshiaUrl: ov.eshiaUrl || 'https://lib.eshia.ir',
        pdfVolumes: ov.pdfVolumes,
        chapters: [
          {
            title: '١. المدخل العام للكتاب',
            pageHint: 'تمهيد المقرر',
            excerpt: ov.shortDesc,
          },
        ],
        teachers: [],
      });
    }
  }

  const mediaLibrary = [...overlay.media, ...BUILTIN_MEDIA_ASSETS];

  return {
    settings,
    platforms,
    scholars,
    hawzaCourses,
    booksCatalog,
    mediaLibrary,
    overrideCounts: {
      platforms: Object.keys(overlay.platforms).length,
      scholars: Object.keys(overlay.scholars).length,
      books: Object.keys(overlay.books).length,
      hawza: Object.keys(overlay.hawza).length,
      media: overlay.media.length,
    },
  };
}

// ---------- Public Visitor Inquiry Submission ----------

export async function submitVisitorInquiry(payload: {
  senderName: string;
  senderEmail: string;
  subject: string;
  category: InquiryCategory;
  message: string;
}): Promise<string> {
  const cleanEmail = sanitizeEmailAddress(payload.senderEmail);
  if (!cleanEmail) {
    throw new Error('صيغة البريد الإلكتروني غير صالحة.');
  }
  const id = createGeneratedId('inq');
  const path = `cms_inquiries/${id}`;
  try {
    await setDoc(doc(db, 'cms_inquiries', id), {
      senderName: payload.senderName.trim().slice(0, 150),
      senderEmail: cleanEmail,
      subject: payload.subject.trim().slice(0, 220),
      category: payload.category,
      message: payload.message.trim().slice(0, 3000),
      status: 'new',
      adminNote: '',
      repliedByEmail: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ---------- Admin Audit & Data Sync Helpers ----------

export interface AdminActor {
  uid: string;
  email: string;
}

export async function recordAdminAudit(
  actor: AdminActor,
  action: AuditAction,
  section: string,
  targetId: string,
  targetTitle: string,
  details: string
): Promise<void> {
  const id = createGeneratedId('log');
  const path = `cms_audit_log/${id}`;
  try {
    await setDoc(doc(db, 'cms_audit_log', id), {
      actorUid: actor.uid,
      actorEmail: actor.email.slice(0, 200),
      action,
      section: section.slice(0, 120),
      targetId: toValidDocId(targetId || 'site', 'target'),
      targetTitle: targetTitle.slice(0, 250),
      details: details.slice(0, 600),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

async function bumpSiteDataVersion(
  actor: AdminActor,
  bumpCache = false
): Promise<CmsSiteSettings> {
  const ref = doc(db, 'cms_settings', 'site');
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    const initial: CmsSiteSettings = {
      ...DEFAULT_SITE_SETTINGS,
      cacheVersion: bumpCache ? 2 : 1,
      dataVersion: 2,
    };
    await setDoc(ref, {
      ...initial,
      updatedByUid: actor.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return initial;
  }
  const existing = snap.data();
  const nextCache =
    typeof existing.cacheVersion === 'number'
      ? existing.cacheVersion + (bumpCache ? 1 : 0)
      : bumpCache
        ? 2
        : 1;
  const nextData =
    typeof existing.dataVersion === 'number' ? existing.dataVersion + 1 : 2;
  await updateDoc(ref, {
    cacheVersion: nextCache,
    dataVersion: nextData,
    updatedByUid: actor.uid,
    updatedAt: serverTimestamp(),
  });
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...(existing as Partial<CmsSiteSettings>),
    cacheVersion: nextCache,
    dataVersion: nextData,
  };
}

export async function saveSiteSettings(
  next: CmsSiteSettings,
  actor: AdminActor,
  auditTitle = 'إعدادات الموقع والقوائم'
): Promise<CmsSiteSettings> {
  const ref = doc(db, 'cms_settings', 'site');
  try {
    const snap = await getDoc(ref);
    const dataVersion = (next.dataVersion || 1) + 1;
    const cacheVersion = next.cacheVersion || 1;
    const payload = {
      siteName: next.siteName.trim().slice(0, 120),
      heroBadge: next.heroBadge.trim().slice(0, 250),
      heroHeadline: next.heroHeadline.trim().slice(0, 250),
      heroDescription: next.heroDescription.trim().slice(0, 800),
      heroImageUrl: sanitizeAssetUrl(next.heroImageUrl, DEFAULT_SITE_SETTINGS.heroImageUrl).slice(
        0,
        500
      ),
      platformsBannerUrl: sanitizeAssetUrl(
        next.platformsBannerUrl,
        DEFAULT_SITE_SETTINGS.platformsBannerUrl
      ).slice(0, 500),
      contactEmail:
        sanitizeEmailAddress(next.contactEmail) || DEFAULT_SITE_SETTINGS.contactEmail,
      footerSummary: next.footerSummary.trim().slice(0, 400),
      footerDedication: next.footerDedication.trim().slice(0, 500),
      navItems: next.navItems.slice(0, 5),
      featuredScholarIds: next.featuredScholarIds
        .slice(0, 12)
        .map((id) => toValidDocId(id, 'scholar')),
      featuredHawzaIds: next.featuredHawzaIds
        .slice(0, 12)
        .map((id) => toValidDocId(id, 'hawza')),
      defaultDarkMode: Boolean(next.defaultDarkMode),
      cacheVersion,
      dataVersion,
      updatedByUid: actor.uid,
    };

    if (!snap.exists()) {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    }
    await recordAdminAudit(
      actor,
      'update',
      'القوائم والمظهر',
      'site',
      auditTitle,
      'تحديث إعدادات الواجهة والقوائم والنصوص الرئيسية'
    );
    return { ...next, dataVersion, cacheVersion };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'cms_settings/site');
  }
}

export async function purgeSiteCache(actor: AdminActor): Promise<CmsSiteSettings> {
  try {
    const next = await bumpSiteDataVersion(actor, true);
    await recordAdminAudit(
      actor,
      'cache_purge',
      'إدارة الكاش',
      'site',
      `تحديث الكاش (الإصدار ${next.cacheVersion})`,
      'تفريغ الكاش وإرسال إشارة التحديث الفوري للواجهة الأمامية'
    );
    return next;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, 'cms_settings/site');
  }
}

// ---------- Admin CRUD: Platforms ----------

export async function upsertCmsPlatform(
  platform: CmsPlatformOverride,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(platform.id, 'platform');
  const ref = doc(db, 'cms_platforms', id);
  try {
    const snap = await getDoc(ref);
    const baseFields = {
      name: platform.name.trim().slice(0, 200),
      institution: platform.institution.trim().slice(0, 240),
      category: platform.category,
      url: sanitizeExternalUrl(platform.url, 'https://ablibrary.net').slice(0, 500),
      description: platform.description.trim().slice(0, 1500),
      highlights: platform.highlights.slice(0, 12).map((h) => h.trim().slice(0, 200)).filter(Boolean),
      bookCount: platform.bookCount.trim().slice(0, 100),
      format: platform.format.trim().slice(0, 150),
      languages: platform.languages.slice(0, 10).map((l) => l.trim().slice(0, 60)).filter(Boolean),
      featured: Boolean(platform.featured),
      deleted: Boolean(platform.deleted),
      updatedByUid: actor.uid,
    };
    if (!snap.exists()) {
      await setDoc(ref, {
        ...baseFields,
        isCustom: Boolean(platform.isCustom),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...baseFields,
        updatedAt: serverTimestamp(),
      });
    }
    await bumpSiteDataVersion(actor);
    await recordAdminAudit(
      actor,
      platform.deleted ? 'delete' : snap.exists() ? 'update' : 'create',
      'منصات الكتب',
      id,
      baseFields.name,
      platform.deleted ? 'حذف/إخفاء منصة كتب' : snap.exists() ? 'تعديل بيانات منصة' : 'إضافة منصة جديدة'
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `cms_platforms/${id}`);
  }
}

export async function deleteCmsPlatform(
  platform: BookPlatform,
  isCustom: boolean,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(platform.id, 'platform');
  const ref = doc(db, 'cms_platforms', id);
  try {
    if (isCustom) {
      await deleteDoc(ref);
      await bumpSiteDataVersion(actor);
      await recordAdminAudit(actor, 'delete', 'منصات الكتب', id, platform.name, 'حذف منصة مضافة نهائياً');
    } else {
      await upsertCmsPlatform(
        {
          ...platform,
          deleted: true,
          isCustom: false,
        },
        actor
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `cms_platforms/${id}`);
  }
}

// ---------- Admin CRUD: Scholars ----------

export async function upsertCmsScholar(
  scholar: CmsScholarOverride,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(scholar.id, 'scholar');
  const ref = doc(db, 'cms_scholars', id);
  try {
    const snap = await getDoc(ref);
    const fields = {
      name: scholar.name.trim().slice(0, 200),
      honorific: scholar.honorific.trim().slice(0, 200),
      city: scholar.city.trim().slice(0, 150),
      region: scholar.region,
      specialty: scholar.specialty,
      eraLabel: scholar.eraLabel.trim().slice(0, 120),
      photo: scholar.photo.trim()
        ? sanitizeAssetUrl(scholar.photo, '/images/courtyard-arch.jpg').slice(0, 600)
        : '',
      websiteLabel: scholar.websiteLabel.trim().slice(0, 200),
      websiteUrl: scholar.websiteUrl.trim()
        ? sanitizeExternalUrl(scholar.websiteUrl, '').slice(0, 500)
        : '',
      instagramLabel: scholar.instagramLabel.trim().slice(0, 200),
      instagramUrl: scholar.instagramUrl.trim()
        ? sanitizeExternalUrl(scholar.instagramUrl, '').slice(0, 500)
        : '',
      shortBio: scholar.shortBio.trim().slice(0, 1000),
      fullBio: scholar.fullBio.trim().slice(0, 3000),
      youtubeChannelSearch: scholar.youtubeChannelSearch.trim()
        ? sanitizeExternalUrl(scholar.youtubeChannelSearch, '').slice(0, 500)
        : '',
      shiavoiceUrl: scholar.shiavoiceUrl.trim()
        ? sanitizeExternalUrl(scholar.shiavoiceUrl, '').slice(0, 500)
        : '',
      officialArchiveUrl: scholar.officialArchiveUrl.trim()
        ? sanitizeExternalUrl(scholar.officialArchiveUrl, '').slice(0, 500)
        : '',
      officialArchiveName: scholar.officialArchiveName.trim().slice(0, 200),
      audioCountLabel: scholar.audioCountLabel.trim().slice(0, 120),
      videoCountLabel: scholar.videoCountLabel.trim().slice(0, 120),
      customLectures: scholar.customLectures.slice(0, 30).map((l) => ({
        id: toValidDocId(l.id, 'lec'),
        title: String(l.title ?? '').trim().slice(0, 250) || 'محاضرة مضافة',
        series: String(l.series ?? 'إضافة الإدارة').trim().slice(0, 150),
        type: l.type === 'audio' ? 'audio' : 'video',
        duration: String(l.duration ?? '').trim().slice(0, 80),
        topic: String(l.topic ?? '').trim().slice(0, 150),
        url: l.url.trim() ? sanitizeExternalUrl(l.url, '').slice(0, 700) : '',
        youtubeId: sanitizeYoutubeId(l.youtubeId),
        summary: String(l.summary ?? '').trim().slice(0, 1000),
      })),
      deleted: Boolean(scholar.deleted),
      updatedByUid: actor.uid,
    };
    if (!snap.exists()) {
      await setDoc(ref, {
        ...fields,
        isCustom: Boolean(scholar.isCustom),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...fields,
        updatedAt: serverTimestamp(),
      });
    }
    await bumpSiteDataVersion(actor);
    await recordAdminAudit(
      actor,
      scholar.deleted ? 'delete' : snap.exists() ? 'update' : 'create',
      'العلماء والمحاضرون',
      id,
      fields.name,
      scholar.deleted ? 'إخفاء/حذف عالم' : snap.exists() ? 'تعديل بطاقة عالم أو محاضراته' : 'إضافة عالم جديد'
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `cms_scholars/${id}`);
  }
}

export async function deleteCmsScholar(
  scholar: Scholar,
  isCustom: boolean,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(scholar.id, 'scholar');
  const ref = doc(db, 'cms_scholars', id);
  try {
    if (isCustom) {
      await deleteDoc(ref);
      await bumpSiteDataVersion(actor);
      await recordAdminAudit(actor, 'delete', 'العلماء والمحاضرون', id, scholar.name, 'حذف عالم مضاف');
    } else {
      await upsertCmsScholar(
        {
          id: scholar.id,
          name: scholar.name,
          honorific: scholar.honorific,
          city: scholar.city,
          region: scholar.region,
          specialty: scholar.specialty,
          eraLabel: scholar.eraLabel,
          photo: scholar.photo,
          websiteLabel: scholar.websiteLabel,
          websiteUrl: scholar.websiteUrl ?? '',
          instagramLabel: scholar.instagramLabel,
          instagramUrl: scholar.instagramUrl ?? '',
          shortBio: scholar.shortBio,
          fullBio: scholar.fullBio,
          youtubeChannelSearch: scholar.youtubeChannelSearch,
          shiavoiceUrl: scholar.shiavoiceUrl ?? '',
          officialArchiveUrl: scholar.officialArchiveUrl,
          officialArchiveName: scholar.officialArchiveName,
          audioCountLabel: scholar.audioCountLabel,
          videoCountLabel: scholar.videoCountLabel,
          customLectures: [],
          deleted: true,
          isCustom: false,
        },
        actor
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `cms_scholars/${id}`);
  }
}

// ---------- Admin CRUD: Books ----------

export async function upsertCmsBook(
  book: CmsBookOverride,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(book.id, 'book');
  const ref = doc(db, 'cms_books', id);
  try {
    const snap = await getDoc(ref);
    const fields = {
      scholarId: toValidDocId(book.scholarId, 'scholar'),
      scholarName: book.scholarName.trim().slice(0, 200),
      title: book.title.trim().slice(0, 300),
      category: book.category.trim().slice(0, 120),
      platformName: book.platformName.trim().slice(0, 200),
      platformUrl: sanitizeExternalUrl(book.platformUrl, 'https://ablibrary.net').slice(0, 700),
      pdfUrl: book.pdfUrl.trim() ? sanitizeExternalUrl(book.pdfUrl, '').slice(0, 700) : '',
      readUrl: book.readUrl.trim() ? sanitizeExternalUrl(book.readUrl, '').slice(0, 700) : '',
      summary: book.summary.trim().slice(0, 1500),
      deleted: Boolean(book.deleted),
      updatedByUid: actor.uid,
    };
    if (!snap.exists()) {
      await setDoc(ref, {
        ...fields,
        staticIndex: book.staticIndex,
        isCustom: Boolean(book.isCustom),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...fields,
        updatedAt: serverTimestamp(),
      });
    }
    await bumpSiteDataVersion(actor);
    await recordAdminAudit(
      actor,
      book.deleted ? 'delete' : snap.exists() ? 'update' : 'create',
      'الكتب والمؤلفات',
      id,
      fields.title,
      book.deleted ? 'حذف كتاب' : snap.exists() ? 'تعديل بيانات كتاب' : 'إضافة كتاب جديد'
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `cms_books/${id}`);
  }
}

export async function deleteCmsBook(
  book: ManagedBookRow,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(book.docId, 'book');
  const ref = doc(db, 'cms_books', id);
  try {
    if (book.isCustom) {
      await deleteDoc(ref);
      await bumpSiteDataVersion(actor);
      await recordAdminAudit(actor, 'delete', 'الكتب والمؤلفات', id, book.title, 'حذف كتاب مضاف نهائياً');
    } else {
      await upsertCmsBook(
        {
          id,
          scholarId: book.scholarId,
          scholarName: book.scholarName,
          staticIndex: book.staticIndex,
          title: book.title,
          category: book.category,
          platformName: book.platformName,
          platformUrl: book.platformUrl,
          pdfUrl: book.pdfUrl ?? '',
          readUrl: book.readUrl ?? '',
          summary: book.summary ?? '',
          deleted: true,
          isCustom: false,
        },
        actor
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `cms_books/${id}`);
  }
}

// ---------- Admin CRUD: Hawza ----------

export async function upsertCmsHawza(
  course: CmsHawzaOverride,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(course.id, 'hawza');
  const ref = doc(db, 'cms_hawza', id);
  try {
    const snap = await getDoc(ref);
    const fields = {
      stage: course.stage,
      subject: course.subject.trim().slice(0, 160),
      title: course.title.trim().slice(0, 250),
      author: course.author.trim().slice(0, 240),
      shortDesc: course.shortDesc.trim().slice(0, 1200),
      pdfUrl: course.pdfUrl.trim() ? sanitizeExternalUrl(course.pdfUrl, '').slice(0, 700) : '',
      archiveEmbedUrl: course.archiveEmbedUrl.trim()
        ? sanitizeExternalUrl(course.archiveEmbedUrl, '').slice(0, 700)
        : '',
      eshiaUrl: course.eshiaUrl.trim() ? sanitizeExternalUrl(course.eshiaUrl, '').slice(0, 700) : '',
      pdfVolumes: course.pdfVolumes
        .slice(0, 15)
        .map((v) => ({
          label: v.label.trim().slice(0, 120),
          url: sanitizeExternalUrl(v.url, 'https://ablibrary.net').slice(0, 700),
        }))
        .filter((v) => v.label.length > 0 && v.url.length > 0),
      deleted: Boolean(course.deleted),
      updatedByUid: actor.uid,
    };
    if (!snap.exists()) {
      await setDoc(ref, {
        ...fields,
        isCustom: Boolean(course.isCustom),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...fields,
        updatedAt: serverTimestamp(),
      });
    }
    await bumpSiteDataVersion(actor);
    await recordAdminAudit(
      actor,
      course.deleted ? 'delete' : snap.exists() ? 'update' : 'create',
      'دروس الحوزة العلمية',
      id,
      fields.title,
      course.deleted ? 'حذف مقرر حوزوي' : snap.exists() ? 'تعديل مقرر حوزوي' : 'إضافة مقرر حوزوي جديد'
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `cms_hawza/${id}`);
  }
}

export async function deleteCmsHawza(
  course: HawzaCourse,
  isCustom: boolean,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(course.id, 'hawza');
  const ref = doc(db, 'cms_hawza', id);
  try {
    if (isCustom) {
      await deleteDoc(ref);
      await bumpSiteDataVersion(actor);
      await recordAdminAudit(actor, 'delete', 'دروس الحوزة العلمية', id, course.title, 'حذف مقرر حوزوي مضاف');
    } else {
      await upsertCmsHawza(
        {
          id: course.id,
          stage: course.stage,
          subject: course.subject,
          title: course.title,
          author: course.author,
          shortDesc: course.shortDesc,
          pdfUrl: course.pdfUrl,
          archiveEmbedUrl: course.archiveEmbedUrl,
          eshiaUrl: course.eshiaUrl,
          pdfVolumes: course.pdfVolumes,
          deleted: true,
          isCustom: false,
        },
        actor
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `cms_hawza/${id}`);
  }
}

// ---------- Admin CRUD: Media ----------

export async function upsertCmsMedia(
  media: CmsMediaItem,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(media.id, 'media');
  const ref = doc(db, 'cms_media', id);
  try {
    const snap = await getDoc(ref);
    const fields = {
      title: media.title.trim().slice(0, 200),
      url: sanitizeAssetUrl(media.url).slice(0, 700),
      alt: media.alt.trim().slice(0, 300),
      slot: media.slot,
      updatedByUid: actor.uid,
    };
    if (!snap.exists()) {
      await setDoc(ref, {
        ...fields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...fields,
        updatedAt: serverTimestamp(),
      });
    }
    await bumpSiteDataVersion(actor);
    await recordAdminAudit(
      actor,
      snap.exists() ? 'update' : 'create',
      'مكتبة الصور والوسائط',
      id,
      fields.title,
      snap.exists() ? 'تحديث صورة/وسيط' : 'إضافة صورة/وسيط جديد'
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `cms_media/${id}`);
  }
}

export async function deleteCmsMedia(
  media: CmsMediaItem,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(media.id, 'media');
  try {
    await deleteDoc(doc(db, 'cms_media', id));
    await bumpSiteDataVersion(actor);
    await recordAdminAudit(
      actor,
      'delete',
      'مكتبة الصور والوسائط',
      id,
      media.title,
      'حذف وسيط من المكتبة'
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `cms_media/${id}`);
  }
}

// ---------- Admin Private Operations: Inquiries, Audit Log, Admins ----------

function mapInquiryDoc(d: { id: string; data: () => Record<string, unknown> }): CmsInquiryItem {
  const data = d.data();
  const rawStatus = data.status;
  const status: InquiryStatus =
    rawStatus === 'reviewed' || rawStatus === 'replied' ? rawStatus : 'new';
  const rawCategory = data.category;
  const category: InquiryCategory =
    rawCategory === 'استفسار عام' ||
    rawCategory === 'اقتراح كتاب أو عالم' ||
    rawCategory === 'تصحيح معلومة' ||
    rawCategory === 'دعم فني'
      ? rawCategory
      : 'استفسار عام';
  return {
    id: d.id,
    senderName: String(data.senderName ?? ''),
    senderEmail: String(data.senderEmail ?? ''),
    subject: String(data.subject ?? ''),
    category,
    message: String(data.message ?? ''),
    status,
    adminNote: String(data.adminNote ?? ''),
    repliedByEmail: String(data.repliedByEmail ?? ''),
    createdAtMs: timestampToMs(data.createdAt),
    updatedAtMs: timestampToMs(data.updatedAt),
  };
}

function mapAuditDoc(d: { id: string; data: () => Record<string, unknown> }): CmsAuditLogItem {
  const data = d.data();
  const rawAction = data.action;
  const action: AuditAction =
    rawAction === 'create' ||
    rawAction === 'update' ||
    rawAction === 'delete' ||
    rawAction === 'cache_purge' ||
    rawAction === 'login'
      ? rawAction
      : 'update';
  return {
    id: d.id,
    actorUid: String(data.actorUid ?? ''),
    actorEmail: String(data.actorEmail ?? ''),
    action,
    section: String(data.section ?? ''),
    targetId: String(data.targetId ?? ''),
    targetTitle: String(data.targetTitle ?? ''),
    details: String(data.details ?? ''),
    createdAtMs: timestampToMs(data.createdAt),
  };
}

export function subscribeAdminInquiries(
  onUpdate: (inquiries: CmsInquiryItem[]) => void,
  onError?: (error: unknown) => void
): Unsubscribe {
  const q = query(collection(db, 'cms_inquiries'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => mapInquiryDoc({ id: d.id, data: () => d.data() }))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onUpdate(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export function subscribeAdminAuditLogs(
  onUpdate: (logs: CmsAuditLogItem[]) => void,
  onError?: (error: unknown) => void
): Unsubscribe {
  const q = query(collection(db, 'cms_audit_log'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => mapAuditDoc({ id: d.id, data: () => d.data() }))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onUpdate(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function loadAdminPrivateData(): Promise<{
  inquiries: CmsInquiryItem[];
  auditLogs: CmsAuditLogItem[];
  admins: AdminUserItem[];
  visitorCount: number;
}> {
  const [inqResult, auditResult, adminsResult, statsResult] = await Promise.allSettled([
    getDocs(query(collection(db, 'cms_inquiries'), limit(200))),
    getDocs(query(collection(db, 'cms_audit_log'), limit(200))),
    getDocs(query(collection(db, 'admins'), limit(50))),
    getDoc(doc(db, 'site_stats', 'visitors')),
  ]);

  if (inqResult.status === 'rejected' && auditResult.status === 'rejected') {
    handleFirestoreError(inqResult.reason, OperationType.LIST, 'cms_inquiries/cms_audit_log');
  }

  const inquiries: CmsInquiryItem[] =
    inqResult.status === 'fulfilled'
      ? inqResult.value.docs
          .map((d) => mapInquiryDoc({ id: d.id, data: () => d.data() }))
          .sort((a, b) => b.createdAtMs - a.createdAtMs)
      : [];

  const auditLogs: CmsAuditLogItem[] =
    auditResult.status === 'fulfilled'
      ? auditResult.value.docs
          .map((d) => mapAuditDoc({ id: d.id, data: () => d.data() }))
          .sort((a, b) => b.createdAtMs - a.createdAtMs)
      : [];

  const admins: AdminUserItem[] =
    adminsResult.status === 'fulfilled'
      ? adminsResult.value.docs.map((d) => {
          const data = d.data();
          return {
            uid: d.id,
            email: String(data.email ?? ''),
            displayName: String(data.displayName ?? ''),
            role: 'admin',
            addedByUid: String(data.addedByUid ?? ''),
            createdAtMs: timestampToMs(data.createdAt),
          };
        })
      : [];

  const visitorCount =
    statsResult.status === 'fulfilled' &&
    statsResult.value.exists() &&
    typeof statsResult.value.data().count === 'number'
      ? statsResult.value.data().count
      : 0;

  return { inquiries, auditLogs, admins, visitorCount };
}

export async function updateInquiryStatus(
  inquiry: CmsInquiryItem,
  status: InquiryStatus,
  adminNote: string,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(inquiry.id, 'inq');
  try {
    await updateDoc(doc(db, 'cms_inquiries', id), {
      status,
      adminNote: adminNote.trim().slice(0, 1500),
      repliedByEmail: actor.email.slice(0, 200),
      updatedAt: serverTimestamp(),
    });
    await recordAdminAudit(
      actor,
      'update',
      'الرسائل والاستفسارات',
      id,
      inquiry.subject,
      `تحديث حالة الرسالة إلى: ${
        status === 'replied' ? 'تم الرد' : status === 'reviewed' ? 'تمت المراجعة' : 'جديدة'
      }`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `cms_inquiries/${id}`);
  }
}

export async function deleteCmsInquiry(
  inquiry: CmsInquiryItem,
  actor: AdminActor
): Promise<void> {
  const id = toValidDocId(inquiry.id, 'inq');
  try {
    await deleteDoc(doc(db, 'cms_inquiries', id));
    await recordAdminAudit(
      actor,
      'delete',
      'الرسائل والاستفسارات',
      id,
      inquiry.subject,
      `حذف رسالة من ${inquiry.senderName}`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `cms_inquiries/${id}`);
  }
}
