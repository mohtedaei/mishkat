import type { BookPlatform, PlatformCategory } from '@/data/platforms';
import type { HawzaCourse, HawzaStage } from '@/data/hawza';
import type {
  Scholar,
  ScholarBook,
  ScholarLecture,
  ScholarRegion,
  ScholarSpecialty,
} from '@/data/scholars';

export type NavTabId = 'home' | 'platforms' | 'scholars' | 'hawza' | 'saved';

export interface NavMenuItem {
  id: NavTabId;
  label: string;
  visible: boolean;
}

export interface CmsSiteSettings {
  siteName: string;
  heroBadge: string;
  heroHeadline: string;
  heroDescription: string;
  heroImageUrl: string;
  platformsBannerUrl: string;
  contactEmail: string;
  footerSummary: string;
  footerDedication: string;
  navItems: NavMenuItem[];
  featuredScholarIds: string[];
  featuredHawzaIds: string[];
  defaultDarkMode: boolean;
  cacheVersion: number;
  dataVersion: number;
}

export const DEFAULT_SITE_SETTINGS: CmsSiteSettings = {
  siteName: 'مشكاة المعرفة',
  heroBadge: 'الموسوعة الشيعية الرقمية · الكتب والمحاضرات الصوتية والمرئية',
  heroHeadline: 'مكتبات التراث الشيعي ومنبر العلماء في مكان واحد',
  heroDescription:
    'بوابة معرفية تجمع أهم منصات الكتب الشيعية، إلى جانب قسم مستقل لكل عالم ومحاضر يضم محاضراته الصوتية، سلاسله المرئية، وأبرز مؤلفاته.',
  heroImageUrl: '/images/hero-library.jpg',
  platformsBannerUrl: '/images/grand_islamic_library_1796506544914.jpg',
  contactEmail: 'mishkatalmarefa@gmail.com',
  footerSummary: 'فهرس معرفي مفتوح لمنصات الكتب الشيعية ومحاضرات العلماء والخطباء.',
  footerDedication:
    'يُهْدَى ثَوَابُ هَذَا الْعَمَلِ إِلَى أَرْوَاحِ جَمِيعِ مَنْ مَاتُوا عَلَى وِلَايَةِ أَمِيرِ الْمُؤْمِنِينَ عَلِيِّ بْنِ أَبِي طَالِبٍ (عَلَيْهِ السَّلَامُ).',
  navItems: [
    { id: 'home', label: 'الرئيسية', visible: true },
    { id: 'platforms', label: 'منصات الكتب', visible: true },
    { id: 'scholars', label: 'العلماء والمحاضرون', visible: true },
    { id: 'hawza', label: 'دروس الحوزة', visible: true },
    { id: 'saved', label: 'المحفوظات', visible: true },
  ],
  featuredScholarIds: [
    'ahmed-alwaeli',
    'isa-qassim',
    'abdulazim-almuhtadi',
    'ali-alsistani',
    'muneer-alkhabbaz',
    'abdullah-alghuraifi',
  ],
  featuredHawzaIds: [
    'mantiq-almuzaffar',
    'lumah-aldimashqiyyah',
    'makasib-alansari',
    'kharij-alusul',
  ],
  defaultDarkMode: false,
  cacheVersion: 1,
  dataVersion: 1,
};

export interface CmsPlatformOverride {
  id: string;
  name: string;
  institution: string;
  category: Exclude<PlatformCategory, 'الكل'>;
  url: string;
  description: string;
  highlights: string[];
  bookCount: string;
  format: string;
  languages: string[];
  featured: boolean;
  deleted: boolean;
  isCustom: boolean;
}

export interface CmsScholarLectureCompact {
  id: string;
  title: string;
  series: string;
  type: 'audio' | 'video';
  duration: string;
  topic: string;
  url: string;
  youtubeId: string;
  summary: string;
}

export interface CmsScholarOverride {
  id: string;
  name: string;
  honorific: string;
  city: string;
  region: Exclude<ScholarRegion, 'الكل'>;
  specialty: Exclude<ScholarSpecialty, 'الكل'>;
  eraLabel: string;
  photo: string;
  websiteLabel: string;
  websiteUrl: string;
  instagramLabel: string;
  instagramUrl: string;
  shortBio: string;
  fullBio: string;
  youtubeChannelSearch: string;
  shiavoiceUrl: string;
  officialArchiveUrl: string;
  officialArchiveName: string;
  audioCountLabel: string;
  videoCountLabel: string;
  customLectures: CmsScholarLectureCompact[];
  deleted: boolean;
  isCustom: boolean;
}

