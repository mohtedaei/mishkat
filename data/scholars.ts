export type ScholarSpecialty =
  | 'الكل'
  | 'الفقه والأصول'
  | 'العقائد والفكر'
  | 'التفسير والقرآن'
  | 'الأخلاق والسلوك'
  | 'المنبر الحسيني والسيرة';

export type ScholarRegion =
  | 'الكل'
  | 'البحرين'
  | 'العراق'
  | 'السعودية والخليج'
  | 'إيران'
  | 'لبنان'
  | 'دول العالم';

export interface LectureChapter {
  time: string;
  label: string;
}

export interface ScholarLecture {
  id: string;
  title: string;
  series: string;
  type: 'audio' | 'video';
  duration: string;
  durationSec: number;
  topic: string;
  era: string;
  summary: string;
  keyPoints: LectureChapter[];
  youtubeId: string;
  youtubeSearchUrl: string;
  archiveUrl: string;
  audioStreamUrl?: string;
  sourceUrl?: string;
  sourceName?: string;
}

export interface ScholarBook {
  title: string;
  category: string;
  platformName: string;
  platformUrl: string;
}

export interface Scholar {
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
  instagramUrl: string | null;
  shortBio: string;
  fullBio: string;
  youtubeChannelSearch: string;
  shiavoiceUrl?: string;
  officialArchiveUrl: string;
  officialArchiveName: string;
  audioCountLabel: string;
  videoCountLabel: string;
  books: ScholarBook[];
  audioLectures: ScholarLecture[];
  videoLectures: ScholarLecture[];
}

export const SCHOLAR_SPECIALTIES: ScholarSpecialty[] = [
  'الكل',
  'الفقه والأصول',
  'العقائد والفكر',
  'التفسير والقرآن',
  'الأخلاق والسلوك',
  'المنبر الحسيني والسيرة',
];

export const SCHOLAR_REGIONS: ScholarRegion[] = [
  'الكل',
  'البحرين',
  'العراق',
  'السعودية والخليج',
  'إيران',
  'لبنان',
  'دول العالم',
];

function ytWatch(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

function ytSearch(q: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
}

export const SCHOLARS: Scholar[] = [
  {
    "id": "ahmed-alwaeli",
    "name": "الشيخ الدكتور أحمد الوائلي",
    "honorific": "عميد المنبر الحسيني (رحمه الله)",
    "city": "النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "1928 – 2003م",
    "photo": "/images/scholars/ahmed-alwaeli.jpg",
    "websiteLabel": "al-waely.net",
    "websiteUrl": "https://al-waely.net",
    "instagramLabel": "أرشيف تراث الوائلي (توفي 2003م — لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "مرجع أساسي في الخطابة الحسينية الواعية التي تجمع بين الأدب والتاريخ والتفسير والتحليل العلمي الرصين.",
    "fullBio": "وُلد في النجف الأشرف ونشأ في حوزتها العلمية، وحصل على الدكتوراه من جامعة القاهرة. يُلقّب بعميد المنبر الحسيني لما أحدثه من نقلة نوعية في الخطاب الديني القائم على الاستدلال القرآني، والتحليل الاجتماعي، والأدب العربي الرفيع.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%88%D8%A7%D8%A6%D9%84%D9%8A%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://al-waely.net",
    "officialArchiveName": "الموقع الرسمي لتراث الشيخ الوائلي",
    "audioCountLabel": "+420 محاضرة صوتية",
    "videoCountLabel": "+260 محاضرة مرئية",
    "books": [
      {
        "title": "هوية التشيع",
        "category": "العقائد والتاريخ",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "من فقه الجنس في قنواته المذهبية",
        "category": "الفقه المقارن",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "تفسير القرآن من وحي المنبر",
        "category": "التفسير",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "audioLectures": [
      {
        "id": "ahmed-alwaeli-sv-1",
        "title": "سؤال وجواب - 11",
        "series": "أسئله و اجوبه",
        "type": "audio",
        "duration": "1:36:39",
        "durationSec": 5799,
        "topic": "الفكر الإسلامي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ الدكتور أحمد الوائلي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أسئله و اجوبه).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "32:13",
            "label": "محور البحث: سؤال وجواب - 11"
          },
          {
            "time": "64:26",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Z_9GE8CJu_g",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Z_9GE8CJu_g",
        "archiveUrl": "https://shiavoice.com/play-hwtf7",
        "audioStreamUrl": "https://shiavoice.com/stream-hwtf7",
        "sourceUrl": "https://shiavoice.com/play-hwtf7",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ahmed-alwaeli-sv-2",
        "title": "سؤال وجواب - 7",
        "series": "أسئله و اجوبه",
        "type": "audio",
        "duration": "1:08:49",
        "durationSec": 4129,
        "topic": "الأخلاق والعبادات",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ الدكتور أحمد الوائلي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أسئله و اجوبه).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "22:56",
            "label": "محور البحث: سؤال وجواب - 7"
          },
          {
            "time": "45:52",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "VTL09R666mA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=VTL09R666mA",
        "archiveUrl": "https://shiavoice.com/play-es9wd",
        "audioStreamUrl": "https://shiavoice.com/stream-es9wd",
        "sourceUrl": "https://shiavoice.com/play-es9wd",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ahmed-alwaeli-sv-3",
        "title": "سؤال وجواب - 9",
        "series": "أسئله و اجوبه",
        "type": "audio",
        "duration": "1:03:35",
        "durationSec": 3815,
        "topic": "الفكر الإسلامي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ الدكتور أحمد الوائلي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أسئله و اجوبه).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "21:11",
            "label": "محور البحث: سؤال وجواب - 9"
          },
          {
            "time": "42:23",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Z_9GE8CJu_g",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Z_9GE8CJu_g",
        "archiveUrl": "https://shiavoice.com/play-g29nt",
        "audioStreamUrl": "https://shiavoice.com/stream-g29nt",
        "sourceUrl": "https://shiavoice.com/play-g29nt",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "waeli-v1",
        "title": "الذين يحملون العرش ومن حوله يسبحون بحمد ربهم",
        "series": "سلسلة التفسير الموضوعي",
        "type": "video",
        "duration": "51:29",
        "durationSec": 3089,
        "topic": "التفسير والعقائد",
        "era": "أرشيف مرئي موثق",
        "summary": "محاضرة مرئية تتناول دلالات آيات سورة غافر حول علاقة الملائكة بالمؤمنين وحقيقة التوبة والرحمة الإلهية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "السياق القرآني في سورة غافر"
          },
          {
            "time": "19:00",
            "label": "استغفار حملة العرش للمؤمنين"
          },
          {
            "time": "40:15",
            "label": "آثار الإيمان والتوبة الصادقة"
          }
        ],
        "youtubeId": "1VWun6uzhBs",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=1VWun6uzhBs",
        "archiveUrl": "https://al-waely.net"
      },
      {
        "id": "waeli-v2",
        "title": "مختارات من بحوث الشيخ الوائلي في الصلاة والأرزاق والأسرة",
        "series": "الموسوعة المنبرية الكاملة",
        "type": "video",
        "duration": "5:43:44",
        "durationSec": 20624,
        "topic": "التفسير والاجتماع",
        "era": "أرشيف مرئي موسع",
        "summary": "تجميع متواصل لأبرز المجالس الفكرية والاجتماعية للشيخ الوائلي حول بناء الأسرة وقوانين الرزق والعبادة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أحكام الرزق والبركة في القرآن"
          },
          {
            "time": "01:45:00",
            "label": "التوازن الأسري وتربية الأبناء"
          },
          {
            "time": "03:30:00",
            "label": "التربية الروحية بالصلاة"
          }
        ],
        "youtubeId": "lREHkSla10E",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=lREHkSla10E",
        "archiveUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-48"
  },
  {
    "id": "kamal-alhaydari",
    "name": "السيد كمال الحيدري",
    "honorific": "آية الله والمفكر الإسلامي",
    "city": "كربلاء · قم المقدسة",
    "region": "العراق",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر (مواليد 1956م)",
    "photo": "/images/scholars/kamal-alhaydari.jpg",
    "websiteLabel": "alhaydari.com",
    "websiteUrl": "https://alhaydari.com",
    "instagramLabel": "@kamalalhaidari",
    "instagramUrl": "https://www.instagram.com/kamalalhaidari",
    "shortBio": "عالم دين ومفكر معاصر اشتهر بدروسه الحوزوية في الفلسفة والعرفان وبرامجه الحوارية في العقيدة وتجديد الفكر.",
    "fullBio": "وُلد في كربلاء المقدسة ودرس في حوزتي النجف الأشرف وقم المقدسة على يد كبار الأعلام كالسيد محمد باقر الصدر والسيد الخوئي. قدّم مئات السلاسل في التفسير الموضوعي، الفلسفة الإسلامية، علم الكلام الجديد، ومراجعات في التراث الحديثي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3%20%D9%88%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%83%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%AD%D9%8A%D8%AF%D8%B1%D9%8A",
    "officialArchiveUrl": "https://alhaydari.com",
    "officialArchiveName": "الموقع الرسمي للسيد كمال الحيدري",
    "audioCountLabel": "+1,200 درس صوتي",
    "videoCountLabel": "+950 حلقة مرئية",
    "books": [
      {
        "title": "أصول التفسير والتأويل",
        "category": "علوم القرآن",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "دروس في الحكمة المتعالية",
        "category": "الفلسفة والعرفان",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      },
      {
        "title": "منطق فهم القرآن",
        "category": "مناهج التفسير",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "kamal-alhaydari-sv-1",
        "title": "حديث الثقلين سنده ودلالته 3",
        "series": "الأطروحة المهدوية",
        "type": "audio",
        "duration": "57:21",
        "durationSec": 3441,
        "topic": "العقائد والفكر",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد كمال الحيدري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأطروحة المهدوية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "19:07",
            "label": "محور البحث: حديث الثقلين سنده ودلالته 3"
          },
          {
            "time": "38:14",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "vgrlAMyQZ24",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vgrlAMyQZ24",
        "archiveUrl": "https://shiavoice.com/play-RKdry",
        "audioStreamUrl": "https://shiavoice.com/stream-RKdry",
        "sourceUrl": "https://shiavoice.com/play-RKdry",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "kamal-alhaydari-sv-2",
        "title": "حديث الثقلين سنده ودلالته 10",
        "series": "الأطروحة المهدوية",
        "type": "audio",
        "duration": "56:32",
        "durationSec": 3392,
        "topic": "الفلسفة والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد كمال الحيدري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأطروحة المهدوية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "18:50",
            "label": "محور البحث: حديث الثقلين سنده ودلالته 10"
          },
          {
            "time": "37:41",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "9gAE6-TLlxE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=9gAE6-TLlxE",
        "archiveUrl": "https://shiavoice.com/play-kvjUQ",
        "audioStreamUrl": "https://shiavoice.com/stream-kvjUQ",
        "sourceUrl": "https://shiavoice.com/play-kvjUQ",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "kamal-alhaydari-sv-3",
        "title": "حديث الثقلين سنده ودلالته 4",
        "series": "الأطروحة المهدوية",
        "type": "audio",
        "duration": "56:19",
        "durationSec": 3379,
        "topic": "العقائد والفكر",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد كمال الحيدري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأطروحة المهدوية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "18:46",
            "label": "محور البحث: حديث الثقلين سنده ودلالته 4"
          },
          {
            "time": "37:32",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "vgrlAMyQZ24",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vgrlAMyQZ24",
        "archiveUrl": "https://shiavoice.com/play-GNm6I",
        "audioStreamUrl": "https://shiavoice.com/stream-GNm6I",
        "sourceUrl": "https://shiavoice.com/play-GNm6I",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "haydari-v1",
        "title": "من هو أول ما خلق الله؟ — دراسة حديثية وكلامية",
        "series": "برنامج مطارحات في العقيدة",
        "type": "video",
        "duration": "55:18",
        "durationSec": 3318,
        "topic": "العقائد والحديث",
        "era": "حلقات تلفزيونية",
        "summary": "عرض ومناقشة لأقوال الفلاسفة والمتكلمين والمحدثين حول حقيقة الصادر الأول والنور المحمدي في الروايات.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الروايات الواردة في أول المخلوقات"
          },
          {
            "time": "22:00",
            "label": "التحليل الفلسفي لقاعدة الواحد"
          },
          {
            "time": "41:30",
            "label": "الجمع بين النصوص الروائية"
          }
        ],
        "youtubeId": "y0Zw7uuJHs8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=y0Zw7uuJHs8",
        "archiveUrl": "https://alhaydari.com"
      },
      {
        "id": "haydari-v2",
        "title": "مقتطف حواري من برنامج مطارحات في العقيدة",
        "series": "مطارحات في العقيدة",
        "type": "video",
        "duration": "01:24",
        "durationSec": 84,
        "topic": "العقائد",
        "era": "حلقات تلفزيونية",
        "summary": "مقطع حواري مباشر يوضح أهمية إتاحة الوقت الكافي للبحث العلمي وتفصيل الأدلة في الحوارات العقدية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "المداخلة الحوارية"
          },
          {
            "time": "00:45",
            "label": "توجيه الحوار العلمي"
          }
        ],
        "youtubeId": "hkFkLcA-OXk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=hkFkLcA-OXk",
        "archiveUrl": "https://alhaydari.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-322"
  },
  {
    "id": "habib-alkadhimi",
    "name": "الشيخ حبيب الكاظمي",
    "honorific": "العالم والمربي الأخلاقي",
    "city": "الكويت · النجف الأشرف وقم",
    "region": "السعودية والخليج",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/habib-alkadhimi.jpg",
    "websiteLabel": "alseraj.net",
    "websiteUrl": "https://alseraj.net",
    "instagramLabel": "ينشر عبر موقع شبكة السراج وقناة المعارف (لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "أحد أبرز المربين الروحيين في العالم الإسلامي، اشتهر بمحاضراته في تهذيب النفس وأسرار الصلاة والتدبر القرآني.",
    "fullBio": "تلقى علومه الحوزوية في النجف الأشرف وقم المقدسة وتتلمذ على يد كبار العرفاء والفقهاء كالشيخ محمد تقي بهجت والشيخ الوحيد الخراساني. تميز بأسلوبه التربوي الهادئ المؤثر الذي يربط بين السلوك العملي والآيات القرآنية والأدعية المأثورة.",
    "youtubeChannelSearch": "https://www.youtube.com/@habibalkazemi",
    "officialArchiveUrl": "https://alseraj.net",
    "officialArchiveName": "شبكة السراج في الطريق إلى الله",
    "audioCountLabel": "+890 محاضرة صوتية",
    "videoCountLabel": "+640 حلقة مرئية",
    "books": [
      {
        "title": "الوصايا الأربعون",
        "category": "الأخلاق والسلوك",
        "platformName": "شبكة السراج",
        "platformUrl": "https://alseraj.net"
      },
      {
        "title": "أسرار الصلاة وحضور القلب",
        "category": "العبادات والعرفان",
        "platformName": "مكتبة الروضة الحيدرية",
        "platformUrl": "https://www.haydarya.com"
      },
      {
        "title": "وقفات مع سورة الفجر",
        "category": "التدبر القرآني",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "habib-alkadhimi-sv-1",
        "title": "أسباب قسوة القلب",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "56:25",
        "durationSec": 3385,
        "topic": "الأخلاق والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ حبيب الكاظمي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "18:48",
            "label": "محور البحث: أسباب قسوة القلب"
          },
          {
            "time": "37:36",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "oF_BYiODnpU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=oF_BYiODnpU",
        "archiveUrl": "https://shiavoice.com/play-00fmw",
        "audioStreamUrl": "https://shiavoice.com/stream-00fmw",
        "sourceUrl": "https://shiavoice.com/play-00fmw",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "habib-alkadhimi-sv-2",
        "title": "خضراء الدمن",
        "series": "أسرة سعيدة",
        "type": "audio",
        "duration": "47:27",
        "durationSec": 2847,
        "topic": "الأخلاق والعرفان",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ حبيب الكاظمي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أسرة سعيدة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:49",
            "label": "محور البحث: خضراء الدمن"
          },
          {
            "time": "31:38",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "I_pAKWCJMLw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=I_pAKWCJMLw",
        "archiveUrl": "https://shiavoice.com/play-n5td7",
        "audioStreamUrl": "https://shiavoice.com/stream-n5td7",
        "sourceUrl": "https://shiavoice.com/play-n5td7",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "habib-alkadhimi-sv-3",
        "title": "الابتعاد عن التوتر",
        "series": "أسرة سعيدة",
        "type": "audio",
        "duration": "41:59",
        "durationSec": 2519,
        "topic": "الأخلاق والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ حبيب الكاظمي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أسرة سعيدة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:59",
            "label": "محور البحث: الابتعاد عن التوتر"
          },
          {
            "time": "27:59",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "oF_BYiODnpU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=oF_BYiODnpU",
        "archiveUrl": "https://shiavoice.com/play-3gu03",
        "audioStreamUrl": "https://shiavoice.com/stream-3gu03",
        "sourceUrl": "https://shiavoice.com/play-3gu03",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "kadhimi-v1",
        "title": "كيف نواجه الشهوات في هذا العصر؟",
        "series": "سلسلة الحصانة الإيمانية",
        "type": "video",
        "duration": "49:51",
        "durationSec": 2991,
        "topic": "الأخلاق والشباب",
        "era": "قناة المعارف والسراج",
        "summary": "معالجة واقعية وتربوية لسبل صيانة القلب والعين والفكر في عصر الانفتاح الرقمي والفتن.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تشخيص التحديات المعاصرة"
          },
          {
            "time": "17:20",
            "label": "سلاح الاستعانة بالله والحياء"
          },
          {
            "time": "35:50",
            "label": "توجيهات عملية للشباب"
          }
        ],
        "youtubeId": "_oAGB0dmYzs",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=_oAGB0dmYzs",
        "archiveUrl": "https://alseraj.net"
      },
      {
        "id": "kadhimi-v2",
        "title": "هل القرب من الله سبحانه يختص بالعرفاء؟",
        "series": "تأملات في السلوك إلى الله",
        "type": "video",
        "duration": "55:18",
        "durationSec": 3318,
        "topic": "السلوك والروحانيات",
        "era": "لقاءات مرئية",
        "summary": "بيان ميسّر يفتح باب الأمل لكل مؤمن في نيل القرب الإلهي عبر أداء الفرائض والصدق في النية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "باب القرب مفتوح للجميع"
          },
          {
            "time": "20:10",
            "label": "أهمية الإخلاص في الأعمال اليومية"
          },
          {
            "time": "40:40",
            "label": "أثر الدعاء والمناجاة"
          }
        ],
        "youtubeId": "Fa75m6QJVQ4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Fa75m6QJVQ4",
        "archiveUrl": "https://alseraj.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-1406"
  },
  {
    "id": "muneer-alkhabbaz",
    "name": "السيد منير الخباز",
    "honorific": "آية الله والباحث الفلسفي",
    "city": "القطيف · السعودية",
    "region": "السعودية والخليج",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/muneer-alkhabbaz.jpg",
    "websiteLabel": "alkhabaaz.com",
    "websiteUrl": "https://alkhabaaz.com",
    "instagramLabel": "@almoneerorg",
    "instagramUrl": "https://www.instagram.com/almoneerorg",
    "shortBio": "عالم دين ومحاضر فكري بارز يتميز بعمق الطرح الفلسفي والعقائدي ومعالجة قضايا الأسرة وفلسفة التاريخ.",
    "fullBio": "تدرج في الدراسات الحوزوية العليا في النجف الأشرف وقم، ويُعد من أبرز الأساتذة والمفكرين المعاصرين في الساحة الخليجية والعراقية. تتسم محاضراته بالجمع بين الدقة العلمية الحوزوية ومخاطبة تساؤلات الشباب والجامعة.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D9%86%D9%8A%D8%B1%20%D8%A7%D9%84%D8%AE%D8%A8%D8%A7%D8%B2%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://alkhabaaz.com",
    "officialArchiveName": "شبكة المنير — الموقع الرسمي",
    "audioCountLabel": "+760 محاضرة صوتية",
    "videoCountLabel": "+580 محاضرة مرئية",
    "books": [
      {
        "title": "الرافد في علم الأصول",
        "category": "أصول الفقه",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "المنبر الحسيني وقضايا العصر",
        "category": "الفكر الإسلامي",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "muneer-alkhabbaz-sv-1",
        "title": "مامدى حاجتنا للعبادة",
        "series": "إشراقات",
        "type": "audio",
        "duration": "6:24",
        "durationSec": 384,
        "topic": "الفلسفة والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد منير الخباز مأخوذة مباشرة من مكتبة موقع صوت الشيعة (إشراقات).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "02:08",
            "label": "محور البحث: مامدى حاجتنا للعبادة"
          },
          {
            "time": "04:16",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "nS3Ld4F2Tsk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=nS3Ld4F2Tsk",
        "archiveUrl": "https://shiavoice.com/play-1rRrP",
        "audioStreamUrl": "https://shiavoice.com/stream-1rRrP",
        "sourceUrl": "https://shiavoice.com/play-1rRrP",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "muneer-alkhabbaz-sv-2",
        "title": "لماذا لانصل الى معرفة الله بالدليل الحسي",
        "series": "إشراقات",
        "type": "audio",
        "duration": "5:56",
        "durationSec": 356,
        "topic": "التربية والروحانيات",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد منير الخباز مأخوذة مباشرة من مكتبة موقع صوت الشيعة (إشراقات).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "01:58",
            "label": "محور البحث: لماذا لانصل الى معرفة الله بالدليل ا"
          },
          {
            "time": "03:57",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "r4_yaF6DlTc",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=r4_yaF6DlTc",
        "archiveUrl": "https://shiavoice.com/play-1RrNR",
        "audioStreamUrl": "https://shiavoice.com/stream-1RrNR",
        "sourceUrl": "https://shiavoice.com/play-1RrNR",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "muneer-alkhabbaz-sv-3",
        "title": "قوة الإرادة وصلابة الموقف",
        "series": "إشراقات",
        "type": "audio",
        "duration": "5:50",
        "durationSec": 350,
        "topic": "الفلسفة والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد منير الخباز مأخوذة مباشرة من مكتبة موقع صوت الشيعة (إشراقات).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "01:56",
            "label": "محور البحث: قوة الإرادة وصلابة الموقف"
          },
          {
            "time": "03:53",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "nS3Ld4F2Tsk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=nS3Ld4F2Tsk",
        "archiveUrl": "https://shiavoice.com/play-1rqeH",
        "audioStreamUrl": "https://shiavoice.com/stream-1rqeH",
        "sourceUrl": "https://shiavoice.com/play-1rqeH",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "khabbaz-v1",
        "title": "كيف نشأ الكون؟ — حوار الفلسفة والعلم",
        "series": "بحوث في الخلق والتوحيد",
        "type": "video",
        "duration": "52:07",
        "durationSec": 3127,
        "topic": "الفلسفة والعقائد",
        "era": "محاضرات مرئية",
        "summary": "دراسة مقارنة بين نظريات الفيزياء الكونية الحديثة والبرهان الفلسفي على حاجة الكون إلى مبدأ واجب الوجود.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الكون بين الفيزياء والميتافيزيقا"
          },
          {
            "time": "21:10",
            "label": "قانون العلية واستحالة التسلسل"
          },
          {
            "time": "38:20",
            "label": "النظام الدقيق والغائية"
          }
        ],
        "youtubeId": "Vz1_7LyY8RM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Vz1_7LyY8RM",
        "archiveUrl": "https://alkhabaaz.com"
      },
      {
        "id": "khabbaz-v2",
        "title": "فلسفة آية الكرسي وأسرارها العقدية",
        "series": "التفسير الموضوعي للقرآن",
        "type": "video",
        "duration": "46:52",
        "durationSec": 2812,
        "topic": "التفسير",
        "era": "مجالس قرآنية",
        "summary": "قراءة معمّقة في مفردات القيومية والعلم المحيط والكرسي في أعظم آية في كتاب الله.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "معنى الحي القيوم"
          },
          {
            "time": "20:40",
            "label": "دلالة الكرسي وسعة العلم الإلهي"
          },
          {
            "time": "37:10",
            "label": "لا إكراه في الدين"
          }
        ],
        "youtubeId": "1OegmzgVhjg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=1OegmzgVhjg",
        "archiveUrl": "https://alkhabaaz.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-1018"
  },
  {
    "id": "sabah-shabbar",
    "name": "السيد صباح شبر",
    "honorific": "عالم الدين وأستاذ الفقه",
    "city": "الكويت",
    "region": "السعودية والخليج",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/sabah-shabbar.jpg",
    "websiteLabel": "shiavoice.com",
    "websiteUrl": "https://shiavoice.com",
    "instagramLabel": "مجالس الكويت (لا يوجد حساب شخصي مستقل)",
    "instagramUrl": null,
    "shortBio": "فقيه ومحاضر بارز يُعنى بتدريس الأبحاث الفقهية العالية وشرح العروة الوثقى وتقديم البرامج الشرعية الميسرة.",
    "fullBio": "نشأ في بيت علمي عريق بالكويت ودرس المقدمات والسطوح والبحث الخارج على أيدي كبار مراجع الحوزة. يُعرف بدروسه اليومية المنتظمة في الفقه والأصول وتفسير القرآن والإجابة عن المسائل الفقهية المعاصرة بأسلوب واضح رصين.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B5%D8%A8%D8%A7%D8%AD%20%D8%B4%D8%A8%D8%B1%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%88%D8%AF%D8%B1%D9%88%D8%B3",
    "officialArchiveUrl": "https://shiavoice.com",
    "officialArchiveName": "أرشيف صوت الشيعة والمرجع الإلكتروني",
    "audioCountLabel": "+980 درس ومحاضرة",
    "videoCountLabel": "+720 حلقة مرئية",
    "books": [
      {
        "title": "دروس في شرح العروة الوثقى",
        "category": "الفقه الاستدلالي",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "فقه المعاملات المصرفية والمعاصرة",
        "category": "الفقه المعاصر",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "sabah-shabbar-sv-1",
        "title": "التردد في إكمال أو قطع العبادات كالصلاة مثلا",
        "series": "أحكام فقهية",
        "type": "audio",
        "duration": "9:53",
        "durationSec": 593,
        "topic": "التفسير والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد صباح شبر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أحكام فقهية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "03:17",
            "label": "محور البحث: التردد في إكمال أو قطع العبادات كالص"
          },
          {
            "time": "06:35",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zxELSvqCi_Y",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zxELSvqCi_Y",
        "archiveUrl": "https://shiavoice.com/play-4wZ0Q",
        "audioStreamUrl": "https://shiavoice.com/stream-4wZ0Q",
        "sourceUrl": "https://shiavoice.com/play-4wZ0Q",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "sabah-shabbar-sv-2",
        "title": "تسبيح السيدة الزهراء عليها السلام",
        "series": "أحكام فقهية",
        "type": "audio",
        "duration": "9:07",
        "durationSec": 547,
        "topic": "الفقه العباداتي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد صباح شبر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أحكام فقهية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "03:02",
            "label": "محور البحث: تسبيح السيدة الزهراء عليها السلام"
          },
          {
            "time": "06:04",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "KRyyyiMfo5Y",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=KRyyyiMfo5Y",
        "archiveUrl": "https://shiavoice.com/play-4yn0A",
        "audioStreamUrl": "https://shiavoice.com/stream-4yn0A",
        "sourceUrl": "https://shiavoice.com/play-4yn0A",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "sabah-shabbar-sv-3",
        "title": "ما هي الصلوات الواجبة المفروضه على المكلفين",
        "series": "أحكام فقهية",
        "type": "audio",
        "duration": "7:10",
        "durationSec": 430,
        "topic": "التفسير والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد صباح شبر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أحكام فقهية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "02:23",
            "label": "محور البحث: ما هي الصلوات الواجبة المفروضه على ا"
          },
          {
            "time": "04:46",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zxELSvqCi_Y",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zxELSvqCi_Y",
        "archiveUrl": "https://shiavoice.com/play-1fD8J",
        "audioStreamUrl": "https://shiavoice.com/stream-1fD8J",
        "sourceUrl": "https://shiavoice.com/play-1fD8J",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "shabbar-v1",
        "title": "ليتفقهوا في الدين — حكم شرعي مستفاد من قصة روائية",
        "series": "برنامج ليتفقهوا في الدين",
        "type": "video",
        "duration": "26:30",
        "durationSec": 1590,
        "topic": "الفقه والاستنباط",
        "era": "دروس مرئية",
        "summary": "شرح تعليمي لطريقة استخراج الحكم الشرعي من النصوص الروائية مع تطبيق عملي واضح وميسر.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "عرض الرواية وسندها"
          },
          {
            "time": "10:45",
            "label": "دلالة الألفاظ الفقهية"
          },
          {
            "time": "20:10",
            "label": "التطبيق الشرعي المعاصر"
          }
        ],
        "youtubeId": "EadizasB6-Y",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=EadizasB6-Y",
        "archiveUrl": "https://lib.eshia.ir"
      },
      {
        "id": "shabbar-v2",
        "title": "عشرة أجوبة فقهية قصيرة ومفيدة",
        "series": "الاستفتاءات الشرعية",
        "type": "video",
        "duration": "13:50",
        "durationSec": 830,
        "topic": "الفقه اليومي",
        "era": "لقاءات أسبوعية",
        "summary": "إجابات مركزة ومباشرة عن أبرز المسائل الشرعية المتكررة في الطهارة والصلاة والمعاملات.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مسائل الوضوء والصلاة"
          },
          {
            "time": "06:00",
            "label": "أحكام الخمس والزكاة"
          },
          {
            "time": "10:30",
            "label": "توضيحات في المعاملات"
          }
        ],
        "youtubeId": "vvOO3bR58b4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vvOO3bR58b4",
        "archiveUrl": "https://shiavoice.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2598"
  },
  {
    "id": "jafar-alibrahimi",
    "name": "الشيخ جعفر الإبراهيمي",
    "honorific": "الخطيب الحسيني",
    "city": "النجف وكربلاء · العراق",
    "region": "العراق",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/jafar-alibrahimi.jpg",
    "websiteLabel": "youtube.com/@Jaafar.AlIbrahimi",
    "websiteUrl": "https://www.youtube.com/@Jaafar.AlIbrahimi",
    "instagramLabel": "ينشر عبر القناة الرسمية وشبكات المنبر الحسيني",
    "instagramUrl": null,
    "shortBio": "خطيب حسيني جماهيري بارز تتميز مجالسه بملامسة الهموم الاجتماعية واستخلاص العِبر التاريخية والأخلاقية.",
    "fullBio": "يُعد من أشهر خطباء المنبر الحسيني في العراق والعالم العربي، عُرف بصوته المؤثر وقدرته على مزج القصيدة الحسينية بالعظة الاجتماعية والتاريخية، وله مشاركات واسعة في العتبات المقدسة والمحافل الكبرى.",
    "youtubeChannelSearch": "https://www.youtube.com/@Jaafar.AlIbrahimi",
    "officialArchiveUrl": "https://www.youtube.com/@Jaafar.AlIbrahimi",
    "officialArchiveName": "القناة الرسمية للشيخ جعفر الإبراهيمي",
    "audioCountLabel": "+610 مجلساً صوتياً",
    "videoCountLabel": "+520 مجلساً مرئياً",
    "books": [
      {
        "title": "ملامح الخطاب الحسيني المعاصر",
        "category": "السيرة والخطابة",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "jafar-alibrahimi-sv-1",
        "title": "الصديقة الزهراء تجسيد المرأة المثالية في الإسلام",
        "series": "الأيام الفاطمية 1429 هـ",
        "type": "audio",
        "duration": "55:41",
        "durationSec": 3341,
        "topic": "الأخلاق والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ جعفر الإبراهيمي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1429 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "18:33",
            "label": "محور البحث: الصديقة الزهراء تجسيد المرأة المثالي"
          },
          {
            "time": "37:07",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zvDW8gT2kss",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zvDW8gT2kss",
        "archiveUrl": "https://shiavoice.com/play-PJ9jR",
        "audioStreamUrl": "https://shiavoice.com/stream-PJ9jR",
        "sourceUrl": "https://shiavoice.com/play-PJ9jR",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "jafar-alibrahimi-sv-2",
        "title": "اذ قالوا ليوسف واخوه احب الى ابينا منا ونحن عصبة ان ابانا لفي ضلال مبين",
        "series": "الأيام الفاطمية 1429 هـ",
        "type": "audio",
        "duration": "55:21",
        "durationSec": 3321,
        "topic": "السيرة الحسينية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ جعفر الإبراهيمي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1429 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "18:27",
            "label": "محور البحث: اذ قالوا ليوسف واخوه احب الى ابينا م"
          },
          {
            "time": "36:54",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "tyLy39afhNU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tyLy39afhNU",
        "archiveUrl": "https://shiavoice.com/play-WjaYk",
        "audioStreamUrl": "https://shiavoice.com/stream-WjaYk",
        "sourceUrl": "https://shiavoice.com/play-WjaYk",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "jafar-alibrahimi-sv-3",
        "title": "واتقوا فتنه لا تصيبن الذين ظلموا منكم خاصه واعلموا ان الله شديد العقاب",
        "series": "الأيام الفاطمية 1429 هـ",
        "type": "audio",
        "duration": "52:56",
        "durationSec": 3176,
        "topic": "الأخلاق والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ جعفر الإبراهيمي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1429 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "17:38",
            "label": "محور البحث: واتقوا فتنه لا تصيبن الذين ظلموا منك"
          },
          {
            "time": "35:17",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zvDW8gT2kss",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zvDW8gT2kss",
        "archiveUrl": "https://shiavoice.com/play-dpb83",
        "audioStreamUrl": "https://shiavoice.com/stream-dpb83",
        "sourceUrl": "https://shiavoice.com/play-dpb83",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "ibrahimi-v1",
        "title": "من السنن الكونية: لكل موسى فرعون",
        "series": "محاضرات الصحن الحسيني",
        "type": "video",
        "duration": "1:00:34",
        "durationSec": 3634,
        "topic": "التاريخ والقرآن",
        "era": "مجلس مرئي كامل",
        "summary": "قراءة تاريخية وقرآنية في صراع الحق والباطل عبر العصور، وكيف ينصر الله المستضعفين بالبصيرة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قوانين الصراع في القرآن الكريم"
          },
          {
            "time": "25:10",
            "label": "دور الوعي الشعبي في مقاومة الطغيان"
          },
          {
            "time": "45:00",
            "label": "ثورة كربلاء امتداد لخط الأنبياء"
          }
        ],
        "youtubeId": "SxUZIwPOSo8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=SxUZIwPOSo8",
        "archiveUrl": "https://www.youtube.com/@Jaafar.AlIbrahimi"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2575"
  },
  {
    "id": "baqer-alfali",
    "name": "السيد محمد باقر الفالي",
    "honorific": "الخطيب الحسيني (رحمه الله)",
    "city": "كربلاء المقدسة · العراق",
    "region": "العراق",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "1957 – 2023م",
    "photo": "/images/scholars/baqer-alfali.jpg",
    "websiteLabel": "shiavoice.com",
    "websiteUrl": "https://shiavoice.com",
    "instagramLabel": "أرشيف المنبر الحسيني (توفي 2023م — لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "أحد أبرز أعمدة المنبر الحسيني في العقود الأخيرة، عُرف بنبرته الحماسية وجولاته التبليغية والدفاع عن الشعائر.",
    "fullBio": "وُلد في كربلاء المقدسة ودرس في حوزتي النجف وقم وحصل على شهادة جامعية في العلوم السياسية. امتاز خطابه بالحيوية والجمع بين التاريخ والأدب وإحياء الشعائر الحسينية في العراق والخليج وأوروبا وأمريكا.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%81%D8%A7%D9%84%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://shiavoice.com",
    "officialArchiveName": "أرشيف صوت الشيعة والمنبر الحسيني",
    "audioCountLabel": "+780 محاضرة صوتية",
    "videoCountLabel": "+690 محاضرة مرئية",
    "books": [
      {
        "title": "النهضة الحسينية في الضمير الإنساني",
        "category": "الشعائر والتاريخ",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "baqer-alfali-sv-1",
        "title": "اثر الأخلاق الإسلامية في بناء المجتمع الإنساني والإسلامي - 19",
        "series": "آثار الأخلاق الإسلامية",
        "type": "audio",
        "duration": "1:33:19",
        "durationSec": 5599,
        "topic": "الأخلاق والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد باقر الفالي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (آثار الأخلاق الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "31:06",
            "label": "محور البحث: اثر الأخلاق الإسلامية في بناء المجتم"
          },
          {
            "time": "62:12",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Cd90-LjSZjw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Cd90-LjSZjw",
        "archiveUrl": "https://shiavoice.com/play-L7D0C",
        "audioStreamUrl": "https://shiavoice.com/stream-L7D0C",
        "sourceUrl": "https://shiavoice.com/play-L7D0C",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alfali-sv-2",
        "title": "اثر الأخلاق الإسلامية في بناء المجتمع الإنساني والإسلامي - 21",
        "series": "آثار الأخلاق الإسلامية",
        "type": "audio",
        "duration": "1:30:11",
        "durationSec": 5411,
        "topic": "العقيدة والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد باقر الفالي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (آثار الأخلاق الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "30:03",
            "label": "محور البحث: اثر الأخلاق الإسلامية في بناء المجتم"
          },
          {
            "time": "60:07",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "A4RTAwftfxo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=A4RTAwftfxo",
        "archiveUrl": "https://shiavoice.com/play-xM2x6",
        "audioStreamUrl": "https://shiavoice.com/stream-xM2x6",
        "sourceUrl": "https://shiavoice.com/play-xM2x6",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alfali-sv-3",
        "title": "اثر الأخلاق الإسلامية في بناء المجتمع الإنساني والإسلامي - 17",
        "series": "آثار الأخلاق الإسلامية",
        "type": "audio",
        "duration": "1:26:06",
        "durationSec": 5166,
        "topic": "الأخلاق والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد باقر الفالي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (آثار الأخلاق الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "28:42",
            "label": "محور البحث: اثر الأخلاق الإسلامية في بناء المجتم"
          },
          {
            "time": "57:24",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Cd90-LjSZjw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Cd90-LjSZjw",
        "archiveUrl": "https://shiavoice.com/play-IisTw",
        "audioStreamUrl": "https://shiavoice.com/stream-IisTw",
        "sourceUrl": "https://shiavoice.com/play-IisTw",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "fali-v1",
        "title": "معادلة الدنيا والآخرة في ميزان القرآن",
        "series": "المحاضرات الكبرى",
        "type": "video",
        "duration": "1:34:37",
        "durationSec": 5677,
        "topic": "السيرة والعقائد",
        "era": "أرشيف مرئي كامل",
        "summary": "محاضرة شاملة توازن بين السعي المشروع في عمارة الدنيا وجعلها مزرعة للآخرة دون غفلة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "ذم الدنيا لمن يركن إليها"
          },
          {
            "time": "34:30",
            "label": "استثمار العمر في الباقيات الصالحات"
          },
          {
            "time": "1:10:00",
            "label": "المجلس الحسيني"
          }
        ],
        "youtubeId": "XX1gWMlATV0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=XX1gWMlATV0",
        "archiveUrl": "https://imamhussain.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-323"
  },
  {
    "id": "abdulhamid-almuhajer",
    "name": "الشيخ عبد الحميد المهاجر",
    "honorific": "عميد الخطابة المعاصرة",
    "city": "كربلاء المقدسة · العراق",
    "region": "العراق",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/abdulhamid-almuhajer.jpg",
    "websiteLabel": "al-mohajir.com",
    "websiteUrl": "http://al-mohajir.com",
    "instagramLabel": "القناة الرسمية على يوتيوب والموقع الرسمي",
    "instagramUrl": null,
    "shortBio": "من أشهر خطباء المنبر الحسيني، أسس كلية الإمام الحسين للخطابة وقدم مئات السلاسل الفضائية التاريخية والعقدية.",
    "fullBio": "وُلد في كربلاء المقدسة وارتقى المنبر منذ شبابه المبكر. عُرف بأسلوبه الهادئ المتزن، وغزارة مادته التاريخية والروائية، وانتشار مجالسه الواسع عبر الفضائيات في العالم الإسلامي.",
    "youtubeChannelSearch": "https://www.youtube.com/@Al-muhajir",
    "officialArchiveUrl": "http://al-mohajir.com",
    "officialArchiveName": "الموقع الرسمي للشيخ عبد الحميد المهاجر",
    "audioCountLabel": "+850 مجلساً صوتياً",
    "videoCountLabel": "+740 حلقة مرئية",
    "books": [
      {
        "title": "دروس في فن الخطابة الحسينية",
        "category": "أدب المنبر",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "abdulhamid-almuhajer-sv-1",
        "title": "استغاتة بالزهراء - 11",
        "series": "استغاتة بالزهراء",
        "type": "audio",
        "duration": "2:02:23",
        "durationSec": 7343,
        "topic": "التربية والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الحميد المهاجر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (استغاتة بالزهراء).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "40:47",
            "label": "محور البحث: استغاتة بالزهراء - 11"
          },
          {
            "time": "81:35",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "c-0xNGDAkGg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=c-0xNGDAkGg",
        "archiveUrl": "https://shiavoice.com/play-xAioX",
        "audioStreamUrl": "https://shiavoice.com/stream-xAioX",
        "sourceUrl": "https://shiavoice.com/play-xAioX",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulhamid-almuhajer-sv-2",
        "title": "استغاتة بالزهراء - 8",
        "series": "استغاتة بالزهراء",
        "type": "audio",
        "duration": "1:47:11",
        "durationSec": 6431,
        "topic": "الأدعية والروحانيات",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الحميد المهاجر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (استغاتة بالزهراء).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "35:43",
            "label": "محور البحث: استغاتة بالزهراء - 8"
          },
          {
            "time": "71:27",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "W2dDckptbVs",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=W2dDckptbVs",
        "archiveUrl": "https://shiavoice.com/play-uPtc7",
        "audioStreamUrl": "https://shiavoice.com/stream-uPtc7",
        "sourceUrl": "https://shiavoice.com/play-uPtc7",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulhamid-almuhajer-sv-3",
        "title": "استغاتة بالزهراء - 6",
        "series": "استغاتة بالزهراء",
        "type": "audio",
        "duration": "1:30:47",
        "durationSec": 5447,
        "topic": "التربية والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الحميد المهاجر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (استغاتة بالزهراء).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "30:15",
            "label": "محور البحث: استغاتة بالزهراء - 6"
          },
          {
            "time": "60:31",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "c-0xNGDAkGg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=c-0xNGDAkGg",
        "archiveUrl": "https://shiavoice.com/play-p0mjx",
        "audioStreamUrl": "https://shiavoice.com/stream-p0mjx",
        "sourceUrl": "https://shiavoice.com/play-p0mjx",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "muhajer-v1",
        "title": "الإنسان في عوالم البرزخ وما بعد الموت",
        "series": "محاضرات العقيدة والآخرة",
        "type": "video",
        "duration": "58:28",
        "durationSec": 3508,
        "topic": "العقيدة والسلوك",
        "era": "أرشيف مرئي",
        "summary": "بيان روائي وتفسيري لمراحل البرزخ، مرافقة الأعمال الصالحة، والرجاء برحمة الله وشفاعة أهل البيت.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "العمل الصالح هو الزاد الحقيقي"
          },
          {
            "time": "24:00",
            "label": "عالم البرزخ في القرآن والحديث"
          },
          {
            "time": "44:10",
            "label": "الاستعداد للقاء الله"
          }
        ],
        "youtubeId": "qbb-pgplfMk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=qbb-pgplfMk",
        "archiveUrl": "http://al-mohajir.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-49"
  },
  {
    "id": "mohammad-sanqoor",
    "name": "الشيخ محمد صنقور",
    "honorific": "أستاذ البحث الخارج",
    "city": "الدراز · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/mohammad-sanqoor.jpg",
    "websiteLabel": "alhodacenter.com",
    "websiteUrl": "https://www.alhodacenter.com",
    "instagramLabel": "ينشر عبر موقع مركز الهدى للدراسات (لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "عالم دين بحريني بارز ورئيس حوزة الهدى، له شروح معمّقة في البحث الخارج والفقه والأصول والتفسير.",
    "fullBio": "من الشخصيات العلمية البارزة في البحرين، يرأس حوزة الهدى للدراسات الإسلامية ويؤم المصلين في جامع الإمام الصادق عليه السلام بالدراز. قدّم عشرات المؤلفات والبحوث العلمية في الفقه الاستدلالي وأصول الفقه والمنطق وتفسير القرآن الكريم.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D9%86%D9%82%D9%88%D8%B1%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%88%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://www.alhodacenter.com",
    "officialArchiveName": "مركز الهدى للدراسات الإسلامية",
    "audioCountLabel": "+1,400 درس حوزوي",
    "videoCountLabel": "+480 محاضرة مرئية",
    "books": [
      {
        "title": "المعجم الأصولي",
        "category": "أصول الفقه",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "تأملات في العقيدة والقرآن",
        "category": "التفسير والعقائد",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "mohammad-sanqoor-sv-1",
        "title": "صوم القلب",
        "series": "محاضرات اخلاقية",
        "type": "audio",
        "duration": "49:03",
        "durationSec": 2943,
        "topic": "الأخلاق والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ محمد صنقور مأخوذة مباشرة من مكتبة موقع صوت الشيعة (محاضرات اخلاقية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:21",
            "label": "محور البحث: صوم القلب"
          },
          {
            "time": "32:42",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "GKT4KubMhvI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=GKT4KubMhvI",
        "archiveUrl": "https://shiavoice.com/play-8GWxh",
        "audioStreamUrl": "https://shiavoice.com/stream-8GWxh",
        "sourceUrl": "https://shiavoice.com/play-8GWxh",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-sanqoor-sv-2",
        "title": "المتشبهات بالرجال والمتشبهين بالنساء",
        "series": "محاضرات اخلاقية",
        "type": "audio",
        "duration": "48:36",
        "durationSec": 2916,
        "topic": "الفقه والشعائر",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ محمد صنقور مأخوذة مباشرة من مكتبة موقع صوت الشيعة (محاضرات اخلاقية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:12",
            "label": "محور البحث: المتشبهات بالرجال والمتشبهين بالنساء"
          },
          {
            "time": "32:24",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "pj7Fxs-TY34",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=pj7Fxs-TY34",
        "archiveUrl": "https://shiavoice.com/play-E4Sx2",
        "audioStreamUrl": "https://shiavoice.com/stream-E4Sx2",
        "sourceUrl": "https://shiavoice.com/play-E4Sx2",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-sanqoor-sv-3",
        "title": "شرح دعاء مكارم الأخلاق - 1",
        "series": "محاضرات اخلاقية",
        "type": "audio",
        "duration": "47:21",
        "durationSec": 2841,
        "topic": "الأخلاق والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ محمد صنقور مأخوذة مباشرة من مكتبة موقع صوت الشيعة (محاضرات اخلاقية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:47",
            "label": "محور البحث: شرح دعاء مكارم الأخلاق - 1"
          },
          {
            "time": "31:34",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "GKT4KubMhvI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=GKT4KubMhvI",
        "archiveUrl": "https://shiavoice.com/play-AT6bo",
        "audioStreamUrl": "https://shiavoice.com/stream-AT6bo",
        "sourceUrl": "https://shiavoice.com/play-AT6bo",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "sanqoor-v1",
        "title": "السيدة فاطمة (ع) وآية التطهير — دراسة استدلالية",
        "series": "الليالي الفاطمية",
        "type": "video",
        "duration": "1:20:18",
        "durationSec": 4818,
        "topic": "العقائد والتفسير",
        "era": "البحرين",
        "summary": "بحث علمي مستفيض في تفسير آية التطهير ومقام الصديقة الزهراء عليها السلام في النصوص المعتبرة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تحليل سياق آية التطهير"
          },
          {
            "time": "31:20",
            "label": "مناقشة الأقوال التفسيرية"
          },
          {
            "time": "59:15",
            "label": "دلالات العصمة والطهارة"
          }
        ],
        "youtubeId": "ShZWmtWPMns",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ShZWmtWPMns",
        "archiveUrl": "https://www.alhodacenter.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-4067"
  },
  {
    "id": "murtadha-alqazwini",
    "name": "السيد مرتضى القزويني",
    "honorific": "العالم المفسر والخطيب",
    "city": "كربلاء المقدسة · العراق",
    "region": "العراق",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/murtadha-alqazwini.jpg",
    "websiteLabel": "alqazwini.org",
    "websiteUrl": "http://www.alqazwini.org",
    "instagramLabel": "ينشر عبر مجموعة الإمام الحسين الإعلامية والموقع الرسمي",
    "instagramUrl": null,
    "shortBio": "خطيب ومفسر للقرآن الكريم، اشتهر بدروسه اليومية في التفسير من الصحن الحسيني الشريف عبر الفضائيات.",
    "fullBio": "ينتمي إلى أسرة آل القزويني العلمية العريقة في كربلاء المقدسة. قضى عقوداً في التبليغ داخل العراق والولايات المتحدة، ويقدم تفسيراً يومياً متواصلاً للقرآن الكريم يجمع بين الرواية والموعظة الأخلاقية المباشرة.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%B1%D8%AA%D8%B6%D9%89%20%D8%A7%D9%84%D9%82%D8%B2%D9%88%D9%8A%D9%86%D9%8A%20%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D9%86",
    "officialArchiveUrl": "http://www.alqazwini.org",
    "officialArchiveName": "الموقع الرسمي للسيد مرتضى القزويني",
    "audioCountLabel": "+1,100 درس تفسير",
    "videoCountLabel": "+900 حلقة مرئية",
    "books": [
      {
        "title": "نداء القرآن في تربية الإنسان",
        "category": "التفسير والتربية",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "murtadha-alqazwini-sv-1",
        "title": "تفسير الايات 26-28 من سورة الانفال",
        "series": "تفسير القرآن",
        "type": "audio",
        "duration": "48:25",
        "durationSec": 2905,
        "topic": "التفسير",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد مرتضى القزويني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير القرآن).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:08",
            "label": "محور البحث: تفسير الايات 26-28 من سورة الانفال"
          },
          {
            "time": "32:16",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "UA6mWbAcpcQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=UA6mWbAcpcQ",
        "archiveUrl": "https://shiavoice.com/play-BCJlD",
        "audioStreamUrl": "https://shiavoice.com/stream-BCJlD",
        "sourceUrl": "https://shiavoice.com/play-BCJlD",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "murtadha-alqazwini-sv-2",
        "title": "تفسير الايات 24-26 من سورة الانفال",
        "series": "تفسير القرآن",
        "type": "audio",
        "duration": "47:42",
        "durationSec": 2862,
        "topic": "التفسير",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد مرتضى القزويني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير القرآن).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:54",
            "label": "محور البحث: تفسير الايات 24-26 من سورة الانفال"
          },
          {
            "time": "31:48",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "6G6ZzBfZvrg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=6G6ZzBfZvrg",
        "archiveUrl": "https://shiavoice.com/play-BCJE4",
        "audioStreamUrl": "https://shiavoice.com/stream-BCJE4",
        "sourceUrl": "https://shiavoice.com/play-BCJE4",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "murtadha-alqazwini-sv-3",
        "title": "تفسير من اية 13-15 من سورة التوبة",
        "series": "تفسير القرآن",
        "type": "audio",
        "duration": "47:32",
        "durationSec": 2852,
        "topic": "التفسير",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد مرتضى القزويني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير القرآن).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:50",
            "label": "محور البحث: تفسير من اية 13-15 من سورة التوبة"
          },
          {
            "time": "31:41",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "UA6mWbAcpcQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=UA6mWbAcpcQ",
        "archiveUrl": "https://shiavoice.com/play-BcTyJ",
        "audioStreamUrl": "https://shiavoice.com/stream-BcTyJ",
        "sourceUrl": "https://shiavoice.com/play-BcTyJ",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "qazwini-v1",
        "title": "من وحي القرآن: تفسير سورة الواقعة",
        "series": "مجالس التفسير في الصحن الحسيني",
        "type": "video",
        "duration": "41:52",
        "durationSec": 2512,
        "topic": "التفسير والقرآن",
        "era": "كربلاء المقدسة",
        "summary": "وقفة تفسيرية مع آيات سورة الواقعة حول أصناف الناس يوم القيامة ومقام السابقين المقربين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مراتب أهل الجنة في السورة"
          },
          {
            "time": "17:00",
            "label": "الأعمال الموجبة للقرب الإلهي"
          },
          {
            "time": "31:45",
            "label": "موعظة وختام المجلس"
          }
        ],
        "youtubeId": "0bQEz4_MX3Q",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=0bQEz4_MX3Q",
        "archiveUrl": "http://www.alqazwini.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2235"
  },
  {
    "id": "ahmed-salman",
    "name": "الشيخ أحمد سلمان",
    "honorific": "الباحث والمحاور العقائدي",
    "city": "تونس · النجف الأشرف",
    "region": "دول العالم",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/ahmed-salman.jpg",
    "websiteLabel": "linktr.ee/sh_ahmad_salman",
    "websiteUrl": "https://linktr.ee/sh_ahmad_salman",
    "instagramLabel": "متاح عبر البوابة الرسمية (sh_ahmad_salman)",
    "instagramUrl": "https://linktr.ee/sh_ahmad_salman",
    "shortBio": "باحث إسلامي ومؤسس مركز أهل البيت في تونس، تلقى علومه في النجف الأشرف واشتهر بالحوارات العقائدية الموثقة.",
    "fullBio": "وُلد في تونس لأب سعودي وأم تونسية، ودرس في حوزة النجف الأشرف. عُرف بقدرته الفائقة على استحضار المصادر والمخطوطات في المناظرات والحوارات المذهبية العلمية الهادئة عبر المنصات الرقمية والقنوات الفضائية.",
    "youtubeChannelSearch": "https://www.youtube.com/@Ahmdi_media",
    "officialArchiveUrl": "https://linktr.ee/sh_ahmad_salman",
    "officialArchiveName": "بوابة الحسابات الرسمية للشيخ أحمد سلمان",
    "audioCountLabel": "+340 محاضرة صوتية",
    "videoCountLabel": "+410 حلقة مرئية",
    "books": [
      {
        "title": "أبحاث في علم الرجال والحديث المقارن",
        "category": "علم الحديث والرجال",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "ahmed-salman-sv-1",
        "title": "فدك في التاريخ",
        "series": "الأيام الفاطمية 1435 هـ",
        "type": "audio",
        "duration": "1:04:37",
        "durationSec": 3877,
        "topic": "التاريخ والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ أحمد سلمان مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1435 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "21:32",
            "label": "محور البحث: فدك في التاريخ"
          },
          {
            "time": "43:04",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "eGWuUi9u-JQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=eGWuUi9u-JQ",
        "archiveUrl": "https://shiavoice.com/play-poDxS",
        "audioStreamUrl": "https://shiavoice.com/stream-poDxS",
        "sourceUrl": "https://shiavoice.com/play-poDxS",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ahmed-salman-sv-2",
        "title": "من آذاها فقد آذاني",
        "series": "الأيام الفاطمية 1435 هـ",
        "type": "audio",
        "duration": "58:07",
        "durationSec": 3487,
        "topic": "المناظرات",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ أحمد سلمان مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1435 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "19:22",
            "label": "محور البحث: من آذاها فقد آذاني"
          },
          {
            "time": "38:44",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "skIch0HXCTg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=skIch0HXCTg",
        "archiveUrl": "https://shiavoice.com/play-9Jnoh",
        "audioStreamUrl": "https://shiavoice.com/stream-9Jnoh",
        "sourceUrl": "https://shiavoice.com/play-9Jnoh",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ahmed-salman-sv-3",
        "title": "دفاعا عن كتاب سليم بن قيس",
        "series": "الأيام الفاطمية 1435 هـ",
        "type": "audio",
        "duration": "52:13",
        "durationSec": 3133,
        "topic": "التاريخ والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ أحمد سلمان مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1435 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "17:24",
            "label": "محور البحث: دفاعا عن كتاب سليم بن قيس"
          },
          {
            "time": "34:48",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "eGWuUi9u-JQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=eGWuUi9u-JQ",
        "archiveUrl": "https://shiavoice.com/play-e5ygq",
        "audioStreamUrl": "https://shiavoice.com/stream-e5ygq",
        "sourceUrl": "https://shiavoice.com/play-e5ygq",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "salman-v1",
        "title": "حوار شيعة وسنة — المنهج الموضوعي في قراءة التراث",
        "series": "حوارات فكرية معاصرة",
        "type": "video",
        "duration": "1:24:09",
        "durationSec": 5049,
        "topic": "المناظرات والحوار",
        "era": "لقاء مرئي كامل",
        "summary": "وضع قواعد موضوعية للحوار الإسلامي القائم على احترام النصوص، والالتزام بالإنصاف، والبعد عن التعصب.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "شروط الباحث المنصف"
          },
          {
            "time": "28:00",
            "label": "قراءة النص في سياقه التاريخي"
          },
          {
            "time": "55:00",
            "label": "أمثلة تطبيقية من كتب التراث"
          }
        ],
        "youtubeId": "V196TI6nJa8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=V196TI6nJa8",
        "archiveUrl": "https://linktr.ee/sh_ahmad_salman"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-8814"
  },
  {
    "id": "mohammad-reza-alshirazi",
    "name": "السيد محمد رضا الشيرازي",
    "honorific": "العالم الفقيه والزاهد (رحمه الله)",
    "city": "كربلاء · قم المقدسة · إيران",
    "region": "إيران",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "1959 – 2008م",
    "photo": "/images/scholars/mohammad-reza-alshirazi.jpg",
    "websiteLabel": "alshirazi.org",
    "websiteUrl": "https://alshirazi.org",
    "instagramLabel": "أرشيف التراث عبر alshirazi.org (توفي 2008م — لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "فقيه وعالم رباني عُرف بغزارة العلم والزهد والأخلاق الرفيعة وله شروح عميقة في التفسير والأصول والتربية.",
    "fullBio": "النجل الأكبر للمرجع السيد محمد الشيرازي، وُلد في كربلاء وقضى حياته في التدريس الحوزوي والبحث الخارج في قم المقدسة. ترك أثراً بالغاً في قلوب المستمعين عبر محاضراته الهادئة في السلوك والتواضع والتهذيب.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B1%D8%B6%D8%A7%20%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://alshirazi.org",
    "officialArchiveName": "بوابة تراث آل الشيرازي الرسمية",
    "audioCountLabel": "+540 درس ومحاضرة",
    "videoCountLabel": "+310 محاضرة مرئية",
    "books": [
      {
        "title": "التدبر في القرآن",
        "category": "التفسير والتربية",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "الرسول الأعظم قدوة وأسوة",
        "category": "السيرة النبوية",
        "platformName": "شبكة رافد",
        "platformUrl": "https://rafed.net"
      }
    ],
    "audioLectures": [
      {
        "id": "mohammad-reza-alshirazi-sv-1",
        "title": "كيف نواجه الإفساد اليهودي",
        "series": "خطبة الجمعة",
        "type": "audio",
        "duration": "41:41",
        "durationSec": 2501,
        "topic": "الأخلاق والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد رضا الشيرازي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (خطبة الجمعة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:53",
            "label": "محور البحث: كيف نواجه الإفساد اليهودي"
          },
          {
            "time": "27:47",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "e9Wad8KF4tA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=e9Wad8KF4tA",
        "archiveUrl": "https://shiavoice.com/play-q3rc8",
        "audioStreamUrl": "https://shiavoice.com/stream-q3rc8",
        "sourceUrl": "https://shiavoice.com/play-q3rc8",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-reza-alshirazi-sv-2",
        "title": "مقامات المرابطة",
        "series": "خطبة الجمعة",
        "type": "audio",
        "duration": "40:24",
        "durationSec": 2424,
        "topic": "الأخلاق والزهد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد رضا الشيرازي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (خطبة الجمعة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:28",
            "label": "محور البحث: مقامات المرابطة"
          },
          {
            "time": "26:56",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "hz8KZa_Sikc",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=hz8KZa_Sikc",
        "archiveUrl": "https://shiavoice.com/play-2nrud",
        "audioStreamUrl": "https://shiavoice.com/stream-2nrud",
        "sourceUrl": "https://shiavoice.com/play-2nrud",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-reza-alshirazi-sv-3",
        "title": "مراحل التوبة",
        "series": "خطبة الجمعة",
        "type": "audio",
        "duration": "39:40",
        "durationSec": 2380,
        "topic": "الأخلاق والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد رضا الشيرازي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (خطبة الجمعة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:13",
            "label": "محور البحث: مراحل التوبة"
          },
          {
            "time": "26:26",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "e9Wad8KF4tA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=e9Wad8KF4tA",
        "archiveUrl": "https://shiavoice.com/play-uhpys",
        "audioStreamUrl": "https://shiavoice.com/stream-uhpys",
        "sourceUrl": "https://shiavoice.com/play-uhpys",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "shirazi-v1",
        "title": "ومضات — كيف نكون من الموفقين؟",
        "series": "سلسلة ومضات التربوية",
        "type": "video",
        "duration": "1:01:50",
        "durationSec": 3710,
        "topic": "التربية والأخلاق",
        "era": "أرشيف مرئي موثق",
        "summary": "محاضرة تربوية شاملة تبين أسباب التوفيق في العلم والعمل والعبادة، بدءاً من بر الوالدين وحسن الظن بالله.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مفتاح التوفيق: النية الخالصة"
          },
          {
            "time": "24:50",
            "label": "أثر الدعاء ورضا الوالدين"
          },
          {
            "time": "45:10",
            "label": "تنظيم الوقت والعمل الصالح"
          }
        ],
        "youtubeId": "tXOXoBXvLCQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tXOXoBXvLCQ",
        "archiveUrl": "https://alshirazi.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-953"
  },
  {
    "id": "fadhel-almalki",
    "name": "الشيخ فاضل المالكي",
    "honorific": "المرجع والخطيب الإسلامي",
    "city": "طويريج · النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/fadhel-almalki.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "@fadhil_al_maliki",
    "instagramUrl": "https://www.instagram.com/fadhil_al_maliki",
    "shortBio": "عالم دين وخطيب يجمع بين الدقة الحوزوية والأسلوب الأكاديمي، تتلمذ على يد السيد الخوئي والسيد الصدر.",
    "fullBio": "وُلد في قضاء الهندية بالعراق ودرس في حوزة النجف الأشرف على يد كبار أساطين الفقه والأصول. يشتهر بمحاضراته التحليلية التي تعالج قضايا العقيدة، الاقتصاد الإسلامي، والفقه السياسي والحضاري.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%81%D8%A7%D8%B6%D9%84%20%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%83%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://www.instagram.com/fadhil_al_maliki",
    "officialArchiveName": "المكتب الرسمي للشيخ فاضل المالكي",
    "audioCountLabel": "+620 محاضرة صوتية",
    "videoCountLabel": "+390 محاضرة مرئية",
    "books": [
      {
        "title": "القواعد الفقهية وتطبيقاتها",
        "category": "الفقه والأصول",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "fadhel-almalki-sv-1",
        "title": "يوم عاشوراء",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:22:38",
        "durationSec": 4958,
        "topic": "الفقه والفكر",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فاضل المالكي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "27:32",
            "label": "محور البحث: يوم عاشوراء"
          },
          {
            "time": "55:05",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "JTiAjueTrWo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=JTiAjueTrWo",
        "archiveUrl": "https://shiavoice.com/play-S8VX9F",
        "audioStreamUrl": "https://shiavoice.com/stream-S8VX9F",
        "sourceUrl": "https://shiavoice.com/play-S8VX9F",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "fadhel-almalki-sv-2",
        "title": "وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا وَبِالْوَالِدَيْنِ إِحْسَانًا",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:09:32",
        "durationSec": 4172,
        "topic": "الأدعية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فاضل المالكي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "23:10",
            "label": "محور البحث: وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا"
          },
          {
            "time": "46:21",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "1Ri8oh4BKMM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=1Ri8oh4BKMM",
        "archiveUrl": "https://shiavoice.com/play-xeTFg0",
        "audioStreamUrl": "https://shiavoice.com/stream-xeTFg0",
        "sourceUrl": "https://shiavoice.com/play-xeTFg0",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "fadhel-almalki-sv-3",
        "title": "بيت الزوجية الجزء الأول",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:05:51",
        "durationSec": 3951,
        "topic": "الفقه والفكر",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فاضل المالكي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "21:57",
            "label": "محور البحث: بيت الزوجية الجزء الأول"
          },
          {
            "time": "43:54",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "JTiAjueTrWo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=JTiAjueTrWo",
        "archiveUrl": "https://shiavoice.com/play-NNypd8",
        "audioStreamUrl": "https://shiavoice.com/stream-NNypd8",
        "sourceUrl": "https://shiavoice.com/play-NNypd8",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "malki-v1",
        "title": "محاضرة ليلة السادس من محرم الحرام — القيم الحسينية",
        "series": "مجالس محرم الحرام",
        "type": "video",
        "duration": "1:05:42",
        "durationSec": 3942,
        "topic": "السيرة والفقه",
        "era": "أرشيف مرئي",
        "summary": "دراسة منبرية حول الأبعاد الحضارية والأخلاقية في مواقف أنصار الإمام الحسين عليه السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "دلالات الثبات على الحق"
          },
          {
            "time": "25:15",
            "label": "مقام الشباب في كربلاء"
          },
          {
            "time": "48:30",
            "label": "الخلاصة الوجدانية"
          }
        ],
        "youtubeId": "e_fz0HnytWY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=e_fz0HnytWY",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-313"
  },
  {
    "id": "ali-almilani",
    "name": "السيد علي الميلاني",
    "honorific": "آية الله المحقق والمتكلم",
    "city": "النجف · قم المقدسة · إيران",
    "region": "إيران",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/ali-almilani.jpg",
    "websiteLabel": "al-milani.com",
    "websiteUrl": "https://al-milani.com",
    "instagramLabel": "ينشر عبر الموقع الرسمي al-milani.com (لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "من أبرز المحققين المتخصصين في علم الكلام والعقائد الإمامية ومؤلف موسوعات توثيقية في الإمامة والحديث.",
    "fullBio": "وُلد في النجف الأشرف وهو حفيد المرجع الكبير السيد محمد هادي الميلاني. كرّس حياته للتحقيق الكلامي والحديثي وإصدار الموسوعات العقائدية الموثقة بالرجوع إلى المخطوطات والأسانيد الأصلية.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%85%D9%8A%D9%84%D8%A7%D9%86%D9%8A%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%88%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://al-milani.com",
    "officialArchiveName": "الموقع الرسمي لآية الله السيد علي الميلاني",
    "audioCountLabel": "+510 دروس كلامية",
    "videoCountLabel": "+280 حلقة مرئية",
    "books": [
      {
        "title": "نفحات الأزهار في خلاصة عبقات الأنوار",
        "category": "علم الكلام والحديث",
        "platformName": "مركز الأبحاث العقائدية",
        "platformUrl": "https://www.aqaed.com"
      },
      {
        "title": "تحقيقات في الإمامة والغدير",
        "category": "العقائد",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "ali-almilani-sv-1",
        "title": "من هم قتلة الإمام الحسين (ع) - 4",
        "series": "سلسلة من هم قتلة الإمام الحسين(ع)",
        "type": "audio",
        "duration": "1:16:45",
        "durationSec": 4605,
        "topic": "علم الكلام",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد علي الميلاني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (سلسلة من هم قتلة الإمام الحسين(ع)).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:35",
            "label": "محور البحث: من هم قتلة الإمام الحسين (ع) - 4"
          },
          {
            "time": "51:10",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "vcOjwY5p7QA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vcOjwY5p7QA",
        "archiveUrl": "https://shiavoice.com/play-85dxk",
        "audioStreamUrl": "https://shiavoice.com/stream-85dxk",
        "sourceUrl": "https://shiavoice.com/play-85dxk",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ali-almilani-sv-2",
        "title": "من هم قتلة الإمام الحسين (ع) - 3",
        "series": "سلسلة من هم قتلة الإمام الحسين(ع)",
        "type": "audio",
        "duration": "1:16:26",
        "durationSec": 4586,
        "topic": "علم الكلام",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد علي الميلاني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (سلسلة من هم قتلة الإمام الحسين(ع)).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:28",
            "label": "محور البحث: من هم قتلة الإمام الحسين (ع) - 3"
          },
          {
            "time": "50:57",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "vcOjwY5p7QA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vcOjwY5p7QA",
        "archiveUrl": "https://shiavoice.com/play-czt3x",
        "audioStreamUrl": "https://shiavoice.com/stream-czt3x",
        "sourceUrl": "https://shiavoice.com/play-czt3x",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ali-almilani-sv-3",
        "title": "الامام المهدي (ع)",
        "series": "الامام المهدى (عج)",
        "type": "audio",
        "duration": "1:15:22",
        "durationSec": 4522,
        "topic": "علم الكلام",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد علي الميلاني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الامام المهدى (عج)).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:07",
            "label": "محور البحث: الامام المهدي (ع)"
          },
          {
            "time": "50:14",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "vcOjwY5p7QA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vcOjwY5p7QA",
        "archiveUrl": "https://shiavoice.com/play-MoUTc",
        "audioStreamUrl": "https://shiavoice.com/stream-MoUTc",
        "sourceUrl": "https://shiavoice.com/play-MoUTc",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "milani-v1",
        "title": "مجلس ومحاضرة الليالي الفاطمية — جمادى الأولى",
        "series": "الدروس العقائدية والتاريخية",
        "type": "video",
        "duration": "1:06:12",
        "durationSec": 3972,
        "topic": "العقائد والتاريخ",
        "era": "دروس مرئية",
        "summary": "تحقيق تاريخي وروائي حول سيرة الصديقة الطاهرة فاطمة الزهراء عليها السلام ومصادر توثيقها.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الروايات التاريخية الموثقة"
          },
          {
            "time": "25:50",
            "label": "مضامين الخطبة الفدكية"
          },
          {
            "time": "48:10",
            "label": "الخلاصة العلمية"
          }
        ],
        "youtubeId": "diY4O45P9lM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=diY4O45P9lM",
        "archiveUrl": "https://al-milani.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-305"
  },
  {
    "id": "zaman-alhasnawi",
    "name": "الشيخ زمان الحسناوي",
    "honorific": "الخطيب والمحاضر القرآني",
    "city": "العراق",
    "region": "العراق",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/zaman-alhasnawi.jpg",
    "websiteLabel": "alkafeel.net",
    "websiteUrl": "https://alkafeel.net",
    "instagramLabel": "@zamanalhasnawi",
    "instagramUrl": "https://www.instagram.com/zamanalhasnawi",
    "shortBio": "من الخطباء المتميزين بالهدوء والعمق القرآني والربط الروحي بالزيارات المأثورة، صاحب سلاسل رمضانية واسعة الانتشار.",
    "fullBio": "برز في السنوات الأخيرة كأحد أكثر الخطباء تأثيراً لدى فئة الشباب والباحثين، عبر سلاسل متكاملة في تدبر القرآن الكريم، شرح زيارة عاشوراء، وتأملات في سيرة المعصومين عليهم السلام بأسلوب وجداني رصين.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B2%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%AD%D8%B3%D9%86%D8%A7%D9%88%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://www.instagram.com/zamanalhasnawi",
    "officialArchiveName": "الحساب الرسمي للشيخ زمان الحسناوي",
    "audioCountLabel": "+430 محاضرة صوتية",
    "videoCountLabel": "+490 حلقة مرئية",
    "books": [
      {
        "title": "إضاءات من سورة يوسف",
        "category": "التدبر القرآني",
        "platformName": "مكتبة الكفيل",
        "platformUrl": "https://alkafeel.net"
      }
    ],
    "audioLectures": [
      {
        "id": "zaman-alhasnawi-sv-1",
        "title": "ليلة 3 من شهر رمضان 1447 هـ",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:11:17",
        "durationSec": 4277,
        "topic": "علوم القرآن",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ زمان الحسناوي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "23:45",
            "label": "محور البحث: ليلة 3 من شهر رمضان 1447 هـ"
          },
          {
            "time": "47:31",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "aW0rCGxJLfA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=aW0rCGxJLfA",
        "archiveUrl": "https://shiavoice.com/play-lbkjR",
        "audioStreamUrl": "https://shiavoice.com/stream-lbkjR",
        "sourceUrl": "https://shiavoice.com/play-lbkjR",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "zaman-alhasnawi-sv-2",
        "title": "ليلة 4 من شهر رمضان 1447 هـ",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:09:49",
        "durationSec": 4189,
        "topic": "التربية والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ زمان الحسناوي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "23:16",
            "label": "محور البحث: ليلة 4 من شهر رمضان 1447 هـ"
          },
          {
            "time": "46:32",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "tueTJEs5HSg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tueTJEs5HSg",
        "archiveUrl": "https://shiavoice.com/play-LBKrS",
        "audioStreamUrl": "https://shiavoice.com/stream-LBKrS",
        "sourceUrl": "https://shiavoice.com/play-LBKrS",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "zaman-alhasnawi-sv-3",
        "title": "ليلة 5 من شهر رمضان 1447 هـ",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:08:36",
        "durationSec": 4116,
        "topic": "علوم القرآن",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ زمان الحسناوي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "22:52",
            "label": "محور البحث: ليلة 5 من شهر رمضان 1447 هـ"
          },
          {
            "time": "45:44",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "aW0rCGxJLfA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=aW0rCGxJLfA",
        "archiveUrl": "https://shiavoice.com/play-lBLkY",
        "audioStreamUrl": "https://shiavoice.com/stream-lBLkY",
        "sourceUrl": "https://shiavoice.com/play-lBLkY",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "hasnawi-v1",
        "title": "سلسلة محاضرات: الرحمة الإلهية",
        "series": "مجالس 1444هـ",
        "type": "video",
        "duration": "54:18",
        "durationSec": 3258,
        "topic": "العرفان والأخلاق",
        "era": "أرشيف مرئي",
        "summary": "بيان سعة الرحمة الإلهية في القرآن والأدعية وكيفية تجلي الرحمة في تعامل المؤمن مع الخلق.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "كتب ربكم على نفسه الرحمة"
          },
          {
            "time": "22:15",
            "label": "التراحم الأسري والاجتماعي"
          },
          {
            "time": "40:40",
            "label": "مناجاة الرجاء"
          }
        ],
        "youtubeId": "xYBY7dlnjLg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=xYBY7dlnjLg",
        "archiveUrl": "https://www.instagram.com/zamanalhasnawi"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-1538"
  },
  {
    "id": "hadi-almodarresi",
    "name": "السيد هادي المدرسي",
    "honorific": "المفكر والمفسر الإسلامي",
    "city": "كربلاء المقدسة · العراق",
    "region": "العراق",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/hadi-almodarresi.jpg",
    "websiteLabel": "modarresi.org",
    "websiteUrl": "https://www.modarresi.org",
    "instagramLabel": "@hadialmodarresi",
    "instagramUrl": "https://www.instagram.com/hadialmodarresi",
    "shortBio": "مفكر إسلامي بارز اشتهر بمحاضراته التربوية والتوجيهية للشباب والأسرة وتفسير القرآن بأسلوب عصري.",
    "fullBio": "وُلد في كربلاء المقدسة وألّف عشرات الكتب في التربية، بناء الشخصية، علوم القرآن، والسيرة النبوية. تخاطب محاضراته مشكلات الشباب وتقدّم حلولاً إيمانية وعملية لبناء الذات والمجتمع.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%87%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D9%85%D8%AF%D8%B1%D8%B3%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://www.modarresi.org",
    "officialArchiveName": "الموقع الرسمي لمكتب السيد هادي المدرسي",
    "audioCountLabel": "+720 محاضرة صوتية",
    "videoCountLabel": "+650 حلقة مرئية",
    "books": [
      {
        "title": "كيف تبني مستقبلك؟",
        "category": "التنمية والتربية",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "من هدى القرآن",
        "category": "التفسير",
        "platformName": "مكتبة يعسوب الدين",
        "platformUrl": "https://yasoob.com"
      }
    ],
    "audioLectures": [
      {
        "id": "hadi-almodarresi-sv-1",
        "title": "ماذا دور الاباء و الامهات فى تربية الابناء",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "57:25",
        "durationSec": 3445,
        "topic": "التربية الإسلامية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد هادي المدرسي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "19:08",
            "label": "محور البحث: ماذا دور الاباء و الامهات فى تربية ا"
          },
          {
            "time": "38:16",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Qlt6k5KzTCs",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Qlt6k5KzTCs",
        "archiveUrl": "https://shiavoice.com/play-rxd1x",
        "audioStreamUrl": "https://shiavoice.com/stream-rxd1x",
        "sourceUrl": "https://shiavoice.com/play-rxd1x",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hadi-almodarresi-sv-2",
        "title": "مخالفة الهوى",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "51:27",
        "durationSec": 3087,
        "topic": "الأخلاق والتربية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد هادي المدرسي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "17:09",
            "label": "محور البحث: مخالفة الهوى"
          },
          {
            "time": "34:18",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "NIL_M_C8L0w",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=NIL_M_C8L0w",
        "archiveUrl": "https://shiavoice.com/play-x9pxp",
        "audioStreamUrl": "https://shiavoice.com/stream-x9pxp",
        "sourceUrl": "https://shiavoice.com/play-x9pxp",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hadi-almodarresi-sv-3",
        "title": "محاسبة النفس",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "51:13",
        "durationSec": 3073,
        "topic": "التربية الإسلامية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد هادي المدرسي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "17:04",
            "label": "محور البحث: محاسبة النفس"
          },
          {
            "time": "34:08",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Qlt6k5KzTCs",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Qlt6k5KzTCs",
        "archiveUrl": "https://shiavoice.com/play-a1a9k",
        "audioStreamUrl": "https://shiavoice.com/stream-a1a9k",
        "sourceUrl": "https://shiavoice.com/play-a1a9k",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "modarresi-v1",
        "title": "الأخلاق الحسنة — قصص وعبر واقعية",
        "series": "لقاءات فكرية وتربوية",
        "type": "video",
        "duration": "54:07",
        "durationSec": 3247,
        "topic": "الأخلاق والتربية",
        "era": "حلقات مرئية",
        "summary": "مجموعة من القصص والشواهد المؤثرة حول أثر حسن الخلق والصفح في إصلاح القلوب والمجتمع.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قوة الكلمة الطيبة"
          },
          {
            "time": "21:40",
            "label": "مواقف من سيرة النبي وأهل البيت"
          },
          {
            "time": "39:20",
            "label": "وصايا عملية للشباب"
          }
        ],
        "youtubeId": "JSd91KQg1zk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=JSd91KQg1zk",
        "archiveUrl": "https://www.modarresi.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-319"
  },
  {
    "id": "isa-qassim",
    "name": "آية الله الشيخ عيسى قاسم",
    "honorific": "الفقيه والمرجع البحريني",
    "city": "الدراز · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/isa-qassim.jpg",
    "websiteLabel": "almuqawim.net",
    "websiteUrl": "https://almuqawim.net",
    "instagramLabel": "@almuqawim_bh",
    "instagramUrl": "https://www.instagram.com/almuqawim_bh",
    "shortBio": "من كبار فقهاء البحرين وعلمائها البارزين، تخرج من حوزتي النجف الأشرف وقم، وعُرف بخطب الجمعة التوجيهية ودروسه الفقهية.",
    "fullBio": "وُلد في قرية الدراز بالبحرين وتلقى علومه الدينية في النجف الأشرف وقم المقدسة حتى بلغ مرتبة الاجتهاد. قدّم على مدى عقود مئات خطب الجمعة والدروس الفقهية والعقائدية في جامع الإمام الصادق عليه السلام.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A2%D9%8A%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%8A%D8%B3%D9%89%20%D9%82%D8%A7%D8%B3%D9%85%20%D8%AE%D8%B7%D8%A8%20%D9%88%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://almuqawim.net",
    "officialArchiveName": "موقع المقاوم — أرشيف الخطب والدروس",
    "audioCountLabel": "+750 خطبة ودرساً",
    "videoCountLabel": "+420 محاضرة مرئية",
    "books": [
      {
        "title": "أجوبة المسائل الفقهية والشرعية",
        "category": "الفقه",
        "platformName": "موقع المقاوم",
        "platformUrl": "https://almuqawim.net"
      },
      {
        "title": "دروس في التفسير والعقيدة",
        "category": "العقائد والقرآن",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "isa-qassim-sv-1",
        "title": "الاسلام في اساسه وبنائه - 3",
        "series": "الإسلام في أساسه وبنائه",
        "type": "audio",
        "duration": "1:22:27",
        "durationSec": 4947,
        "topic": "الفقه والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ عيسى قاسم مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الإسلام في أساسه وبنائه).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "27:29",
            "label": "محور البحث: الاسلام في اساسه وبنائه - 3"
          },
          {
            "time": "54:58",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "y_3nDJ28GKk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=y_3nDJ28GKk",
        "archiveUrl": "https://shiavoice.com/play-3h6vL",
        "audioStreamUrl": "https://shiavoice.com/stream-3h6vL",
        "sourceUrl": "https://shiavoice.com/play-3h6vL",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "isa-qassim-sv-2",
        "title": "الاسلام في اساسه وبنائه - 1",
        "series": "الإسلام في أساسه وبنائه",
        "type": "audio",
        "duration": "1:15:51",
        "durationSec": 4551,
        "topic": "العقائد والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ عيسى قاسم مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الإسلام في أساسه وبنائه).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:17",
            "label": "محور البحث: الاسلام في اساسه وبنائه - 1"
          },
          {
            "time": "50:34",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "lvKSNOPGEUc",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=lvKSNOPGEUc",
        "archiveUrl": "https://shiavoice.com/play-3gYP0",
        "audioStreamUrl": "https://shiavoice.com/stream-3gYP0",
        "sourceUrl": "https://shiavoice.com/play-3gYP0",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "isa-qassim-sv-3",
        "title": "الاسلام في اساسه وبنائه - 4",
        "series": "الإسلام في أساسه وبنائه",
        "type": "audio",
        "duration": "1:12:59",
        "durationSec": 4379,
        "topic": "الفقه والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ عيسى قاسم مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الإسلام في أساسه وبنائه).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "24:19",
            "label": "محور البحث: الاسلام في اساسه وبنائه - 4"
          },
          {
            "time": "48:39",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "y_3nDJ28GKk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=y_3nDJ28GKk",
        "archiveUrl": "https://shiavoice.com/play-3H8g9",
        "audioStreamUrl": "https://shiavoice.com/stream-3H8g9",
        "sourceUrl": "https://shiavoice.com/play-3H8g9",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "isa-v1",
        "title": "خطبة الجمعة من جامع الإمام الصادق (ع) — معاني التقوى والثبات",
        "series": "الأرشيف المرئي للخطب",
        "type": "video",
        "duration": "33:21",
        "durationSec": 2001,
        "topic": "الأخلاق والفقه",
        "era": "البحرين",
        "summary": "تسجيل مرئي لخطبة الجمعة يتضمن مواعظ قرآنية حول الصبر والتقوى ووحدة الكلمة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مقدمة الخطبة والموعظة القرآنية"
          },
          {
            "time": "15:20",
            "label": "دروس من سيرة أهل البيت"
          },
          {
            "time": "26:00",
            "label": "توصيات عملية للمؤمنين"
          }
        ],
        "youtubeId": "dSimIl_2Q2I",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=dSimIl_2Q2I",
        "archiveUrl": "https://almuqawim.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-4574"
  },
  {
    "id": "abdullah-alghuraifi",
    "name": "السيد عبد الله الغريفي",
    "honorific": "العالم والخطيب البحريني",
    "city": "النعيم · المنامة · البحرين",
    "region": "البحرين",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/abdullah-alghuraifi.jpg",
    "websiteLabel": "alghuraifi.org",
    "websiteUrl": "https://alghuraifi.org",
    "instagramLabel": "@aalalghuraifi",
    "instagramUrl": "https://www.instagram.com/aalalghuraifi",
    "shortBio": "من أعلام العلماء والخطباء في البحرين، اشتهر بمحاضراته الفكرية والتربوية الرصينة في جامع الإمام الصادق بالقفول ومآتم المنامة.",
    "fullBio": "ينحدر من أسرة الغريفي العلمية العريقة في البحرين والنجف، وتلقى دراسته الحوزوية في النجف الأشرف. يمتاز خطابه بالتوازن والعمق المعرفي والتركيز على بناء الإنسان المؤمن والحوار المجتمعي البناء.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%BA%D8%B1%D9%8A%D9%81%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://alghuraifi.org",
    "officialArchiveName": "الموقع الرسمي للسيد عبد الله الغريفي",
    "audioCountLabel": "+680 محاضرة صوتية",
    "videoCountLabel": "+490 محاضرة مرئية",
    "books": [
      {
        "title": "المفاهيم الإسلامية في الواقع المعاصر",
        "category": "الفكر الإسلامي",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://alghuraifi.org"
      },
      {
        "title": "قراءة في المشروع الحسيني",
        "category": "السيرة والتاريخ",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "abdullah-alghuraifi-sv-1",
        "title": "الترشيد الواعي لللإحتفالات",
        "series": "أحاديث الجمعة",
        "type": "audio",
        "duration": "45:11",
        "durationSec": 2711,
        "topic": "الأخلاق والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد عبد الله الغريفي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أحاديث الجمعة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:03",
            "label": "محور البحث: الترشيد الواعي لللإحتفالات"
          },
          {
            "time": "30:07",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "txiKpnvIRRY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=txiKpnvIRRY",
        "archiveUrl": "https://shiavoice.com/play-nmp66",
        "audioStreamUrl": "https://shiavoice.com/stream-nmp66",
        "sourceUrl": "https://shiavoice.com/play-nmp66",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdullah-alghuraifi-sv-2",
        "title": "على أعتاب موسم عاشوراء",
        "series": "أحاديث الجمعة",
        "type": "audio",
        "duration": "41:25",
        "durationSec": 2485,
        "topic": "التفسير والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد عبد الله الغريفي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أحاديث الجمعة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:48",
            "label": "محور البحث: على أعتاب موسم عاشوراء"
          },
          {
            "time": "27:36",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "jrfq8G8MKv0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=jrfq8G8MKv0",
        "archiveUrl": "https://shiavoice.com/play-vuptt",
        "audioStreamUrl": "https://shiavoice.com/stream-vuptt",
        "sourceUrl": "https://shiavoice.com/play-vuptt",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdullah-alghuraifi-sv-3",
        "title": "الشهيد الصدر وتطوير الحوزة",
        "series": "أحاديث الجمعة",
        "type": "audio",
        "duration": "41:18",
        "durationSec": 2478,
        "topic": "الأخلاق والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد عبد الله الغريفي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (أحاديث الجمعة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:46",
            "label": "محور البحث: الشهيد الصدر وتطوير الحوزة"
          },
          {
            "time": "27:32",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "txiKpnvIRRY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=txiKpnvIRRY",
        "archiveUrl": "https://shiavoice.com/play-2hv62",
        "audioStreamUrl": "https://shiavoice.com/stream-2hv62",
        "sourceUrl": "https://shiavoice.com/play-2hv62",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "ghuraifi-v1",
        "title": "كيف نعيش روحانية العبادة؟",
        "series": "محاضرات جامع الإمام الصادق",
        "type": "video",
        "duration": "54:48",
        "durationSec": 3288,
        "topic": "العبادات والسلوك",
        "era": "البحرين",
        "summary": "محاضرة تربوية معمقة حول تحويل العبادات من طقوس آلية إلى حالة روحية حية تنعكس على القلب والخلق.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أسباب الجمود الروحي في العبادة"
          },
          {
            "time": "22:00",
            "label": "مفاتيح الخشوع في الصلاة والدعاء"
          },
          {
            "time": "40:15",
            "label": "أثر الروحانية في التعامل مع الناس"
          }
        ],
        "youtubeId": "2T9Rsbxs0cQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=2T9Rsbxs0cQ",
        "archiveUrl": "https://alghuraifi.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2689"
  },
  {
    "id": "hussein-alnajati",
    "name": "آية الله الشيخ حسين النجاتي",
    "honorific": "الفقيه والأستاذ الحوزوي",
    "city": "البحرين · النجف الأشرف",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/hussein-alnajati.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "أرشيف الدروس والمحاضرات (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "فقيه بحريني بارز وأستاذ بحث خارج، تتلمذ في النجف الأشرف وقم، وعُرف بتحقيقاته الفقهية والعقدية في البحرين والنجف.",
    "fullBio": "درس المقدمات والسطوح في الحوزة العلمية ثم البحث الخارج في الفقه والأصول لدى كبار المراجع. قدّم بحوثاً تخصصية دقيقة في مسائل البداء، الإمامة، والأحكام الفقهية المعاصرة.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%AA%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "مكتبة مدرسة الفقاهة والبحوث الحوزوية",
    "audioCountLabel": "+310 دروس ومحاضرات",
    "videoCountLabel": "+180 محاضرة مرئية",
    "books": [
      {
        "title": "بحوث ودروس فقهية وإرشادية في المنبر والحوزة",
        "category": "الإرشاد والبحوث",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%AA%D9%8A%20%D8%A8%D8%AD%D9%88%D8%AB%20%D9%88%D9%83%D8%AA%D8%A8"
      },
      {
        "title": "محاضرات وبيانات التوجيه الاجتماعي في البحرين",
        "category": "الشأن العام والتوجيه",
        "platformName": "شبكة رافد",
        "platformUrl": "https://rafed.net"
      }
    ],
    "audioLectures": [
      {
        "id": "najati-a1",
        "title": "وقفة مع مضامين روايات البداء",
        "series": "المحاضرات العقائدية التخصصية",
        "type": "audio",
        "duration": "34:59",
        "durationSec": 2099,
        "topic": "علم الكلام والعقائد",
        "era": "البحرين",
        "summary": "تحليل علمي وعقدي لمعنى البداء في مدرسة أهل البيت عليهم السلام وتنزيه علم الله الأزلي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "التعريف اللغوي والاصطلاحي للبداء"
          },
          {
            "time": "14:15",
            "label": "الفرق بين البداء والنسخ والقدرة الإلهية"
          },
          {
            "time": "25:30",
            "label": "تطبيقات قرآنية وروائية"
          }
        ],
        "youtubeId": "A7joVUT6OFM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=A7joVUT6OFM",
        "archiveUrl": "https://lib.eshia.ir",
        "sourceUrl": "https://www.youtube.com/watch?v=A7joVUT6OFM",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "najati-v1",
        "title": "محاضرة فكرية وتوثيقية — آية الله الشيخ حسين النجاتي",
        "series": "كلمات ولقاءات علمية",
        "type": "video",
        "duration": "00:41",
        "durationSec": 41,
        "topic": "تراث وتوجيه",
        "era": "أرشيف مرئي",
        "summary": "مقطع مرئي تعريفي وتوثيقي من نشاطات الشيخ حسين النجاتي العلمية والاجتماعية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "المداخلة والتوجيه"
          }
        ],
        "youtubeId": "gewqqWRHCZY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=gewqqWRHCZY",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%AA%D9%8A"
  },
  {
    "id": "ali-aljuffairi",
    "name": "الشيخ علي الجفيري",
    "honorific": "الخطيب والمحاضر البحريني",
    "city": "المنامة · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/ali-aljuffairi.jpg",
    "websiteLabel": "shiavoice.com",
    "websiteUrl": "https://shiavoice.com",
    "instagramLabel": "مجالس البحرين وشبكة صوت الشيعة",
    "instagramUrl": null,
    "shortBio": "من خطباء المنبر الحسيني المعروفين في البحرين والخليج، اشتهر بسلاسل السيرة التاريخية والمجالس الرمضانية والحسينية.",
    "fullBio": "عُرف بأسلوبه المؤثر في إحياء مجالس أهل البيت عليهم السلام في مآتم البحرين والمنطقة الشرقية، مع عناية بسيرة أمير المؤمنين والإمام الحسين عليهما السلام ومواقف الصحابة والأولياء.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D8%AC%D9%81%D9%8A%D8%B1%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://shiavoice.com",
    "officialArchiveName": "أرشيف صوت الشيعة — قسم البحرين",
    "audioCountLabel": "+380 مجلساً صوتياً",
    "videoCountLabel": "+290 مجلساً مرئياً",
    "books": [
      {
        "title": "دروس من منبر أهل البيت في البحرين",
        "category": "السيرة والخطابة",
        "platformName": "صوت الشيعة",
        "platformUrl": "https://shiavoice.com"
      }
    ],
    "audioLectures": [
      {
        "id": "ali-aljuffairi-sv-1",
        "title": "ليلة 6 من شهر رمضان 1438 هـ",
        "series": "شهر رمضان الكريم 1438 هـ",
        "type": "audio",
        "duration": "1:02:44",
        "durationSec": 3764,
        "topic": "السيرة النبوية والعلوية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ علي الجفيري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر رمضان الكريم 1438 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "20:54",
            "label": "محور البحث: ليلة 6 من شهر رمضان 1438 هـ"
          },
          {
            "time": "41:49",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "5uMKYEZ9i8U",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=5uMKYEZ9i8U",
        "archiveUrl": "https://shiavoice.com/play-Lk9sn",
        "audioStreamUrl": "https://shiavoice.com/stream-Lk9sn",
        "sourceUrl": "https://shiavoice.com/play-Lk9sn",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ali-aljuffairi-sv-2",
        "title": "ليلة 11 من شهر رمضان 1438 هـ",
        "series": "شهر رمضان الكريم 1438 هـ",
        "type": "audio",
        "duration": "1:01:17",
        "durationSec": 3677,
        "topic": "السيرة والتاريخ",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ علي الجفيري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر رمضان الكريم 1438 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "20:25",
            "label": "محور البحث: ليلة 11 من شهر رمضان 1438 هـ"
          },
          {
            "time": "40:51",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "JJEmdN3Q8Ps",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=JJEmdN3Q8Ps",
        "archiveUrl": "https://shiavoice.com/play-Lkciq",
        "audioStreamUrl": "https://shiavoice.com/stream-Lkciq",
        "sourceUrl": "https://shiavoice.com/play-Lkciq",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ali-aljuffairi-sv-3",
        "title": "ليلة 2 من شهر رمضان 1438 هـ",
        "series": "شهر رمضان الكريم 1438 هـ",
        "type": "audio",
        "duration": "1:00:58",
        "durationSec": 3658,
        "topic": "السيرة النبوية والعلوية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ علي الجفيري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر رمضان الكريم 1438 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "20:19",
            "label": "محور البحث: ليلة 2 من شهر رمضان 1438 هـ"
          },
          {
            "time": "40:38",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "5uMKYEZ9i8U",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=5uMKYEZ9i8U",
        "archiveUrl": "https://shiavoice.com/play-LK8C4",
        "audioStreamUrl": "https://shiavoice.com/stream-LK8C4",
        "sourceUrl": "https://shiavoice.com/play-LK8C4",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "juffairi-v1",
        "title": "مجلس شهادة أمير المؤمنين (ع) — دروس في الإخلاص والثبات",
        "series": "الأرشيف المرئي — البحرين",
        "type": "video",
        "duration": "32:25",
        "durationSec": 1945,
        "topic": "السيرة والتربية",
        "era": "البحرين",
        "summary": "مجلس مرئي يستحضر سيرة الإمام علي عليه السلام في المحراب ووصيته الخالدة لأبنائه والأمة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "عظمة اللحظات الأخيرة في حياة الإمام"
          },
          {
            "time": "14:30",
            "label": "وصية تقوى الله ونظم الأمر"
          },
          {
            "time": "26:00",
            "label": "الختام الحسيني"
          }
        ],
        "youtubeId": "ebUxvK7dih4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ebUxvK7dih4",
        "archiveUrl": "https://shiavoice.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-13082"
  },
  {
    "id": "fadhel-alsitri",
    "name": "الشيخ فاضل الستري",
    "honorific": "العالم والخطيب البحريني",
    "city": "سترة · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/fadhel-alsitri.jpg",
    "websiteLabel": "shiavoice.com",
    "websiteUrl": "https://shiavoice.com",
    "instagramLabel": "مجالس سترة ومأتم دار الحسين (ع)",
    "instagramUrl": null,
    "shortBio": "عالم دين وخطيب حسيني من جزيرة سترة بالبحرين، له حضور منبري متميز في المآتم البحرينية والخليجية.",
    "fullBio": "تلقى دراسته الحوزوية وكرّس نشاطه للخطابة الحسينية والتوجيه الاجتماعي، واشتهر بمعالجة قضايا الأسرة والشباب بأسلوب سلس يربط بين السيرة والواقع.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%81%D8%A7%D8%B6%D9%84%20%D8%A7%D9%84%D8%B3%D8%AA%D8%B1%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://shiavoice.com",
    "officialArchiveName": "أرشيف المجالس — صوت الشيعة",
    "audioCountLabel": "+260 مجلساً صوتياً",
    "videoCountLabel": "+210 مجالس مرئية",
    "books": [
      {
        "title": "إضاءات من سيرة أنصار الحسين (ع)",
        "category": "السيرة الحسينية",
        "platformName": "شبكة رافد",
        "platformUrl": "https://rafed.net"
      }
    ],
    "audioLectures": [
      {
        "id": "sitri-a1",
        "title": "مجلس حسيني في مأتم دار الحسين (ع) — معاني الوفاء",
        "series": "المجالس العاشورائية",
        "type": "audio",
        "duration": "37:33",
        "durationSec": 2253,
        "topic": "السيرة الحسينية",
        "era": "البحرين",
        "summary": "قراءة في قيم الوفاء والإيثار والتربية الأسرية في مدرسة كربلاء الخالدة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قيمة الوفاء في التراث الإسلامي"
          },
          {
            "time": "16:40",
            "label": "دروس في الثبات الأسري"
          },
          {
            "time": "29:00",
            "label": "الختام الوجداني"
          }
        ],
        "youtubeId": "ihBewVSCTKk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ihBewVSCTKk",
        "archiveUrl": "https://shiavoice.com",
        "sourceUrl": "https://www.youtube.com/watch?v=ihBewVSCTKk",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "sitri-v1",
        "title": "محاضرة في سيرة السيدة أم البنين (ع) والتربية الصالحة",
        "series": "المناسبات الدينية",
        "type": "video",
        "duration": "49:00",
        "durationSec": 2940,
        "topic": "السيرة والتربية",
        "era": "أرشيف مرئي",
        "summary": "تأمل في دور المرأة الصالحة في تنشئة جيل التضحية والوفاء من خلال سيرة السيدة أم البنين عليها السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مكانة السيدة أم البنين في بيت النبوة"
          },
          {
            "time": "21:10",
            "label": "تربية الأبناء على القيم والعقيدة"
          },
          {
            "time": "38:00",
            "label": "شواهد من الوفاء الحسيني"
          }
        ],
        "youtubeId": "5usJMWQ8Izg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=5usJMWQ8Izg",
        "archiveUrl": "https://shiavoice.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%81%D8%A7%D8%B6%D9%84%20%D8%A7%D9%84%D8%B3%D8%AA%D8%B1%D9%8A"
  },
  {
    "id": "abdulamir-aljamri",
    "name": "الشيخ عبد الأمير الجمري",
    "honorific": "الفقيه والقاضي الشرعي (رحمه الله)",
    "city": "بني جمرة · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "1937 – 2006م",
    "photo": "/images/scholars/abdulamir-aljamri.jpg",
    "websiteLabel": "alfeker.net",
    "websiteUrl": "https://alfeker.net",
    "instagramLabel": "أرشيف التراث (توفي 2006م — لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "عالم دين بحريني وقاضٍ شرعي وأديب، درس في النجف الأشرف وترك مؤلفات وبحوثاً في القضاء والاجتهاد والأدب.",
    "fullBio": "وُلد في قرية بني جمرة بالبحرين وتلقى تعليمه الحوزوي في النجف الأشرف. تولى القضاء الشرعي في البحرين وأسهم في إثراء الحياة الثقافية والعلمية بخطبه ومحاضراته وقصائده.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%A3%D9%85%D9%8A%D8%B1%20%D8%A7%D9%84%D8%AC%D9%85%D8%B1%D9%8A%20%D8%AE%D8%B7%D8%A8%20%D9%88%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://alfeker.net",
    "officialArchiveName": "شبكة الفكر — قسم أعلام البحرين",
    "audioCountLabel": "+190 خطبة مسجلة",
    "videoCountLabel": "+95 تسجيل مرئي",
    "books": [
      {
        "title": "ملامح الفكر الإصلاحي والقضائي",
        "category": "الفقه والقضاء",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "abdulamir-aljamri-sv-1",
        "title": "سقوط الحسين",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "8:07",
        "durationSec": 487,
        "topic": "التربية والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الأمير الجمري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "02:42",
            "label": "محور البحث: سقوط الحسين"
          },
          {
            "time": "05:24",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "8vlJC8FWjj0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=8vlJC8FWjj0",
        "archiveUrl": "https://shiavoice.com/play-5qq6z",
        "audioStreamUrl": "https://shiavoice.com/stream-5qq6z",
        "sourceUrl": "https://shiavoice.com/play-5qq6z",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulamir-aljamri-sv-2",
        "title": "الزهراء و أم البنين",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "6:25",
        "durationSec": 385,
        "topic": "التربية والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الأمير الجمري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "02:08",
            "label": "محور البحث: الزهراء و أم البنين"
          },
          {
            "time": "04:16",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "8vlJC8FWjj0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=8vlJC8FWjj0",
        "archiveUrl": "https://shiavoice.com/play-xtbmn",
        "audioStreamUrl": "https://shiavoice.com/stream-xtbmn",
        "sourceUrl": "https://shiavoice.com/play-xtbmn",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulamir-aljamri-sv-3",
        "title": "سهم الرضيع",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "6:17",
        "durationSec": 377,
        "topic": "التربية والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الأمير الجمري مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "02:05",
            "label": "محور البحث: سهم الرضيع"
          },
          {
            "time": "04:11",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "8vlJC8FWjj0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=8vlJC8FWjj0",
        "archiveUrl": "https://shiavoice.com/play-vegts",
        "audioStreamUrl": "https://shiavoice.com/stream-vegts",
        "sourceUrl": "https://shiavoice.com/play-vegts",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "jamri-v1",
        "title": "كلمة أرشيفية في جامع الإمام الصادق (ع) بالدراز — 2001م",
        "series": "الأرشيف التاريخي البحريني",
        "type": "video",
        "duration": "00:48",
        "durationSec": 48,
        "topic": "تاريخ وخطابة",
        "era": "2001م — البحرين",
        "summary": "توثيق مرئي نادر لبداية كلمة الشيخ عبد الأمير الجمري في جامع الإمام الصادق بالدراز.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مطلع الكلمة التاريخية"
          }
        ],
        "youtubeId": "LV97uqs13V8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=LV97uqs13V8",
        "archiveUrl": "https://alfeker.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-4535"
  },
  {
    "id": "yusuf-albahrani",
    "name": "المحقق الشيخ يوسف البحراني",
    "honorific": "صاحب الحدائق الناضرة (قدس سره)",
    "city": "الماحوز · البحرين · كربلاء",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "1695 – 1772م",
    "photo": "/images/scholars/yusuf-albahrani.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "تراث أعلام البحرين التاريخي (القرن 12هـ)",
    "instagramUrl": null,
    "shortBio": "أحد أعظم فقهاء الشيعة في القرن الثاني عشر الهجري، مؤلف الموسوعة الفقهية الكبرى «الحدائق الناضرة» و«لؤلؤة البحرين».",
    "fullBio": "وُلد في الماحوز بالبحرين واستقر في كربلاء المقدسة حيث صار مرجعاً وإماماً للتدريس والفتوى. تُعد موسوعته «الحدائق الناضرة في أحكام العترة الطاهرة» مرجعاً أساسياً في الفقه الاستدلالي حتى يومنا هذا.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%8A%D9%88%D8%B3%D9%81%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A%20%D8%A7%D9%84%D8%AD%D8%AF%D8%A7%D8%A6%D9%82%20%D8%A7%D9%84%D9%86%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "موسوعة الحدائق الناضرة — مدرسة الفقاهة",
    "audioCountLabel": "موسوعات وشروح دراسية",
    "videoCountLabel": "ندوات في منهجه الفقهي",
    "books": [
      {
        "title": "الحدائق الناضرة في أحكام العترة الطاهرة (25 مجلداً)",
        "category": "الفقه الاستدلالي",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "لؤلؤة البحرين في الإجازة لقرة العينين",
        "category": "الرجال والتراجم",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "الكشكول (أنيس المسافر وجليس الحاضر)",
        "category": "الأدب والتاريخ",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "yusuf-albahrani-sv-1",
        "title": "من سيرة المحقق الشيخ يوسف البحراني · الشيخ ياسين الجمري",
        "series": "تراث علماء البحرين · صوت الشيعة",
        "type": "audio",
        "duration": "3:51",
        "durationSec": 231,
        "topic": "أصول الفقه والتاريخ",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج المحقق الشيخ يوسف البحراني.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "01:17",
            "label": "محور البحث: من سيرة المحقق الشيخ يوسف البحراني ·"
          },
          {
            "time": "02:34",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "48l4ZN1naOY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=48l4ZN1naOY",
        "archiveUrl": "https://shiavoice.com/play-JyLcU",
        "audioStreamUrl": "https://shiavoice.com/stream-JyLcU",
        "sourceUrl": "https://shiavoice.com/play-JyLcU",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "yusuf-v1",
        "title": "قصة تأليف كتاب الحدائق الناضرة — سيرة الشيخ يوسف البحراني",
        "series": "سيرة أعلام البحرين",
        "type": "video",
        "duration": "01:28",
        "durationSec": 88,
        "topic": "السيرة العلمية",
        "era": "تراث العلماء",
        "summary": "إضاءة سريعة على رحلة الشيخ يوسف البحراني العلمية من البحرين إلى شيراز وكربلاء وتأليفه للحدائق الناضرة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الظروف التاريخية للتأليف"
          },
          {
            "time": "00:45",
            "label": "الإخلاص والعطاء العلمي في كربلاء"
          }
        ],
        "youtubeId": "uuC9__E900E",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uuC9__E900E",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-JyLcU"
  },
  {
    "id": "maytham-albahrani",
    "name": "كمال الدين ميثم البحراني",
    "honorific": "الفيلسوف الشارح لنهج البلاغة (قدس سره)",
    "city": "هلتا · البحرين",
    "region": "البحرين",
    "specialty": "العقائد والفكر",
    "eraLabel": "1239 – 1280م",
    "photo": "/images/scholars/maytham-albahrani.jpg",
    "websiteLabel": "shiaonlinelibrary.com",
    "websiteUrl": "https://shiaonlinelibrary.com",
    "instagramLabel": "تراث الفلاسفة البحرانيين (القرن 7هـ)",
    "instagramUrl": null,
    "shortBio": "من كبار فلاسفة ومتكلمي مدرسة البحرين في القرن السابع الهجري، وصاحب الشروح الثلاثة الخالدة على «نهج البلاغة».",
    "fullBio": "الشيخ كمال الدين ميثم بن علي البحراني، عاصر الخواجة نصير الدين الطوسي وأسهم في إرساء مدرسة الكلام والفلسفة في البحرين. جمع في شروحه لنهج البلاغة بين البلاغة العربية والحكمة والعرفان.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D8%A8%D9%86%20%D9%85%D9%8A%D8%AB%D9%85%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A%20%D8%B4%D8%B1%D8%AD%20%D9%86%D9%87%D8%AC%20%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%BA%D8%A9",
    "officialArchiveUrl": "https://shiaonlinelibrary.com",
    "officialArchiveName": "المكتبة الشيعية — شروح نهج البلاغة",
    "audioCountLabel": "شروح مسجلة لنهج البلاغة",
    "videoCountLabel": "دراسات في تراثه الفلسفي",
    "books": [
      {
        "title": "شرح نهج البلاغة (الشرح الكبير والوسيط)",
        "category": "الفلسفة والبلاغة",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "قواعد المرام في علم الكلام",
        "category": "العقائد والكلام",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "maytham-a1",
        "title": "مقدمة تمهيدية في شرح ابن ميثم البحراني لنهج البلاغة",
        "series": "دراسات في نهج البلاغة",
        "type": "audio",
        "duration": "32:00",
        "durationSec": 1920,
        "topic": "الفلسفة والبلاغة",
        "era": "دراسات تراثية",
        "summary": "التعريف بمكانة كمال الدين ميثم البحراني ومنهجيته الفلسفية والبيانية في شرح خطب ورسائل نهج البلاغة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "البيئة العلمية في البحرين بالقرن السابع"
          },
          {
            "time": "14:00",
            "label": "منهجية الشرح الكبير لنهج البلاغة"
          },
          {
            "time": "24:00",
            "label": "الأثر الفكري في الحوزات الإسلامية"
          }
        ],
        "youtubeId": "1H9nYwbZKtQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=1H9nYwbZKtQ",
        "archiveUrl": "https://shiaonlinelibrary.com",
        "sourceUrl": "https://www.youtube.com/watch?v=1H9nYwbZKtQ",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "maytham-v1",
        "title": "مكانة شرح ابن ميثم البحراني مقارنة بشروح نهج البلاغة",
        "series": "إضاءات تراثية",
        "type": "video",
        "duration": "07:40",
        "durationSec": 460,
        "topic": "التراث والكلام",
        "era": "البحرين",
        "summary": "مقارنة علمية تبرز الخصائص الكلامية والفلسفية التي تميز بها شرح ابن ميثم البحراني.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "خصائص شرح ابن ميثم"
          },
          {
            "time": "04:00",
            "label": "الجمع بين الحكمة والبيان"
          }
        ],
        "youtubeId": "kFW2heBag28",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=kFW2heBag28",
        "archiveUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D9%83%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D9%85%D9%8A%D8%AB%D9%85%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A"
  },
  {
    "id": "ali-alsistani",
    "name": "السيد علي الحسيني السيستاني",
    "honorific": "المرجع الديني الأعلى",
    "city": "النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر (مواليد 1930م)",
    "photo": "/images/scholars/ali-alsistani.jpg",
    "websiteLabel": "sistani.org",
    "websiteUrl": "https://www.sistani.org",
    "instagramLabel": "المكتب الرسمي للمرجع الأعلى (لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "المرجع الديني الأعلى للشيعة في العالم وزعيم الحوزة العلمية في النجف الأشرف، تتلمذ على يد السيد الخوئي والسيد الحكيم.",
    "fullBio": "وُلد في مشهد المقدسة وانتقل إلى النجف الأشرف حيث حضر أبحاث السيد أبو القاسم الخوئي والسيد محسن الحكيم، ونال إجازة الاجتهاد مبكراً. تُعد رسائله وتوجيهاته مرجعاً أساسياً في الفقه والشأن العام والسلم الأهلي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D9%85%D9%83%D8%AA%D8%A8%20%D8%A7%D9%84%D9%85%D8%B1%D8%AC%D8%B9%20%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B3%D8%AA%D8%A7%D9%86%D9%8A%20%D8%AA%D9%88%D8%AC%D9%8A%D9%87%D8%A7%D8%AA",
    "officialArchiveUrl": "https://www.sistani.org",
    "officialArchiveName": "الموقع الرسمي لمكتب سماحة السيد السيستاني",
    "audioCountLabel": "أبحاث فقهية ووصايا موثقة",
    "videoCountLabel": "توثيق وتوجيهات المرجعية",
    "books": [
      {
        "title": "منهاج الصالحين (العبادات والمعاملات)",
        "category": "الفقه العملي",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://www.sistani.org"
      },
      {
        "title": "الفقه للمغتربين",
        "category": "فقه الجاليات",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://www.sistani.org"
      },
      {
        "title": "قاعدة لا ضرر ولا ضرار",
        "category": "أصول الفقه",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "ali-alsistani-sv-1",
        "title": "يوصيكم السيستاني بمعرفة التوحيد عن طريق الدليل العقلي · الشيخ علي الدهنين",
        "series": "توجيهات المرجعية · موقع صوت الشيعة",
        "type": "audio",
        "duration": "4:16",
        "durationSec": 256,
        "topic": "الأخلاق والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج السيد علي الحسيني السيستاني.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "01:25",
            "label": "محور البحث: يوصيكم السيستاني بمعرفة التوحيد عن ط"
          },
          {
            "time": "02:50",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "pM3GFl-CxvY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=pM3GFl-CxvY",
        "archiveUrl": "https://shiavoice.com/play-x2yX9",
        "audioStreamUrl": "https://shiavoice.com/stream-x2yX9",
        "sourceUrl": "https://shiavoice.com/play-x2yX9",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "sistani-v1",
        "title": "توثيق لقاء الحوار الإنساني التاريخي في النجف الأشرف",
        "series": "التوثيق التاريخي للمرجعية",
        "type": "video",
        "duration": "00:28",
        "durationSec": 28,
        "topic": "السلم والتعايش",
        "era": "النجف الأشرف",
        "summary": "توثيق للقاء التاريخي الذي دعا فيه سماحة السيد السيستاني إلى السلام والتعايش وحماية كرامة الإنسان.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستقبال الرسمي في النجف الأشرف"
          }
        ],
        "youtubeId": "qDXXmJCEqmM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=qDXXmJCEqmM",
        "archiveUrl": "https://www.sistani.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-x2yX9"
  },
  {
    "id": "baqer-alsadr",
    "name": "المرجع الشهيد السيد محمد باقر الصدر",
    "honorific": "الفيلسوف والمفكر الإسلامي (قدس سره)",
    "city": "النجف الأشرف · الكاظمية · العراق",
    "region": "العراق",
    "specialty": "العقائد والفكر",
    "eraLabel": "1935 – 1980م",
    "photo": "/images/scholars/baqer-alsadr.jpg",
    "websiteLabel": "alfeker.net",
    "websiteUrl": "https://alfeker.net",
    "instagramLabel": "تراث الشهيد الصدر الأول (استشهد 1980م)",
    "instagramUrl": null,
    "shortBio": "أبرز مجددي علم الأصول والفلسفة الإسلامية والاقتصاد الإسلامي في العصر الحديث، مؤلف «فلسفتنا» و«اقتصادنا» و«الأسس المنطقية للاستقراء».",
    "fullBio": "وُلد في الكاظمية ونشأ في النجف الأشرف، وبلغ مرتبة الاجتهاد في سن مبكرة جداً. أحدث ثورة علمية في مناهج الأصول والفكر الإسلامي عبر موسوعاته الخالدة ودروسه المسجلة في التفسير الموضوعي للقرآن الكريم.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D8%B5%D8%AF%D8%B1%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D8%B5%D9%88%D8%AA%D9%8A%D8%A9",
    "officialArchiveUrl": "https://alfeker.net",
    "officialArchiveName": "مؤلفات الشهيد الصدر — شبكة الفكر",
    "audioCountLabel": "+180 تسجيلاً صوتياً موثقاً",
    "videoCountLabel": "موسوعات صوتية ومرئية",
    "books": [
      {
        "title": "فلسفتنا",
        "category": "الفلسفة الإسلامية",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "اقتصادنا",
        "category": "الاقتصاد الإسلامي",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "المدرسة القرآنية — التفسير الموضوعي",
        "category": "علوم القرآن",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "baqer-alsadr-sv-1",
        "title": "التفسير الموضوعي للقرآن الكريم - 3",
        "series": "التفسير الموضوعي للقرآن الكريم",
        "type": "audio",
        "duration": "1:05:07",
        "durationSec": 3907,
        "topic": "الأخلاق والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالمرجع الشهيد السيد محمد باقر الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (التفسير الموضوعي للقرآن الكريم).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "21:42",
            "label": "محور البحث: التفسير الموضوعي للقرآن الكريم - 3"
          },
          {
            "time": "43:24",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "MRpI45Zb52M",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=MRpI45Zb52M",
        "archiveUrl": "https://shiavoice.com/play-dx2y5",
        "audioStreamUrl": "https://shiavoice.com/stream-dx2y5",
        "sourceUrl": "https://shiavoice.com/play-dx2y5",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alsadr-sv-2",
        "title": "التفسير الموضوعي للقرآن الكريم - 11",
        "series": "التفسير الموضوعي للقرآن الكريم",
        "type": "audio",
        "duration": "46:36",
        "durationSec": 2796,
        "topic": "الفكر الإسلامي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالمرجع الشهيد السيد محمد باقر الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (التفسير الموضوعي للقرآن الكريم).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:32",
            "label": "محور البحث: التفسير الموضوعي للقرآن الكريم - 11"
          },
          {
            "time": "31:04",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "ywjmvV1HnEk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ywjmvV1HnEk",
        "archiveUrl": "https://shiavoice.com/play-kfZSM",
        "audioStreamUrl": "https://shiavoice.com/stream-kfZSM",
        "sourceUrl": "https://shiavoice.com/play-kfZSM",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alsadr-sv-3",
        "title": "التفسير الموضوعي للقرآن الكريم - 8",
        "series": "التفسير الموضوعي للقرآن الكريم",
        "type": "audio",
        "duration": "44:44",
        "durationSec": 2684,
        "topic": "الأخلاق والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالمرجع الشهيد السيد محمد باقر الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (التفسير الموضوعي للقرآن الكريم).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "14:54",
            "label": "محور البحث: التفسير الموضوعي للقرآن الكريم - 8"
          },
          {
            "time": "29:49",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "MRpI45Zb52M",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=MRpI45Zb52M",
        "archiveUrl": "https://shiavoice.com/play-RChoX",
        "audioStreamUrl": "https://shiavoice.com/stream-RChoX",
        "sourceUrl": "https://shiavoice.com/play-RChoX",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "baqer-sadr-v1",
        "title": "السنن التاريخية في القرآن الكريم — السلسلة الكاملة",
        "series": "المدرسة القرآنية",
        "type": "video",
        "duration": "4:36:24",
        "durationSec": 16584,
        "topic": "التفسير الموضوعي",
        "era": "أرشيف المدرسة القرآنية",
        "summary": "السلسلة الشهيرة في التفسير الموضوعي التي تكشف القوانين الإلهية الحاكمة لحركة التاريخ والمجتمعات البشرية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الفرق بين التفسير التجزيئي والموضوعي"
          },
          {
            "time": "1:30:00",
            "label": "خصائص السنن التاريخية في القرآن"
          },
          {
            "time": "3:00:00",
            "label": "التأصيل القرآني لحركة المجتمع"
          }
        ],
        "youtubeId": "Ocw0ooM50pE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Ocw0ooM50pE",
        "archiveUrl": "https://alfeker.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2455"
  },
  {
    "id": "muhammad-alsadr",
    "name": "المرجع الشهيد السيد محمد محمد صادق الصدر",
    "honorific": "عالم الدين والخطيب (قدس سره)",
    "city": "النجف الأشرف · الكوفة · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "1943 – 1999م",
    "photo": "/images/scholars/muhammad-alsadr.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "أرشيف خطب مسجد الكوفة (استشهد 1999م)",
    "instagramUrl": null,
    "shortBio": "مرجع ديني عراقي بارز ومؤلف «موسوعة الإمام المهدي»، عُرف بإقامة صلاة الجمعة في مسجد الكوفة المعظم واستشهد في النجف عام 1999م.",
    "fullBio": "تتلمذ على كبار مراجع النجف وألّف مؤلفات رائدة في أصول الفقه والفقه والمهدوية والأخلاق منها «ما وراء الفقه» و«منهج الصالحين» و«أضواء على ثورة الحسين».",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D8%A7%D8%AF%D9%82%20%D8%A7%D9%84%D8%B5%D8%AF%D8%B1%20%D8%AE%D8%B7%D8%A8%20%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D9%83%D9%88%D9%81%D8%A9",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "موسوعة مؤلفاته في مدرسة الفقاهة",
    "audioCountLabel": "+45 خطبة ومسلسلة صوتية",
    "videoCountLabel": "+45 خطبة مرئية في الكوفة",
    "books": [
      {
        "title": "موسوعة الإمام المهدي (عج) — 4 أجزاء",
        "category": "العقائد والمهدوية",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "ما وراء الفقه (10 مجلدات)",
        "category": "الفقه المقارن",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "muhammad-alsadr-sv-1",
        "title": "كتاب الكفاية - درس 1",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "35:42",
        "durationSec": 2142,
        "topic": "الأخلاق والأدعية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالمرجع الشهيد السيد محمد محمد صادق الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "11:54",
            "label": "محور البحث: كتاب الكفاية - درس 1"
          },
          {
            "time": "23:48",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "HTQ9uZNlcBE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=HTQ9uZNlcBE",
        "archiveUrl": "https://shiavoice.com/play-sy2ba",
        "audioStreamUrl": "https://shiavoice.com/stream-sy2ba",
        "sourceUrl": "https://shiavoice.com/play-sy2ba",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "muhammad-alsadr-sv-2",
        "title": "كتاب الكفاية - درس 123",
        "series": "كتاب الكفاية",
        "type": "audio",
        "duration": "31:22",
        "durationSec": 1882,
        "topic": "الأخلاق والأدعية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالمرجع الشهيد السيد محمد محمد صادق الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (كتاب الكفاية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "10:27",
            "label": "محور البحث: كتاب الكفاية - درس 123"
          },
          {
            "time": "20:54",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "HTQ9uZNlcBE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=HTQ9uZNlcBE",
        "archiveUrl": "https://shiavoice.com/play-782ve",
        "audioStreamUrl": "https://shiavoice.com/stream-782ve",
        "sourceUrl": "https://shiavoice.com/play-782ve",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "muhammad-alsadr-sv-3",
        "title": "كتاب الكفاية - درس 119",
        "series": "كتاب الكفاية",
        "type": "audio",
        "duration": "30:24",
        "durationSec": 1824,
        "topic": "الأخلاق والأدعية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالمرجع الشهيد السيد محمد محمد صادق الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (كتاب الكفاية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "10:08",
            "label": "محور البحث: كتاب الكفاية - درس 119"
          },
          {
            "time": "20:16",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "HTQ9uZNlcBE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=HTQ9uZNlcBE",
        "archiveUrl": "https://shiavoice.com/play-9bhmf",
        "audioStreamUrl": "https://shiavoice.com/stream-9bhmf",
        "sourceUrl": "https://shiavoice.com/play-9bhmf",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "msadr-v1",
        "title": "خطبة الجمعة التاسعة في مسجد الكوفة المعظم (17 صفر 1419هـ)",
        "series": "خطب مسجد الكوفة الموثقة",
        "type": "video",
        "duration": "37:26",
        "durationSec": 2246,
        "topic": "الفقه والتوجيه",
        "era": "1998م — الكوفة",
        "summary": "التسجيل المرئي الكامل لإحدى خطب الجمعة التاريخية في مسجد الكوفة وما تضمنته من توجيهات أخلاقية وعقائدية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الخطبة الأولى: التزكية والتقوى"
          },
          {
            "time": "18:00",
            "label": "الخطبة الثانية: الإرشادات الاجتماعية"
          }
        ],
        "youtubeId": "eJJoG5dyBeU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=eJJoG5dyBeU",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-4576"
  },
  {
    "id": "saeed-alhakim",
    "name": "السيد محمد سعيد الطباطبائي الحكيم",
    "honorific": "المرجع الديني الكبير (قدس سره)",
    "city": "النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "1936 – 2021م",
    "photo": "/images/scholars/saeed-alhakim.jpg",
    "websiteLabel": "alhakeem.com",
    "websiteUrl": "https://www.alhakeem.com",
    "instagramLabel": "أرشيف مكتب المرجع الحكيم (توفي 2021م)",
    "instagramUrl": null,
    "shortBio": "أحد المراجع الكبار الأربعة في الحوزة العلمية بالنجف الأشرف، تتلمذ على يد جده السيد محسن الحكيم وألّف «المحكم في أصول الفقه».",
    "fullBio": "نشأ في أسرة آل الحكيم العلمية في النجف الأشرف ودرّس السطوح والبحث الخارج لعقود طويلة، وتميّز بإنتاجه الفقهي والأصولي الرصين وبمواقفه الحكيمة في رعاية الحوزة والمجتمع.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D9%85%D8%B1%D8%AC%D8%B9%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85%20%D8%AA%D9%88%D8%B5%D9%8A%D8%A7%D8%AA",
    "officialArchiveUrl": "https://www.alhakeem.com",
    "officialArchiveName": "الموقع الرسمي لمكتب المرجع السيد محمد سعيد الحكيم",
    "audioCountLabel": "موسوعات فقهية وأصولية",
    "videoCountLabel": "وصايا ولقاءات حوزوية",
    "books": [
      {
        "title": "المحكم في أصول الفقه (6 مجلدات)",
        "category": "أصول الفقه",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://www.alhakeem.com"
      },
      {
        "title": "منهاج الصالحين والمرشد للمغترب",
        "category": "الفقه العملي",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "saeed-alhakim-sv-1",
        "title": "شذرات من سيرة المرجع السيد محمد سعيد الحكيم · الشيخ عبدالله اليوسف",
        "series": "تراجم وسير المراجع · صوت الشيعة",
        "type": "audio",
        "duration": "25:20",
        "durationSec": 1520,
        "topic": "الشعائر والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج السيد محمد سعيد الطباطبائي الحكيم.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "08:26",
            "label": "محور البحث: شذرات من سيرة المرجع السيد محمد سعيد"
          },
          {
            "time": "16:53",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "N1WK0wV8ZtI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=N1WK0wV8ZtI",
        "archiveUrl": "https://shiavoice.com/play-ypOYe",
        "audioStreamUrl": "https://shiavoice.com/stream-ypOYe",
        "sourceUrl": "https://shiavoice.com/play-ypOYe",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "saeed-alhakim-sv-2",
        "title": "آية الله العظمى السيد محمد سعيد الحكيم · السيد عبدالله الموسوي",
        "series": "تراجم وسير المراجع · صوت الشيعة",
        "type": "audio",
        "duration": "24:15",
        "durationSec": 1455,
        "topic": "الشعائر والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج السيد محمد سعيد الطباطبائي الحكيم.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "08:05",
            "label": "محور البحث: آية الله العظمى السيد محمد سعيد الحك"
          },
          {
            "time": "16:10",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "N1WK0wV8ZtI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=N1WK0wV8ZtI",
        "archiveUrl": "https://shiavoice.com/play-PyPVe",
        "audioStreamUrl": "https://shiavoice.com/stream-PyPVe",
        "sourceUrl": "https://shiavoice.com/play-PyPVe",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "hakim-v1",
        "title": "مقتطفات من سيرة ومكانة الفقيه السيد محمد سعيد الحكيم",
        "series": "الأرشيف النجفي",
        "type": "video",
        "duration": "01:17",
        "durationSec": 77,
        "topic": "تراث المرجعية",
        "era": "النجف الأشرف",
        "summary": "شهادات حوزوية حول العلم والتقوى والمسيرة التدريسية للفقيه الراحل السيد محمد سعيد الحكيم.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الشهادة العلمية الحوزوية"
          }
        ],
        "youtubeId": "Z43QJ9joNtc",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Z43QJ9joNtc",
        "archiveUrl": "https://www.alhakeem.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-ypOYe"
  },
  {
    "id": "mohammad-alyaqoobi",
    "name": "الشيخ محمد اليعقوبي",
    "honorific": "المرجع الديني والمفكر",
    "city": "النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/mohammad-alyaqoobi.jpg",
    "websiteLabel": "yaqoobi.com",
    "websiteUrl": "https://yaqoobi.com",
    "instagramLabel": "ينشر عبر الموقع الرسمي yaqoobi.com",
    "instagramUrl": null,
    "shortBio": "مرجع ديني ومفكر عراقي معاصر من تلامذة السيد محمد الصدر، له مؤلفات وبحوث مستفيضة في الفقه والتفسير والاجتماع.",
    "fullBio": "حصل على شهادة الهندسة قبل التفرغ التام للدراسة الحوزوية العليا في النجف الأشرف، وقدم موسوعة «الرياضيات الفقهية» وسلاسل التفسير والخطاب الاجتماعي المعاصر.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%8A%D8%B9%D9%82%D9%88%D8%A8%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%88%D9%83%D9%84%D9%85%D8%A7%D8%AA",
    "officialArchiveUrl": "https://yaqoobi.com",
    "officialArchiveName": "الموقع الرسمي لمكتب المرجع اليعقوبي",
    "audioCountLabel": "+520 كلمة وبحثاً",
    "videoCountLabel": "+410 محاضرات مرئية",
    "books": [
      {
        "title": "شكوى القرآن",
        "category": "علوم القرآن",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://yaqoobi.com"
      },
      {
        "title": "سبل السلام (رسالة عملية)",
        "category": "الفقه",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "mohammad-alyaqoobi-sv-1",
        "title": "دور الأئمة 12",
        "series": "سلسلة دور الأئمة",
        "type": "audio",
        "duration": "49:05",
        "durationSec": 2945,
        "topic": "التفسير والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ محمد اليعقوبي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (سلسلة دور الأئمة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:21",
            "label": "محور البحث: دور الأئمة 12"
          },
          {
            "time": "32:43",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "N7YbPANC4fU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=N7YbPANC4fU",
        "archiveUrl": "https://shiavoice.com/play-371nd",
        "audioStreamUrl": "https://shiavoice.com/stream-371nd",
        "sourceUrl": "https://shiavoice.com/play-371nd",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-alyaqoobi-sv-2",
        "title": "دور الأئمة 7",
        "series": "سلسلة دور الأئمة",
        "type": "audio",
        "duration": "47:17",
        "durationSec": 2837,
        "topic": "التفسير والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ محمد اليعقوبي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (سلسلة دور الأئمة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:45",
            "label": "محور البحث: دور الأئمة 7"
          },
          {
            "time": "31:31",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "N7YbPANC4fU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=N7YbPANC4fU",
        "archiveUrl": "https://shiavoice.com/play-hz142",
        "audioStreamUrl": "https://shiavoice.com/stream-hz142",
        "sourceUrl": "https://shiavoice.com/play-hz142",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-alyaqoobi-sv-3",
        "title": "دور الأئمة 9",
        "series": "سلسلة دور الأئمة",
        "type": "audio",
        "duration": "45:20",
        "durationSec": 2720,
        "topic": "التفسير والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ محمد اليعقوبي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (سلسلة دور الأئمة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "15:06",
            "label": "محور البحث: دور الأئمة 9"
          },
          {
            "time": "30:13",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "N7YbPANC4fU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=N7YbPANC4fU",
        "archiveUrl": "https://shiavoice.com/play-7x59b",
        "audioStreamUrl": "https://shiavoice.com/stream-7x59b",
        "sourceUrl": "https://shiavoice.com/play-7x59b",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "yaqoobi-v1",
        "title": "يا أيها الناس أنتم الفقراء إلى الله والله هو الغني الحميد",
        "series": "المواعظ القرآنية",
        "type": "video",
        "duration": "38:27",
        "durationSec": 2307,
        "topic": "العقيدة والسلوك",
        "era": "النجف الأشرف",
        "summary": "بحث في حقيقة الفقر الذاتي للمخلوق أمام الغنى المطلق للخالق وأثر ذلك في التواضع والعبودية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تحليل الآية الكريمة"
          },
          {
            "time": "17:20",
            "label": "الافتقار إلى الله مصدر القوة"
          },
          {
            "time": "30:00",
            "label": "التطبيقات السلوكية"
          }
        ],
        "youtubeId": "93NE6nZnVAQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=93NE6nZnVAQ",
        "archiveUrl": "https://yaqoobi.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-1183"
  },
  {
    "id": "rasheed-alhusseini",
    "name": "السيد رشيد الحسيني",
    "honorific": "العالم والمحاضر الفقهي",
    "city": "النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/rasheed-alhusseini.jpg",
    "websiteLabel": "alhussainy.net",
    "websiteUrl": "https://alhussainy.net",
    "instagramLabel": "@rashid.alhussainy",
    "instagramUrl": "https://www.instagram.com/rashid.alhussainy",
    "shortBio": "عالم دين نجفي وأستاذ حوزوي اشتهر ببرامجه التلفزيونية الفقهية والتربوية «الفقه حياة» ومجالس التوجيه الاجتماعي.",
    "fullBio": "من فضلاء الحوزة العلمية في النجف الأشرف، قدّم على مدى سنوات برنامج «الفقه حياة» والإرشادات الأسرية المباشرة التي تربط بين الحكم الشرعي والسكينة النفسية والاجتماعية.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B1%D8%B4%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%D9%8A%20%D8%A7%D9%84%D9%81%D9%82%D9%87%20%D8%AD%D9%8A%D8%A7%D8%A9",
    "officialArchiveUrl": "https://alhussainy.net",
    "officialArchiveName": "الموقع الرسمي للسيد رشيد الحسيني",
    "audioCountLabel": "+950 حلقة ومحاضرة",
    "videoCountLabel": "+880 حلقة مرئية",
    "books": [
      {
        "title": "تقريرات ودروس البحث الخارج وكفاية الأصول",
        "category": "الفقه والأصول",
        "platformName": "شبكة رافد",
        "platformUrl": "https://rafed.net"
      },
      {
        "title": "سلسلة الإرشاد الأسري والفقهي المعاصر",
        "category": "الفقه والأسرة",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B1%D8%B4%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%D9%8A%20%D8%A7%D9%84%D8%A5%D8%B1%D8%B4%D8%A7%D8%AF%20%D8%A7%D9%84%D8%A3%D8%B3%D8%B1%D9%8A%20%D9%88%D8%A7%D9%84%D9%81%D9%82%D9%87%D9%8A"
      }
    ],
    "audioLectures": [
      {
        "id": "rasheed-alhusseini-sv-1",
        "title": "هل يجوز الزواج من ابن حماي ( ابن اخو الزوج )",
        "series": "الاستفتاءات الشرعية",
        "type": "audio",
        "duration": "09:08",
        "durationSec": 548,
        "topic": "الأخلاق والتنمية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد رشيد الحسيني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الاستفتاءات الشرعية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "03:02",
            "label": "محور البحث: هل يجوز الزواج من ابن حماي ( ابن اخو"
          },
          {
            "time": "06:05",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "sIzfCW8azLI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=sIzfCW8azLI",
        "archiveUrl": "https://shiavoice.com/play-qun1aq",
        "audioStreamUrl": "https://shiavoice.com/stream-qun1aq",
        "sourceUrl": "https://shiavoice.com/play-qun1aq",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "rasheed-alhusseini-sv-2",
        "title": "يصير اخذ قرض من المصرف الاهلي ام لا",
        "series": "الاستفتاءات الشرعية",
        "type": "audio",
        "duration": "08:40",
        "durationSec": 520,
        "topic": "الأخلاق والتنمية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد رشيد الحسيني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الاستفتاءات الشرعية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "02:53",
            "label": "محور البحث: يصير اخذ قرض من المصرف الاهلي ام لا"
          },
          {
            "time": "05:46",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "sIzfCW8azLI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=sIzfCW8azLI",
        "archiveUrl": "https://shiavoice.com/play-UM03ps",
        "audioStreamUrl": "https://shiavoice.com/stream-UM03ps",
        "sourceUrl": "https://shiavoice.com/play-UM03ps",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "rasheed-alhusseini-sv-3",
        "title": "هل يجوز وضع بعض المكياج والذهاب للجامعة",
        "series": "الاستفتاءات الشرعية",
        "type": "audio",
        "duration": "08:38",
        "durationSec": 518,
        "topic": "الأخلاق والتنمية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد رشيد الحسيني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الاستفتاءات الشرعية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "02:52",
            "label": "محور البحث: هل يجوز وضع بعض المكياج والذهاب للجا"
          },
          {
            "time": "05:45",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "sIzfCW8azLI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=sIzfCW8azLI",
        "archiveUrl": "https://shiavoice.com/play-twukeW",
        "audioStreamUrl": "https://shiavoice.com/stream-twukeW",
        "sourceUrl": "https://shiavoice.com/play-twukeW",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "rasheed-v1",
        "title": "برنامج الفقه حياة — وقفات تربوية وأخلاقية عملية",
        "series": "برنامج الفقه حياة",
        "type": "video",
        "duration": "55:44",
        "durationSec": 3344,
        "topic": "الفقه والاجتماع",
        "era": "أرشيف تلفزيوني",
        "summary": "حلقة متكاملة من برنامج الفقه حياة تتناول ضوابط العلاقات الاجتماعية وحفظ اللسان والقلب.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مقدمة الحلقة الفقهية"
          },
          {
            "time": "22:00",
            "label": "أسئلة المتصلين والإجابات الشرعية"
          },
          {
            "time": "44:10",
            "label": "خلاصة التوجيه الأخلاقي"
          }
        ],
        "youtubeId": "Y7LQ4uL4lRE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Y7LQ4uL4lRE",
        "archiveUrl": "https://alhussainy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-7069"
  },
  {
    "id": "baqer-alirawani",
    "name": "آية الله الشيخ محمد باقر الإيرواني",
    "honorific": "أستاذ البحث الخارج في النجف",
    "city": "النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/baqer-alirawani.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "دروس الحوزة العلمية في النجف الأشرف",
    "instagramUrl": null,
    "shortBio": "من كبار أساتذة البحث الخارج في الفقه والأصول بالنجف الأشرف، وصاحب الشروح المعتمدة على «الحلقات» و«المكاسب» و«الكفاية».",
    "fullBio": "نشأ في النجف الأشرف وتتلمذ على يد السيد الخوئي والسيد محمد باقر الصدر. تُعد دروسه المطبوعة والمسجلة في الفقه الاستدلالي والأصول مرجعاً أساسياً لطلبة الحوزات العلمية في العالم.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D8%A7%D9%8A%D8%B1%D9%88%D8%A7%D9%86%D9%8A%20%D8%AF%D8%B1%D9%88%D8%B3%20%D8%A7%D9%84%D9%81%D9%82%D9%87%20%D9%88%D8%A7%D9%84%D8%A7%D8%B5%D9%88%D9%84",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "مؤلفات الشيخ الإيرواني — مدرسة الفقاهة",
    "audioCountLabel": "+2,500 درس حوزوي",
    "videoCountLabel": "+1,200 درس مرئي",
    "books": [
      {
        "title": "دروس تمهيدية في الفقه الاستدلالي على المذهب الجعفري",
        "category": "الفقه الاستدلالي",
        "platformName": "شبكة رافد",
        "platformUrl": "https://rafed.net"
      },
      {
        "title": "شرح الحلقة الثالثة في أسلوبها الثاني",
        "category": "أصول الفقه",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "دروس تمهيدية في القواعد الرجالية",
        "category": "علم الرجال",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "baqer-alirawani-sv-1",
        "title": "الامام والامامة ـ القسم الرابع",
        "series": "الامام والامامة",
        "type": "audio",
        "duration": "1:33:32",
        "durationSec": 5612,
        "topic": "الفقه الاستدلالي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ محمد باقر الإيرواني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الامام والامامة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "31:10",
            "label": "محور البحث: الامام والامامة ـ القسم الرابع"
          },
          {
            "time": "62:21",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "GvkJX7hvYjE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=GvkJX7hvYjE",
        "archiveUrl": "https://shiavoice.com/play-8u434",
        "audioStreamUrl": "https://shiavoice.com/stream-8u434",
        "sourceUrl": "https://shiavoice.com/play-8u434",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alirawani-sv-2",
        "title": "الامام والامامة ـ القسم الثامن",
        "series": "الامام والامامة",
        "type": "audio",
        "duration": "1:29:03",
        "durationSec": 5343,
        "topic": "أصول الفقه",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ محمد باقر الإيرواني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الامام والامامة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "29:41",
            "label": "محور البحث: الامام والامامة ـ القسم الثامن"
          },
          {
            "time": "59:22",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "aB9BnuGnd04",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=aB9BnuGnd04",
        "archiveUrl": "https://shiavoice.com/play-dgydh",
        "audioStreamUrl": "https://shiavoice.com/stream-dgydh",
        "sourceUrl": "https://shiavoice.com/play-dgydh",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alirawani-sv-3",
        "title": "الامام والامامة ـ القسم السابع",
        "series": "الامام والامامة",
        "type": "audio",
        "duration": "1:15:07",
        "durationSec": 4507,
        "topic": "الفقه الاستدلالي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ محمد باقر الإيرواني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الامام والامامة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:02",
            "label": "محور البحث: الامام والامامة ـ القسم السابع"
          },
          {
            "time": "50:04",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "GvkJX7hvYjE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=GvkJX7hvYjE",
        "archiveUrl": "https://shiavoice.com/play-xrz9k",
        "audioStreamUrl": "https://shiavoice.com/stream-xrz9k",
        "sourceUrl": "https://shiavoice.com/play-xrz9k",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "irawani-v1",
        "title": "منار الهدى — أسباب دوام النعمة على المؤمن",
        "series": "برنامج منار الهدى",
        "type": "video",
        "duration": "28:25",
        "durationSec": 1705,
        "topic": "الأخلاق والرواية",
        "era": "النجف الأشرف",
        "summary": "شرح روائي وتربوي لشكر النعم الإلهية وأداء حقوق المحتاجين لحفظ البركة ودوام الفضل.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قراءة الحديث الشريف"
          },
          {
            "time": "12:00",
            "label": "معنى شكر النعمة بالعمل"
          },
          {
            "time": "22:00",
            "label": "ثمرات الإحسان"
          }
        ],
        "youtubeId": "y9D5ALy4KMI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=y9D5ALy4KMI",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-306"
  },
  {
    "id": "jasim-altuwairjawi",
    "name": "السيد جاسم الطويرجاوي",
    "honorific": "الخطيب الحسيني الكبير (رحمه الله)",
    "city": "كربلاء · النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "1947 – 2020م",
    "photo": "/images/scholars/jasim-altuwairjawi.jpg",
    "websiteLabel": "imamhussain.org",
    "websiteUrl": "https://imamhussain.org",
    "instagramLabel": "أرشيف المنبر الحسيني (توفي 2020م — لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "من أشهر خطباء المنبر الحسيني في العراق والخليج على مدى نصف قرن، تميز بصوته الشجي وبساطته العميقة في طرح السيرة.",
    "fullBio": "درس في النجف الأشرف وارتقى المنبر منذ ستينيات القرن العشرين. نال محبة واسعة في الصحن الحسيني الشريف والكويت وإيران والعراق بأسلوبه المؤثر في الموعظة والنعي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AC%D8%A7%D8%B3%D9%85%20%D8%A7%D9%84%D8%B7%D9%88%D9%8A%D8%B1%D8%AC%D8%A7%D9%88%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://imamhussain.org",
    "officialArchiveName": "مكتبة العتبة الحسينية المقدسة",
    "audioCountLabel": "+700 مجلساً صوتياً",
    "videoCountLabel": "+500 مجلساً مرئياً",
    "books": [
      {
        "title": "ديوان نفحات الولاء في رثاء ومدح أهل البيت (ع)",
        "category": "الأدب والشعر الحسيني",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D9%86%D9%81%D8%AD%D8%A7%D8%AA%20%D8%A7%D9%84%D9%88%D9%84%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AC%D8%A7%D8%B3%D9%85%20%D8%A7%D9%84%D8%B7%D9%88%D9%8A%D8%B1%D8%AC%D8%A7%D9%88%D9%8A"
      },
      {
        "title": "ديوان الدر النضيد في مراثي السبط الشهيد",
        "category": "الشعر والرثاء",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "jasim-altuwairjawi-sv-1",
        "title": "شكر النعم وتعظيم شعائر الله",
        "series": "الأيام الفاطمية 1426 هـ",
        "type": "audio",
        "duration": "1:41:44",
        "durationSec": 6104,
        "topic": "السيرة والوعظ",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد جاسم الطويرجاوي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1426 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "33:54",
            "label": "محور البحث: شكر النعم وتعظيم شعائر الله"
          },
          {
            "time": "67:49",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "uoY6ye77-eE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uoY6ye77-eE",
        "archiveUrl": "https://shiavoice.com/play-ekDWn",
        "audioStreamUrl": "https://shiavoice.com/stream-ekDWn",
        "sourceUrl": "https://shiavoice.com/play-ekDWn",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "jasim-altuwairjawi-sv-2",
        "title": "تفاسير عن بيت النبوة وبنات الرسول (ص)",
        "series": "الأيام الفاطمية 1426 هـ",
        "type": "audio",
        "duration": "1:26:14",
        "durationSec": 5174,
        "topic": "السيرة والوعظ",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد جاسم الطويرجاوي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1426 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "28:44",
            "label": "محور البحث: تفاسير عن بيت النبوة وبنات الرسول (ص"
          },
          {
            "time": "57:29",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "uoY6ye77-eE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uoY6ye77-eE",
        "archiveUrl": "https://shiavoice.com/play-X5mxK",
        "audioStreamUrl": "https://shiavoice.com/stream-X5mxK",
        "sourceUrl": "https://shiavoice.com/play-X5mxK",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "jasim-altuwairjawi-sv-3",
        "title": "نعي - 53",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:05:02",
        "durationSec": 3902,
        "topic": "السيرة والوعظ",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد جاسم الطويرجاوي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "21:40",
            "label": "محور البحث: نعي - 53"
          },
          {
            "time": "43:21",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "uoY6ye77-eE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uoY6ye77-eE",
        "archiveUrl": "https://shiavoice.com/play-bpvOr",
        "audioStreamUrl": "https://shiavoice.com/stream-bpvOr",
        "sourceUrl": "https://shiavoice.com/play-bpvOr",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "tuwairjawi-v1",
        "title": "مجلس السيد جاسم الطويرجاوي في الروضة الحسينية المقدسة",
        "series": "مجالس الصحن الحسيني",
        "type": "video",
        "duration": "57:25",
        "durationSec": 3445,
        "topic": "السيرة الحسينية",
        "era": "كربلاء المقدسة — محرم 1435هـ",
        "summary": "مجلس مرئي حاشد من داخل الحرم الحسيني الشريف يتناول التوبة وصدق اللجوء إلى الله في مدرسة كربلاء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال بالقرآن والأدب"
          },
          {
            "time": "25:30",
            "label": "دروس في الإخلاص والتضحية"
          },
          {
            "time": "45:00",
            "label": "نعي واقعة الطف"
          }
        ],
        "youtubeId": "dj09zYmkp18",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=dj09zYmkp18",
        "archiveUrl": "https://imamhussain.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2050"
  },
  {
    "id": "abdulridha-maash",
    "name": "الشيخ عبد الرضا معاش",
    "honorific": "الخطيب والمحاضر الشبابي",
    "city": "كربلاء المقدسة · العراق",
    "region": "العراق",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/abdulridha-maash.jpg",
    "websiteLabel": "alkafeel.net",
    "websiteUrl": "https://alkafeel.net",
    "instagramLabel": "القناة الرسمية للشيخ عبد الرضا معاش",
    "instagramUrl": null,
    "shortBio": "خطيب حسيني ومحاضر تربوي معاصر يركز على تنمية شخصية الشباب، إدارة الوقت، والاتزان النفسي من منظور قرآني.",
    "fullBio": "يقدّم محاضراته في كربلاء المقدسة والعواصم العربية والأوروبية، واشتهر بمزج الوعظ الحسيني بقضايا تطوير الذات، الصمود النفسي أمام الأزمات، وتربية الأسرة المعاصرة.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%B6%D8%A7%20%D9%85%D8%B9%D8%A7%D8%B4%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://alkafeel.net",
    "officialArchiveName": "شبكة الكفيل والعروض المنبرية",
    "audioCountLabel": "+540 محاضرة صوتية",
    "videoCountLabel": "+510 محاضرات مرئية",
    "books": [
      {
        "title": "فتيات: طرق نحو السعادة",
        "category": "الأسرة والشباب",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%81%D8%AA%D9%8A%D8%A7%D8%AA%20%D8%B7%D8%B1%D9%82%20%D9%86%D8%AD%D9%88%20%D8%A7%D9%84%D8%B3%D8%B9%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%B6%D8%A7%20%D9%85%D8%B9%D8%A7%D8%B4"
      },
      {
        "title": "مصباح الزجاجة في الأخلاق والتربية",
        "category": "الأخلاق والسلوك",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%85%D8%B5%D8%A8%D8%A7%D8%AD%20%D8%A7%D9%84%D8%B2%D8%AC%D8%A7%D8%AC%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%B6%D8%A7%20%D9%85%D8%B9%D8%A7%D8%B4"
      },
      {
        "title": "مقتل السيدة فاطمة الزهراء (عليها السلام)",
        "category": "التاريخ والسيرة",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "abdulridha-maash-sv-1",
        "title": "قالت فاطمة الزهراء : يا ايها الناس اعلموا اني فاطمه و أبى محمد ....",
        "series": "الأيام الفاطمية 1423 هـ",
        "type": "audio",
        "duration": "1:23:02",
        "durationSec": 4982,
        "topic": "التربية والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الرضا معاش مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1423 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "27:40",
            "label": "محور البحث: قالت فاطمة الزهراء : يا ايها الناس ا"
          },
          {
            "time": "55:21",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "tB9QRqQbd_A",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tB9QRqQbd_A",
        "archiveUrl": "https://shiavoice.com/play-sxfxs",
        "audioStreamUrl": "https://shiavoice.com/stream-sxfxs",
        "sourceUrl": "https://shiavoice.com/play-sxfxs",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulridha-maash-sv-2",
        "title": "خذ العفو وأمر بالعرف وأعرض عن الجاهلين",
        "series": "الأيام الفاطمية 1423 هـ",
        "type": "audio",
        "duration": "1:15:49",
        "durationSec": 4549,
        "topic": "التربية والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الرضا معاش مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1423 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:16",
            "label": "محور البحث: خذ العفو وأمر بالعرف وأعرض عن الجاهل"
          },
          {
            "time": "50:32",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "tB9QRqQbd_A",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tB9QRqQbd_A",
        "archiveUrl": "https://shiavoice.com/play-me9d3",
        "audioStreamUrl": "https://shiavoice.com/stream-me9d3",
        "sourceUrl": "https://shiavoice.com/play-me9d3",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulridha-maash-sv-3",
        "title": "قل للمؤمنين يغضوا من أبصارهم ويحفظوا فروجهم ذلك أزكى لهم إن الله خبير",
        "series": "الأيام الفاطمية 1423 هـ",
        "type": "audio",
        "duration": "1:13:59",
        "durationSec": 4439,
        "topic": "التربية والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ عبد الرضا معاش مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1423 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "24:39",
            "label": "محور البحث: قل للمؤمنين يغضوا من أبصارهم ويحفظوا"
          },
          {
            "time": "49:19",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "tB9QRqQbd_A",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tB9QRqQbd_A",
        "archiveUrl": "https://shiavoice.com/play-md37x",
        "audioStreamUrl": "https://shiavoice.com/stream-md37x",
        "sourceUrl": "https://shiavoice.com/play-md37x",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "maash-v1",
        "title": "إدارة الذات قبل إدارة الوقت — ابدأ حياتك من جديد",
        "series": "سلسلة قضايا الشباب",
        "type": "video",
        "duration": "1:09:07",
        "durationSec": 4147,
        "topic": "التنمية والأخلاق",
        "era": "محاضرات مرئية",
        "summary": "منهج عملي لضبط الأولويات الشخصية وبناء العادات الناجحة في ضوء تعاليم أهل البيت عليهم السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تشخيص تشتت الطاقة البشرية"
          },
          {
            "time": "28:00",
            "label": "ركائز التخطيط الحياتي"
          },
          {
            "time": "51:30",
            "label": "الموعظة الختامية"
          }
        ],
        "youtubeId": "9Jejv810GPY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=9Jejv810GPY",
        "archiveUrl": "https://alkafeel.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-141"
  },
  {
    "id": "abulqasim-alkhoei",
    "name": "السيد أبو القاسم الخوئي",
    "honorific": "زعيم الحوزة العلمية والمحقق (قدس سره)",
    "city": "النجف الأشرف · العراق",
    "region": "العراق",
    "specialty": "الفقه والأصول",
    "eraLabel": "1899 – 1992م",
    "photo": "/images/scholars/abulqasim-alkhoei.jpg",
    "websiteLabel": "alkhoei.net",
    "websiteUrl": "https://www.alkhoei.net",
    "instagramLabel": "مؤسسة الإمام الخوئي الخيرية (توفي 1992م)",
    "instagramUrl": null,
    "shortBio": "زعيم الحوزة العلمية في النجف الأشرف وأستاذ جيل المراجع المعاصرين، مؤلف «معجم رجال الحديث» و«البيان في تفسير القرآن».",
    "fullBio": "تخرّج على يديه كبار الفقهاء والمراجع في النجف الأشرف كالسيد السيستاني والسيد الصدر والشيخ الوحيد الخراساني. ترك أكثر من تسعين مجلداً في الفقه والأصول والرجال والتفسير.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%A7%D8%A8%D9%88%20%D8%A7%D9%84%D9%82%D8%A7%D8%B3%D9%85%20%D8%A7%D9%84%D8%AE%D9%88%D8%A6%D9%8A%20%D8%AF%D8%B1%D8%B3%20%D8%A7%D9%84%D9%86%D8%AC%D9%81",
    "officialArchiveUrl": "https://www.alkhoei.net",
    "officialArchiveName": "مؤسسة الإمام الخوئي العالمية",
    "audioCountLabel": "موسوعات وتقارير حوزوية",
    "videoCountLabel": "مقاطع درس النجف التاريخية",
    "books": [
      {
        "title": "معجم رجال الحديث وتفصيل طبقات الرواة (24 مجلداً)",
        "category": "علم الرجال والحديث",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "البيان في تفسير القرآن",
        "category": "علوم القرآن",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "محاضرات في أصول الفقه ومصباح الأصول",
        "category": "أصول الفقه",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "abulqasim-alkhoei-sv-1",
        "title": "صيانة القران من التحريف، تصريحات أعلام الإمامية بعدم التحريف",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:46:50",
        "durationSec": 6410,
        "topic": "الفقه والأصول",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد أبو القاسم الخوئي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "35:36",
            "label": "محور البحث: صيانة القران من التحريف، تصريحات أعل"
          },
          {
            "time": "71:13",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "EeGBN3wf7E0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=EeGBN3wf7E0",
        "archiveUrl": "https://shiavoice.com/play-zuRUN",
        "audioStreamUrl": "https://shiavoice.com/stream-zuRUN",
        "sourceUrl": "https://shiavoice.com/play-zuRUN",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abulqasim-alkhoei-sv-2",
        "title": "تفسير فاتحة الكتاب - الجزء الثالث",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:32:56",
        "durationSec": 5576,
        "topic": "الفقه والأصول",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد أبو القاسم الخوئي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "30:58",
            "label": "محور البحث: تفسير فاتحة الكتاب - الجزء الثالث"
          },
          {
            "time": "61:57",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "EeGBN3wf7E0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=EeGBN3wf7E0",
        "archiveUrl": "https://shiavoice.com/play-9IsN1",
        "audioStreamUrl": "https://shiavoice.com/stream-9IsN1",
        "sourceUrl": "https://shiavoice.com/play-9IsN1",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abulqasim-alkhoei-sv-3",
        "title": "تتمة بحث النسخ في القران، مناقشة الآيات المدعى نسخها وإثبات أنها محكمة، فما استمتعتم بِه منهن",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:10:26",
        "durationSec": 4226,
        "topic": "الفقه والأصول",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد أبو القاسم الخوئي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "23:28",
            "label": "محور البحث: تتمة بحث النسخ في القران، مناقشة الآ"
          },
          {
            "time": "46:57",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "EeGBN3wf7E0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=EeGBN3wf7E0",
        "archiveUrl": "https://shiavoice.com/play-aAAf8",
        "audioStreamUrl": "https://shiavoice.com/stream-aAAf8",
        "sourceUrl": "https://shiavoice.com/play-aAAf8",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "khoei-v1",
        "title": "لماذا علّق السيد الخوئي درس الأصول في النجف؟ — دراسة تاريخية",
        "series": "تاريخ الحوزة النجفية",
        "type": "video",
        "duration": "01:00",
        "durationSec": 60,
        "topic": "تاريخ الحوزة",
        "era": "إضاءة علمية",
        "summary": "إشارة موجزة إلى التحولات المنهجية والمواقف العلمية في مسيرة الإمام الخوئي قدس سره.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "سياق المرحلة العلمية"
          }
        ],
        "youtubeId": "ZXTprtoJ2t8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ZXTprtoJ2t8",
        "archiveUrl": "https://www.alkhoei.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-259"
  },
  {
    "id": "mohammad-tabatabaei",
    "name": "العلامة السيد محمد حسين الطباطبائي",
    "honorific": "صاحب تفسير الميزان (قدس سره)",
    "city": "تبريز · قم المقدسة · إيران",
    "region": "إيران",
    "specialty": "التفسير والقرآن",
    "eraLabel": "1904 – 1981م",
    "photo": "/images/scholars/mohammad-tabatabaei.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "تراث العلامة الطباطبائي (توفي 1981م)",
    "instagramUrl": null,
    "shortBio": "الفيلسوف والمفسر الكبير ومؤلف التفسير الموسوعي «الميزان في تفسير القرآن» وكتابَي «بداية الحكمة» و«نهاية الحكمة».",
    "fullBio": "درس في النجف الأشرف ثم استقر في قم المقدسة، حيث جدّد تدريس الفلسفة الإسلامية وخرّج أبرز الفلاسفة والمفكرين المعاصرين. يعتمد منهجه التفسيري الشهير قاعدة «القرآن يفسر بعضه بعضاً».",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%85%D8%A9%20%D8%A7%D9%84%D8%B7%D8%A8%D8%A7%D8%B7%D8%A8%D8%A7%D8%A6%D9%8A%20%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D9%84%D9%85%D9%8A%D8%B2%D8%A7%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "تفسير الميزان — مدرسة الفقاهة",
    "audioCountLabel": "شروح وموسوعة الميزان",
    "videoCountLabel": "بحوث في منهجه التفسيري",
    "books": [
      {
        "title": "الميزان في تفسير القرآن (20 مجلداً)",
        "category": "التفسير والقرآن",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "بداية الحكمة ونهاية الحكمة",
        "category": "الفلسفة الإسلامية",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      },
      {
        "title": "الشيعة في الإسلام",
        "category": "العقائد والتاريخ",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "mohammad-tabatabaei-sv-1",
        "title": "المعاصي",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "24:26",
        "durationSec": 1466,
        "topic": "التفسير الموضوعي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالعلامة السيد محمد حسين الطباطبائي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "08:08",
            "label": "محور البحث: المعاصي"
          },
          {
            "time": "16:17",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zYYn-RVzYhg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zYYn-RVzYhg",
        "archiveUrl": "https://shiavoice.com/play-t4pp2",
        "audioStreamUrl": "https://shiavoice.com/stream-t4pp2",
        "sourceUrl": "https://shiavoice.com/play-t4pp2",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-tabatabaei-sv-2",
        "title": "آثار المعاصي",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "23:19",
        "durationSec": 1399,
        "topic": "التفسير الموضوعي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالعلامة السيد محمد حسين الطباطبائي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:46",
            "label": "محور البحث: آثار المعاصي"
          },
          {
            "time": "15:32",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zYYn-RVzYhg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zYYn-RVzYhg",
        "archiveUrl": "https://shiavoice.com/play-gpG9O",
        "audioStreamUrl": "https://shiavoice.com/stream-gpG9O",
        "sourceUrl": "https://shiavoice.com/play-gpG9O",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mohammad-tabatabaei-sv-3",
        "title": "حقوق الوالدين",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "22:41",
        "durationSec": 1361,
        "topic": "التفسير الموضوعي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالعلامة السيد محمد حسين الطباطبائي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:33",
            "label": "محور البحث: حقوق الوالدين"
          },
          {
            "time": "15:07",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zYYn-RVzYhg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zYYn-RVzYhg",
        "archiveUrl": "https://shiavoice.com/play-2svv6",
        "audioStreamUrl": "https://shiavoice.com/stream-2svv6",
        "sourceUrl": "https://shiavoice.com/play-2svv6",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "tabatabaei-v1",
        "title": "مميزات تفسير الميزان للعلامة الطباطبائي",
        "series": "دراسات في علوم القرآن",
        "type": "video",
        "duration": "13:09",
        "durationSec": 789,
        "topic": "مناهج التفسير",
        "era": "أرشيف معرفي",
        "summary": "إضاءة علمية حول الفصول الفلسفية والاجتماعية والروائية في موسوعة الميزان للعلامة الطباطبائي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أقسام البحث في الميزان"
          },
          {
            "time": "07:00",
            "label": "أثر الميزان في الدراسات القرآنية المعاصرة"
          }
        ],
        "youtubeId": "q039tAoJIwk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=q039tAoJIwk",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2822"
  },
  {
    "id": "jawadi-amoli",
    "name": "آية الله الشيخ عبد الله جوادي آملي",
    "honorific": "المرجع الفيلسوف والمفسر",
    "city": "آمل · قم المقدسة · إيران",
    "region": "إيران",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر (مواليد 1933م)",
    "photo": "/images/scholars/jawadi-amoli.jpg",
    "websiteLabel": "esra.ir",
    "websiteUrl": "https://esra.ir",
    "instagramLabel": "@javadiamoli_esra (مؤسسة إسراء)",
    "instagramUrl": "https://www.instagram.com/javadiamoli_esra",
    "shortBio": "مرجع ديني وفيلسوف ومفسر بارز من تلامذة العلامة الطباطبائي، مؤلف موسوعة التفسير الكبرى «تسنيم».",
    "fullBio": "أتمّ تدوين موسوعة «تسنيم في تفسير القرآن الكريم» التي تجاوزت الثمانين مجلداً، إلى جانب شروح «الأسفار الأربعة» ودروس الأخلاق والعرفان في الحوزة العلمية بقم المقدسة.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A2%D9%8A%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%20%D8%AC%D9%88%D8%A7%D8%AF%D9%8A%20%D8%A2%D9%85%D9%84%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%85%D8%AA%D8%B1%D8%AC%D9%85%D8%A9",
    "officialArchiveUrl": "https://esra.ir",
    "officialArchiveName": "مؤسسة إسراء الدولية للعلوم الوحيانية",
    "audioCountLabel": "+3,000 درس وتفسير",
    "videoCountLabel": "+1,500 حلقة مرئية",
    "books": [
      {
        "title": "تسنيم في تفسير القرآن الكريم",
        "category": "التفسير والقرآن",
        "platformName": "مؤسسة إسراء",
        "platformUrl": "https://esra.ir"
      },
      {
        "title": "مفاتيح الحياة (سلسلة الأخلاق والأسرة)",
        "category": "الأخلاق والسلوك",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "jawadi-amoli-sv-1",
        "title": "آية الله العظمى الشيخ عبدالله جوادي آملي · السيد عبدالله الموسوي",
        "series": "أعلام الفلسفة والتفسير · صوت الشيعة",
        "type": "audio",
        "duration": "27:26",
        "durationSec": 1646,
        "topic": "التفسير والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج آية الله الشيخ عبد الله جوادي آملي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "09:08",
            "label": "محور البحث: آية الله العظمى الشيخ عبدالله جوادي "
          },
          {
            "time": "18:17",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "B_Wxl6xa9_E",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=B_Wxl6xa9_E",
        "archiveUrl": "https://shiavoice.com/play-tRG69",
        "audioStreamUrl": "https://shiavoice.com/stream-tRG69",
        "sourceUrl": "https://shiavoice.com/play-tRG69",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "jawadi-amoli-sv-2",
        "title": "رسالة الشيخ جوادي آملي الفلسفية · السيد عادل العلوي",
        "series": "مواقف العلماء · صوت الشيعة",
        "type": "audio",
        "duration": "2:33",
        "durationSec": 153,
        "topic": "التفسير والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج آية الله الشيخ عبد الله جوادي آملي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "00:51",
            "label": "محور البحث: رسالة الشيخ جوادي آملي الفلسفية · ال"
          },
          {
            "time": "01:42",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "B_Wxl6xa9_E",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=B_Wxl6xa9_E",
        "archiveUrl": "https://shiavoice.com/play-Kwu4R",
        "audioStreamUrl": "https://shiavoice.com/stream-Kwu4R",
        "sourceUrl": "https://shiavoice.com/play-Kwu4R",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "jawadi-v1",
        "title": "حوار خاص حول العرفان الإسلامي والمعرفة الإلهية — الشيخ جوادي آملي",
        "series": "سلسلة حيرة — حوارات فكرية",
        "type": "video",
        "duration": "54:27",
        "durationSec": 3267,
        "topic": "العرفان والفلسفة",
        "era": "حوار مرئي مترجم",
        "summary": "مقابلة فكرية عميقة تتناول السير والسلوك إلى الله وعلاقة العقل بالوحي والعرفان الأصيل.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تعريف العرفان الإسلامي الأصيل"
          },
          {
            "time": "25:00",
            "label": "دور القرآن في تهذيب الباطن"
          },
          {
            "time": "42:00",
            "label": "مسؤولية العالم والمثقف"
          }
        ],
        "youtubeId": "VwxRtFH86rY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=VwxRtFH86rY",
        "archiveUrl": "https://esra.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-tRG69"
  },
  {
    "id": "makarem-shirazi",
    "name": "آية الله الشيخ ناصر مكارم الشيرازي",
    "honorific": "المرجع والمفسر الكبير",
    "city": "شيراز · قم المقدسة · إيران",
    "region": "إيران",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر (مواليد 1927م)",
    "photo": "/images/scholars/makarem-shirazi.jpg",
    "websiteLabel": "makarem.ir",
    "websiteUrl": "https://makarem.ir",
    "instagramLabel": "ينشر عبر البوابة الرسمية makarem.ir",
    "instagramUrl": null,
    "shortBio": "مرجع ديني ومفسر وفقيه بارز في قم المقدسة، ومؤلف موسوعة «الأمثل في تفسير كتاب الله المنزل» وموسوعة الفقه المقارن.",
    "fullBio": "درس في قم والنجف الأشرف وألّف أكثر من مئة كتاب في التفسير والعقائد والفقه وأصوله، ويمتاز تفسيره «الأمثل» بالوضوح والجمع بين النصوص والمعالجة الاجتماعية المعاصرة.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%A7%D8%B5%D8%B1%20%D9%85%D9%83%D8%A7%D8%B1%D9%85%20%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A%20%D8%AF%D8%B1%D9%88%D8%B3%20%D9%88%D8%AA%D9%81%D8%B3%D9%8A%D8%B1",
    "officialArchiveUrl": "https://makarem.ir",
    "officialArchiveName": "الموقع الرسمي لمكتب المرجع مكارم الشيرازي",
    "audioCountLabel": "+1,600 درس ومحاضرة",
    "videoCountLabel": "+600 مقطع ودرس مرئي",
    "books": [
      {
        "title": "الأمثل في تفسير كتاب الله المنزل (20 مجلداً)",
        "category": "التفسير والقرآن",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://makarem.ir"
      },
      {
        "title": "نفحات القرآن ونفحات الولاية",
        "category": "العقائد والتفسير",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "makarem-shirazi-sv-1",
        "title": "آية الله العظمى الشيخ ناصر مكارم الشيرازي · السيد عبدالله الموسوي",
        "series": "أعلام الحوزة العلمية · صوت الشيعة",
        "type": "audio",
        "duration": "30:33",
        "durationSec": 1833,
        "topic": "التفسير والفقه",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج آية الله الشيخ ناصر مكارم الشيرازي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "10:11",
            "label": "محور البحث: آية الله العظمى الشيخ ناصر مكارم الش"
          },
          {
            "time": "20:22",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "dBe3REIvTiA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=dBe3REIvTiA",
        "archiveUrl": "https://shiavoice.com/play-O8kLM",
        "audioStreamUrl": "https://shiavoice.com/stream-O8kLM",
        "sourceUrl": "https://shiavoice.com/play-O8kLM",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "makarem-v1",
        "title": "منهجية الشيخ مكارم الشيرازي في تفسير الأمثل (عرض وتوثيق)",
        "series": "دراسات في التفسير المعاصر",
        "type": "video",
        "duration": "17:39",
        "durationSec": 1059,
        "topic": "التفسير",
        "era": "دراسة مرئية",
        "summary": "استعراض لمنهج التفسير التحليلي لدى سماحة الشيخ مكارم الشيرازي في تفسير الآيات المكية والمدنية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أسلوب تفسير الأمثل"
          },
          {
            "time": "09:00",
            "label": "النماذج التطبيقية"
          }
        ],
        "youtubeId": "Qdd6hcBU90M",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Qdd6hcBU90M",
        "archiveUrl": "https://makarem.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-O8kLM"
  },
  {
    "id": "ali-khamenei",
    "name": "السيد علي الحسيني الخامنئي",
    "honorific": "الفقيه والمرجع الديني",
    "city": "مشهد · طهران · إيران",
    "region": "إيران",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر (مواليد 1939م)",
    "photo": "/images/scholars/ali-khamenei.jpg",
    "websiteLabel": "khamenei.ir",
    "websiteUrl": "https://khamenei.ir",
    "instagramLabel": "ينشر عبر الموقع الرسمي khamenei.ir",
    "instagramUrl": null,
    "shortBio": "فقيه ومفكر إسلامي تلقى علومه الدينية في مشهد والنجف وقم، وله دروس في الفقه والعقيدة وتفسير القرآن وخطب باللغة العربية.",
    "fullBio": "نشأ في مدينة مشهد المقدسة ودرس في النجف الأشرف وقم المقدسة، وألقى سلسلات مطولة في «طرح الفكر الإسلامي في القرآن»، دروس البحث الخارج في الفقه، وشروح الأحاديث والأدعية.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D8%AE%D8%A7%D9%85%D9%86%D8%A6%D9%8A%20%D8%AE%D8%B7%D8%A7%D8%A8%D8%A7%D8%AA%20%D8%A8%D8%A7%D9%84%D9%84%D8%BA%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9",
    "officialArchiveUrl": "https://khamenei.ir",
    "officialArchiveName": "الموقع الرسمي — القسم العربي",
    "audioCountLabel": "+1,100 درس وخطبة",
    "videoCountLabel": "+780 تسجيلاً مترجماً وعربياً",
    "books": [
      {
        "title": "روح التوحيد ورفض عبودية غير الله",
        "category": "العقائد والفكر",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "انسان بعمر 250 سنة (سيرة الأئمة المعصومين)",
        "category": "السيرة والتاريخ",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "ali-khamenei-sv-1",
        "title": "قراءة في السيرة العلمية للسيد علي الخامنئي · السيد عبدالله الموسوي",
        "series": "أعلام الفكر الإسلامي · صوت الشيعة",
        "type": "audio",
        "duration": "29:12",
        "durationSec": 1752,
        "topic": "الفكر الشبابي",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج السيد علي الحسيني الخامنئي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "09:44",
            "label": "محور البحث: قراءة في السيرة العلمية للسيد علي ال"
          },
          {
            "time": "19:28",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "aKiJzimHssA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=aKiJzimHssA",
        "archiveUrl": "https://shiavoice.com/play-syBO9",
        "audioStreamUrl": "https://shiavoice.com/stream-syBO9",
        "sourceUrl": "https://shiavoice.com/play-syBO9",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ali-khamenei-sv-2",
        "title": "علاقة السيد الخامنئي مع الكتاب والمطالعة · الشيخ حسن الصفار",
        "series": "محاضرات ثقافية · صوت الشيعة",
        "type": "audio",
        "duration": "2:06",
        "durationSec": 126,
        "topic": "الفكر الشبابي",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج السيد علي الحسيني الخامنئي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "00:42",
            "label": "محور البحث: علاقة السيد الخامنئي مع الكتاب والمط"
          },
          {
            "time": "01:24",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "aKiJzimHssA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=aKiJzimHssA",
        "archiveUrl": "https://shiavoice.com/play-3MBmf",
        "audioStreamUrl": "https://shiavoice.com/stream-3MBmf",
        "sourceUrl": "https://shiavoice.com/play-3MBmf",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "khamenei-v1",
        "title": "مناجاة وتوجه إلى الإمام المهدي (عجل الله فرجه) — مترجم",
        "series": "المواعظ الروحانية",
        "type": "video",
        "duration": "02:17",
        "durationSec": 137,
        "topic": "المهدوية والروحانيات",
        "era": "مقطع مرئي مترجم",
        "summary": "كلمة روحانية موجزة حول الارتباط الوجداني والعملي بإمام العصر والزمان عجل الله تعالى فرجه.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "حقيقة الانتظار الإيجابي"
          }
        ],
        "youtubeId": "KeeGH0Opk3Y",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=KeeGH0Opk3Y",
        "archiveUrl": "https://khamenei.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-syBO9"
  },
  {
    "id": "mohsen-qaraati",
    "name": "الشيخ محسن قرائتي",
    "honorific": "الداعية والمفسر القرآني",
    "city": "كاشان · طهران · إيران",
    "region": "إيران",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/mohsen-qaraati.jpg",
    "websiteLabel": "qaraati.ir",
    "websiteUrl": "https://www.qaraati.ir",
    "instagramLabel": "@mohsen.qaraati",
    "instagramUrl": "https://www.instagram.com/mohsen.qaraati",
    "shortBio": "أحد أشهر المفسرين ومبسطي المعارف القرآنية في إيران والعالم الإسلامي، صاحب «تفسير نور» وبرنامج «دروس من القرآن».",
    "fullBio": "كرّس أكثر من أربعة عقود لتعليم القرآن الكريم والتربية الأخلاقية بأسلوب حيّ يعتمد الأمثلة اليومية القريبة من عامة الناس والناشئة، وصدر له «تفسير نور» في اثني عشر مجلداً.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D8%B3%D9%86%20%D9%82%D8%B1%D8%A7%D8%A6%D8%AA%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%85%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D9%84%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9",
    "officialArchiveUrl": "https://www.qaraati.ir",
    "officialArchiveName": "الموقع الرسمي لمؤسسة دروس من القرآن",
    "audioCountLabel": "+1,500 حلقة في التفسير",
    "videoCountLabel": "+1,200 درس مرئي",
    "books": [
      {
        "title": "تفسير نور (12 مجلداً)",
        "category": "التفسير والقرآن",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://www.qaraati.ir"
      },
      {
        "title": "دروس في أسرار الصلاة",
        "category": "الأخلاق والعبادة",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "qaraati-a1",
        "title": "علامات الحسد وعلاجه في القرآن — مترجم للعربية",
        "series": "دروس من القرآن والأخلاق",
        "type": "audio",
        "duration": "01:30",
        "durationSec": 90,
        "topic": "الأخلاق القرآنية",
        "era": "مترجم للعربية",
        "summary": "إشارة تربوية سريعة وواضحة إلى مظاهر الحسد وأثر صفاء النية في حياة المؤمن.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "المثال التربوي القرآني"
          }
        ],
        "youtubeId": "UQhnlQXtskI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=UQhnlQXtskI",
        "archiveUrl": "https://www.qaraati.ir",
        "sourceUrl": "https://www.youtube.com/watch?v=UQhnlQXtskI",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "qaraati-v1",
        "title": "قصة الشيخ محسن قرائتي وأثر الأمانة والتقوى (مترجم)",
        "series": "دروس تربوية ميسرة",
        "type": "video",
        "duration": "02:21",
        "durationSec": 141,
        "topic": "الوعظ والتربية",
        "era": "مترجم للعربية",
        "summary": "قصة واقعية بأسلوب الشيخ قرائتي المشوّق حول المراقبة الإلهية والصدق في المعاملات.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الدرس العملي في الأمانة"
          }
        ],
        "youtubeId": "0D5JiwrswBg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=0D5JiwrswBg",
        "archiveUrl": "https://www.qaraati.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D8%B3%D9%86%20%D9%82%D8%B1%D8%A7%D8%A6%D8%AA%D9%8A"
  },
  {
    "id": "morteza-motahhari",
    "name": "الشهيد الشيخ مرتضى مطهري",
    "honorific": "الفيلسوف والمفكر الإسلامي (قدس سره)",
    "city": "مشهد · طهران · إيران",
    "region": "إيران",
    "specialty": "العقائد والفكر",
    "eraLabel": "1919 – 1979م",
    "photo": "/images/scholars/morteza-motahhari.jpg",
    "websiteLabel": "alfeker.net",
    "websiteUrl": "https://alfeker.net",
    "instagramLabel": "تراث الشهيد مطهري (استشهد 1979م)",
    "instagramUrl": null,
    "shortBio": "من أعظم فلاسفة الفكر الإسلامي المعاصر، تلميذ العلامة الطباطبائي وصاحب «العدل الإلهي» و«نظام حقوق المرأة» و«الملحمة الحسينية».",
    "fullBio": "جمع بين التحقيق الفلسفي الحوزوي في قم والتدريس الجامعي في طهران. ترك عشرات المؤلفات المترجمة إلى العربية التي تعالج قضايا التوحيد، المادية، العدل الإلهي، والفكر الشبابي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%B1%D8%AA%D8%B6%D9%89%20%D9%85%D8%B7%D9%87%D8%B1%D9%8A%20%D9%81%D9%83%D8%B1%20%D9%88%D8%AF%D8%B1%D8%A7%D8%B3%D8%A7%D8%AA",
    "officialArchiveUrl": "https://alfeker.net",
    "officialArchiveName": "مؤلفات الشهيد مطهري — شبكة الفكر",
    "audioCountLabel": "دروس ومحاضرات فكرية مسجلة",
    "videoCountLabel": "ندوات في مشروعه الفكري",
    "books": [
      {
        "title": "العدل الإلهي",
        "category": "علم الكلام والفلسفة",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "الملحمة الحسينية (3 أجزاء)",
        "category": "الفكر الحسيني",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "معرفة القرآن والدوافع نحو المادية",
        "category": "العقائد",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "morteza-motahhari-sv-1",
        "title": "الشهيد المطهري رائد البناء الفكري الجديد · السيد محمد رضا السلمان",
        "series": "قراءات في الفكر الإسلامي · صوت الشيعة",
        "type": "audio",
        "duration": "37:17",
        "durationSec": 2237,
        "topic": "الفكر والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج الشهيد الشيخ مرتضى مطهري.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "12:25",
            "label": "محور البحث: الشهيد المطهري رائد البناء الفكري ال"
          },
          {
            "time": "24:51",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "vbVbRvKN7zw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vbVbRvKN7zw",
        "archiveUrl": "https://shiavoice.com/play-VT3Sq",
        "audioStreamUrl": "https://shiavoice.com/stream-VT3Sq",
        "sourceUrl": "https://shiavoice.com/play-VT3Sq",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "morteza-motahhari-sv-2",
        "title": "قراءة في فكر الشهيد مطهري · الشيخ حسن الصفار",
        "series": "الفكر الفلسفي المعاصر · صوت الشيعة",
        "type": "audio",
        "duration": "3:26",
        "durationSec": 206,
        "topic": "الفكر والعقائد",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج الشهيد الشيخ مرتضى مطهري.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "01:08",
            "label": "محور البحث: قراءة في فكر الشهيد مطهري · الشيخ حس"
          },
          {
            "time": "02:17",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "vbVbRvKN7zw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vbVbRvKN7zw",
        "archiveUrl": "https://shiavoice.com/play-wZcXU",
        "audioStreamUrl": "https://shiavoice.com/stream-wZcXU",
        "sourceUrl": "https://shiavoice.com/play-wZcXU",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "motahhari-v1",
        "title": "الشيخ مرتضى مطهري ومنطق الإيمان والعلم",
        "series": "إضاءات فكرية",
        "type": "video",
        "duration": "02:15",
        "durationSec": 135,
        "topic": "الفلسفة والإيمان",
        "era": "مقتطف مترجم",
        "summary": "مقطع يسلط الضوء على أسلوب الشهيد مطهري في تقريب المفاهيم الفلسفية العميقة بلغة واضحة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مثال الآلة والعلة الغائية"
          }
        ],
        "youtubeId": "wuWBp2QXpXk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=wuWBp2QXpXk",
        "archiveUrl": "https://alfeker.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-VT3Sq"
  },
  {
    "id": "hassan-alsaffar",
    "name": "الشيخ حسن موسى الصفار",
    "honorific": "المفكر والداعية الإسلامي",
    "city": "القطيف · السعودية",
    "region": "السعودية والخليج",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/hassan-alsaffar.jpg",
    "websiteLabel": "saffar.org",
    "websiteUrl": "https://www.saffar.org",
    "instagramLabel": "@altasamohtv (قناة التسامح)",
    "instagramUrl": "https://www.instagram.com/altasamohtv",
    "shortBio": "مفكر وعالم دين وكاتب سعودي بارز، دعا إلى التسامح والحوار الوطني والإصلاح الثقافي، وله عشرات المؤلفات والخطب.",
    "fullBio": "درس في حوزات النجف الأشرف وقم، وألقى مئات خطب الجمعة في القطيف والبحرين وعُمان. تميز خطابه بالتأصيل القرآني، ثقافة التعايش، التنمية البشرية، واحترام التنوع.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%B5%D9%81%D8%A7%D8%B1%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://www.saffar.org",
    "officialArchiveName": "الموقع الرسمي للشيخ حسن الصفار",
    "audioCountLabel": "+1,300 خطبة ومحاضرة",
    "videoCountLabel": "+900 محاضرة مرئية",
    "books": [
      {
        "title": "التعددية والحرية في الإسلام",
        "category": "الفكر والمجتمع",
        "platformName": "موقع الشيخ حسن الصفار",
        "platformUrl": "https://www.saffar.org"
      },
      {
        "title": "التنوع والتعايش",
        "category": "الحوار والوحدة",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%AA%D9%86%D9%88%D8%B9%20%D9%88%D8%A7%D9%84%D8%AA%D8%B9%D8%A7%D9%8A%D8%B4%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%B5%D9%81%D8%A7%D8%B1"
      },
      {
        "title": "السياسة النبوية ودولة اللاعنف",
        "category": "السيرة النبوية",
        "platformName": "موقع الشيخ حسن الصفار",
        "platformUrl": "https://www.saffar.org"
      }
    ],
    "audioLectures": [
      {
        "id": "hassan-alsaffar-sv-1",
        "title": "الهدية تزرع المحبة",
        "series": "رؤى إسلامية",
        "type": "audio",
        "duration": "25:13",
        "durationSec": 1513,
        "topic": "السيرة والفكر",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ حسن موسى الصفار مأخوذة مباشرة من مكتبة موقع صوت الشيعة (رؤى إسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "08:24",
            "label": "محور البحث: الهدية تزرع المحبة"
          },
          {
            "time": "16:48",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "aKBGc55bTkY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=aKBGc55bTkY",
        "archiveUrl": "https://shiavoice.com/play-2IG8l",
        "audioStreamUrl": "https://shiavoice.com/stream-2IG8l",
        "sourceUrl": "https://shiavoice.com/play-2IG8l",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hassan-alsaffar-sv-2",
        "title": "الحماس المفرط لنشر الأفكار",
        "series": "رؤى إسلامية",
        "type": "audio",
        "duration": "23:53",
        "durationSec": 1433,
        "topic": "التربية والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ حسن موسى الصفار مأخوذة مباشرة من مكتبة موقع صوت الشيعة (رؤى إسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:57",
            "label": "محور البحث: الحماس المفرط لنشر الأفكار"
          },
          {
            "time": "15:55",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Hved4hpMwhk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Hved4hpMwhk",
        "archiveUrl": "https://shiavoice.com/play-2hxSA",
        "audioStreamUrl": "https://shiavoice.com/stream-2hxSA",
        "sourceUrl": "https://shiavoice.com/play-2hxSA",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hassan-alsaffar-sv-3",
        "title": "معرض الكتاب والقيمة العليا للمعرفة",
        "series": "رؤى إسلامية",
        "type": "audio",
        "duration": "23:15",
        "durationSec": 1395,
        "topic": "السيرة والفكر",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ حسن موسى الصفار مأخوذة مباشرة من مكتبة موقع صوت الشيعة (رؤى إسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:45",
            "label": "محور البحث: معرض الكتاب والقيمة العليا للمعرفة"
          },
          {
            "time": "15:30",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "aKBGc55bTkY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=aKBGc55bTkY",
        "archiveUrl": "https://shiavoice.com/play-2hDgG",
        "audioStreamUrl": "https://shiavoice.com/stream-2hDgG",
        "sourceUrl": "https://shiavoice.com/play-2hDgG",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "saffar-v1",
        "title": "الوعي الاجتماعي وبناء المواطنة الصالحة",
        "series": "خطب ومحاضرات القطيف",
        "type": "video",
        "duration": "56:26",
        "durationSec": 3386,
        "topic": "الفكر والاجتماع",
        "era": "أرشيف مرئي",
        "summary": "محاضرة شاملة حول أهمية الوعي بالقوانين، الشفافية، والمشاركة الإيجابية في خدمة المجتمع.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الوعي كقيمة دينية"
          },
          {
            "time": "26:00",
            "label": "مسؤولية التوجيه الثقافي"
          }
        ],
        "youtubeId": "ka0ijX5CjTc",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ka0ijX5CjTc",
        "archiveUrl": "https://www.saffar.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-1119"
  },
  {
    "id": "nimr-alnimr",
    "name": "آية الله الشيخ نمر باقر النمر",
    "honorific": "عالم الدين والخطيب (رحمه الله)",
    "city": "العوامية · القطيف · السعودية",
    "region": "السعودية والخليج",
    "specialty": "الفقه والأصول",
    "eraLabel": "1959 – 2016م",
    "photo": "/images/scholars/nimr-alnimr.jpg",
    "websiteLabel": "shiaonlinelibrary.com",
    "websiteUrl": "https://shiaonlinelibrary.com",
    "instagramLabel": "أرشيف خطب الجمعة (توفي 2016م — لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "عالم دين وخطيب جمعة من بلدة العوامية بالقطيف، درس في الحوزة العلمية لأكثر من عقدين في إيران وسوريا.",
    "fullBio": "وُلد في العوامية وهاجر لطلب العلم الديني ودرّس الفقه والأخلاق، وعُرف بخطب الجمعة الحماسية ودعواته الدينية في التمسك بالكرامة والالتزام الشرعي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D9%85%D8%B1%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%86%D9%85%D8%B1%20%D8%AE%D8%B7%D8%A8%20%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9",
    "officialArchiveUrl": "https://shiaonlinelibrary.com",
    "officialArchiveName": "أرشيف التراث والخطب",
    "audioCountLabel": "+210 خطب مسجلة",
    "videoCountLabel": "+160 خطبة مرئية",
    "books": [
      {
        "title": "مرافعة كرامة (النص الموثق)",
        "category": "الفكر والوثائق",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%85%D8%B1%D8%A7%D9%81%D8%B9%D8%A9%20%D9%83%D8%B1%D8%A7%D9%85%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D9%85%D8%B1%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%86%D9%85%D8%B1"
      },
      {
        "title": "مجموع الخطب والدروس وبحوث مجلة البصائر",
        "category": "الفكر الإسلامي",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D9%85%D8%B1%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%86%D9%85%D8%B1%20%D9%85%D8%AC%D9%84%D8%A9%20%D8%A7%D9%84%D8%A8%D8%B5%D8%A7%D8%A6%D8%B1"
      }
    ],
    "audioLectures": [
      {
        "id": "nimr-alnimr-sv-1",
        "title": "العقل هو الدين - 17",
        "series": "العقل هو الدين",
        "type": "audio",
        "duration": "39:21",
        "durationSec": 2361,
        "topic": "الخطابة والوعظ",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ نمر باقر النمر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (العقل هو الدين).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:07",
            "label": "محور البحث: العقل هو الدين - 17"
          },
          {
            "time": "26:14",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "u25n4ux4nwM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=u25n4ux4nwM",
        "archiveUrl": "https://shiavoice.com/play-87Xjm",
        "audioStreamUrl": "https://shiavoice.com/stream-87Xjm",
        "sourceUrl": "https://shiavoice.com/play-87Xjm",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "nimr-alnimr-sv-2",
        "title": "العقل هو الدين - 16",
        "series": "العقل هو الدين",
        "type": "audio",
        "duration": "35:43",
        "durationSec": 2143,
        "topic": "الخطابة والوعظ",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ نمر باقر النمر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (العقل هو الدين).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "11:54",
            "label": "محور البحث: العقل هو الدين - 16"
          },
          {
            "time": "23:48",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "u25n4ux4nwM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=u25n4ux4nwM",
        "archiveUrl": "https://shiavoice.com/play-87wNU",
        "audioStreamUrl": "https://shiavoice.com/stream-87wNU",
        "sourceUrl": "https://shiavoice.com/play-87wNU",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "nimr-alnimr-sv-3",
        "title": "العقل هو الدين - 11",
        "series": "العقل هو الدين",
        "type": "audio",
        "duration": "30:27",
        "durationSec": 1827,
        "topic": "الخطابة والوعظ",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ نمر باقر النمر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (العقل هو الدين).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "10:09",
            "label": "محور البحث: العقل هو الدين - 11"
          },
          {
            "time": "20:18",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "u25n4ux4nwM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=u25n4ux4nwM",
        "archiveUrl": "https://shiavoice.com/play-87oSf",
        "audioStreamUrl": "https://shiavoice.com/stream-87oSf",
        "sourceUrl": "https://shiavoice.com/play-87oSf",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "nimr-v1",
        "title": "محاضرة عقدية في الولاية والطاعة الشرعية",
        "series": "دروس ومحاضرات العوامية",
        "type": "video",
        "duration": "29:49",
        "durationSec": 1789,
        "topic": "العقائد والفقه",
        "era": "أرشيف مرئي",
        "summary": "عرض عقائدي لمفهوم الطاعة في القرآن الكريم وحدود الولاية الشرعية في الإسلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "التأصيل القرآني للطاعة"
          },
          {
            "time": "14:00",
            "label": "مقام العدل في القيادة الشرعية"
          }
        ],
        "youtubeId": "IfwfIlOiTPM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=IfwfIlOiTPM",
        "archiveUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-2592"
  },
  {
    "id": "fawzi-alsaif",
    "name": "الشيخ فوزي آل سيف",
    "honorific": "العالم والكاتب والمحاضر",
    "city": "تاروت · القطيف · السعودية",
    "region": "السعودية والخليج",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/fawzi-alsaif.jpg",
    "websiteLabel": "al-saif.net",
    "websiteUrl": "https://al-saif.net",
    "instagramLabel": "ينشر عبر الموقع الرسمي al-saif.net",
    "instagramUrl": null,
    "shortBio": "عالم دين وباحث غزير الإنتاج في القطيف، ألّف عشرات الكتب والموسوعات في السيرة النبوية، نهج البلاغة، والتاريخ الشيعي.",
    "fullBio": "درس في الحوزة العلمية في قم المقدسة، ويتميّز بجمعه بين التأليف البحثي الموسوعي والخطابة المنبرية الهادئة الموثقة بالشواهد التاريخية والأدبية.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%81%D9%88%D8%B2%D9%8A%20%D8%A7%D9%84%20%D8%B3%D9%8A%D9%81%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://al-saif.net",
    "officialArchiveName": "الموقع الرسمي للشيخ فوزي آل سيف",
    "audioCountLabel": "+580 محاضرة صوتية",
    "videoCountLabel": "+420 محاضرة مرئية",
    "books": [
      {
        "title": "سلسلة في رحاب الرسول والأئمة (عليهم السلام)",
        "category": "السيرة النبوية والأئمة",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "رسالة الحقوق: مشروع الإمام السجاد لبناء الإنسان",
        "category": "الأخلاق والحقوق",
        "platformName": "موقع الشيخ فوزي آل سيف",
        "platformUrl": "https://www.al-saif.net"
      },
      {
        "title": "شيعة القطيف والأحساء: عراقة الماضي وتطلعات المستقبل",
        "category": "التاريخ المعاصر",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%B4%D9%8A%D8%B9%D8%A9%20%D8%A7%D9%84%D9%82%D8%B7%D9%8A%D9%81%20%D9%88%D8%A7%D9%84%D8%A3%D8%AD%D8%B3%D8%A7%D8%A1%20%D9%81%D9%88%D8%B2%D9%8A%20%D8%A2%D9%84%20%D8%B3%D9%8A%D9%81"
      }
    ],
    "audioLectures": [
      {
        "id": "fawzi-alsaif-sv-1",
        "title": "عولمة منهج أهل البيت",
        "series": "الأيام الفاطمية 1433 هـ",
        "type": "audio",
        "duration": "57:42",
        "durationSec": 3462,
        "topic": "الأخلاق والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فوزي آل سيف مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1433 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "19:14",
            "label": "محور البحث: عولمة منهج أهل البيت"
          },
          {
            "time": "38:28",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "bD7SlAI8PSM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=bD7SlAI8PSM",
        "archiveUrl": "https://shiavoice.com/play-bHgch",
        "audioStreamUrl": "https://shiavoice.com/stream-bHgch",
        "sourceUrl": "https://shiavoice.com/play-bHgch",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "fawzi-alsaif-sv-2",
        "title": "التصعيد الطائفي وتسوير المجتمعات",
        "series": "الأيام الفاطمية 1433 هـ",
        "type": "audio",
        "duration": "57:26",
        "durationSec": 3446,
        "topic": "الأخلاق والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فوزي آل سيف مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1433 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "19:08",
            "label": "محور البحث: التصعيد الطائفي وتسوير المجتمعات"
          },
          {
            "time": "38:17",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "bD7SlAI8PSM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=bD7SlAI8PSM",
        "archiveUrl": "https://shiavoice.com/play-XgrKx",
        "audioStreamUrl": "https://shiavoice.com/stream-XgrKx",
        "sourceUrl": "https://shiavoice.com/play-XgrKx",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "fawzi-alsaif-sv-3",
        "title": "الزهراء وعالم المحبة والشباب",
        "series": "الأيام الفاطمية 1433 هـ",
        "type": "audio",
        "duration": "56:36",
        "durationSec": 3396,
        "topic": "الأخلاق والاجتماع",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فوزي آل سيف مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الأيام الفاطمية 1433 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "18:52",
            "label": "محور البحث: الزهراء وعالم المحبة والشباب"
          },
          {
            "time": "37:44",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "bD7SlAI8PSM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=bD7SlAI8PSM",
        "archiveUrl": "https://shiavoice.com/play-AO6d7",
        "audioStreamUrl": "https://shiavoice.com/stream-AO6d7",
        "sourceUrl": "https://shiavoice.com/play-AO6d7",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "saif-v1",
        "title": "سيرة النبي الأعظم (ص) من ميلاده إلى هجرته",
        "series": "سلسلة السيرة النبوية الموثقة",
        "type": "video",
        "duration": "1:04:06",
        "durationSec": 3846,
        "topic": "السيرة النبوية",
        "era": "محاضرات مرئية",
        "summary": "قراءة تاريخية شاملة لأحداث السيرة النبوية الشريفة قبل الهجرة ودروس الصبر والثبات في الدعوة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "النشأة الشريفة والبعثة"
          },
          {
            "time": "32:00",
            "label": "دروس مرحلة مكة والهجرة"
          }
        ],
        "youtubeId": "i1XQSC-R-7w",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=i1XQSC-R-7w",
        "archiveUrl": "https://al-saif.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-1091"
  },
  {
    "id": "baqer-almohri",
    "name": "السيد محمد باقر المهري",
    "honorific": "العالم والوكيل المرجعي (رحمه الله)",
    "city": "الكويت",
    "region": "السعودية والخليج",
    "specialty": "الفقه والأصول",
    "eraLabel": "1948 – 2015م",
    "photo": "/images/scholars/baqer-almohri.jpg",
    "websiteLabel": "alfeker.net",
    "websiteUrl": "https://alfeker.net",
    "instagramLabel": "أرشيف جامع الإمام علي بالكويت (توفي 2015م)",
    "instagramUrl": null,
    "shortBio": "عالم دين كويتي بارز وأحد وكلاء المراجع العظام في الكويت، تلقى علومه في النجف الأشرف وأمّ المصلين في مسجد الإمام علي.",
    "fullBio": "وُلد في الكويت وهاجر إلى النجف الأشرف للدراسة الحوزوية على يد المراجع الكبار، وكان له حضور بارز في الشأن الديني والاجتماعي وتأسيس المؤسسات الخيرية والثقافية في الكويت حتى وفاته عام 2015م.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%85%D9%87%D8%B1%D9%8A%20%D9%83%D9%84%D9%85%D8%A9",
    "officialArchiveUrl": "https://alfeker.net",
    "officialArchiveName": "أرشيف أعلام الكويت — شبكة الفكر",
    "audioCountLabel": "+150 كلمة وخطبة",
    "videoCountLabel": "+80 لقاءً وتوثيقاً",
    "books": [
      {
        "title": "فلسفة الحج وأسراره",
        "category": "العبادات والفكر",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%81%D9%84%D8%B3%D9%81%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%20%D9%88%D8%A3%D8%B3%D8%B1%D8%A7%D8%B1%D9%87%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%85%D9%87%D8%B1%D9%8A"
      },
      {
        "title": "بحوث ومقالات في الوحدة الإسلامية والفكر المعاصر",
        "category": "الفكر الإسلامي",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%85%D8%A4%D9%84%D9%81%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%85%D9%87%D8%B1%D9%8A"
      }
    ],
    "audioLectures": [
      {
        "id": "mohri-a1",
        "title": "كلمة حول خطبة الصديقة الزهراء (ع) ودلالاتها العقائدية",
        "series": "المناسبات الإسلامية في الكويت",
        "type": "audio",
        "duration": "24:08",
        "durationSec": 1448,
        "topic": "العقيدة والتاريخ",
        "era": "الكويت",
        "summary": "قراءة في المضامين التوحيدية والتشريعية لخطبة السيدة فاطمة الزهراء عليها السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "المقدمة التوحيدية للخطبة"
          },
          {
            "time": "12:00",
            "label": "حكم العبادات والوصايا"
          }
        ],
        "youtubeId": "SOPw1xgYV0M",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=SOPw1xgYV0M",
        "archiveUrl": "https://alfeker.net",
        "sourceUrl": "https://www.youtube.com/watch?v=SOPw1xgYV0M",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "mohri-v1",
        "title": "حضور ثقافي وتوجيهي للعلامة السيد محمد باقر المهري في الكويت",
        "series": "الأرشيف التوثيقي — الكويت",
        "type": "video",
        "duration": "02:43",
        "durationSec": 163,
        "topic": "تراث الكويت",
        "era": "الكويت",
        "summary": "توثيق مرئي لمشاركة العلامة السيد محمد باقر المهري في الفعاليات الثقافية والدينية بالكويت.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الكلمة الثقافية والتوجيهية"
          }
        ],
        "youtubeId": "NWZC89SPD8Y",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=NWZC89SPD8Y",
        "archiveUrl": "https://alfeker.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%85%D9%87%D8%B1%D9%8A"
  },
  {
    "id": "mousa-alsadr",
    "name": "الإمام السيد موسى الصدر",
    "honorific": "عالم الدين والمصلح الاجتماعي",
    "city": "صور · بيروت · لبنان",
    "region": "لبنان",
    "specialty": "العقائد والفكر",
    "eraLabel": "مواليد 1928م (مغيب 1978م)",
    "photo": "/images/scholars/mousa-alsadr.jpg",
    "websiteLabel": "imamsadr.net",
    "websiteUrl": "https://www.imamsadr.net",
    "instagramLabel": "مركز الإمام موسى الصدر للأبحاث (@imamsadr)",
    "instagramUrl": null,
    "shortBio": "عالم دين ومفكر إصلاحي ومؤسس المجلس الإسلامي الشيعي الأعلى في لبنان، رائد الحوار الإسلامي المسيحي والوحدة الوطنية.",
    "fullBio": "تخرّج من حوزة قم وجامعة طهران، وانتقل إلى مدينة صور بلبنان عام 1959م ليقود نهضة علمية وإنسانية وتنموية شاملة، ولا تزال محاضراته التلفزيونية والقرآنية نموذجاً للفكر المنفتح الرصين.",
    "youtubeChannelSearch": "https://www.youtube.com/@imamsadr",
    "officialArchiveUrl": "https://www.imamsadr.net",
    "officialArchiveName": "مركز الإمام موسى الصدر للأبحاث والدراسات",
    "audioCountLabel": "+320 محاضرة وخطبة",
    "videoCountLabel": "+140 تسجيلاً تلفزيونياً",
    "books": [
      {
        "title": "تأملات في القرآن الكريم",
        "category": "التفسير والتدبر",
        "platformName": "مركز الإمام الصدر",
        "platformUrl": "https://www.imamsadr.net"
      },
      {
        "title": "حوارات الوحدة والتعايش الإنساني",
        "category": "الفكر الإسلامي",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "mousa-alsadr-sv-1",
        "title": "محاضرة ثقافية",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:00:06",
        "durationSec": 3606,
        "topic": "الفكر والقيم",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالإمام السيد موسى الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "20:02",
            "label": "محور البحث: محاضرة ثقافية"
          },
          {
            "time": "40:04",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "fDRN3L6ke5w",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=fDRN3L6ke5w",
        "archiveUrl": "https://shiavoice.com/play-7bd9d",
        "audioStreamUrl": "https://shiavoice.com/stream-7bd9d",
        "sourceUrl": "https://shiavoice.com/play-7bd9d",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mousa-alsadr-sv-2",
        "title": "القرآن وشهر رمضان",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "59:32",
        "durationSec": 3572,
        "topic": "الفكر والقيم",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالإمام السيد موسى الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "19:50",
            "label": "محور البحث: القرآن وشهر رمضان"
          },
          {
            "time": "39:41",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "fDRN3L6ke5w",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=fDRN3L6ke5w",
        "archiveUrl": "https://shiavoice.com/play-f42zk",
        "audioStreamUrl": "https://shiavoice.com/stream-f42zk",
        "sourceUrl": "https://shiavoice.com/play-f42zk",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mousa-alsadr-sv-3",
        "title": "حديث حول التسوية",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "49:49",
        "durationSec": 2989,
        "topic": "الفكر والقيم",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالإمام السيد موسى الصدر مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:36",
            "label": "محور البحث: حديث حول التسوية"
          },
          {
            "time": "33:12",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "fDRN3L6ke5w",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=fDRN3L6ke5w",
        "archiveUrl": "https://shiavoice.com/play-kxn9d",
        "audioStreamUrl": "https://shiavoice.com/stream-kxn9d",
        "sourceUrl": "https://shiavoice.com/play-kxn9d",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "msadr-lb-v1",
        "title": "البعد الديني للقضية الفلسطينية — المحاضرة الكاملة",
        "series": "أرشيف مركز الإمام موسى الصدر",
        "type": "video",
        "duration": "30:42",
        "durationSec": 1842,
        "topic": "الفكر والوحدة",
        "era": "أرشيف تاريخي موثق",
        "summary": "المحاضرة الكاملة للإمام السيد موسى الصدر التي تجمع بين الرؤية الدينية الواعية والتحليل السياسي والأخلاقي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قراءة في النصوص القرآنية والتاريخية"
          },
          {
            "time": "15:00",
            "label": "التحديات الحضارية للأمة"
          }
        ],
        "youtubeId": "IOx0ktA3_zk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=IOx0ktA3_zk",
        "archiveUrl": "https://www.imamsadr.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-535"
  },
  {
    "id": "hussein-fadlallah",
    "name": "السيد محمد حسين فضل الله",
    "honorific": "المرجع والمفسر والفقيه (رحمه الله)",
    "city": "بيروت · لبنان · النجف الأشرف",
    "region": "لبنان",
    "specialty": "التفسير والقرآن",
    "eraLabel": "1935 – 2010م",
    "photo": "/images/scholars/hussein-fadlallah.jpg",
    "websiteLabel": "bayynat.org.lb",
    "websiteUrl": "https://www.bayynat.org.lb",
    "instagramLabel": "@fadlullah_org",
    "instagramUrl": "https://www.instagram.com/fadlullah_org",
    "shortBio": "مرجع ديني ومفكر ومفسر لبناني وُلد في النجف الأشرف، وصاحب التفسير الكبير «من وحي القرآن» وعشرات المؤلفات الحركية والفقهية.",
    "fullBio": "تتلمذ في النجف الأشرف على يد كبار الأعلام كالسيد الخوئي والسيد الحكيم، واستقر في بيروت منذ 1966م، حيث أسس المدارس والمبرات والمؤسسات الثقافية واشتهر بالانفتاح الحواري والتركيز على العقل والقرآن.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%81%D8%B6%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9",
    "officialArchiveUrl": "https://www.bayynat.org.lb",
    "officialArchiveName": "شبكة بينات الرسمية",
    "audioCountLabel": "+2,200 محاضرة وتفسير",
    "videoCountLabel": "+1,100 محاضرة مرئية",
    "books": [
      {
        "title": "من وحي القرآن (24 مجلداً)",
        "category": "التفسير والقرآن",
        "platformName": "شبكة بينات",
        "platformUrl": "https://www.bayynat.org.lb"
      },
      {
        "title": "فقه الشريعة (3 مجلدات)",
        "category": "الفقه العملي",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "الحوار في القرآن",
        "category": "الفكر والدعوة",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "hussein-fadlallah-sv-1",
        "title": "وحدة الإنسانية في أصلها الوجودي",
        "series": "الندوة القرآنية",
        "type": "audio",
        "duration": "26:13",
        "durationSec": 1573,
        "topic": "الأخلاق والعبادات",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد حسين فضل الله مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الندوة القرآنية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "08:44",
            "label": "محور البحث: وحدة الإنسانية في أصلها الوجودي"
          },
          {
            "time": "17:28",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "P_aUDSiohpw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=P_aUDSiohpw",
        "archiveUrl": "https://shiavoice.com/play-sevos",
        "audioStreamUrl": "https://shiavoice.com/stream-sevos",
        "sourceUrl": "https://shiavoice.com/play-sevos",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hussein-fadlallah-sv-2",
        "title": "مفهوم الإمام من خلال القرآن",
        "series": "الندوة القرآنية",
        "type": "audio",
        "duration": "22:24",
        "durationSec": 1344,
        "topic": "العقائد والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد حسين فضل الله مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الندوة القرآنية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:28",
            "label": "محور البحث: مفهوم الإمام من خلال القرآن"
          },
          {
            "time": "14:56",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "9NsHQtyvUQ4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=9NsHQtyvUQ4",
        "archiveUrl": "https://shiavoice.com/play-uhjup",
        "audioStreamUrl": "https://shiavoice.com/stream-uhjup",
        "sourceUrl": "https://shiavoice.com/play-uhjup",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hussein-fadlallah-sv-3",
        "title": "ولاية الامام علي (ع) بنص القران الكريم",
        "series": "الندوة القرآنية",
        "type": "audio",
        "duration": "21:48",
        "durationSec": 1308,
        "topic": "الأخلاق والعبادات",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد محمد حسين فضل الله مأخوذة مباشرة من مكتبة موقع صوت الشيعة (الندوة القرآنية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:16",
            "label": "محور البحث: ولاية الامام علي (ع) بنص القران الكر"
          },
          {
            "time": "14:32",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "P_aUDSiohpw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=P_aUDSiohpw",
        "archiveUrl": "https://shiavoice.com/play-93raw",
        "audioStreamUrl": "https://shiavoice.com/stream-93raw",
        "sourceUrl": "https://shiavoice.com/play-93raw",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "fadlallah-v1",
        "title": "موعظة الإمام علي (ع) — دروس في الحكمة والزهد والعمل",
        "series": "محاضرات نهج البلاغة",
        "type": "video",
        "duration": "32:31",
        "durationSec": 1951,
        "topic": "الأخلاق والفكر",
        "era": "أرشيف بينات المرئي",
        "summary": "شرح وجداني وفكري لوصايا أمير المؤمنين عليه السلام في مراقبة الله والإخلاص في خدمة المجتمع.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تأملات في وصية أمير المؤمنين"
          },
          {
            "time": "16:15",
            "label": "القيم الأخلاقية للمسؤولية"
          }
        ],
        "youtubeId": "FDB1ZHBwLF8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=FDB1ZHBwLF8",
        "archiveUrl": "https://www.bayynat.org.lb"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-1379"
  },
  {
    "id": "mehdi-shamseddine",
    "name": "آية الله الشيخ محمد مهدي شمس الدين",
    "honorific": "العالم والمفكر الإسلامي (رحمه الله)",
    "city": "النجف · بيروت · لبنان",
    "region": "لبنان",
    "specialty": "الفقه والأصول",
    "eraLabel": "1936 – 2001م",
    "photo": "/images/scholars/mehdi-shamseddine.jpg",
    "websiteLabel": "alfeker.net",
    "websiteUrl": "https://alfeker.net",
    "instagramLabel": "أرشيف التراث الفكري (توفي 2001م — لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "فقيه ومفكر لبناني بارز ورئيس المجلس الإسلامي الشيعي الأعلى سابقاً، صاحب نظريات فقهية رائدة في الدولة والمجتمع والوحدة.",
    "fullBio": "درس في النجف الأشرف مع السيد الصدر الأول، وألّف كتباً مرجعية في الفقه السياسي والاجتماع والحقوق ومنها «نظام الحكم والإدارة في الإسلام» و«وصايا التآخي والوحدة الوطنية».",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%85%D9%87%D8%AF%D9%8A%20%D8%B4%D9%85%D8%B3%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://alfeker.net",
    "officialArchiveName": "مؤلفات الشيخ شمس الدين — شبكة الفكر",
    "audioCountLabel": "+240 محاضرة وحواراً",
    "videoCountLabel": "+130 لقاءً وندوة مرئية",
    "books": [
      {
        "title": "نظام الحكم والإدارة في الإسلام",
        "category": "الفقه السياسي",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "ثورة الحسين: ظروفها الاجتماعية وآثارها الإنسانية",
        "category": "التاريخ والفكر",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "audioLectures": [
      {
        "id": "mehdi-shamseddine-sv-1",
        "title": "تفسير سورة آل عمران - 2",
        "series": "تفسير سورة آل عمران",
        "type": "audio",
        "duration": "3:03:16",
        "durationSec": 10996,
        "topic": "الوحدة الإسلامية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ محمد مهدي شمس الدين مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير سورة آل عمران).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "61:05",
            "label": "محور البحث: تفسير سورة آل عمران - 2"
          },
          {
            "time": "122:10",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "CscOiu0epkQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=CscOiu0epkQ",
        "archiveUrl": "https://shiavoice.com/play-p6onn",
        "audioStreamUrl": "https://shiavoice.com/stream-p6onn",
        "sourceUrl": "https://shiavoice.com/play-p6onn",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mehdi-shamseddine-sv-2",
        "title": "تفسير سورة آل عمران - 4",
        "series": "تفسير سورة آل عمران",
        "type": "audio",
        "duration": "2:02:47",
        "durationSec": 7367,
        "topic": "الوحدة الإسلامية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ محمد مهدي شمس الدين مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير سورة آل عمران).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "40:55",
            "label": "محور البحث: تفسير سورة آل عمران - 4"
          },
          {
            "time": "81:51",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "CscOiu0epkQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=CscOiu0epkQ",
        "archiveUrl": "https://shiavoice.com/play-53tne",
        "audioStreamUrl": "https://shiavoice.com/stream-53tne",
        "sourceUrl": "https://shiavoice.com/play-53tne",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "mehdi-shamseddine-sv-3",
        "title": "تفسير سورة آل عمران - 3",
        "series": "تفسير سورة آل عمران",
        "type": "audio",
        "duration": "1:46:03",
        "durationSec": 6363,
        "topic": "الوحدة الإسلامية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـآية الله الشيخ محمد مهدي شمس الدين مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير سورة آل عمران).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "35:21",
            "label": "محور البحث: تفسير سورة آل عمران - 3"
          },
          {
            "time": "70:42",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "CscOiu0epkQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=CscOiu0epkQ",
        "archiveUrl": "https://shiavoice.com/play-gniJj",
        "audioStreamUrl": "https://shiavoice.com/stream-gniJj",
        "sourceUrl": "https://shiavoice.com/play-gniJj",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "shamseddine-v1",
        "title": "حوار فكري شامل حول قضايا الفقه والدولة والمجتمع",
        "series": "الأرشيف التلفزيوني الموثق",
        "type": "video",
        "duration": "1:24:57",
        "durationSec": 5097,
        "topic": "الفكر والفقه",
        "era": "لقاء تلفزيوني",
        "summary": "مقابلة مطولة يبسط فيها الشيخ شمس الدين رؤيته الفقهية لقضايا المواطنة والاندماج والسلم الأهلي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "المسيرة الحوزوية في النجف"
          },
          {
            "time": "40:00",
            "label": "رؤيته في الفقه المدني والاجتماعي"
          }
        ],
        "youtubeId": "YNzyNGVy7KY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=YNzyNGVy7KY",
        "archiveUrl": "https://alfeker.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-6885"
  },
  {
    "id": "ammar-nakshawani",
    "name": "الدكتور السيد عمار النقشواني",
    "honorific": "المؤرخ والأكاديمي والخطيب",
    "city": "لندن · المملكة المتحدة",
    "region": "دول العالم",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/ammar-nakshawani.jpg",
    "websiteLabel": "sayedammar.com",
    "websiteUrl": "https://www.sayedammar.com",
    "instagramLabel": "@sayedammarofficial",
    "instagramUrl": "https://www.instagram.com/sayedammarofficial",
    "shortBio": "أبرز محاضري العالم الشيعي باللغة الإنجليزية وأكاديمي متخصص في التاريخ الإسلامي، حاصل على الدكتوراه من جامعة إكستر.",
    "fullBio": "وُلد في لندن ودرس في حوزة قم وجامعة إكستر البريطانية. اشتهر بسلاسله التاريخية والرمضانية الموثقة باللغة الإنجليزية التي تصل إلى ملايين المشاهدين في أوروبا وأمريكا والعالم، مع ترجمات واسعة للعربية.",
    "youtubeChannelSearch": "https://www.youtube.com/@SayedAmmarNakshawani",
    "officialArchiveUrl": "https://www.sayedammar.com",
    "officialArchiveName": "الموقع الرسمي للدكتور السيد عمار النقشواني",
    "audioCountLabel": "+750 محاضرة تاريخية",
    "videoCountLabel": "+750 حلقة مرئية",
    "books": [
      {
        "title": "The Fourteen Infallibles: Reflections on the Ahlul Bayt",
        "category": "السيرة والعقائد (English)",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=The%20Fourteen%20Infallibles%20Ammar%20Nakshawani"
      },
      {
        "title": "Karbala: A Historical and Theological Analysis",
        "category": "التاريخ الحسيني (English)",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=Karbala%20A%20Historical%20and%20Theological%20Analysis%20Ammar%20Nakshawani"
      },
      {
        "title": "Hujr ibn Adi: A Victim of Terror",
        "category": "التاريخ الإسلامي (English)",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=Hujr%20ibn%20Adi%20Ammar%20Nakshawani"
      }
    ],
    "audioLectures": [
      {
        "id": "nakshawani-a1",
        "title": "ابتلاءات الحياة واختباراتها في المنظور الإيماني (مترجم للعربية)",
        "series": "محاضرات مختارة مترجمة",
        "type": "audio",
        "duration": "1:00:23",
        "durationSec": 3623,
        "topic": "التربية والعقيدة",
        "era": "محاضرات عالمية",
        "summary": "قراءة عميقة في فلسفة الصبر والابتلاء في حياة الأنبياء والأئمة وكيفية تجاوز أزمات العصر الحديث.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "طبيعة الاختبارات الإلهية"
          },
          {
            "time": "28:00",
            "label": "نماذج الصبر في كربلاء"
          }
        ],
        "youtubeId": "pNEiPrna_qY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=pNEiPrna_qY",
        "archiveUrl": "https://www.sayedammar.com",
        "sourceUrl": "https://www.youtube.com/watch?v=pNEiPrna_qY",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "nakshawani-v1",
        "title": "نهج البلاغة: 12 قاعدة للحياة — الليلة السادسة (رمضان 2023)",
        "series": "سلسلة رمضان في الغرب",
        "type": "video",
        "duration": "41:40",
        "durationSec": 2500,
        "topic": "نهج البلاغة والأخلاق",
        "era": "لندن — إنجليزي",
        "summary": "محاضرة بالإنجليزية تستعرض القواعد العملية للنجاح والاتزان النفسي من كلمات أمير المؤمنين عليه السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "القاعدة السادسة من نهج البلاغة"
          },
          {
            "time": "22:00",
            "label": "تطبيقات الشباب في الغرب"
          }
        ],
        "youtubeId": "ZDAHj-JniAM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ZDAHj-JniAM",
        "archiveUrl": "https://www.sayedammar.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D9%85%D8%A7%D8%B1%20%D8%A7%D9%84%D9%86%D9%82%D8%B4%D9%88%D8%A7%D9%86%D9%8A"
  },
  {
    "id": "ali-raza-rizvi",
    "name": "العلامة السيد علي رضا رضوي",
    "honorific": "الفقيه والمحاضر الإسلامي",
    "city": "لندن · المملكة المتحدة",
    "region": "دول العالم",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/ali-raza-rizvi.jpg",
    "websiteLabel": "alirazarizviofficial.com",
    "websiteUrl": "https://alirazarizviofficial.com",
    "instagramLabel": "@allamah.syedalirazarizvi",
    "instagramUrl": "https://www.instagram.com/allamah.syedalirazarizvi",
    "shortBio": "من أبرز علماء الدين الشيعة في بريطانيا وأوروبا، تخرّج من حوزة قم المقدسة ويحاضر بالأردية والإنجليزية والعربية.",
    "fullBio": "يشغل رئاسة مجلس علماء الشيعة في أوروبا، ويشتهر بمحاضراته التي تخاطب الشباب والمسلمين في المملكة المتحدة وباكستان والخليج حول القضايا المعاصرة والفقه والعقائد.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=Allama%20Syed%20Ali%20Raza%20Rizvi%20lectures",
    "officialArchiveUrl": "https://alirazarizviofficial.com",
    "officialArchiveName": "الموقع الرسمي للعلامة علي رضا رضوي",
    "audioCountLabel": "+640 مجلساً ومحاضرة",
    "videoCountLabel": "+590 حلقة مرئية",
    "books": [
      {
        "title": "دروس العقيدة والسيرة للشباب في أوروبا",
        "category": "العقائد والسيرة",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://alirazarizviofficial.com"
      }
    ],
    "audioLectures": [
      {
        "id": "rizvi-a1",
        "title": "معركة خيبر ومقام أمير المؤمنين (ع) — أردو / إنجليزي",
        "series": "مجالس التاريخ والسيرة",
        "type": "audio",
        "duration": "18:46",
        "durationSec": 1126,
        "topic": "التاريخ والسيرة",
        "era": "المملكة المتحدة",
        "summary": "تحليل تاريخي موثق لأحداث فتح خيبر والبطولة الإيمانية للإمام علي عليه السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "السياق التاريخي لخيبر"
          },
          {
            "time": "10:00",
            "label": "دروس الشجاعة والإيمان"
          }
        ],
        "youtubeId": "5SYmiidSVv4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=5SYmiidSVv4",
        "archiveUrl": "https://alirazarizviofficial.com",
        "sourceUrl": "https://www.youtube.com/watch?v=5SYmiidSVv4",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "rizvi-v1",
        "title": "مجلس في سيرة الإمام محمد الجواد (ع) — مانشستر",
        "series": "المجالس البريطانية",
        "type": "video",
        "duration": "58:53",
        "durationSec": 3533,
        "topic": "سيرة الأئمة",
        "era": "مانشستر — المملكة المتحدة",
        "summary": "محاضرة شاملة تتناول الحكمة المبكرة والعلم اللدني في سيرة الإمام الجواد عليه السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الإمامة المبكرة وأدلتها"
          },
          {
            "time": "32:00",
            "label": "مناظرات الإمام الجواد العلمية"
          }
        ],
        "youtubeId": "HYya2XzB1nI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=HYya2XzB1nI",
        "archiveUrl": "https://alirazarizviofficial.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D9%84%D9%8A%20%D8%B1%D8%B6%D8%A7%20%D8%B1%D8%B6%D9%88%D9%8A"
  },
  {
    "id": "baqer-alqazwini",
    "name": "السيد محمد باقر القزويني",
    "honorific": "العالم والمحاضر الشبابي",
    "city": "كاليفورنيا · الولايات المتحدة",
    "region": "دول العالم",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/baqer-alqazwini.jpg",
    "websiteLabel": "imamsadiq.ac",
    "websiteUrl": "https://imamsadiq.ac",
    "instagramLabel": "@alrasoolyouth",
    "instagramUrl": "https://www.instagram.com/alrasoolyouth",
    "shortBio": "عالم دين شيعي ومحاضر بارز في أمريكا الشمالية، تلقى علومه في النجف الأشرف وقم، ويركز على قضايا الأسرة والشباب بالعربية والإنجليزية.",
    "fullBio": "ينتمي إلى أسرة آل القزويني العلمية، ويقدم عشرات السلاسل الرمضانية والحسينية باللغتين الإنجليزية والعربية في الولايات المتحدة وكندا والمملكة المتحدة.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=Sayed%20Mohammad%20Baqer%20Qazwini%20lectures",
    "officialArchiveUrl": "https://imamsadiq.ac",
    "officialArchiveName": "معهد الإمام الصادق ومجالس الشباب",
    "audioCountLabel": "+530 محاضرة صوتية",
    "videoCountLabel": "+510 محاضرات مرئية",
    "books": [
      {
        "title": "بناء الأسرة المسلمة في المجتمع الغربي",
        "category": "الأسرة والتربية",
        "platformName": "المعهد الأكاديمي",
        "platformUrl": "https://imamsadiq.ac"
      }
    ],
    "audioLectures": [
      {
        "id": "bqazwini-a1",
        "title": "القرآن وقوة الخيال الروحي — الليلة السابعة من رمضان",
        "series": "المحاضرات العربية في أمريكا",
        "type": "audio",
        "duration": "45:04",
        "durationSec": 2704,
        "topic": "التفسير والتزكية",
        "era": "كاليفورنيا",
        "summary": "محاضرة باللغة العربية تستكشف أساليب القرآن في توجيه التصور العقلي والوجداني نحو الآخرة والجمال الأخلاقي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "دور التصور في صناعة السلوك"
          },
          {
            "time": "22:00",
            "label": "الأمثلة القرآنية في التربية"
          }
        ],
        "youtubeId": "XlWcFx0Q_Q4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=XlWcFx0Q_Q4",
        "archiveUrl": "https://imamsadiq.ac",
        "sourceUrl": "https://www.youtube.com/watch?v=XlWcFx0Q_Q4",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "bqazwini-v1",
        "title": "محاضرة توجيهية في الصبر واليقين — الليالي الفاطمية",
        "series": "المجالس الإنجليزية — كاليفورنيا",
        "type": "video",
        "duration": "56:31",
        "durationSec": 3391,
        "topic": "العقيدة والأخلاق",
        "era": "الولايات المتحدة",
        "summary": "محاضرة بالإنجليزية تتأمل في مقام السيدة الزهراء عليها السلام وثبات المؤمن عند الابتلاء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاختبار الإيماني ومعناه"
          },
          {
            "time": "28:00",
            "label": "دروس من بيت الوحي"
          }
        ],
        "youtubeId": "kTzdiliP-jk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=kTzdiliP-jk",
        "archiveUrl": "https://imamsadiq.ac"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D9%82%D8%B2%D9%88%D9%8A%D9%86%D9%8A"
  },
  {
    "id": "hassan-alqazwini",
    "name": "السيد حسن القزويني",
    "honorific": "العالم والمفكر الإسلامي",
    "city": "ديربورن · ميشيغان · الولايات المتحدة",
    "region": "دول العالم",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/hassan-alqazwini.jpg",
    "websiteLabel": "islamicinstituteofamerica.us",
    "websiteUrl": "https://www.islamicinstituteofamerica.us",
    "instagramLabel": "المعهد الإسلامي الأمريكي في ديربورن",
    "instagramUrl": null,
    "shortBio": "عالم دين شيعي ومؤسس المعهد الإسلامي الأمريكي في ميشيغان، ومن أبرز وجوه الحوار الديني والتعريف بالإسلام في أمريكا.",
    "fullBio": "درس في الحوزة العلمية بقم وهاجر إلى الولايات المتحدة عام 1992م، حيث أسس أكبر المراكز الإسلامية في أمريكا الشمالية وقدم مئات الخطب والمحاضرات العربية والإنجليزية في السيرة والأخلاق.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D9%82%D8%B2%D9%88%D9%8A%D9%86%D9%8A%20%D8%AF%D9%8A%D8%B1%D8%A8%D9%88%D8%B1%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://www.islamicinstituteofamerica.us",
    "officialArchiveName": "المعهد الإسلامي الأمريكي — ديربورن",
    "audioCountLabel": "+700 خطبة ومحاضرة",
    "videoCountLabel": "+620 حلقة مرئية",
    "books": [
      {
        "title": "American Crescent: A Muslim Cleric on Faith & Community",
        "category": "الفكر والحوار (English)",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=American%20Crescent%20Hassan%20Al-Qazwini"
      },
      {
        "title": "الشمس تشرق من المغرب: تجارب داعية في الولايات المتحدة",
        "category": "التجربة الدعوية",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%B4%D9%85%D8%B3%20%D8%AA%D8%B4%D8%B1%D9%82%20%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D9%82%D8%B2%D9%88%D9%8A%D9%86%D9%8A"
      }
    ],
    "audioLectures": [
      {
        "id": "hassan-alqazwini-sv-1",
        "title": "تفسير آيات من سورة ال عمران - 11",
        "series": "تفسير آيات من سورة ال عمران",
        "type": "audio",
        "duration": "53:22",
        "durationSec": 3202,
        "topic": "السيرة والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد حسن القزويني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير آيات من سورة ال عمران).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "17:47",
            "label": "محور البحث: تفسير آيات من سورة ال عمران - 11"
          },
          {
            "time": "35:34",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "ttxTX8lbZa0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ttxTX8lbZa0",
        "archiveUrl": "https://shiavoice.com/play-hrEeG",
        "audioStreamUrl": "https://shiavoice.com/stream-hrEeG",
        "sourceUrl": "https://shiavoice.com/play-hrEeG",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hassan-alqazwini-sv-2",
        "title": "تفسير آيات من سورة ال عمران - 26",
        "series": "تفسير آيات من سورة ال عمران",
        "type": "audio",
        "duration": "50:41",
        "durationSec": 3041,
        "topic": "السيرة والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد حسن القزويني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير آيات من سورة ال عمران).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:53",
            "label": "محور البحث: تفسير آيات من سورة ال عمران - 26"
          },
          {
            "time": "33:47",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "ttxTX8lbZa0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ttxTX8lbZa0",
        "archiveUrl": "https://shiavoice.com/play-l72JQ",
        "audioStreamUrl": "https://shiavoice.com/stream-l72JQ",
        "sourceUrl": "https://shiavoice.com/play-l72JQ",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hassan-alqazwini-sv-3",
        "title": "تفسير آيات من سورة ال عمران - 17",
        "series": "تفسير آيات من سورة ال عمران",
        "type": "audio",
        "duration": "48:24",
        "durationSec": 2904,
        "topic": "السيرة والأخلاق",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالسيد حسن القزويني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (تفسير آيات من سورة ال عمران).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:08",
            "label": "محور البحث: تفسير آيات من سورة ال عمران - 17"
          },
          {
            "time": "32:16",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "ttxTX8lbZa0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ttxTX8lbZa0",
        "archiveUrl": "https://shiavoice.com/play-uAwFL",
        "audioStreamUrl": "https://shiavoice.com/stream-uAwFL",
        "sourceUrl": "https://shiavoice.com/play-uAwFL",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "hqazwini-v1",
        "title": "صمود بطلة — محاضرة في سيرة السيدة زينب الكبرى (ع)",
        "series": "المناسبات الإسلامية — ميشيغان",
        "type": "video",
        "duration": "1:00:04",
        "durationSec": 3604,
        "topic": "السيرة الحسينية",
        "era": "ديربورن — أمريكا",
        "summary": "قراءة في الدور الإعلامي والرسالي للسيدة زينب عليها السلام في حفظ رسالة كربلاء بعد عاشوراء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مقومات الشخصية الزينبية"
          },
          {
            "time": "32:00",
            "label": "خطبة الكوفة والشام"
          }
        ],
        "youtubeId": "E7WFpNYy63Q",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=E7WFpNYy63Q",
        "archiveUrl": "https://www.islamicinstituteofamerica.us"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-7335"
  },
  {
    "id": "jawad-naqvi",
    "name": "العلامة السيد جواد نقوي",
    "honorific": "المفسر والمفكر الباكستاني",
    "city": "لاهور · باكستان",
    "region": "دول العالم",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/jawad-naqvi.jpg",
    "websiteLabel": "islamimarkaz.com",
    "websiteUrl": "https://www.islamimarkaz.com",
    "instagramLabel": "المركز الإسلامي والقناة الرسمية على يوتيوب",
    "instagramUrl": null,
    "shortBio": "أحد أبرز علماء ومفكري الشيعة في باكستان، مؤسس جامعة عروة الوثقى في لاهور ومقدم دروس تفسير القرآن ونهج البلاغة بالأردو.",
    "fullBio": "درس أكثر من عشرين عاماً في الحوزة العلمية بقم، وأسس في باكستان شبكة جامعات ومراكز تبليغية واسعة، واشتهر بشرحه الفكري والحركي لنهج البلاغة وتفسير القرآن الكريم.",
    "youtubeChannelSearch": "https://www.youtube.com/@SyedJawadNaqvi-Official",
    "officialArchiveUrl": "https://www.islamimarkaz.com",
    "officialArchiveName": "المركز الإسلامي — لاهور",
    "audioCountLabel": "+1,800 درس تفسير ونهج",
    "videoCountLabel": "+1,500 محاضرة مرئية",
    "books": [
      {
        "title": "آداب فهم القرآن (أردو)",
        "category": "علوم القرآن",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A2%D8%AF%D8%A7%D8%A8%20%D9%81%D9%87%D9%85%20%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86%20%D8%B3%DB%8C%D8%AF%20%D8%AC%D9%88%D8%A7%D8%AF%20%D9%86%D9%82%D9%88%DB%8C"
      },
      {
        "title": "حسين وارث أنبياء (أردو)",
        "category": "النهضة الحسينية",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%AD%D8%B3%DB%8C%D9%86%20%D9%88%D8%A7%D8%B1%D8%AB%20%D8%A7%D9%86%D8%A8%DB%8C%D8%A7%D8%A1%20%D8%B3%DB%8C%D8%AF%20%D8%AC%D9%88%D8%A7%D8%AF%20%D9%86%D9%82%D9%88%DB%8C"
      },
      {
        "title": "وحدة الأمة الإسلامية: دراسة تاريخية",
        "category": "الوحدة الإسلامية",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%88%D8%AD%D8%AF%D8%AA%20%D8%A7%D9%85%D8%AA%20%D9%85%D8%B3%D9%84%D9%85%DB%81%20%DA%A9%D8%A7%20%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%DB%8C%20%D9%85%D8%B7%D8%A7%D9%84%D8%B9%DB%81%20%D8%B3%DB%8C%D8%AF%20%D8%AC%D9%88%D8%A7%D8%AF%20%D9%86%D9%82%D9%88%DB%8C"
      }
    ],
    "audioLectures": [
      {
        "id": "naqvi-a1",
        "title": "حكمتِ علي (ع) — شرح حكم نهج البلاغة (درس أردو)",
        "series": "سلسلة دروس نهج البلاغة",
        "type": "audio",
        "duration": "1:16:15",
        "durationSec": 4575,
        "topic": "نهج البلاغة والأخلاق",
        "era": "لاهور — باكستان",
        "summary": "شرح تفصيلي لإحدى حكم أمير المؤمنين عليه السلام في بناء الإرادة والوعي الاجتماعي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قراءة نص الحكمة الشريفة"
          },
          {
            "time": "38:00",
            "label": "الآثار الفكرية والتربوية"
          }
        ],
        "youtubeId": "sGFZIJwH8j0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=sGFZIJwH8j0",
        "archiveUrl": "https://www.islamimarkaz.com",
        "sourceUrl": "https://www.youtube.com/watch?v=sGFZIJwH8j0",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "naqvi-v1",
        "title": "الوعي الإسلامي والقضايا المعاصرة — خطبة لاهور (أردو)",
        "series": "الخطب الأسبوعية — جامعة عروة الوثقى",
        "type": "video",
        "duration": "1:50:52",
        "durationSec": 6652,
        "topic": "الفكر الإسلامي",
        "era": "باكستان",
        "summary": "تحليل فكري مطوّل لقضايا العالم الإسلامي ومسؤولية الوحدة والوعي في ضوء القرآن الكريم.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "المرتكزات القرآنية للوحدة"
          },
          {
            "time": "55:00",
            "label": "تحديات العالم الإسلامي"
          }
        ],
        "youtubeId": "FCkqIUnmMcU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=FCkqIUnmMcU",
        "archiveUrl": "https://www.islamimarkaz.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AC%D9%88%D8%A7%D8%AF%20%D9%86%D9%82%D9%88%D9%8A"
  },
  {
    "id": "mohsin-najafi",
    "name": "العلامة الشيخ محسن علي النجفي",
    "honorific": "الفقيه والمفسر الباكستاني (رحمه الله)",
    "city": "إسلام آباد · بلتستان · باكستان",
    "region": "دول العالم",
    "specialty": "التفسير والقرآن",
    "eraLabel": "1938 – 2024م",
    "photo": "/images/scholars/mohsin-najafi.jpg",
    "websiteLabel": "jamialkauthar.edu.pk",
    "websiteUrl": "https://www.jamialkauthar.edu.pk",
    "instagramLabel": "@mohsenalinajafi_official",
    "instagramUrl": "https://www.instagram.com/mohsenalinajafi_official",
    "shortBio": "من أكبر علماء ومفسري الشيعة في باكستان، تخرّج من النجف الأشرف وأسس جامعة الكوثر في إسلام آباد وترجم التفسير إلى الأردو.",
    "fullBio": "يُلقب بـ«محسن الملّة»؛ درس في النجف الأشرف على يد السيد أبو القاسم الخوئي والسيد محسن الحكيم، وألف تفسير «الكوثر في تفسير القرآن» بالأردية، وأنشأ عشرات المدارس والمستشفيات الخيرية في باكستان حتى وفاته عام 2024م.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=Allama%20Sheikh%20Mohsin%20Ali%20Najafi%20lectures",
    "officialArchiveUrl": "https://www.jamialkauthar.edu.pk",
    "officialArchiveName": "جامعة الكوثر — إسلام آباد",
    "audioCountLabel": "+450 درساً ومحاضرة",
    "videoCountLabel": "+310 محاضرات ولقاءات",
    "books": [
      {
        "title": "الكوثر في تفسير القرآن (10 مجلدات — أردو)",
        "category": "التفسير والقرآن",
        "platformName": "جامعة الكوثر",
        "platformUrl": "https://www.jamialkauthar.edu.pk"
      },
      {
        "title": "النهج القويم في شرح نهج البلاغة",
        "category": "الفكر والأدب",
        "platformName": "جامعة الكوثر",
        "platformUrl": "https://www.jamialkauthar.edu.pk"
      }
    ],
    "audioLectures": [
      {
        "id": "mnajafi-a1",
        "title": "كلمات ووثائقي في مسيرة العلامة الشيخ محسن علي النجفي",
        "series": "تراث محسن الملة — إسلام آباد",
        "type": "audio",
        "duration": "12:28",
        "durationSec": 748,
        "topic": "السيرة والتربية",
        "era": "باكستان",
        "summary": "توثيق للمشروع العلمي والاجتماعي للعلامة الشيخ محسن علي النجفي ودوره في التعليم والخدمة الإنسانية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الرحلة العلمية إلى النجف الأشرف"
          },
          {
            "time": "06:30",
            "label": "تأسيس جامعة الكوثر والمشاريع الخيرية"
          }
        ],
        "youtubeId": "tarqSLoELhs",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tarqSLoELhs",
        "archiveUrl": "https://www.jamialkauthar.edu.pk",
        "sourceUrl": "https://www.youtube.com/watch?v=tarqSLoELhs",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "mnajafi-v1",
        "title": "مجلس تأبين وتكريم علمي في جامعة الكوثر — إسلام آباد",
        "series": "أرشيف جامعة الكوثر",
        "type": "video",
        "duration": "1:00:07",
        "durationSec": 3607,
        "topic": "السيرة العلمية",
        "era": "إسلام آباد — باكستان",
        "summary": "مجلس علمي يستعرض إسهامات العلامة الشيخ محسن علي النجفي في التفسير والفقه وخدمة المجتمع.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "المسيرة الحوزوية في النجف"
          },
          {
            "time": "30:00",
            "label": "مؤلفاته التفسيرية بالأردية"
          }
        ],
        "youtubeId": "uQYpDp8QjOo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uQYpDp8QjOo",
        "archiveUrl": "https://www.jamialkauthar.edu.pk"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D8%B3%D9%86%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%86%D8%AC%D9%81%D9%8A"
  },
  {
    "id": "kalbe-jawad",
    "name": "مولانا السيد كلب جواد نقوي",
    "honorific": "العالم والخطيب الهندي",
    "city": "لكناو · الهند",
    "region": "دول العالم",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/kalbe-jawad.jpg",
    "websiteLabel": "alfeker.net",
    "websiteUrl": "https://alfeker.net",
    "instagramLabel": "مجالس العزاء الكبرى في لكناو والهند",
    "instagramUrl": null,
    "shortBio": "أبرز علماء وخطباء الشيعة في الهند وإمام صلاة الجمعة في جامع آصفي التاريخي بمدينة لكناو.",
    "fullBio": "ينحدر من أسرة خاندان اجتهاد العلمية العريقة في لكناو بالهند، ودرس في الهند وإيران. يُعد خطيباً مفوهاً في مجالس عاشوراء بشبه القارة الهندية وناشطاً في الحفاظ على الأوقاف والتراث الشيعي الهندي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=Maulana%20Kalbe%20Jawad%20Naqvi%20majlis",
    "officialArchiveUrl": "https://alfeker.net",
    "officialArchiveName": "شبكة الفكر والأرشيف المنبري",
    "audioCountLabel": "+850 مجلساً بالأردو",
    "videoCountLabel": "+720 مجلساً مرئياً",
    "books": [
      {
        "title": "تراث مجالس لكناو وخطب الجمعة",
        "category": "السيرة والخطابة",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "kalbe-a1",
        "title": "المجلس السابع من العشرة الأولى لمحرم — لكناو (أردو)",
        "series": "مجالس إمام باره غفران مآب",
        "type": "audio",
        "duration": "59:39",
        "durationSec": 3579,
        "topic": "السيرة الحسينية",
        "era": "لكناو — الهند",
        "summary": "مجلس عاشورائي حاشد في مدينة لكناو يستعرض فضائل أهل البيت عليهم السلام ودروس كربلاء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الخطبة والتأصيل القرآني"
          },
          {
            "time": "32:00",
            "label": "ذكر المصيبة والموعظة"
          }
        ],
        "youtubeId": "6x00Ro3nVYk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=6x00Ro3nVYk",
        "archiveUrl": "https://alfeker.net",
        "sourceUrl": "https://www.youtube.com/watch?v=6x00Ro3nVYk",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "kalbe-v1",
        "title": "المجلس الأول لمحرم الحرام — مولانا كلب جواد نقوي",
        "series": "مجالس لكناو التاريخية",
        "type": "video",
        "duration": "57:20",
        "durationSec": 3440,
        "topic": "السيرة والعقائد",
        "era": "لكناو — الهند",
        "summary": "محاضرة افتتاحية لموسم محرم في لكناو تتناول حكمة النهضة الحسينية ومكانتها الإنسانية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "التمهيد العقائدي للثورة"
          },
          {
            "time": "28:00",
            "label": "الوعي الرسالي للمؤمنين"
          }
        ],
        "youtubeId": "yipP8OOwrQk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=yipP8OOwrQk",
        "archiveUrl": "https://alfeker.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%83%D9%84%D8%A8%20%D8%AC%D9%88%D8%A7%D8%AF%20%D9%86%D9%82%D9%88%D9%8A"
  },
  {
    "id": "asif-mohseni",
    "name": "آية الله الشيخ محمد آصف محسني",
    "honorific": "الفقيه والمحقق الأفغاني (رحمه الله)",
    "city": "قندهار · كابول · أفغانستان",
    "region": "دول العالم",
    "specialty": "الفقه والأصول",
    "eraLabel": "1935 – 2019م",
    "photo": "/images/scholars/asif-mohseni.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "تراث حوزة خاتم النبيين في كابول (توفي 2019م)",
    "instagramUrl": null,
    "shortBio": "كبير فقهاء ومحققي الشيعة في أفغانستان، تتلمذ في النجف الأشرف وأسس حوزة وجامعة خاتم النبيين في كابول.",
    "fullBio": "درس في النجف الأشرف على يد السيد الخوئي والسيد الحكيم وبلغ درجة الاجتهاد. ألّف أكثر من ستين كتاباً في الحديث والرجال والفقه أبرزها «مشرعة بحار الأنوار» و«معجم الأحاديث المعتبرة».",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A2%D9%8A%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A2%D8%B5%D9%81%20%D9%85%D8%AD%D8%B3%D9%86%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "مؤلفات الشيخ محسني — مدرسة الفقاهة",
    "audioCountLabel": "موسوعات حديثية وفقهية",
    "videoCountLabel": "+120 كلمة ولقاءً علمياً",
    "books": [
      {
        "title": "مشرعة بحار الأنوار (مجلدان)",
        "category": "علم الحديث والرجال",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "معجم الأحاديث المعتبرة (8 مجلدات)",
        "category": "الحديث الموثق",
        "platformName": "مكتبة نور الرقمية",
        "platformUrl": "https://www.noorlib.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "mohseni-a1",
        "title": "قراءة علمية في آراء واجتهادات آية الله الشيخ آصف محسني",
        "series": "دراسات في المدرسة النجفية بأفغانستان",
        "type": "audio",
        "duration": "30:13",
        "durationSec": 1813,
        "topic": "الحديث والفقه",
        "era": "دراسة علمية",
        "summary": "عرض للمباني الرجالية والحديثية الدقيقة التي اشتهر بها الشيخ محمد آصف محسني في تحقيق الأسانيد.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "منهجية تصحيح الأسانيد"
          },
          {
            "time": "15:00",
            "label": "مشرعة بحار الأنوار وقيمتها"
          }
        ],
        "youtubeId": "P3pHCJl7RNA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=P3pHCJl7RNA",
        "archiveUrl": "https://lib.eshia.ir",
        "sourceUrl": "https://www.youtube.com/watch?v=P3pHCJl7RNA",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "mohseni-v1",
        "title": "كلمة آية الله الشيخ محمد آصف محسني حول السلم والوحدة الوطنية",
        "series": "الأرشيف الرسمي — كابول",
        "type": "video",
        "duration": "16:01",
        "durationSec": 961,
        "topic": "الفكر والوحدة",
        "era": "كابول — أفغانستان",
        "summary": "خطاب توجيهي يدعو فيه إلى حفظ السلم الأهلي والوحدة بين المذاهب والأطياف في أفغانستان.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أهمية التماسك الوطني والديني"
          }
        ],
        "youtubeId": "XfpZpoGsuq0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=XfpZpoGsuq0",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A2%D8%B5%D9%81%20%D9%85%D8%AD%D8%B3%D9%86%D9%8A"
  },
  {
    "id": "ibrahim-zakzaky",
    "name": "الشيخ إبراهيم يعقوب الزكزاكي",
    "honorific": "العالم والداعية النيجيري",
    "city": "زاريا · نيجيريا",
    "region": "دول العالم",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر (مواليد 1953م)",
    "photo": "/images/scholars/ibrahim-zakzaky.jpg",
    "websiteLabel": "zakzaky.org",
    "websiteUrl": "https://www.zakzaky.org",
    "instagramLabel": "ينشر عبر الموقع الرسمي zakzaky.org",
    "instagramUrl": null,
    "shortBio": "أبرز علماء الشيعة في غرب أفريقيا، أسهم في نشر فكر أهل البيت عليهم السلام وتعليم القرآن والتربية الدينية في نيجيريا.",
    "fullBio": "تخرّج في جامعة أحمدو بيلو بزاريا وتفرغ للتبليغ الديني والثقافي وإقامة مجالس السيرة النبوية وعاشوراء والوحدة الإسلامية بين المسلمين في نيجيريا ودول غرب أفريقيا.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=Sheikh%20Ibrahim%20Zakzaky%20lectures",
    "officialArchiveUrl": "https://www.zakzaky.org",
    "officialArchiveName": "الموقع الرسمي للشيخ إبراهيم الزكزاكي",
    "audioCountLabel": "+420 درساً بلغة الهوسا والإنجليزية",
    "videoCountLabel": "+310 محاضرات مرئية",
    "books": [
      {
        "title": "خطب ودروس عاشوراء والسيرة في غرب أفريقيا",
        "category": "الفكر والسيرة",
        "platformName": "الموقع الرسمي",
        "platformUrl": "https://www.zakzaky.org"
      }
    ],
    "audioLectures": [
      {
        "id": "zakzaky-a1",
        "title": "محاضرة عاشوراء ودروس التضحية — الشيخ إبراهيم الزكزاكي",
        "series": "مجالس زاريا — نيجيريا",
        "type": "audio",
        "duration": "37:56",
        "durationSec": 2276,
        "topic": "السيرة الحسينية",
        "era": "نيجيريا",
        "summary": "خطاب ديني يتناول الدلالات الإنسانية والروحية للنهضة الحسينية في بناء الوعي الإسلامي بأفريقيا.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "معاني الثبات في كربلاء"
          },
          {
            "time": "18:00",
            "label": "دروس الصبر للمؤمنين"
          }
        ],
        "youtubeId": "T_I6RWTuBTg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=T_I6RWTuBTg",
        "archiveUrl": "https://www.zakzaky.org",
        "sourceUrl": "https://www.youtube.com/watch?v=T_I6RWTuBTg",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "zakzaky-v1",
        "title": "كلمة تاريخية وتوثيقية للشيخ إبراهيم الزكزاكي في زاريا",
        "series": "الأرشيف المرئي — نيجيريا",
        "type": "video",
        "duration": "58:13",
        "durationSec": 3493,
        "topic": "الفكر والتاريخ",
        "era": "نيجيريا",
        "summary": "محاضرة مطولة يستعرض فيها مسيرة الدعوة الإسلامية والتمسك بالسنة النبوية وسيرة أهل البيت.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "بدايات العمل الإسلامي في زاريا"
          },
          {
            "time": "28:00",
            "label": "توجيهات حول الأخوة الإسلامية"
          }
        ],
        "youtubeId": "RzrdvDjSZ94",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=RzrdvDjSZ94",
        "archiveUrl": "https://www.zakzaky.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D9%8A%D8%B9%D9%82%D9%88%D8%A8%20%D8%A7%D9%84%D8%B2%D9%83%D8%B2%D8%A7%D9%83%D9%8A"
  },
  {
    "id": "allahshukur-pashazade",
    "name": "شيخ الإسلام الله شكر باشازاده",
    "honorific": "شيخ الإسلام ومفتي القوقاز",
    "city": "باكو · أذربيجان",
    "region": "دول العالم",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر (مواليد 1949م)",
    "photo": "/images/scholars/allahshukur-pashazade.jpg",
    "websiteLabel": "qafqazislam.com",
    "websiteUrl": "https://www.qafqazislam.com",
    "instagramLabel": "إدارة مسلمي القوقاز (لا يوجد حساب شخصي)",
    "instagramUrl": null,
    "shortBio": "شيخ الإسلام في أذربيجان ورئيس إدارة مسلمي القوقاز منذ 1980م، ومن أبرز رموز التعايش والحوار الإسلامي في آسيا الوسطى والقوقاز.",
    "fullBio": "درس في مدرسة مير عرب ببخارى ومعهد طشقند الإسلامي، ويُعد المرجعية الدينية الرسمية لمسلمي أذربيجان والقوقاز ورائداً في الحفاظ على المساجد والتراث الإسلامي بعد الحقبة السوفيتية.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=Sheikh%20ul-Islam%20Allahshukur%20Pashazade",
    "officialArchiveUrl": "https://www.qafqazislam.com",
    "officialArchiveName": "الموقع الرسمي لإدارة مسلمي القوقاز",
    "audioCountLabel": "+180 كلمة ومؤتمراً",
    "videoCountLabel": "+150 مشاركة دولية",
    "books": [
      {
        "title": "الإسلام في القوقاز: التاريخ والتراث والوحدة",
        "category": "التاريخ والفكر",
        "platformName": "إدارة مسلمي القوقاز",
        "platformUrl": "https://www.qafqazislam.com"
      }
    ],
    "audioLectures": [
      {
        "id": "pasha-a1",
        "title": "كلمة شيخ الإسلام الله شكر باشازاده حول الحوار والتسامح",
        "series": "المؤتمرات الإسلامية الدولية",
        "type": "audio",
        "duration": "05:04",
        "durationSec": 304,
        "topic": "التعايش والحوار",
        "era": "باكو — أذربيجان",
        "summary": "خطاب دولي يدعو إلى تعزيز القيم الأخلاقية المشتركة وحماية التراث الديني في منطقة القوقاز.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "رسالة الإسلام في السلم والتعايش"
          }
        ],
        "youtubeId": "vxTizgqC8LM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vxTizgqC8LM",
        "archiveUrl": "https://www.qafqazislam.com",
        "sourceUrl": "https://www.youtube.com/watch?v=vxTizgqC8LM",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "pasha-v1",
        "title": "لقاء شيخ الإسلام باشازاده مع منظمة الإيسيسكو حول الثقافة الإسلامية",
        "series": "أنشطة إدارة مسلمي القوقاز",
        "type": "video",
        "duration": "03:01",
        "durationSec": 181,
        "topic": "التراث الثقافي",
        "era": "باكو — أذربيجان",
        "summary": "تغطية مرئية للتعاون الثقافي في حفظ المخطوطات والمعالم الإسلامية في أذربيجان ومنطقة القوقاز.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "صيانة التراث الإسلامي في باكو"
          }
        ],
        "youtubeId": "1ySxdAwkDds",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=1ySxdAwkDds",
        "archiveUrl": "https://www.qafqazislam.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D9%84%D9%87%20%D8%B4%D9%83%D8%B1%20%D8%A8%D8%A7%D8%B4%D8%A7%D8%B2%D8%A7%D8%AF%D9%87"
  },
  {
    "id": "abdulazim-almuhtadi",
    "name": "العلامة الشيخ عبد العظيم المهتدي البحراني",
    "honorific": "عالم دين وخطيب ومؤلف بحريني",
    "city": "المحرق · البحرين",
    "region": "البحرين",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "1960م – معاصر",
    "photo": "/images/scholars/abdulazim-almuhtadi.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "@h_ahlolbayt (حسينية أهل البيت بالمحرق)",
    "instagramUrl": "https://www.instagram.com/h_ahlolbayt",
    "shortBio": "عالم دين وخطيب ومؤلف بحريني بارز من مواليد المحرق، جمع بين الدرس الحوزوي في النجف وقم والتأليف التربوي وتوثيق تراث علماء البحرين.",
    "fullBio": "وُلد العلامة الشيخ عبد العظيم المهتدي البحراني في المحرق عام 1960م، وتلقى علومه الدينية في حوزات النجف الأشرف وقم المقدسة ومشهد. له عشرات المؤلفات في السيرة والأخلاق والتاريخ العلمائي مثل «علماء البحرين دروس وعبر» و«قصص وخواطر»، مع نشاط خطابي وثقافي متواصل.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D8%A7%D9%84%D9%85%D9%87%D8%AA%D8%AF%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "أرشيف الخطب والمحاضرات — مسجدي",
    "audioCountLabel": "+340 محاضرة صوتية",
    "videoCountLabel": "+210 محاضرة مرئية",
    "books": [
      {
        "title": "قصص وخواطر من أخلاقيات علماء الدين",
        "category": "الأخلاق والسيرة",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "علماء البحرين: دروس وعبر",
        "category": "التراجم والتاريخ",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "الحسين مدرسة الأجيال",
        "category": "السيرة الحسينية",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      },
      {
        "title": "مذكرات الشيخ بهلول",
        "category": "التاريخ والتراجم",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%85%D8%B0%D9%83%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A8%D9%87%D9%84%D9%88%D9%84%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D8%A7%D9%84%D9%85%D9%87%D8%AA%D8%AF%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A"
      }
    ],
    "audioLectures": [
      {
        "id": "abdulazim-almuhtadi-sv-1",
        "title": "النقد بين الجائز منه والممنوع",
        "series": "محاضرات متفرقة",
        "type": "audio",
        "duration": "41:58",
        "durationSec": 2518,
        "topic": "السيرة النبوية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالعلامة الشيخ عبد العظيم المهتدي البحراني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (محاضرات متفرقة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:59",
            "label": "محور البحث: النقد بين الجائز منه والممنوع"
          },
          {
            "time": "27:58",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "8cX5b69nVhY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=8cX5b69nVhY",
        "archiveUrl": "https://shiavoice.com/play-KI2Vf",
        "audioStreamUrl": "https://shiavoice.com/stream-KI2Vf",
        "sourceUrl": "https://shiavoice.com/play-KI2Vf",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulazim-almuhtadi-sv-2",
        "title": "بناء شخصية العالم الرباني",
        "series": "محاضرات متفرقة",
        "type": "audio",
        "duration": "39:00",
        "durationSec": 2340,
        "topic": "التفسير والحديث",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالعلامة الشيخ عبد العظيم المهتدي البحراني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (محاضرات متفرقة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "13:00",
            "label": "محور البحث: بناء شخصية العالم الرباني"
          },
          {
            "time": "26:00",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "6PPDa2XFhWI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=6PPDa2XFhWI",
        "archiveUrl": "https://shiavoice.com/play-vsK6S",
        "audioStreamUrl": "https://shiavoice.com/stream-vsK6S",
        "sourceUrl": "https://shiavoice.com/play-vsK6S",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "abdulazim-almuhtadi-sv-3",
        "title": "ولادة الامام علي بن الحسين عليهما السلام",
        "series": "محاضرات متفرقة",
        "type": "audio",
        "duration": "33:33",
        "durationSec": 2013,
        "topic": "السيرة النبوية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالعلامة الشيخ عبد العظيم المهتدي البحراني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (محاضرات متفرقة).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "11:11",
            "label": "محور البحث: ولادة الامام علي بن الحسين عليهما ال"
          },
          {
            "time": "22:22",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "8cX5b69nVhY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=8cX5b69nVhY",
        "archiveUrl": "https://shiavoice.com/play-HVhVZ",
        "audioStreamUrl": "https://shiavoice.com/stream-HVhVZ",
        "sourceUrl": "https://shiavoice.com/play-HVhVZ",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "muhtadi-v1",
        "title": "الخطاب السنوي للشيخ عبد العظيم المهتدي البحراني — مواعظ وتوجيهات",
        "series": "المناسبات السنوية",
        "type": "video",
        "duration": "21:44",
        "durationSec": 1304,
        "topic": "الأخلاق والوعي",
        "era": "البحرين",
        "summary": "كلمة سنوية جامعة تتناول مسؤولية المؤمن في حفظ التماسك الاجتماعي والتزكية الروحية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أولويات الوعي الإيماني والمعرفي"
          }
        ],
        "youtubeId": "3_fmWyB_6pA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=3_fmWyB_6pA",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "muhtadi-v2",
        "title": "سيرتي وتجربتي في التأليف والمنبر — لقاء مطوّل",
        "series": "حوارات التراث البحراني",
        "type": "video",
        "duration": "1:20:58",
        "durationSec": 4858,
        "topic": "السيرة والذكريات",
        "era": "البحرين",
        "summary": "شهادة حية حول الحوزات العلمية، وتجربة التوثيق لعلماء البحرين، وأخلاق الخطيب الحسيني.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "النشأة في المحرق والدراسة في النجف وقم"
          },
          {
            "time": "42:00",
            "label": "كواليس تأليف موسوعة قصص وخواطر"
          }
        ],
        "youtubeId": "FH46CLKSTc4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=FH46CLKSTc4",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-7777"
  },
  {
    "id": "hadi-alalawi",
    "name": "الخطيب السيد هادي العلوي التوبلاني",
    "honorific": "خطيب المنبر الحسيني في البحرين",
    "city": "توبلي · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/hadi-alalawi.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "تسجيلات المآتم البحرينية (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "من خطباء المنبر الحسيني المعروفين في مملكة البحرين، يشتهر بالمجالس الكربلائية المؤثرة وإحياء مواسم العزاء في توبلي وبني جمرة والمآتم المركزية.",
    "fullBio": "يُعد الخطيب السيد هادي السيد علوي التوبلاني من أعلام المنبر الحسيني البحريني المعاصر، وقد شارك في إحياء ليالي عاشوراء ووفيات الأئمة المعصومين في مختلف قرى البحرين بأسلوب يجمع بين السرد التاريخي والمقتل الشجي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%87%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D8%B9%D9%84%D9%88%D9%8A%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D9%84%D8%A7%D9%86%D9%8A%20%D9%85%D8%AC%D9%84%D8%B3%20%D8%AD%D8%B3%D9%8A%D9%86%D9%8A",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "أرشيف المجالس الحسينية بالبحرين",
    "audioCountLabel": "+190 مجلساً صوتياً",
    "videoCountLabel": "+140 مجلساً مرئياً",
    "books": [
      {
        "title": "موسوعة المجالس والسيرة الحسينية (نصوص ومحاضرات منبرية)",
        "category": "المنبر الحسيني",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      },
      {
        "title": "قراءات في سيرة أهل البيت عليهم السلام",
        "category": "السيرة والعقائد",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%87%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D8%B9%D9%84%D9%88%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D8%A7%D9%84%D8%AE%D8%B7%D9%8A%D8%A8%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%D9%8A"
      }
    ],
    "audioLectures": [
      {
        "id": "hadialawi-a1",
        "title": "المجلس الحسيني في ذكرى الإمام علي الهادي (ع) — مأتم الفاطمية بني جمرة",
        "series": "مجالس الوفيات والأيام الفاطمية",
        "type": "audio",
        "duration": "1:04:57",
        "durationSec": 3897,
        "topic": "السيرة والمناقب",
        "era": "بني جمرة — البحرين",
        "summary": "مجلس حسيني متكامل يستعرض الدور العلمي والعقائدي للإمام علي الهادي عليه السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مواجهة الغلو والانحراف الفكري في سامراء"
          },
          {
            "time": "38:00",
            "label": "المصيبة الختامية والنعي البحراني"
          }
        ],
        "youtubeId": "RW_U9vfZMmY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=RW_U9vfZMmY",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=RW_U9vfZMmY",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      },
      {
        "id": "hadialawi-a2",
        "title": "مجلس حسيني في سيرة السيدة أم البنين (ع) والوفاء في كربلاء",
        "series": "مجالس المآتم البحرينية",
        "type": "audio",
        "duration": "39:54",
        "durationSec": 2394,
        "topic": "السيرة الحسينية",
        "era": "البحرين",
        "summary": "قراءة في مواقف السيدة أم البنين وتربيتها لأبي الفضل العباس وإخوته في كربلاء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مقام الإخلاص والولاية في بيت أمير المؤمنين"
          }
        ],
        "youtubeId": "ttYdzFzI798",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ttYdzFzI798",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=ttYdzFzI798",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "hadialawi-v1",
        "title": "المجلس الحسيني للخطيب السيد هادي التوبلاني — حسينية آل عبد الحي",
        "series": "تغطيات المجالس الحسينية",
        "type": "video",
        "duration": "31:16",
        "durationSec": 1876,
        "topic": "الوعظ والمنبر",
        "era": "البحرين",
        "summary": "محاضرة منبرية تتناول القيم الأخلاقية لنهضة الإمام الحسين وأثرها في إصلاح النفوس.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "رسالة الإصلاح في المسير الحسيني"
          }
        ],
        "youtubeId": "Z46mCT-7znU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Z46mCT-7znU",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "hadialawi-v2",
        "title": "واعية الإمام الحسين (ع) — مقطع شجي بصوت السيد هادي التوبلاني",
        "series": "مختارات المنبر",
        "type": "video",
        "duration": "02:34",
        "durationSec": 154,
        "topic": "الرثاء والنعي",
        "era": "توبلي — البحرين",
        "summary": "أداء منبري تراثي بالطور البحراني الأصيل حول واقعة الطف.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الطور الحسيني التوبلاني"
          }
        ],
        "youtubeId": "GC6jtj7HCeA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=GC6jtj7HCeA",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%87%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D8%B9%D9%84%D9%88%D9%8A%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D9%84%D8%A7%D9%86%D9%8A"
  },
  {
    "id": "baqer-alalawi",
    "name": "السيد محمد باقر العلوي",
    "honorific": "الخطيب والرادود الحسيني (رحمه الله)",
    "city": "المنامة · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "1988 – 2017م",
    "photo": "/images/scholars/baqer-alalawi.jpg",
    "websiteLabel": "imamhussain.org",
    "websiteUrl": "https://imamhussain.org",
    "instagramLabel": "صفحات الإحياء الحسيني (توفي 2017م)",
    "instagramUrl": null,
    "shortBio": "أحد أبرز أصوات النعي والمجالس الحسينية الشبابية في البحرين والخليج، ترك إرثاً حزيناً ومؤثراً في رثاء أهل البيت عليهم السلام.",
    "fullBio": "عُرف الفقيد السيد محمد باقر العلوي بصوته الخاشع وأدائه الفريد في المجالس الحسينية والنعي البحراني، وشارك في إحياء المواسم الكربلائية والفاطمية في البحرين والخليج حتى وفاته إثر حادث أليم عام 2017م.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D8%B9%D9%84%D9%88%D9%8A%20%D9%85%D8%AC%D9%84%D8%B3%20%D9%86%D8%B9%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://imamhussain.org",
    "officialArchiveName": "أرشيف المجالس والمنبر الحسيني",
    "audioCountLabel": "+160 مجلساً ونعياً",
    "videoCountLabel": "+120 تسجيلاً مرئياً",
    "books": [
      {
        "title": "ديوان المراثي الحسينية والشعر الولائي",
        "category": "الأدب الحسيني",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "baqeralawi-a1",
        "title": "يا جسام عفت أمك غريبة — مجلس ورثاء للسيد محمد باقر العلوي",
        "series": "الأرشيف الحسيني الخالد",
        "type": "audio",
        "duration": "23:15",
        "durationSec": 1395,
        "topic": "مصرع القاسم وكربلاء",
        "era": "البحرين",
        "summary": "قراءة منبرية مؤثرة في مصيبة شباب الطف وبسالة القاسم بن الحسن عليهما السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستئذان والشجاعة في أرض الطف"
          }
        ],
        "youtubeId": "xSSJiaNpibA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=xSSJiaNpibA",
        "archiveUrl": "https://imamhussain.org",
        "sourceUrl": "https://www.youtube.com/watch?v=xSSJiaNpibA",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      },
      {
        "id": "baqeralawi-a2",
        "title": "نعي ومجلس الليالي الفاطمية — السيد محمد باقر العلوي",
        "series": "مجالس الزهراء (ع)",
        "type": "audio",
        "duration": "12:02",
        "durationSec": 722,
        "topic": "السيرة الفاطمية",
        "era": "البحرين",
        "summary": "أداء رثائي حزين يستحضر مظلومية الصديقة الطاهرة فاطمة الزهراء عليها السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "رثاء الصديقة الكبرى بأسلوب المآتم البحرينية"
          }
        ],
        "youtubeId": "NC18YknvK24",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=NC18YknvK24",
        "archiveUrl": "https://imamhussain.org",
        "sourceUrl": "https://www.youtube.com/watch?v=NC18YknvK24",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "baqeralawi-v1",
        "title": "رثاء لأمي بيش أوافيها — السيد محمد باقر العلوي",
        "series": "مختارات العزاء الحسيني",
        "type": "video",
        "duration": "04:46",
        "durationSec": 286,
        "topic": "البر والوفاء",
        "era": "البحرين",
        "summary": "قصيدة ومجلس وجداني يجمع بين الوفاء للأم والارتباط الوجداني بكربلاء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "معاني الوفاء والبر بالوالدين"
          }
        ],
        "youtubeId": "KNX3OFegGG4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=KNX3OFegGG4",
        "archiveUrl": "https://imamhussain.org"
      },
      {
        "id": "baqeralawi-v2",
        "title": "نعي أبي الفضل العباس (ع) — بصوت السيد محمد باقر العلوي",
        "series": "ليالي المحرم",
        "type": "video",
        "duration": "01:48",
        "durationSec": 108,
        "topic": "أبو الفضل العباس",
        "era": "البحرين",
        "summary": "نعي حسيني مؤثر في إيثار قمر بني هاشم عليه السلام على نهر الفرات.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "ذكرى السابع من المحرم"
          }
        ],
        "youtubeId": "wTC5mjgWJB8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=wTC5mjgWJB8",
        "archiveUrl": "https://imamhussain.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D8%B9%D9%84%D9%88%D9%8A"
  },
  {
    "id": "jawad-alwadaei",
    "name": "آية الله السيد جواد الوداعي",
    "honorific": "الأب الروحي ومؤسس حوزة الإمام الباقر (رحمه الله)",
    "city": "باربار · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "1923 – 2016م",
    "photo": "/images/scholars/jawad-alwadaei.jpg",
    "websiteLabel": "ar.wikishia.net",
    "websiteUrl": "https://ar.wikishia.net",
    "instagramLabel": "أرشيف سيرة الفقيه الوداعي (توفي 2016م)",
    "instagramUrl": null,
    "shortBio": "فقيه وعالم رباني جليل، تتلمذ عشرين عاماً في النجف الأشرف وأسس حوزة الإمام الباقر بباربار، ويُعد الأب الروحي للحوزة الدينية المعاصرة في البحرين.",
    "fullBio": "وُلد في رأس الرمان بالمنامة عام 1923م، ودرس في النجف الأشرف على أيدي السيد محسن الحكيم والسيد الخوئي والسيد محمد باقر الصدر، واشتهر بتدريس الفقه الاستدلالي والزهد والتواضع حتى رحيله عام 2016م.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A2%D9%8A%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AC%D9%88%D8%A7%D8%AF%20%D8%A7%D9%84%D9%88%D8%AF%D8%A7%D8%B9%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://ar.wikishia.net",
    "officialArchiveName": "موسوعة ويكي شيعة — سيرة العلماء",
    "audioCountLabel": "+95 درساً وكلمة",
    "videoCountLabel": "+60 وثائقياً وتأبيناً",
    "books": [
      {
        "title": "تحقيق كتاب سداد العباد للشيخ حسين آل عصفور (مشاركة)",
        "category": "التراث البحراني",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "مقررات وتقريرات الحوزة العلمية في البحرين",
        "category": "الفقه والأصول",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AC%D9%88%D8%A7%D8%AF%20%D8%A7%D9%84%D9%88%D8%AF%D8%A7%D8%B9%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%83%D8%AA%D8%A8%20%D9%88%D8%AA%D8%B1%D8%A7%D8%AB"
      }
    ],
    "audioLectures": [
      {
        "id": "jawadwadaei-a1",
        "title": "سيرة حياة آية الله السيد جواد الوداعي وتاريخ حوزة باربار — بودكاست إبحار",
        "series": "تراجم علماء البحرين",
        "type": "audio",
        "duration": "1:58:44",
        "durationSec": 7124,
        "topic": "السيرة العلمائية",
        "era": "البحرين",
        "summary": "قراءة تاريخية موثقة لمسيرة العلامة الوداعي في النجف الأشرف وتأسيسه للتعليم الحوزوي في البحرين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "النشأة في رأس الرمان والهجرة إلى النجف"
          },
          {
            "time": "55:00",
            "label": "تأسيس حوزة الإمام الباقر (ع) في باربار"
          }
        ],
        "youtubeId": "IBvY4CjXUHU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=IBvY4CjXUHU",
        "archiveUrl": "https://ar.wikishia.net",
        "sourceUrl": "https://www.youtube.com/watch?v=IBvY4CjXUHU",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      },
      {
        "id": "jawadwadaei-a2",
        "title": "أربعينية العلامة السيد جواد الوداعي — قراءة في شخصيته الزهدية والعلمية",
        "series": "مأتم الهملة الثقافي",
        "type": "audio",
        "duration": "24:04",
        "durationSec": 1444,
        "topic": "التربية والأخلاق",
        "era": "الهملة — البحرين",
        "summary": "استعراض لمنهج السيد الوداعي في الورع والتدريس الحوزوي والالتحام بقضايا الناس.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "التواضع العلمي والزعامة الروحية"
          }
        ],
        "youtubeId": "foFkQj1xhac",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=foFkQj1xhac",
        "archiveUrl": "https://ar.wikishia.net",
        "sourceUrl": "https://www.youtube.com/watch?v=foFkQj1xhac",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "jawadwadaei-v1",
        "title": "فيلم وثائقي: البحرين تودع العلامة الفقيه السيد جواد الوداعي",
        "series": "وثائقيات أعلام البحرين",
        "type": "video",
        "duration": "06:23",
        "durationSec": 383,
        "topic": "السيرة والتاريخ",
        "era": "البحرين",
        "summary": "تغطية مرئية لمسيرة العلامة الوداعي ومشاهد التشييع الحاشد في العاصمة المنامة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "شهادات العلماء والمجتمع في حق الفقيد"
          }
        ],
        "youtubeId": "evr9L0ZaEXw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=evr9L0ZaEXw",
        "archiveUrl": "https://ar.wikishia.net"
      },
      {
        "id": "jawadwadaei-v2",
        "title": "كلمة أسرة العلامة السيد جواد الوداعي حول إرثه العلمي",
        "series": "المجلس التأبيني",
        "type": "video",
        "duration": "03:03",
        "durationSec": 183,
        "topic": "الإرث الحوزوي",
        "era": "البحرين",
        "summary": "ذكريات الأسرة والطلبة مع مدرسة السيد الوداعي في باربار.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "وصايا الفقيد لطلبة العلوم الدينية"
          }
        ],
        "youtubeId": "s5Q8fRRelvY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=s5Q8fRRelvY",
        "archiveUrl": "https://ar.wikishia.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%AC%D9%88%D8%A7%D8%AF%20%D8%A7%D9%84%D9%88%D8%AF%D8%A7%D8%B9%D9%8A"
  },
  {
    "id": "alawi-alghuraifi",
    "name": "العلامة السيد علوي الغريفي",
    "honorific": "عالم دين ومرشد اجتماعي (رحمه الله)",
    "city": "النعيم · البحرين",
    "region": "البحرين",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "1937 – 2010م",
    "photo": "/images/scholars/alawi-alghuraifi.jpg",
    "websiteLabel": "ar.wikipedia.org",
    "websiteUrl": "https://ar.wikipedia.org",
    "instagramLabel": "أرشيف العلامة السيد علوي الغريفي (توفي 2010م)",
    "instagramUrl": null,
    "shortBio": "عالم دين بحريني جليل ووالد العلامة السيد عبد الله الغريفي، اشتهر بالإرشاد الروحي والتقوى والحضور التربوي الواسع في أحياء المنامة والنعيم.",
    "fullBio": "ينتمي العلامة السيد علوي الغريفي إلى الأسرة الغريفية الموسوية العريقة، وتفرغ للتبليغ والإصلاح الاجتماعي وإمامة الجماعة والتربية الأخلاقية في البحرين حتى وفاته عام 2010م.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D9%84%D9%88%D9%8A%20%D8%A7%D9%84%D8%BA%D8%B1%D9%8A%D9%81%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://ar.wikipedia.org",
    "officialArchiveName": "الأرشيف التوثيقي لعلماء البحرين",
    "audioCountLabel": "+75 كلمة وموعظة",
    "videoCountLabel": "+45 تسجيلاً وثائقياً",
    "books": [
      {
        "title": "مواعظ منبر النعيم والإرشاد الاجتماعي",
        "category": "الأخلاق والسلوك",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "alawigh-a1",
        "title": "كنتم وما زلتم — كلمة السيد علوي الغريفي",
        "series": "الخطاب الاجتماعي والأخلاقي",
        "type": "audio",
        "duration": "53:56",
        "durationSec": 3236,
        "topic": "الإصلاح والوعي",
        "era": "البحرين",
        "summary": "محاضرة توجيهية مطوّلة حول مسؤولية المؤمن تجاه دينه وأهله ومجتمعه.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "ثبات القيم الأخلاقية في المجتمع"
          }
        ],
        "youtubeId": "8XPV6Tmv7aE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=8XPV6Tmv7aE",
        "archiveUrl": "https://ar.wikipedia.org",
        "sourceUrl": "https://www.youtube.com/watch?v=8XPV6Tmv7aE",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "alawigh-v1",
        "title": "خطاب العلامة السيد علوي الغريفي التاريخي (2001م)",
        "series": "الذاكرة البحرينية",
        "type": "video",
        "duration": "17:11",
        "durationSec": 1031,
        "topic": "الشأن العام والوحدة",
        "era": "البحرين",
        "summary": "كلمة موثقة تعبّر عن هموم الناس والتأكيد على العدالة والوحدة الوطنية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مطالب الإصلاح والوئام الاجتماعي"
          }
        ],
        "youtubeId": "hoHPsPiFmRg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=hoHPsPiFmRg",
        "archiveUrl": "https://ar.wikipedia.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B9%D9%84%D9%88%D9%8A%20%D8%A7%D9%84%D8%BA%D8%B1%D9%8A%D9%81%D9%8A"
  },
  {
    "id": "majid-almashaal",
    "name": "العلامة السيد مجيد المشعل",
    "honorific": "رئيس المجلس الإسلامي العلمائي في البحرين",
    "city": "جدحفص · البحرين",
    "region": "البحرين",
    "specialty": "العقائد والفكر",
    "eraLabel": "1963م – معاصر",
    "photo": "/images/scholars/majid-almashaal.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "يُنشر عبر منصات العلماء (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "عالم دين بحريني من مواليد جدحفص، أمضى ثمانية عشر عاماً في حوزة قم المقدسة وتولى رئاسة المجلس الإسلامي العلمائي خلفاً لآية الله الشيخ عيسى قاسم.",
    "fullBio": "وُلد في جدحفص عام 1963م، وتدرج في الدراسات الحوزوية العليا في قم المقدسة، قبل أن يعود إلى البحرين عام 1999م ليتصدر التدريس والتوجيه الديني ورئاسة الهيئة المركزية للمجلس الإسلامي العلمائي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AC%D9%8A%D8%AF%20%D8%A7%D9%84%D9%85%D8%B4%D8%B9%D9%84%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي للخطب والدروس",
    "audioCountLabel": "+130 كلمة ومحاضرة",
    "videoCountLabel": "+85 تسجيلاً مرئياً",
    "books": [
      {
        "title": "التدبر بين النظرية والتطبيق (دراسات قرآنية)",
        "category": "التفسير والتدبر",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "الحرية بين الإسلام والعلمانية",
        "category": "الفكر الإسلامي",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AC%D9%8A%D8%AF%20%D8%A7%D9%84%D9%85%D8%B4%D8%B9%D9%84%20%D8%A7%D9%84%D8%AD%D8%B1%D9%8A%D8%A9%20%D8%A8%D9%8A%D9%86%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D9%88%D8%A7%D9%84%D8%B9%D9%84%D9%85%D8%A7%D9%86%D9%8A%D8%A9"
      }
    ],
    "audioLectures": [
      {
        "id": "mashaal-a1",
        "title": "بناء الذات وتربية النفس — كلمة في مسجد الإمام الحسن (ع)",
        "series": "دروس المسجد والأخلاق",
        "type": "audio",
        "duration": "07:32",
        "durationSec": 452,
        "topic": "تزكية النفس",
        "era": "البحرين",
        "summary": "توجيهات عملية في محاسبة النفس وبناء الشخصية الرسالية الملتزمة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "معيار الاستقامة في العمل اليومي"
          }
        ],
        "youtubeId": "x4XSLGERpUI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=x4XSLGERpUI",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=x4XSLGERpUI",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "mashaal-v1",
        "title": "كلمة العلامة السيد مجيد المشعل في التوجيه الديني والمجتمعي",
        "series": "مسجد الإمام الحسن (ع)",
        "type": "video",
        "duration": "09:17",
        "durationSec": 557,
        "topic": "المجتمع والوعي",
        "era": "البحرين",
        "summary": "قراءة في أهمية التكافل الاجتماعي والحفاظ على الهوية الإيمانية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مسؤولية العلماء والشباب في المجتمع"
          }
        ],
        "youtubeId": "5gGM5hEWSms",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=5gGM5hEWSms",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AC%D9%8A%D8%AF%20%D8%A7%D9%84%D9%85%D8%B4%D8%B9%D9%84"
  },
  {
    "id": "fadhel-alzaki",
    "name": "الشيخ فاضل الزاكي",
    "honorific": "أستاذ حوزوي وباحث ومحقق في التراث البحراني",
    "city": "أبو صيبع · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "1974م – معاصر",
    "photo": "/images/scholars/fadhel-alzaki.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "AlzakiMedia Bahrain",
    "instagramUrl": null,
    "shortBio": "فقيه وباحث ومحقق بحريني درس البحث الخارج لدى كبار مراجع قم المقدسة، ودرّس علم الرجال والمتون الحوزوية وحقّق فهرست علماء البحرين.",
    "fullBio": "وُلد الشيخ فاضل الزاكي في قرية أبو صيبع عام 1974م، وحضر دروس البحث الخارج في قم لدى الشيخ الوحيد الخراساني والسيد الشبيري الزنجاني. ترأس اللجنة الشرعية في المجلس الإسلامي العلمائي، وأغنى المكتبة بتحقيقات تراثية منها «فهرست علماء البحرين» وكتاب «واقعة الحرة».",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%81%D8%A7%D8%B6%D9%84%20%D8%A7%D9%84%D8%B2%D8%A7%D9%83%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي والأرشيف العلمي",
    "audioCountLabel": "+240 درساً ومحاضرة",
    "videoCountLabel": "+170 محاضرة مرئية",
    "books": [
      {
        "title": "واقعة الحرة: دراسة تاريخية تحليلية",
        "category": "التاريخ الإسلامي",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "العالم الرباني الشيخ ميثم البحراني",
        "category": "التراجم والفكر",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "تحقيق فهرست علماء البحرين للشيخ سليمان الماحوزي",
        "category": "التحقيق والتراث",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "fadhel-alzaki-sv-1",
        "title": "القواعد الرجالية - 4",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "52:30",
        "durationSec": 3150,
        "topic": "الفقه الاجتماعي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فاضل الزاكي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "17:30",
            "label": "محور البحث: القواعد الرجالية - 4"
          },
          {
            "time": "35:00",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zNBNM0xkcbA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zNBNM0xkcbA",
        "archiveUrl": "https://shiavoice.com/play-B3pgI",
        "audioStreamUrl": "https://shiavoice.com/stream-B3pgI",
        "sourceUrl": "https://shiavoice.com/play-B3pgI",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "fadhel-alzaki-sv-2",
        "title": "القواعد الرجالية - 10",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "51:44",
        "durationSec": 3104,
        "topic": "الفكر القرآني",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فاضل الزاكي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "17:14",
            "label": "محور البحث: القواعد الرجالية - 10"
          },
          {
            "time": "34:29",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Idukrl2LpaM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Idukrl2LpaM",
        "archiveUrl": "https://shiavoice.com/play-A0M9H",
        "audioStreamUrl": "https://shiavoice.com/stream-A0M9H",
        "sourceUrl": "https://shiavoice.com/play-A0M9H",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "fadhel-alzaki-sv-3",
        "title": "القواعد الرجالية - 22",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "48:05",
        "durationSec": 2885,
        "topic": "الفقه الاجتماعي",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ فاضل الزاكي مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "16:01",
            "label": "محور البحث: القواعد الرجالية - 22"
          },
          {
            "time": "32:03",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "zNBNM0xkcbA",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zNBNM0xkcbA",
        "archiveUrl": "https://shiavoice.com/play-U1Len",
        "audioStreamUrl": "https://shiavoice.com/stream-U1Len",
        "sourceUrl": "https://shiavoice.com/play-U1Len",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "zaki-v1",
        "title": "كيف نصبح رجبيين؟ — محاضرة الشيخ فاضل الزاكي",
        "series": "مواسم العبادة",
        "type": "video",
        "duration": "14:37",
        "durationSec": 877,
        "topic": "السلوك والعبادة",
        "era": "البحرين",
        "summary": "برنامج روحي عملي لاستثمار شهر رجب الأصب في التوبة وبناء الصلة بالله.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "خصائص شهر رجب ومناهج التزكية"
          }
        ],
        "youtubeId": "YG5wAvhq-6w",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=YG5wAvhq-6w",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "zaki-v2",
        "title": "الضوابط الشرعية وصون الكرامة الإنسانية",
        "series": "أرشيف المحاضرات الفكرية",
        "type": "video",
        "duration": "12:26",
        "durationSec": 746,
        "topic": "الفكر الشرعي",
        "era": "البحرين",
        "summary": "تأصيل شرعي لمفهوم صون الحرمات والكرامة الإنسانية في الإسلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الميزان الشرعي لحفظ الحقوق"
          }
        ],
        "youtubeId": "GuGwV0t1bFc",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=GuGwV0t1bFc",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/@fadil-alzaky"
  },
  {
    "id": "hani-albanna",
    "name": "الشيخ هاني البناء",
    "honorific": "عالم دين وخطيب ومحاضر بحريني",
    "city": "جدحفص · البحرين",
    "region": "البحرين",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/hani-albanna.jpg",
    "websiteLabel": "haniislambh.com",
    "websiteUrl": "https://www.haniislambh.com",
    "instagramLabel": "@haniislambh",
    "instagramUrl": "https://www.instagram.com/haniislambh",
    "shortBio": "عالم دين وخطيب بحريني بارز يُعنى بأحاديث الجمعة والدروس الأخلاقية والاجتماعية والفقهية بأسلوب معاصر قريب من الشباب والأسرة.",
    "fullBio": "ينشط سماحة الشيخ هاني البناء في الإرشاد الديني والخطابة بمساجد البحرين، ويدير منصة إلكترونية رسمية تضم أرشيف «حديث الجمعة» والمحاضرات التربوية وقضايا الأسرة والمجتمع.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%87%D8%A7%D9%86%D9%8A%20%D8%A7%D9%84%D8%A8%D9%86%D8%A7%D8%A1%20%D8%AD%D8%AF%D9%8A%D8%AB%20%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://www.haniislambh.com",
    "officialArchiveName": "الموقع الرسمي للشيخ هاني البناء",
    "audioCountLabel": "+310 حديثاً ومحاضرة",
    "videoCountLabel": "+260 محاضرة مرئية",
    "books": [
      {
        "title": "منتقى مسائل الحج والعمرة",
        "category": "الفقه والعبادات",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D9%85%D9%86%D8%AA%D9%82%D9%89%20%D9%85%D8%B3%D8%A7%D8%A6%D9%84%20%D8%A7%D9%84%D8%AD%D8%AC%20%D9%88%D8%A7%D9%84%D8%B9%D9%85%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%87%D8%A7%D9%86%D9%8A%20%D8%A7%D9%84%D8%A8%D9%86%D8%A7%D8%A1"
      },
      {
        "title": "بحوث ودروس الجمعة في البناء الاجتماعي والعقيدة",
        "category": "التربية والمجتمع",
        "platformName": "موقع الشيخ هاني البناء",
        "platformUrl": "https://www.haniislambh.com"
      }
    ],
    "audioLectures": [
      {
        "id": "hani-albanna-sv-1",
        "title": "هل للغيبة استثناء",
        "series": "آفات اللسان",
        "type": "audio",
        "duration": "29:24",
        "durationSec": 1764,
        "topic": "العقيدة والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ هاني البناء مأخوذة مباشرة من مكتبة موقع صوت الشيعة (آفات اللسان).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "09:48",
            "label": "محور البحث: هل للغيبة استثناء"
          },
          {
            "time": "19:36",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "TBSxLlwaY9g",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=TBSxLlwaY9g",
        "archiveUrl": "https://shiavoice.com/play-ldKqI",
        "audioStreamUrl": "https://shiavoice.com/stream-ldKqI",
        "sourceUrl": "https://shiavoice.com/play-ldKqI",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hani-albanna-sv-2",
        "title": "آفات اللسان - 1",
        "series": "آفات اللسان",
        "type": "audio",
        "duration": "28:04",
        "durationSec": 1684,
        "topic": "العدالة الاجتماعية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ هاني البناء مأخوذة مباشرة من مكتبة موقع صوت الشيعة (آفات اللسان).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "09:21",
            "label": "محور البحث: آفات اللسان - 1"
          },
          {
            "time": "18:42",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "96b787_PsQY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=96b787_PsQY",
        "archiveUrl": "https://shiavoice.com/play-ldH6t",
        "audioStreamUrl": "https://shiavoice.com/stream-ldH6t",
        "sourceUrl": "https://shiavoice.com/play-ldH6t",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "hani-albanna-sv-3",
        "title": "القذف",
        "series": "آفات اللسان",
        "type": "audio",
        "duration": "27:23",
        "durationSec": 1643,
        "topic": "العقيدة والسلوك",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ هاني البناء مأخوذة مباشرة من مكتبة موقع صوت الشيعة (آفات اللسان).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "09:07",
            "label": "محور البحث: القذف"
          },
          {
            "time": "18:15",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "TBSxLlwaY9g",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=TBSxLlwaY9g",
        "archiveUrl": "https://shiavoice.com/play-ldLb7",
        "audioStreamUrl": "https://shiavoice.com/stream-ldLb7",
        "sourceUrl": "https://shiavoice.com/play-ldLb7",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "banna-v1",
        "title": "الدين هل نعيشه أم نمارسه؟ — الشيخ هاني البناء",
        "series": "محاضرات الفكر والتربية",
        "type": "video",
        "duration": "33:04",
        "durationSec": 1984,
        "topic": "الوعي الديني",
        "era": "البحرين",
        "summary": "نقد ظاهرة التدين الشكلي والدعوة إلى تجسيد القيم الإيمانية في المعاملات والأخلاق.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الفرق بين الممارسة الشكلية وروح التدين"
          }
        ],
        "youtubeId": "_2_cLgfaPV8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=_2_cLgfaPV8",
        "archiveUrl": "https://www.haniislambh.com"
      },
      {
        "id": "banna-v2",
        "title": "حديث الجمعة التربوي — جامع القدم، البحرين",
        "series": "الأرشيف الأسبوعي",
        "type": "video",
        "duration": "25:38",
        "durationSec": 1538,
        "topic": "التربية والأخلاق",
        "era": "القدم — البحرين",
        "summary": "محاضرة أسبوعية في إصلاح النفس وتعزيز الروابط الأسرية والاجتماعية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أدب الخلاف والتراحم بين المؤمنين"
          }
        ],
        "youtubeId": "Kco5-tIjag0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Kco5-tIjag0",
        "archiveUrl": "https://www.haniislambh.com"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-9849"
  },
  {
    "id": "bashar-alaali",
    "name": "الشيخ بشار العالي",
    "honorific": "خطيب حسيني وباحث ومؤرخ بحريني",
    "city": "عالي · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/bashar-alaali.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "تغطيات المآتم والحسينيات (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "خطيب حسيني وباحث وشاعر بحريني متميز بتوثيق تاريخ المآتم ومواكب العزاء والشعائر الحسينية في البحرين والخليج بأسلوب علمي أدبي.",
    "fullBio": "يجمع سماحة الشيخ بشار العالي بين الخطابة المنبرية والبحث التاريخي الدقيق في تراث المآتم البحرينية وتطور المواكب الحسينية، إلى جانب المحاضرات العقائدية والفكرية في مآتم المنامة والمحافظات.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A8%D8%B4%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي والأرشيف الحسيني",
    "audioCountLabel": "+175 محاضرة وبحثاً",
    "videoCountLabel": "+130 محاضرة مرئية",
    "books": [
      {
        "title": "تاريخ المواكب والمآتم الحسينية في البحرين (دراسات)",
        "category": "التاريخ والتراث",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "alaali-a1",
        "title": "تاريخ موكب العزاء في البحرين — دراسة موثقة (الجزء الأول)",
        "series": "سلسلة التوثيق الحسيني",
        "type": "audio",
        "duration": "1:11:31",
        "durationSec": 4291,
        "topic": "التراث البحراني",
        "era": "البحرين",
        "summary": "قراءة تاريخية معمقة لنشأة المآتم والمواكب الحسينية في البحرين وأعلامها الأوائل.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "البواكير الأولى للمجالس في المنامة والقرى"
          },
          {
            "time": "35:00",
            "label": "الشخصيات والخطباء المؤسسون للمنبر البحراني"
          }
        ],
        "youtubeId": "vfSWevAlyZo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=vfSWevAlyZo",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=vfSWevAlyZo",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      },
      {
        "id": "alaali-a2",
        "title": "تاريخ موكب العزاء في البحرين — الجزء الثاني",
        "series": "سلسلة التوثيق الحسيني",
        "type": "audio",
        "duration": "1:16:31",
        "durationSec": 4591,
        "topic": "التراث البحراني",
        "era": "البحرين",
        "summary": "استكمال توثيق التطور الأدبي والشعائري لمجالس العزاء والمآتم في البحرين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تأثير الشعر الحسيني البحراني على المنطقة"
          }
        ],
        "youtubeId": "ByGkEqYQUG4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=ByGkEqYQUG4",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=ByGkEqYQUG4",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "alaali-v1",
        "title": "إحياء مواليد الأئمة في البحرين: التاريخ والأساليب",
        "series": "ندوات التراث الإسلامي",
        "type": "video",
        "duration": "48:56",
        "durationSec": 2936,
        "topic": "التراث الثقافي",
        "era": "البحرين",
        "summary": "محاضرة توثيقية تستعرض تقاليد الاحتفاء بمواليد أهل البيت عليهم السلام في البحرين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الأسلوب البحراني في المديح والاحتفال"
          }
        ],
        "youtubeId": "3AHAWCL0Gow",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=3AHAWCL0Gow",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "alaali-v2",
        "title": "أقدم حسينية في البحرين سماعاً وتوثيقاً",
        "series": "ومضات تاريخية",
        "type": "video",
        "duration": "01:39",
        "durationSec": 99,
        "topic": "التاريخ المحلي",
        "era": "البحرين",
        "summary": "إفادة تاريخية موثقة حول أقدم المآتم والحسينيات المسجلة في تاريخ البحرين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الوثائق التاريخية لأقدم الحسينيات"
          }
        ],
        "youtubeId": "GNRGOEqkSlw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=GNRGOEqkSlw",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A8%D8%B4%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%8A"
  },
  {
    "id": "mohammad-alrayyash",
    "name": "الشيخ محمد الرياش",
    "honorific": "خطيب حسيني ومحاضر ديني بحريني",
    "city": "المنامة · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/mohammad-alrayyash.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "تغطيات المآتم البحرينية (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "من الخطباء الحسينيين البارزين في البحرين، يحيي ليالي محرم والمناسبات الدينية في المآتم الكبرى كـ مأتم النعيم والمرخ وكرانة بأسلوب مؤثر وعميق.",
    "fullBio": "يُعد الشيخ محمد الرياش من أبرز خطباء المنبر الحسيني المعاصرين في البحرين، حيث تمتزج محاضراته بالتأصيل الفقهي والتربوي وبالنعي الكربلائي الأصيل، ويحظى بحضور جماهيري واسع في موسم عاشوراء.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B4%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "أرشيف المآتم والمحاضرات البحرينية",
    "audioCountLabel": "+210 مجالس صوتية",
    "videoCountLabel": "+165 مجلساً مرئياً",
    "books": [
      {
        "title": "دروس ومنبر عاشوراء في مآتم البحرين",
        "category": "المنبر الحسيني",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "rayyash-a1",
        "title": "مجلس ليلة السابع والعشرين من محرم — مأتم النعيم الجنوبي",
        "series": "مواسم عاشوراء في البحرين",
        "type": "audio",
        "duration": "40:35",
        "durationSec": 2435,
        "topic": "السيرة والتربية",
        "era": "النعيم — البحرين",
        "summary": "محاضرة منبرية متكاملة تجمع بين الوعظ الديني وسيرة أهل البيت والنعي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الارتباط الروحي بالإمام الحسين بعد عاشوراء"
          },
          {
            "time": "26:00",
            "label": "المصيبة الختامية"
          }
        ],
        "youtubeId": "tHg6_rGAVtE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tHg6_rGAVtE",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=tHg6_rGAVtE",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      },
      {
        "id": "rayyash-a2",
        "title": "مجلس السيدة أم البنين والوفاء — مأتم المرخ",
        "series": "مجالس المآتم البحرينية",
        "type": "audio",
        "duration": "40:06",
        "durationSec": 2406,
        "topic": "الوعظ والمنبر",
        "era": "المرخ — البحرين",
        "summary": "تأملات إيمانية في الموت والعمل الصالح وسيرة الصالحين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستعداد للآخرة وبقاء الأثر الطيب"
          }
        ],
        "youtubeId": "2V_VCDWUjpI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=2V_VCDWUjpI",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=2V_VCDWUjpI",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "rayyash-v1",
        "title": "لماذا التعقيب بعد الصلاة؟ — الشيخ محمد الرياش",
        "series": "فوائد فقهية وروحية",
        "type": "video",
        "duration": "01:51",
        "durationSec": 111,
        "topic": "أسرار الصلاة",
        "era": "البحرين",
        "summary": "كلمة قصيرة مركّزة حول الحكمة الروحية من التعقيبات والأذكار عقب الفرائض.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أثر التعقيب في استدامة الخشوع"
          }
        ],
        "youtubeId": "R0-SdYqDUXY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=R0-SdYqDUXY",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "rayyash-v2",
        "title": "قبس من الليالي الفاطمية — مأتم السجاد بالبحرين",
        "series": "الأيام الفاطمية",
        "type": "video",
        "duration": "02:57",
        "durationSec": 177,
        "topic": "السيرة الفاطمية",
        "era": "البحرين",
        "summary": "وقفة وجدانية مع خطبة الصديقة الكبرى السيدة فاطمة الزهراء عليها السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مقام الزهراء في الوعي الإسلامي"
          }
        ],
        "youtubeId": "w0ih3nJkuRE",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=w0ih3nJkuRE",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B4"
  },
  {
    "id": "hamza-aldairi",
    "name": "الشيخ حمزة الديري",
    "honorific": "عالم دين وخطيب وإمام جماعة",
    "city": "الدير · البحرين",
    "region": "البحرين",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/hamza-aldairi.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "تغطيات المساجد البحرينية (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "عالم دين وخطيب بحريني معروف من قرية الدير، يشتهر بدروس الدعاء والأخلاق والوعظ القرآني ومواقفه الصلبة في الشأن الديني والاجتماعي.",
    "fullBio": "أحد وجوه العلماء والخطباء في مملكة البحرين، قدّم سلسلة محاضرات في «ثورة الدعاء» وعلوم القرآن والسنة في مساجد الدير والقدم وجبلة حبشي، مع حضور إصلاحي ووطني بارز.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D9%85%D8%B2%D8%A9%20%D8%A7%D9%84%D8%AF%D9%8A%D8%B1%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي لخطب البحرين",
    "audioCountLabel": "+120 محاضرة صوتية",
    "videoCountLabel": "+85 تسجيلاً مرئياً",
    "books": [
      {
        "title": "ثورة الدعاء والبناء الروحي للمؤمن",
        "category": "الأخلاق والدعاء",
        "platformName": "شبكة السراج",
        "platformUrl": "https://www.alseraj.net"
      }
    ],
    "audioLectures": [
      {
        "id": "dairi-a1",
        "title": "الشيطان ووسائله في القرآن والسنة الشريفة — الشيخ حمزة الديري",
        "series": "دروس جامع القدم",
        "type": "audio",
        "duration": "16:22",
        "durationSec": 982,
        "topic": "التزكية والقرآن",
        "era": "القدم — البحرين",
        "summary": "قراءة قرآنية لمداخل الوسوسة الشيطانية وسبل التحصن الإيماني بالذكر والوعي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "خطوات الشيطان في الآيات القرآنية"
          }
        ],
        "youtubeId": "qGFRHDQYIdo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=qGFRHDQYIdo",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=qGFRHDQYIdo",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "dairi-v1",
        "title": "ثورة الدعاء والبناء الإيماني — الشيخ حمزة الديري",
        "series": "لقاءات قرية الدير",
        "type": "video",
        "duration": "10:52",
        "durationSec": 652,
        "topic": "الدعاء والتربية",
        "era": "الدير — البحرين",
        "summary": "شرح لمضامين الأدعية المأثورة عن أهل البيت ودورها في صقل الإرادة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الصلة بالله في مواجهة التحديات"
          }
        ],
        "youtubeId": "4K7tBqBFxdU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=4K7tBqBFxdU",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "dairi-v2",
        "title": "شهادة تاريخية حول مسيرة العلماء في البحرين",
        "series": "التوثيق البحراني",
        "type": "video",
        "duration": "03:01",
        "durationSec": 181,
        "topic": "التاريخ المعاصر",
        "era": "البحرين",
        "summary": "ذكريات وتوثيق لأحداث ومواقف العلماء في البحرين خلال التسعينيات.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مواقف العلماء وثبات الخطاب"
          }
        ],
        "youtubeId": "cXSW4tPOXKo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=cXSW4tPOXKo",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D9%85%D8%B2%D8%A9%20%D8%A7%D9%84%D8%AF%D9%8A%D8%B1%D9%8A"
  },
  {
    "id": "ibrahim-alansari",
    "name": "الشيخ إبراهيم الأنصاري البحراني",
    "honorific": "عالم دين وخطيب ومفكر بحراني",
    "city": "البحرين / قم المقدسة",
    "region": "البحرين",
    "specialty": "العقائد والفكر",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/ibrahim-alansari.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "أرشيف المؤسسة المهدية ومآتم البحرين",
    "instagramUrl": null,
    "shortBio": "عالم دين وخطيب بحريني بارز متخصص في الدراسات المهدوية والفكرية والعرفانية، وتنتشر محاضراته في مآتم البحرين والحوزات العلمية.",
    "fullBio": "جمع الشيخ إبراهيم الأنصاري البحراني بين التحصيل الحوزوي الرصين والخطاب الفكري العميق في قضايا الغيبة والانتظار، والأبعاد الروحانية للدعاء، والتحليل العقائدي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي والندوات الفكرية",
    "audioCountLabel": "+160 محاضرة صوتية",
    "videoCountLabel": "+110 محاضرة مرئية",
    "books": [
      {
        "title": "ثقافة الانتظار ومسؤولية الممهدين",
        "category": "الفكر المهدوي",
        "platformName": "مكتبة مركز الأبحاث العقائدية",
        "platformUrl": "https://www.aqaed.com"
      }
    ],
    "audioLectures": [
      {
        "id": "ibrahim-alansari-sv-1",
        "title": "يوم 5 من شهر رمضان 1441 هـ",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:10:00",
        "durationSec": 4200,
        "topic": "فلسفة الدعاء",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ إبراهيم الأنصاري البحراني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "23:20",
            "label": "محور البحث: يوم 5 من شهر رمضان 1441 هـ"
          },
          {
            "time": "46:40",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "O_r9iFu8XJk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=O_r9iFu8XJk",
        "archiveUrl": "https://shiavoice.com/play-NHitW",
        "audioStreamUrl": "https://shiavoice.com/stream-NHitW",
        "sourceUrl": "https://shiavoice.com/play-NHitW",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ibrahim-alansari-sv-2",
        "title": "يوم 6 من شهر رمضان 1441 هـ",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:09:10",
        "durationSec": 4150,
        "topic": "القضية المهدوية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ إبراهيم الأنصاري البحراني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "23:03",
            "label": "محور البحث: يوم 6 من شهر رمضان 1441 هـ"
          },
          {
            "time": "46:06",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "j9_33C7jI9w",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=j9_33C7jI9w",
        "archiveUrl": "https://shiavoice.com/play-ZJb72",
        "audioStreamUrl": "https://shiavoice.com/stream-ZJb72",
        "sourceUrl": "https://shiavoice.com/play-ZJb72",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "ibrahim-alansari-sv-3",
        "title": "جهاد النفس - الحلقة الثالثة",
        "series": "أرشيف موقع صوت الشيعة",
        "type": "audio",
        "duration": "1:00:36",
        "durationSec": 3636,
        "topic": "فلسفة الدعاء",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ إبراهيم الأنصاري البحراني مأخوذة مباشرة من مكتبة موقع صوت الشيعة (المحاضرات الإسلامية).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "20:12",
            "label": "محور البحث: جهاد النفس - الحلقة الثالثة"
          },
          {
            "time": "40:24",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "O_r9iFu8XJk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=O_r9iFu8XJk",
        "archiveUrl": "https://shiavoice.com/play-h49zp",
        "audioStreamUrl": "https://shiavoice.com/stream-h49zp",
        "sourceUrl": "https://shiavoice.com/play-h49zp",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "ansari-v1",
        "title": "إبليس وخططه الخبيثة — قراءة قرآنية في الصراع الروحي",
        "series": "موسم محرم الحرام",
        "type": "video",
        "duration": "1:05:19",
        "durationSec": 3919,
        "topic": "التفسير والأخلاق",
        "era": "المؤسسة المهدية",
        "summary": "محاضرة تحليلية تستعرض أساليب التضليل النفسي والاجتماعي في المنظور القرآني.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مكائد إبليس ومناعة الإنسان المؤمن"
          }
        ],
        "youtubeId": "X-l37wXE8_0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=X-l37wXE8_0",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "ansari-v2",
        "title": "لقاء الجمعة الفكري مع الشيخ إبراهيم الأنصاري",
        "series": "الحوارات الثقافية",
        "type": "video",
        "duration": "09:13",
        "durationSec": 553,
        "topic": "الفكر الإسلامي",
        "era": "البحرين",
        "summary": "حوار فكري يتناول تجربة الصحوة الإسلامية والوعي الرسالي المعاصر.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أولويات المشروع الثقافي الإسلامي"
          }
        ],
        "youtubeId": "cozbAnIaCQ4",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=cozbAnIaCQ4",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-233"
  },
  {
    "id": "baqer-alhawaj",
    "name": "الشيخ باقر الحواج",
    "honorific": "عالم دين وخطيب وباحث تربوي بحريني",
    "city": "المنامة · البحرين",
    "region": "البحرين",
    "specialty": "التفسير والقرآن",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/baqer-alhawaj.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "جمعية التوعية ومآتم البحرين",
    "instagramUrl": null,
    "shortBio": "عالم دين وخطيب بحريني بارز ورئيس سابق لجمعية التوعية الإسلامية، يشتهر بسلاسله الرمضانية وقصص الأنبياء والأئمة وأسرار الحج.",
    "fullBio": "يمتلك الشيخ باقر الحواج حضوراً تعليمياً وتربوياً ممتداً عبر المجالس الرمضانية ومؤسسات التوعية الدينية في البحرين، مع تركيز على السيرة القرآنية وتوجيه الناشئة والشباب.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A8%D8%A7%D9%82%D8%B1%20%D8%A7%D9%84%D8%AD%D9%88%D8%A7%D8%AC%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي والأرشيف التوعوي",
    "audioCountLabel": "+185 درساً ومحاضرة",
    "videoCountLabel": "+140 حلقة مرئية",
    "books": [
      {
        "title": "شباب الأئمة وقصص الأنبياء في القرآن",
        "category": "التفسير والسيرة",
        "platformName": "شبكة السراج",
        "platformUrl": "https://www.alseraj.net"
      }
    ],
    "audioLectures": [
      {
        "id": "baqer-alhawaj-sv-1",
        "title": "زواج الامام علي (ع) 2",
        "series": "شهر رمضان الكريم 1430 هـ",
        "type": "audio",
        "duration": "22:44",
        "durationSec": 1364,
        "topic": "التربية القرآنية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ باقر الحواج مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر رمضان الكريم 1430 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:34",
            "label": "محور البحث: زواج الامام علي (ع) 2"
          },
          {
            "time": "15:09",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "UjVc7EIX6uk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=UjVc7EIX6uk",
        "archiveUrl": "https://shiavoice.com/play-2sppt",
        "audioStreamUrl": "https://shiavoice.com/stream-2sppt",
        "sourceUrl": "https://shiavoice.com/play-2sppt",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alhawaj-sv-2",
        "title": "رسول الله يدعو لعلي",
        "series": "شهر رمضان الكريم 1430 هـ",
        "type": "audio",
        "duration": "22:08",
        "durationSec": 1328,
        "topic": "القصص القرآني",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ باقر الحواج مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر رمضان الكريم 1430 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:22",
            "label": "محور البحث: رسول الله يدعو لعلي"
          },
          {
            "time": "14:45",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "Zh34SOZkpTU",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Zh34SOZkpTU",
        "archiveUrl": "https://shiavoice.com/play-fyq38",
        "audioStreamUrl": "https://shiavoice.com/stream-fyq38",
        "sourceUrl": "https://shiavoice.com/play-fyq38",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "baqer-alhawaj-sv-3",
        "title": "علي في خيبر",
        "series": "شهر رمضان الكريم 1430 هـ",
        "type": "audio",
        "duration": "21:59",
        "durationSec": 1319,
        "topic": "التربية القرآنية",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ باقر الحواج مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر رمضان الكريم 1430 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "07:19",
            "label": "محور البحث: علي في خيبر"
          },
          {
            "time": "14:39",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "UjVc7EIX6uk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=UjVc7EIX6uk",
        "archiveUrl": "https://shiavoice.com/play-fa487",
        "audioStreamUrl": "https://shiavoice.com/stream-fa487",
        "sourceUrl": "https://shiavoice.com/play-fa487",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "hawaj-v1",
        "title": "ظروف ما قبل ولادة الإمام الجواد (ع) — سلسلة شباب الأئمة",
        "series": "شباب الأئمة",
        "type": "video",
        "duration": "28:57",
        "durationSec": 1737,
        "topic": "السيرة التاريخية",
        "era": "البحرين",
        "summary": "عرض تاريخي مميز للبيئة السياسية والعقائدية التي سبقت ولادة الإمام الجواد عليه السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "التحديات العقائدية أمام الشيعة في عصر الرضا"
          }
        ],
        "youtubeId": "B8yyAapdBBg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=B8yyAapdBBg",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "hawaj-v2",
        "title": "أسرار الحج (1) — تأملات في المناسك الإلهية",
        "series": "فقه وأسرار الحج",
        "type": "video",
        "duration": "02:05",
        "durationSec": 125,
        "topic": "فقه العبادات",
        "era": "البحرين",
        "summary": "ومضة تربوية حول الأبعاد الروحية لشعائر الحج والإحرام والطواف.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "التجرد والوقوف في ضيافة الرحمن"
          }
        ],
        "youtubeId": "zbfDejH3Gao",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=zbfDejH3Gao",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-4346"
  },
  {
    "id": "makki-alwadaei",
    "name": "الخطيب السيد مكي الوداعي",
    "honorific": "خطيب المنبر الحسيني في البحرين",
    "city": "كرانة · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/makki-alwadaei.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "مآتم كرانة والهملة (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "من خطباء المنبر الحسيني البارزين في البحرين، معروف بإحياء مجالس كرانة والهملة والمآتم المركزية وبمواهبه في الجمع بين الوعظ والمقتل والنعي.",
    "fullBio": "ينتمي السيد مكي الوداعي إلى أسرة الوداعي العريقة في العلم والخطابة بكرانة، ويشارك بانتظام في إحياء مواسم محرم، الأربعين، وليالي أم البنين والليالي الرمضانية بأسلوب رصين ومؤثر.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D9%83%D9%8A%20%D8%A7%D9%84%D9%88%D8%AF%D8%A7%D8%B9%D9%8A%20%D9%85%D8%AC%D9%84%D8%B3%20%D8%AD%D8%B3%D9%8A%D9%86%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "أرشيف المآتم الحسينية بالبحرين",
    "audioCountLabel": "+170 مجلساً صوتياً",
    "videoCountLabel": "+125 مجلساً مرئياً",
    "books": [
      {
        "title": "شذرات من سيرة الإمامة والمنبر",
        "category": "السيرة والإمامة",
        "platformName": "مكتبة العتبة الحسينية",
        "platformUrl": "https://imamhussain.org"
      }
    ],
    "audioLectures": [
      {
        "id": "makki-a1",
        "title": "تشييع الإمام الحسن (ع) وبراهين الإمامة — الليالي الرمضانية",
        "series": "المجالس الرمضانية",
        "type": "audio",
        "duration": "30:53",
        "durationSec": 1853,
        "topic": "الإمامة والتاريخ",
        "era": "البحرين",
        "summary": "قراءة تاريخية وعقائدية في دلائل الإمامة وواقعة تشييع الإمام الحسن المجتبى.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "البراهين القرآنية والتاريخية للإمامة"
          }
        ],
        "youtubeId": "bP8uA7gBfaM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=bP8uA7gBfaM",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=bP8uA7gBfaM",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      },
      {
        "id": "makki-a2",
        "title": "مجلس ليالي السيدة أم البنين (ع) — مأتم كرانة الوسطي",
        "series": "مجالس كرانة",
        "type": "audio",
        "duration": "42:38",
        "durationSec": 2558,
        "topic": "السيرة الحسينية",
        "era": "كرانة — البحرين",
        "summary": "محاضرة ونعي منبري في مواقف أم البنين عليها السلام ودرس الإيثار في الطف.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مقام السيدة أم البنين وأولادها الشهداء"
          }
        ],
        "youtubeId": "mInSH9iWiuI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=mInSH9iWiuI",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=mInSH9iWiuI",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "makki-v1",
        "title": "مجلس أربعينية الإمام الحسين (ع) — مأتم الهملة",
        "series": "موسم الأربعين",
        "type": "video",
        "duration": "23:10",
        "durationSec": 1390,
        "topic": "كربلاء والأربعين",
        "era": "الهملة — البحرين",
        "summary": "خطبة ونعي في دلالات مسير السبايا وعودة الرؤوس إلى كربلاء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "دور السيدة زينب في حفظ رسالة عاشوراء"
          }
        ],
        "youtubeId": "8rwhbH60Z1U",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=8rwhbH60Z1U",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "makki-v2",
        "title": "نواعي يوم استشهاد أمير المؤمنين (ع) — مأتم الهملة",
        "series": "الليالي العلوية",
        "type": "video",
        "duration": "08:05",
        "durationSec": 485,
        "topic": "الرثاء والنعي",
        "era": "الهملة — البحرين",
        "summary": "قراءة شجية في مصاب أمير المؤمنين عليه السلام في شهر رمضان.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "النعي العراقي والبحراني"
          }
        ],
        "youtubeId": "7jea7NcjoEQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=7jea7NcjoEQ",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D9%83%D9%8A%20%D8%A7%D9%84%D9%88%D8%AF%D8%A7%D8%B9%D9%8A"
  },
  {
    "id": "ali-almotaghawwi",
    "name": "الشيخ علي المتغوي",
    "honorific": "عالم دين وخطيب جامع الإمام الصادق بالدراز",
    "city": "الدراز · البحرين",
    "region": "البحرين",
    "specialty": "الأخلاق والسلوك",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/ali-almotaghawwi.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "أرشيف جامع الدراز وموقع مسجدي",
    "instagramUrl": null,
    "shortBio": "عالم دين وخطيب بحريني بارز يقدم خطب الجمعة وحديث السبت في جامع الإمام الصادق عليه السلام بالدراز ومساجد المرخ.",
    "fullBio": "يعنى سماحة الشيخ علي المتغوي بالتوجيه الفقهي والأخلاقي الأسبوعي، وبمعالجة القضايا الأسرية والتربوية من خلال منابر الجمعة وحديث السبت في منطقة الدراز والمرخ.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%85%D8%AA%D8%BA%D9%88%D9%8A%20%D8%A7%D9%84%D8%AF%D8%B1%D8%A7%D8%B2%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي لخطب الجمعة",
    "audioCountLabel": "+220 خطبة ودرساً",
    "videoCountLabel": "+150 تسجيلاً مرئياً",
    "books": [
      {
        "title": "مختارات من حديث السبت والتوجيه الأخلاقي",
        "category": "الأخلاق والسلوك",
        "platformName": "منصة مسجدي",
        "platformUrl": "https://masjedy.net"
      }
    ],
    "audioLectures": [
      {
        "id": "motaghawwi-a1",
        "title": "خطبة الجمعة في التوجيه الإيماني والاجتماعي — قرية المرخ",
        "series": "منبر الجمعة بالبحرين",
        "type": "audio",
        "duration": "28:59",
        "durationSec": 1739,
        "topic": "الأخلاق والمعاملات",
        "era": "المرخ — البحرين",
        "summary": "خطبة أسبوعية تتناول قيمة الصدق والأمانة والتكافل الأسري في المجتمع.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الالتزام الأخلاقي في المعاملات"
          }
        ],
        "youtubeId": "uGf_zUSjEgI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uGf_zUSjEgI",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=uGf_zUSjEgI",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      },
      {
        "id": "motaghawwi-a2",
        "title": "حديث يوم الجمعة حول تزكية النفس — الشيخ علي المتغوي",
        "series": "منبر الجمعة بالبحرين",
        "type": "audio",
        "duration": "26:10",
        "durationSec": 1570,
        "topic": "الأخلاق والسلوك",
        "era": "المرخ — البحرين",
        "summary": "تأملات في تهذيب اللسان وحفظ حقوق الجار والرحم.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "حقوق الأخوة وصلة الرحم"
          }
        ],
        "youtubeId": "PKWYoBCT0l0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=PKWYoBCT0l0",
        "archiveUrl": "https://masjedy.net",
        "sourceUrl": "https://www.youtube.com/watch?v=PKWYoBCT0l0",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "motaghawwi-v1",
        "title": "حديث السبت — جامع الإمام الصادق (ع) بالدراز",
        "series": "حديث السبت",
        "type": "video",
        "duration": "13:17",
        "durationSec": 797,
        "topic": "التربية الدينية",
        "era": "الدراز — البحرين",
        "summary": "كلمة أسبوعية مسجلة من جامع الإمام الصادق عليه السلام بالدراز.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الارتقاء بالوعي الديني اليومي"
          }
        ],
        "youtubeId": "txmxQzcpktI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=txmxQzcpktI",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "motaghawwi-v2",
        "title": "ما هو الإحسان في المنظور القرآني؟",
        "series": "وقفات قرآنية",
        "type": "video",
        "duration": "04:10",
        "durationSec": 250,
        "topic": "القرآن والأخلاق",
        "era": "الدراز — البحرين",
        "summary": "بيان موجز لمفهوم الإحسان وأثره في رقي العلاقات الإنسانية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مراتب الإحسان في القرآن"
          }
        ],
        "youtubeId": "-DWjxarmtLo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=-DWjxarmtLo",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D9%85%D8%AA%D8%BA%D9%88%D9%8A"
  },
  {
    "id": "maitham-alsalman",
    "name": "الشيخ د. ميثم السلمان",
    "honorific": "عالم دين وخطيب وباحث في علم النفس الفلسفي",
    "city": "المنامة · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/maitham-alsalman.jpg",
    "websiteLabel": "masjedy.net",
    "websiteUrl": "https://masjedy.net",
    "instagramLabel": "مآتم البحرين (لا يوجد حساب شخصي موثق)",
    "instagramUrl": null,
    "shortBio": "عالم دين بحريني حائز على الدكتوراه في علم النفس الفلسفي، يجمع بين الخطابة الحسينية العميقة والدفاع عن الحريات الدينية ومكافحة خطاب الكراهية.",
    "fullBio": "برز الشيخ الدكتور ميثم السلمان في المنابر الحسينية بالبحرين والخليج وفي المحافل الحقوقية الدولية مدافعاً عن التعايش السلمي وحرية المعتقد، وتتميز محاضراته بالربط بين علم النفس والخطاب القرآني والحسيني.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D9%8A%D8%AB%D9%85%20%D8%A7%D9%84%D8%B3%D9%84%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://masjedy.net",
    "officialArchiveName": "منصة مسجدي والأرشيف الحسيني",
    "audioCountLabel": "+150 مجلساً ومحاضرة",
    "videoCountLabel": "+120 محاضرة مرئية",
    "books": [
      {
        "title": "حج الأبرار: أسرار مشاعر الحج",
        "category": "العرفان والعبادات",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%AD%D8%AC%20%D8%A7%D9%84%D8%A3%D8%A8%D8%B1%D8%A7%D8%B1%20%D8%A3%D8%B3%D8%B1%D8%A7%D8%B1%20%D9%85%D8%B4%D8%A7%D8%B9%D8%B1%20%D8%A7%D9%84%D8%AD%D8%AC%20%D9%85%D9%8A%D8%AB%D9%85%20%D8%A7%D9%84%D8%B3%D9%84%D9%85%D8%A7%D9%86"
      },
      {
        "title": "صناعة السعادة",
        "category": "التربية وعلم النفس الإسلامي",
        "platformName": "شبكة رافد",
        "platformUrl": "https://rafed.net"
      },
      {
        "title": "التحفيز الإيماني",
        "category": "الأخلاق وبناء الذات",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%AA%D8%AD%D9%81%D9%8A%D8%B2%20%D8%A7%D9%84%D8%A5%D9%8A%D9%85%D8%A7%D9%86%D9%8A%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D9%8A%D8%AB%D9%85%20%D8%A7%D9%84%D8%B3%D9%84%D9%85%D8%A7%D9%86"
      }
    ],
    "audioLectures": [
      {
        "id": "maitham-alsalman-sv-1",
        "title": "الإضطراب والسكينة في مواجهة الصعاب",
        "series": "شهر محرم الحرام 1434 هـ",
        "type": "audio",
        "duration": "1:17:56",
        "durationSec": 4676,
        "topic": "علم النفس الإيماني",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ د. ميثم السلمان مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر محرم الحرام 1434 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:58",
            "label": "محور البحث: الإضطراب والسكينة في مواجهة الصعاب"
          },
          {
            "time": "51:57",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "k9BFgSXxrqQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=k9BFgSXxrqQ",
        "archiveUrl": "https://shiavoice.com/play-g6tUn",
        "audioStreamUrl": "https://shiavoice.com/stream-g6tUn",
        "sourceUrl": "https://shiavoice.com/play-g6tUn",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "maitham-alsalman-sv-2",
        "title": "القربان الإبراهيمي",
        "series": "شهر محرم الحرام 1434 هـ",
        "type": "audio",
        "duration": "1:17:33",
        "durationSec": 4653,
        "topic": "الإيثار والوفاء",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ د. ميثم السلمان مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر محرم الحرام 1434 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:51",
            "label": "محور البحث: القربان الإبراهيمي"
          },
          {
            "time": "51:42",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "_eQBzLKWoS8",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=_eQBzLKWoS8",
        "archiveUrl": "https://shiavoice.com/play-3zxfB",
        "audioStreamUrl": "https://shiavoice.com/stream-3zxfB",
        "sourceUrl": "https://shiavoice.com/play-3zxfB",
        "sourceName": "موقع صوت الشيعة"
      },
      {
        "id": "maitham-alsalman-sv-3",
        "title": "قدسية المحبة",
        "series": "شهر محرم الحرام 1434 هـ",
        "type": "audio",
        "duration": "1:16:34",
        "durationSec": 4594,
        "topic": "علم النفس الإيماني",
        "era": "موقع صوت الشيعة",
        "summary": "محاضرة صوتية مسجلة لـالشيخ د. ميثم السلمان مأخوذة مباشرة من مكتبة موقع صوت الشيعة (شهر محرم الحرام 1434 هـ).",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "25:31",
            "label": "محور البحث: قدسية المحبة"
          },
          {
            "time": "51:02",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "k9BFgSXxrqQ",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=k9BFgSXxrqQ",
        "archiveUrl": "https://shiavoice.com/play-ZsjjJ",
        "audioStreamUrl": "https://shiavoice.com/stream-ZsjjJ",
        "sourceUrl": "https://shiavoice.com/play-ZsjjJ",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "salman-v1",
        "title": "الشيخ ميثم السلمان في ذكرى السيدة فاطمة أم البنين — مأتم المالكية",
        "series": "المجالس المركزية",
        "type": "video",
        "duration": "1:48:34",
        "durationSec": 6514,
        "topic": "السيرة والتربية",
        "era": "المالكية — البحرين",
        "summary": "مجلس متكامل يتناول بناء الأسرة الرسالية وقوة الصبر في مواجهة المحن.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "دور المرأة في التربية وصنع التاريخ"
          }
        ],
        "youtubeId": "1ub1jpMqzIY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=1ub1jpMqzIY",
        "archiveUrl": "https://masjedy.net"
      },
      {
        "id": "salman-v2",
        "title": "ذكرى الأيام الفاطمية — محاضرة ومجلس الشيخ ميثم السلمان",
        "series": "الأيام الفاطمية",
        "type": "video",
        "duration": "54:29",
        "durationSec": 3269,
        "topic": "السيرة الفاطمية",
        "era": "البحرين",
        "summary": "تحليل تاريخي وتربوي لمواقف الصديقة الطاهرة فاطمة الزهراء عليها السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أولويات الحق والعدالة في الخطبة الفدكية"
          }
        ],
        "youtubeId": "O05fPN6_5ms",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=O05fPN6_5ms",
        "archiveUrl": "https://masjedy.net"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/cat-8143"
  },
  {
    "id": "mansoor-alsitri",
    "name": "العلامة الشيخ منصور الستري",
    "honorific": "فقيه وعلم من أعلام البحرين في القرن العشرين (رحمه الله)",
    "city": "سترة · البحرين",
    "region": "البحرين",
    "specialty": "المنبر الحسيني والسيرة",
    "eraLabel": "1918 – 2000م",
    "photo": "/images/scholars/mansoor-alsitri.jpg",
    "websiteLabel": "ar.wikipedia.org",
    "websiteUrl": "https://ar.wikipedia.org",
    "instagramLabel": "أرشيف تراث الشيخ منصور الستري (توفي 2000م)",
    "instagramUrl": null,
    "shortBio": "عالم دين جليل وخطيب حسيني عُرف بعمق تدينه وحفظه لتراث المنبر البحراني وتأثيره في جزيرة سترة وعموم البحرين حتى رحيله عام 2000م.",
    "fullBio": "ينحدر العلامة الشيخ منصور الستري من أسرة علمية وقضائية عريقة في جزيرة سترة، وقد خدم المنبر الحسيني والإمامة والإرشاد قرابة سبعة عقود، وظلت مجالسه ونواعيه الكربلائية من ركائز التراث المسموع في البحرين.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%85%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D9%86%D8%B5%D9%88%D8%B1%20%D8%A7%D9%84%D8%B3%D8%AA%D8%B1%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://ar.wikipedia.org",
    "officialArchiveName": "الأرشيف التوثيقي لعلماء سترة",
    "audioCountLabel": "+85 تسجيلاً تراثياً",
    "videoCountLabel": "+40 تسجيلاً أرشيفياً",
    "books": [
      {
        "title": "حاشية على المكاسب في الفقه الاستدلالي (تراث آل الستري)",
        "category": "الفقه الاستدلالي",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "حاشية على فرائد الأصول (الرسائل)",
        "category": "أصول الفقه",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "audioLectures": [
      {
        "id": "sitri-m-a1",
        "title": "نواعي حسينية شجية من تراث المنبر البحراني — الشيخ منصور الستري",
        "series": "تراث المنبر البحراني",
        "type": "audio",
        "duration": "59:46",
        "durationSec": 3586,
        "topic": "التراث الحسيني",
        "era": "سترة — البحرين",
        "summary": "تسجيل أرشيفي نادر لمجموعة من النواعي والمجالس الكربلائية الأصيلة بصوت الشيخ منصور الستري.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الأطوار البحرانية الكلاسيكية"
          }
        ],
        "youtubeId": "nsuAu3k-og0",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=nsuAu3k-og0",
        "archiveUrl": "https://ar.wikipedia.org",
        "sourceUrl": "https://www.youtube.com/watch?v=nsuAu3k-og0",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "sitri-m-v1",
        "title": "تشييع الإمام موسى بن جعفر (ع) — بصوت العلامة الشيخ منصور الستري",
        "series": "الأرشيف العلمائي البحريني",
        "type": "video",
        "duration": "04:44",
        "durationSec": 284,
        "topic": "السيرة والمراثي",
        "era": "البحرين",
        "summary": "مقطع تراثي موثق لذكرى استشهاد باب الحوائج الإمام الكاظم عليه السلام.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قراءة أرشيفية مؤثرة من ذاكرة سترة"
          }
        ],
        "youtubeId": "LBomlYfzw-c",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=LBomlYfzw-c",
        "archiveUrl": "https://ar.wikipedia.org"
      },
      {
        "id": "sitri-m-v2",
        "title": "شهادة أمير المؤمنين (ع) — تسجيل تراثي للشيخ منصور الستري",
        "series": "الأرشيف الرمضاني القديم",
        "type": "video",
        "duration": "03:52",
        "durationSec": 232,
        "topic": "الليالي العلوية",
        "era": "البحرين",
        "summary": "نعي علوي من التراث الشفهي البحريني المسجل في القرن العشرين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "ليالي القدر في المآتم البحرينية"
          }
        ],
        "youtubeId": "mAX1AP50ufo",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=mAX1AP50ufo",
        "archiveUrl": "https://ar.wikipedia.org"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D9%86%D8%B5%D9%88%D8%B1%20%D8%A7%D9%84%D8%B3%D8%AA%D8%B1%D9%8A"
  },
  {
    "id": "mohsin-alasfoor",
    "name": "الشيخ محسن آل عصفور",
    "honorific": "فقيه وباحث في المدرسة الأخبارية والتراث البحراني",
    "city": "الدراز · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "معاصر",
    "photo": "/images/scholars/mohsin-alasfoor.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "Shaikh Mohsin Alasfoor (YouTube)",
    "instagramUrl": null,
    "shortBio": "فقيه ومحقق من أسرة آل عصفور العلمية العريقة، مهتم بتراث المدرسة الأخبارية وتحقيق مخطوطات علماء البحرين والأحساء والقطيف.",
    "fullBio": "ينتمي سماحة الشيخ محسن آل عصفور إلى سلالة الفقيه المحقق الشيخ حسين آل عصفور، وقد قدّم العديد من الأبحاث والتحقيقات والدروس في الحديث والرجال وتراث البحرين العلمي.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D8%B3%D9%86%20%D8%A2%D9%84%20%D8%B9%D8%B5%D9%81%D9%88%D8%B1%20%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A9",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "مكتبة مدرسة الفقاهة",
    "audioCountLabel": "+110 دروس ومحاضرات",
    "videoCountLabel": "+80 حواراً وبحثاً",
    "books": [
      {
        "title": "أحكام الأحوال الشخصية على ضوء الفقه الجعفري",
        "category": "الفقه المقارن",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "أصول الفقه المقارن بين الأصوليين والمحدثين",
        "category": "أصول الفقه",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A3%D8%B5%D9%88%D9%84%20%D8%A7%D9%84%D9%81%D9%82%D9%87%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%B1%D9%86%20%D9%85%D8%AD%D8%B3%D9%86%20%D8%A2%D9%84%20%D8%B9%D8%B5%D9%81%D9%88%D8%B1"
      },
      {
        "title": "الشيخ يوسف آل عصفور ومنهجه العلمي",
        "category": "التراجم والتراث",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "audioLectures": [
      {
        "id": "mohsinasfoor-a1",
        "title": "المدرسة الأخبارية: التاريخ والحاضر والمستقبل — حوار علمي",
        "series": "ندوات المنهجية الحديثية",
        "type": "audio",
        "duration": "1:43:36",
        "durationSec": 6216,
        "topic": "تاريخ الفقه والحديث",
        "era": "البحرين",
        "summary": "قراءة علمية وتاريخية لنشأة المدرسة الأخبارية في البحرين ومقارنتها بالمدرسة الأصولية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أصول الفكر الأخباري عند أعلام البحرين"
          },
          {
            "time": "48:00",
            "label": "شخصية المحقق البحراني والشيخ حسين آل عصفور"
          }
        ],
        "youtubeId": "_q6mwuT0JHk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=_q6mwuT0JHk",
        "archiveUrl": "https://lib.eshia.ir",
        "sourceUrl": "https://www.youtube.com/watch?v=_q6mwuT0JHk",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "mohsinasfoor-v1",
        "title": "تأبين العلامة الشيخ حسين آل عصفور — لقاء مع الشيخ محسن آل عصفور",
        "series": "التراث العلمائي",
        "type": "video",
        "duration": "08:42",
        "durationSec": 522,
        "topic": "تراث آل عصفور",
        "era": "البحرين",
        "summary": "شهادة تاريخية وعلمية حول مصنفات الفقيه الشيخ حسين آل عصفور ومكتبته.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "توثيق تراث الشاخورة والدراز العلمي"
          }
        ],
        "youtubeId": "A9UV3PXp6Ms",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=A9UV3PXp6Ms",
        "archiveUrl": "https://lib.eshia.ir"
      },
      {
        "id": "mohsinasfoor-v2",
        "title": "خطبة ليلة الإسراء والمعراج (1995م) — الشيخ محسن آل عصفور",
        "series": "الأرشيف البحريني",
        "type": "video",
        "duration": "18:20",
        "durationSec": 1100,
        "topic": "الوحدة والسيرة",
        "era": "البحرين",
        "summary": "كلمة تاريخية ألقيت في رحاب جامع الفاتح حول معاني الإسراء والمعراج والوحدة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "القدس والإسراء في الوعي الإسلامي"
          }
        ],
        "youtubeId": "NPVuiMZIUMg",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=NPVuiMZIUMg",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%85%D8%AD%D8%B3%D9%86%20%D8%A2%D9%84%20%D8%B9%D8%B5%D9%81%D9%88%D8%B1"
  },
  {
    "id": "hussein-alasfoor",
    "name": "العلامة الشيخ حسين آل عصفور",
    "honorific": "خاتمة المحدثين وفقيه البحرين الكبير (قدس سره)",
    "city": "الدراز والشاخورة · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "1734 – 1801م (ت 1216هـ)",
    "photo": "/images/scholars/hussein-alasfoor.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "تراث علمي كلاسيكي (توفي 1216هـ — لا يوجد حساب)",
    "instagramUrl": null,
    "shortBio": "خاتمة المحدثين وابن أخ المحقق الشيخ يوسف البحراني، مرجع المدرسة الأخبارية في عصره وصاحب «الأنوار اللوامع» و«سداد العباد» وشهيد قرية الشاخورة.",
    "fullBio": "وُلد في الدراز وتتلمذ على عمه صاحب الحدائق الناضرة، وأجازه إجازة كبرى في «لؤلؤة البحرين». تخرجت على يديه أجيال من العلماء كالشيخ أحمد الأحسائي، وترك موسوعات ضخمة في الفقه والحديث والتفسير قبل استشهاده عام 1216هـ.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%85%D8%A9%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A2%D9%84%20%D8%B9%D8%B5%D9%81%D9%88%D8%B1%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "مؤلفاته في مكتبة مدرسة الفقاهة",
    "audioCountLabel": "+45 ندوة ودراسة في تراثه",
    "videoCountLabel": "+30 مؤتمراً وتوثيقاً",
    "books": [
      {
        "title": "الأنوار اللوامع في شرح مفاتيح الشرائع",
        "category": "الفقه الاستدلالي",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "سداد العباد ورشاد العباد",
        "category": "الفتاوى والعبادات",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      },
      {
        "title": "مفاتيح الغيب والتبيان في تفسير القرآن",
        "category": "التفسير",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      }
    ],
    "audioLectures": [
      {
        "id": "hussein-alasfoor-sv-1",
        "title": "من سيرة العلامة الشيخ حسين آل عصفور · الشيخ حسن الصفار",
        "series": "تراث علماء البحرين · صوت الشيعة",
        "type": "audio",
        "duration": "2:28",
        "durationSec": 148,
        "topic": "تاريخ الفقه البحراني",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج العلامة الشيخ حسين آل عصفور.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "00:49",
            "label": "محور البحث: من سيرة العلامة الشيخ حسين آل عصفور "
          },
          {
            "time": "01:38",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "tbP6ABpMPGM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=tbP6ABpMPGM",
        "archiveUrl": "https://shiavoice.com/play-TnKnp",
        "audioStreamUrl": "https://shiavoice.com/stream-TnKnp",
        "sourceUrl": "https://shiavoice.com/play-TnKnp",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "husseinasfoor-v1",
        "title": "قراءة أصولية لفقاهة الشيخ حسين آل عصفور — الشيخ محمد السند",
        "series": "تراجم الفقهاء",
        "type": "video",
        "duration": "02:45",
        "durationSec": 165,
        "topic": "الفقه والحديث",
        "era": "النجف / البحرين",
        "summary": "شهادة علمية متخصصة في دقة صناعة الشيخ حسين آل عصفور الفقهية وتتبعه الحديثي.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "مقارنة تحقيقاته بأكابر الفقهاء"
          }
        ],
        "youtubeId": "QjwwiR3yq0g",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=QjwwiR3yq0g",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-TnKnp"
  },
  {
    "id": "hashim-albahrani",
    "name": "العلامة السيد هاشم التوبلاني البحراني",
    "honorific": "صاحب «البرهان في تفسير القرآن» (قدس سره)",
    "city": "توبلي · البحرين",
    "region": "البحرين",
    "specialty": "التفسير والقرآن",
    "eraLabel": "ت 1107هـ / 1696م",
    "photo": "/images/scholars/hashim-albahrani.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "تراث علمي كلاسيكي (توفي 1107هـ — لا يوجد حساب)",
    "instagramUrl": null,
    "shortBio": "أحد أعظم محدثي ومفسري الشيعة في التاريخ، صاحب الموسوعة التفسيرية الكبرى «البرهان في تفسير القرآن» و«مدينة المعاجز» ومئات الرسائل الحديثية.",
    "fullBio": "وُلد في قرية توبلي بالبحرين، وتولى القضاء والزعامة الدينية في البلاد إلى جانب تفرغه للتأليف والتصنيف. يُعد كتابه «البرهان في تفسير القرآن» مرجعاً لا غنى عنه في التفسير بالمأثور عن أهل البيت عليهم السلام.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%87%D8%A7%D8%B4%D9%85%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D9%84%D8%A7%D9%86%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A%20%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D9%84%D8%A8%D8%B1%D9%87%D8%A7%D9%86",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "تفسير البرهان في مكتبة الفقاهة",
    "audioCountLabel": "+70 درساً في تفسيره",
    "videoCountLabel": "+45 شرحاً مرئياً",
    "books": [
      {
        "title": "البرهان في تفسير القرآن (8 مجلدات)",
        "category": "التفسير بالمأثور",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "مدينة المعاجز في معاجز الأئمة",
        "category": "الحديث والسيرة",
        "platformName": "المكتبة الشيعية",
        "platformUrl": "https://shiaonlinelibrary.com"
      }
    ],
    "audioLectures": [
      {
        "id": "hashim-albahrani-sv-1",
        "title": "مرويات السيد هاشم التوبلاني في غاية المرام · الشيخ جعفر الإبراهيمي",
        "series": "تفسير وحديث · صوت الشيعة",
        "type": "audio",
        "duration": "11:58",
        "durationSec": 718,
        "topic": "التفسير بالمأثور",
        "era": "موقع صوت الشيعة",
        "summary": "مادة صوتية موثقة من موقع صوت الشيعة تتناول سيرة ومنهج العلامة السيد هاشم التوبلاني البحراني.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "الاستهلال والمدخل الرئيسي"
          },
          {
            "time": "03:59",
            "label": "محور البحث: مرويات السيد هاشم التوبلاني في غاية "
          },
          {
            "time": "07:58",
            "label": "الخلاصة والتطبيق العملي"
          }
        ],
        "youtubeId": "OKw7OegZacM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=OKw7OegZacM",
        "archiveUrl": "https://shiavoice.com/play-8vaou",
        "audioStreamUrl": "https://shiavoice.com/stream-8vaou",
        "sourceUrl": "https://shiavoice.com/play-8vaou",
        "sourceName": "موقع صوت الشيعة"
      }
    ],
    "videoLectures": [
      {
        "id": "hashimbahrani-v1",
        "title": "البرهان في تفسير القرآن — باب فضل القرآن والعلم (3)",
        "series": "سلسلة تراث السيد التوبلاني",
        "type": "video",
        "duration": "19:08",
        "durationSec": 1148,
        "topic": "التفسير والحديث",
        "era": "دراسات تراثية",
        "summary": "عرض مرئي لمختارات من مقدمات تفسير البرهان للسيد هاشم البحراني.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "فضل تلاوة القرآن وتدبره"
          }
        ],
        "youtubeId": "XjfVEnmpsoY",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=XjfVEnmpsoY",
        "archiveUrl": "https://lib.eshia.ir"
      },
      {
        "id": "hashimbahrani-v2",
        "title": "دقائق التفسير في كتاب البرهان للعلامة التوبلاني (6)",
        "series": "سلسلة تراث السيد التوبلاني",
        "type": "video",
        "duration": "15:18",
        "durationSec": 918,
        "topic": "التفسير الروائي",
        "era": "دراسات تراثية",
        "summary": "توضيح لمواقف الأئمة المعصومين في بيان معاني القرآن وتنزيله.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قواعد فهم المتشابه والمحكم"
          }
        ],
        "youtubeId": "cVw_3CvJnyM",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=cVw_3CvJnyM",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/play-8vaou"
  },
  {
    "id": "sulaiman-almahozi",
    "name": "المحقق الشيخ سليمان الماحوزي البحراني",
    "honorific": "رئيس علماء البحرين وصاحب «فهرست علماء البحرين»",
    "city": "الماحوز · البحرين",
    "region": "البحرين",
    "specialty": "الفقه والأصول",
    "eraLabel": "1075 – 1121هـ",
    "photo": "/images/scholars/sulaiman-almahozi.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "تراث علمي كلاسيكي (توفي 1121هـ — لا يوجد حساب)",
    "instagramUrl": null,
    "shortBio": "أعجوبة الحفظ والتحقيق في البحرين مطلع القرن الثاني عشر الهجري، تلميذ التوبلاني وزميل المجلسي، وصاحب «فهرست علماء البحرين» و«الأربعين حديثاً».",
    "fullBio": "وُلد بالماحوز في البحرين سنة 1075هـ وحفظ القرآن وهو ابن سبع سنوات. برع في الفقه والحديث والرجال والأدب، والتقى بالعلامة المجلسي في فارس وأجاز كلٌّ منهما الآخر، وآلت إليه الزعامة الدينية في البحرين.",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D9%85%D8%A7%D8%AD%D9%88%D8%B2%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "مؤلفاته في مكتبة الفقاهة",
    "audioCountLabel": "+35 دراسة وبحثاً في تراثه",
    "videoCountLabel": "+25 عرضاً تاريخياً",
    "books": [
      {
        "title": "رسالة في فهرست علماء البحرين",
        "category": "التراجم والتاريخ",
        "platformName": "شبكة الفكر",
        "platformUrl": "https://alfeker.net"
      },
      {
        "title": "الأربعون حديثاً في إثبات إمامة أمير المؤمنين (ع)",
        "category": "الحديث والعقائد",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      }
    ],
    "audioLectures": [
      {
        "id": "mahozi-a1",
        "title": "سيرة وشعر المحقق الشيخ سليمان الماحوزي البحراني — بودكاست إبحار",
        "series": "تراجم أعلام البحرين",
        "type": "audio",
        "duration": "52:24",
        "durationSec": 3144,
        "topic": "السيرة والأدب",
        "era": "البحرين",
        "summary": "قراءة شاملة لحياة المحقق الماحوزي ونبوغه المبكر وعلاقته بعلماء أصفهان والبحرين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "النشأة في الماحوز والنبوغ في الحفظ والمناظرة"
          }
        ],
        "youtubeId": "-rH2ggNEflk",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=-rH2ggNEflk",
        "archiveUrl": "https://lib.eshia.ir",
        "sourceUrl": "https://www.youtube.com/watch?v=-rH2ggNEflk",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "mahozi-v1",
        "title": "الأربعون حديثاً في إثبات إمامة أمير المؤمنين (ع) — تعريف بالمخطوطة",
        "series": "المكتبة الإسلامية الإمامية",
        "type": "video",
        "duration": "05:10",
        "durationSec": 310,
        "topic": "التراث الحديثي",
        "era": "دراسات تراثية",
        "summary": "تعريف بكتاب الأربعين حديثاً للمحقق سليمان الماحوزي وأسانيده الموثقة.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "قيمة الكتاب في الاحتجاج الحديثي"
          }
        ],
        "youtubeId": "uJbaUDZy-ug",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uJbaUDZy-ug",
        "archiveUrl": "https://lib.eshia.ir"
      },
      {
        "id": "mahozi-v2",
        "title": "علماء البحرين: نبذة موجزة عن المحقق الشيخ سليمان الماحوزي",
        "series": "علماء البحرين",
        "type": "video",
        "duration": "04:24",
        "durationSec": 264,
        "topic": "تراث البحرين",
        "era": "البحرين",
        "summary": "عرض مرئي تعريفي بمكانة الشيخ الماحوزي ومصنفاته في الحوزات العلمية.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أشهر تلامذته ومؤلفاته"
          }
        ],
        "youtubeId": "NJLxjj026ko",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=NJLxjj026ko",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D9%85%D8%A7%D8%AD%D9%88%D8%B2%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A"
  },
  {
    "id": "ali-albiladi",
    "name": "الشيخ علي بن حسن البلادي البحراني",
    "honorific": "فقيه ومؤرخ ومؤلف «أنوار البدرين» (قدس سره)",
    "city": "البلاد القديم · البحرين",
    "region": "البحرين",
    "specialty": "العقائد والفكر",
    "eraLabel": "1858 – 1922م",
    "photo": "/images/scholars/ali-albiladi.jpg",
    "websiteLabel": "lib.eshia.ir",
    "websiteUrl": "https://lib.eshia.ir",
    "instagramLabel": "تراث علمي كلاسيكي (توفي 1340هـ — لا يوجد حساب)",
    "instagramUrl": null,
    "shortBio": "فقيه ومؤرخ جليل من أعلام البحرين، صاحب الموسوعة التراثية الشهيرة «أنوار البدرين في تراجم علماء القطيف والأحساء والبحرين».",
    "fullBio": "وُلد في البلاد القديم بالبحرين سنة 1274هـ وتلقى العلم في النجف الأشرف ثم استقر في القطيف خطيباً ومدرساً وموثقاً، وخلّد سيرة المئات من فقهاء الخليج في كتابه الفريد «أنوار البدرين».",
    "youtubeChannelSearch": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%A8%D9%86%20%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%AF%D9%8A%20%D8%A3%D9%86%D9%88%D8%A7%D8%B1%20%D8%A7%D9%84%D8%A8%D8%AF%D8%B1%D9%8A%D9%86",
    "officialArchiveUrl": "https://lib.eshia.ir",
    "officialArchiveName": "موسوعة أنوار البدرين في مكتبة الفقاهة",
    "audioCountLabel": "+30 دراسة وبحثاً في تراثه",
    "videoCountLabel": "+20 ندوة تأبينية",
    "books": [
      {
        "title": "أنوار البدرين ومطلع النيرين في تراجم علماء القطيف والأحساء والبحرين",
        "category": "التراجم والتاريخ",
        "platformName": "مكتبة مدرسة الفقاهة",
        "platformUrl": "https://lib.eshia.ir"
      },
      {
        "title": "الحق الواضح في أحوال العبد الصالح",
        "category": "التراجم والسيرة",
        "platformName": "بحث قوقل للكتب",
        "platformUrl": "https://www.google.com/search?q=%D8%A7%D9%84%D8%AD%D9%82%20%D8%A7%D9%84%D9%88%D8%A7%D8%B6%D8%AD%20%D8%B9%D9%84%D9%8A%20%D8%A8%D9%86%20%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A"
      }
    ],
    "audioLectures": [
      {
        "id": "biladi-a1",
        "title": "سيرة الشيخ أحمد آل طعان وتلميذه الشيخ علي البلادي — بودكاست إبحار",
        "series": "تراجم أعلام الخليج",
        "type": "audio",
        "duration": "1:07:47",
        "durationSec": 4067,
        "topic": "التاريخ العلمائي",
        "era": "البحرين والقطيف",
        "summary": "قراءة معمقة في الترابط العلمي بين حوزات البحرين والقطيف ومسيرة صاحب أنوار البدرين.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "تأليف أنوار البدرين وأهميته التاريخية"
          }
        ],
        "youtubeId": "Hy9EZEEIi4o",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=Hy9EZEEIi4o",
        "archiveUrl": "https://lib.eshia.ir",
        "sourceUrl": "https://www.youtube.com/watch?v=Hy9EZEEIi4o",
        "sourceName": "أرشيف المحاضرات · يوتيوب"
      }
    ],
    "videoLectures": [
      {
        "id": "biladi-v1",
        "title": "احتفال الذكرى المئوية للعلامة الفقيه الشيخ علي بن حسن البلادي",
        "series": "المؤتمرات التراثية",
        "type": "video",
        "duration": "1:58:10",
        "durationSec": 7090,
        "topic": "التراجم والفقه",
        "era": "البحرين والقطيف",
        "summary": "ندوة علمية كبرى تستعرض آثار العلامة البلادي في حفظ تراجم علماء الخليج.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "شهادات الباحثين في تراث صاحب أنوار البدرين"
          }
        ],
        "youtubeId": "uVSAzrZFFEI",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=uVSAzrZFFEI",
        "archiveUrl": "https://lib.eshia.ir"
      },
      {
        "id": "biladi-v2",
        "title": "إضاءة على سيرة ووفاة الشيخ علي بن حسن البلادي",
        "series": "ذاكرة العلماء",
        "type": "video",
        "duration": "02:56",
        "durationSec": 176,
        "topic": "التراجم",
        "era": "البحرين",
        "summary": "بطاقة تعريفية سريعة بحياة مؤرخ علماء البحرين والقطيف والأحساء.",
        "keyPoints": [
          {
            "time": "00:00",
            "label": "أبرز مؤلفاته وإجازاته"
          }
        ],
        "youtubeId": "APIrweX27pw",
        "youtubeSearchUrl": "https://www.youtube.com/watch?v=APIrweX27pw",
        "archiveUrl": "https://lib.eshia.ir"
      }
    ],
    "shiavoiceUrl": "https://shiavoice.com/search?q=%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B9%D9%84%D9%8A%20%D8%A8%D9%86%20%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D8%A7%D9%86%D9%8A"
  }
];