export interface CmsBookOverride {
  id: string;
  scholarId: string;
  scholarName: string;
  staticIndex: number;
  title: string;
  category: string;
  platformName: string;
  platformUrl: string;
  pdfUrl: string;
  readUrl: string;
  summary: string;
  deleted: boolean;
  isCustom: boolean;
}

export interface ManagedBookRow extends ScholarBook {
  docId: string;
  scholarId: string;
  scholarName: string;
  staticIndex: number;
  isCustom: boolean;
  hasOverride: boolean;
}

export interface CmsHawzaOverride {
  id: string;
  stage: Exclude<HawzaStage, 'الكل'>;
  subject: string;
  title: string;
  author: string;
  shortDesc: string;
  pdfUrl: string;
  archiveEmbedUrl: string;
  eshiaUrl: string;
  pdfVolumes: { label: string; url: string }[];
  deleted: boolean;
  isCustom: boolean;
}

export type MediaSlot =
  | 'hero'
  | 'platforms_banner'
  | 'platform_modal'
  | 'scholar_fallback'
  | 'gallery';

export interface CmsMediaItem {
  id: string;
  title: string;
  url: string;
  alt: string;
  slot: MediaSlot;
  isBuiltIn?: boolean;
}

export const BUILTIN_MEDIA_ASSETS: CmsMediaItem[] = [
  {
    id: 'builtin-hero-library',
    title: 'صورة الواجهة الرئيسية (المكتبة التراثية)',
    url: '/images/hero-library.jpg',
    alt: 'قاعة مكتبة إسلامية تراثية تضم خزائن الكتب',
    slot: 'hero',
    isBuiltIn: true,
  },
  {
    id: 'builtin-platforms-banner',
    title: 'صورة غلاف دليل المنصات الرقمية',
    url: '/images/grand_islamic_library_1796506544914.jpg',
    alt: 'مكتبة إسلامية كبرى بتصميم معماري تراثي وأقواس مزخرفة',
    slot: 'platforms_banner',
    isBuiltIn: true,
  },
  {
    id: 'builtin-manuscript-desk',
    title: 'غلاف نافذة تفاصيل المنصات والمخطوطات',
    url: '/images/manuscript-desk.jpg',
    alt: 'طاولة مخطوطات ومطالعة تراثية',
    slot: 'platform_modal',
    isBuiltIn: true,
  },
  {
    id: 'builtin-courtyard-arch',
    title: 'الصورة البديلة لأرشيف العلماء',
    url: '/images/courtyard-arch.jpg',
    alt: 'رواق وأقواس معمارية تراثية',
    slot: 'scholar_fallback',
    isBuiltIn: true,
  },
  {
    id: 'builtin-lecture-hall',
    title: 'قاعة المحاضرات والبحث العلمي',
    url: '/images/lecture-hall.jpg',
    alt: 'قاعة المحاضرات العلمية',
    slot: 'gallery',
    isBuiltIn: true,
  },
];

export type InquiryCategory =
  | 'استفسار عام'
  | 'اقتراح كتاب أو عالم'
  | 'تصحيح معلومة'
  | 'دعم فني';

export type InquiryStatus = 'new' | 'reviewed' | 'replied';

export interface CmsInquiryItem {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  category: InquiryCategory;
  message: string;
  status: InquiryStatus;
  adminNote: string;
  repliedByEmail: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export type AuditAction = 'create' | 'update' | 'delete' | 'cache_purge' | 'login';

export interface CmsAuditLogItem {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: AuditAction;
  section: string;
  targetId: string;
  targetTitle: string;
  details: string;
  createdAtMs: number;
}

export interface AdminUserItem {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin';
  addedByUid: string;
  createdAtMs: number;
}

export interface PublicCmsOverlay {
  settings: CmsSiteSettings | null;
  platforms: Record<string, CmsPlatformOverride>;
  scholars: Record<string, CmsScholarOverride>;
  books: Record<string, CmsBookOverride>;
  hawza: Record<string, CmsHawzaOverride>;
  media: CmsMediaItem[];
}

export interface MergedCmsData {
  settings: CmsSiteSettings;
  platforms: BookPlatform[];
  scholars: Scholar[];
  hawzaCourses: HawzaCourse[];
  booksCatalog: ManagedBookRow[];
  mediaLibrary: CmsMediaItem[];
  overrideCounts: {
    platforms: number;
    scholars: number;
    books: number;
    hawza: number;
    media: number;
  };
  lectureHelper?: (raw: CmsScholarLectureCompact, scholarName: string) => ScholarLecture;
}
