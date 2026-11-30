export type ScholarSpecialty =
  | 'الكل'
  | 'الفقه والأصول'
  | 'العقائد والفكر'
  | 'التفسير والقرآن'
  | 'الأخلاق والسلوك'
  | 'المنبر الحسيني والسيرة';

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

function ytWatch(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

function ytSearch(q: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
}

export const SCHOLARS: Scholar[] = [
  {
    id: 'ahmed-alwaeli',
    name: 'الشيخ الدكتور أحمد الوائلي',
    honorific: 'عميد المنبر الحسيني (رحمه الله)',
    city: 'النجف الأشرف · العراق',
    specialty: 'المنبر الحسيني والسيرة',
    eraLabel: '1928 – 2003م',
    photo: '/images/scholars/ahmed-alwaeli.jpg',
    websiteLabel: 'al-waely.net',
    websiteUrl: 'https://al-waely.net',
    instagramLabel: 'أرشيف تراث الوائلي (توفي 2003م — لا يوجد حساب شخصي)',
    instagramUrl: null,
    shortBio:
      'مرجع أساسي في الخطابة الحسينية الواعية التي تجمع بين الأدب والتاريخ والتفسير والتحليل العلمي الرصين.',
    fullBio:
      'وُلد في النجف الأشرف ونشأ في حوزتها العلمية، وحصل على الدكتوراه من جامعة القاهرة. يُلقّب بعميد المنبر الحسيني لما أحدثه من نقلة نوعية في الخطاب الديني القائم على الاستدلال القرآني، والتحليل الاجتماعي، والأدب العربي الرفيع.',
    youtubeChannelSearch: ytSearch('محاضرات الشيخ أحمد الوائلي كاملة'),
    officialArchiveUrl: 'https://al-waely.net',
    officialArchiveName: 'الموقع الرسمي لتراث الشيخ الوائلي',
    audioCountLabel: '+420 محاضرة صوتية',
    videoCountLabel: '+260 محاضرة مرئية',
    books: [
      {
        title: 'هوية التشيع',
        category: 'العقائد والتاريخ',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
      {
        title: 'من فقه الجنس في قنواته المذهبية',
        category: 'الفقه المقارن',
        platformName: 'مكتبة مدرسة الفقاهة',
        platformUrl: 'https://lib.eshia.ir',
      },
      {
        title: 'تفسير القرآن من وحي المنبر',
        category: 'التفسير',
        platformName: 'المكتبة الشيعية',
        platformUrl: 'https://shiaonlinelibrary.com',
      },
    ],
    audioLectures: [
      {
        id: 'waeli-a1',
        title: 'إرادة التغيير وبناء الشخصية الرسالية',
        series: 'أرشيف المحاضرات الرمضانية',
        type: 'audio',
        duration: '51:19',
        durationSec: 3079,
        topic: 'الفكر الإسلامي',
        era: 'أرشيف منبري موثق',
        summary:
          'تحليل قرآني معمّق لمعنى الإرادة الإيجابية وأثرها في نهضة الفرد والمجتمع وتغيير الواقع نحو الأفضل.',
        keyPoints: [
          { time: '00:00', label: 'التمهيد القرآني ومفهوم التغيير' },
          { time: '16:20', label: 'السنن النفسية والاجتماعية للتغيير' },
          { time: '34:05', label: 'شواهد من نهج البلاغة' },
        ],
        youtubeId: 'Z_9GE8CJu_g',
        youtubeSearchUrl: ytWatch('Z_9GE8CJu_g'),
        archiveUrl: 'https://al-waely.net',
      },
      {
        id: 'waeli-a2',
        title: 'لماذا لم تنقلك صلاتك من الضيق إلى الفرج؟',
        series: 'التوجيه الروحي والعبادي',
        type: 'audio',
        duration: '50:35',
        durationSec: 3035,
        topic: 'الأخلاق والعبادات',
        era: 'أرشيف منبري موثق',
        summary:
          'قراءة تربوية عميقة في أثر الصلاة الحقيقية في طمأنينة القلب وتهذيب السلوك ومواجهة ضغوط الحياة.',
        keyPoints: [
          { time: '00:00', label: 'الفرق بين الصلاة الصورية والحقيقية' },
          { time: '18:50', label: 'أركان الخشوع وحضور القلب' },
          { time: '37:10', label: 'نتائج الصلاة في الواقع العملي' },
        ],
        youtubeId: 'VTL09R666mA',
        youtubeSearchUrl: ytWatch('VTL09R666mA'),
        archiveUrl: 'https://al-waely.net',
      },
    ],
    videoLectures: [
      {
        id: 'waeli-v1',
        title: 'الذين يحملون العرش ومن حوله يسبحون بحمد ربهم',
        series: 'سلسلة التفسير الموضوعي',
        type: 'video',
        duration: '51:29',
        durationSec: 3089,
        topic: 'التفسير والعقائد',
        era: 'أرشيف مرئي موثق',
        summary:
          'محاضرة مرئية تتناول دلالات آيات سورة غافر حول علاقة الملائكة بالمؤمنين وحقيقة التوبة والرحمة الإلهية.',
        keyPoints: [
          { time: '00:00', label: 'السياق القرآني في سورة غافر' },
          { time: '19:00', label: 'استغفار حملة العرش للمؤمنين' },
          { time: '40:15', label: 'آثار الإيمان والتوبة الصادقة' },
        ],
        youtubeId: '1VWun6uzhBs',
        youtubeSearchUrl: ytWatch('1VWun6uzhBs'),
        archiveUrl: 'https://al-waely.net',
      },
      {
        id: 'waeli-v2',
        title: 'مختارات من بحوث الشيخ الوائلي في الصلاة والأرزاق والأسرة',
        series: 'الموسوعة المنبرية الكاملة',
        type: 'video',
        duration: '5:43:44',
        durationSec: 20624,
        topic: 'التفسير والاجتماع',
        era: 'أرشيف مرئي موسع',
        summary:
          'تجميع متواصل لأبرز المجالس الفكرية والاجتماعية للشيخ الوائلي حول بناء الأسرة وقوانين الرزق والعبادة.',
        keyPoints: [
          { time: '00:00', label: 'أحكام الرزق والبركة في القرآن' },
          { time: '01:45:00', label: 'التوازن الأسري وتربية الأبناء' },
          { time: '03:30:00', label: 'التربية الروحية بالصلاة' },
        ],
        youtubeId: 'lREHkSla10E',
        youtubeSearchUrl: ytWatch('lREHkSla10E'),
        archiveUrl: 'https://shiaonlinelibrary.com',
      },
    ],
  },
  {
    id: 'kamal-alhaydari',
    name: 'السيد كمال الحيدري',
    honorific: 'آية الله والمفكر الإسلامي',
    city: 'كربلاء · قم المقدسة',
    specialty: 'العقائد والفكر',
    eraLabel: 'معاصر (مواليد 1956م)',
    photo: '/images/scholars/kamal-alhaydari.jpg',
    websiteLabel: 'alhaydari.com',
    websiteUrl: 'https://alhaydari.com',
    instagramLabel: '@kamalalhaidari',
    instagramUrl: 'https://www.instagram.com/kamalalhaidari',
    shortBio:
      'عالم دين ومفكر معاصر اشتهر بدروسه الحوزوية في الفلسفة والعرفان وبرامجه الحوارية في العقيدة وتجديد الفكر.',
    fullBio:
      'وُلد في كربلاء المقدسة ودرس في حوزتي النجف الأشرف وقم المقدسة على يد كبار الأعلام كالسيد محمد باقر الصدر والسيد الخوئي. قدّم مئات السلاسل في التفسير الموضوعي، الفلسفة الإسلامية، علم الكلام الجديد، ومراجعات في التراث الحديثي.',
    youtubeChannelSearch: ytSearch('دروس ومحاضرات السيد كمال الحيدري'),
    officialArchiveUrl: 'https://alhaydari.com',
    officialArchiveName: 'الموقع الرسمي للسيد كمال الحيدري',
    audioCountLabel: '+1,200 درس صوتي',
    videoCountLabel: '+950 حلقة مرئية',
    books: [
      {
        title: 'أصول التفسير والتأويل',
        category: 'علوم القرآن',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
      {
        title: 'دروس في الحكمة المتعالية',
        category: 'الفلسفة والعرفان',
        platformName: 'مكتبة نور الرقمية',
        platformUrl: 'https://www.noorlib.ir',
      },
      {
        title: 'منطق فهم القرآن',
        category: 'مناهج التفسير',
        platformName: 'مكتبة مدرسة الفقاهة',
        platformUrl: 'https://lib.eshia.ir',
      },
    ],
    audioLectures: [
      {
        id: 'haydari-a1',
        title: 'مطارحات في تجديد الفكر الديني (1)',
        series: 'برنامج تجديد الفكر',
        type: 'audio',
        duration: '44:16',
        durationSec: 2656,
        topic: 'العقائد والفكر',
        era: 'محاضرات فكرية',
        summary:
          'تأصيل منهجي لضوابط التجديد في فهم التراث الديني والتمييز بين الثوابت القرآنية والمتغيرات التاريخية.',
        keyPoints: [
          { time: '00:00', label: 'مفهوم التجديد وضوابطه المنهجية' },
          { time: '16:15', label: 'مركزية القرآن الكريم في المنظومة المعرفية' },
          { time: '32:40', label: 'تحديات الفكر الإسلامي المعاصر' },
        ],
        youtubeId: 'vgrlAMyQZ24',
        youtubeSearchUrl: ytWatch('vgrlAMyQZ24'),
        archiveUrl: 'https://alhaydari.com',
      },
      {
        id: 'haydari-a2',
        title: 'مطارحات في العقيدة — حقيقة الموت والبرزخ',
        series: 'مطارحات في العقيدة',
        type: 'audio',
        duration: '53:46',
        durationSec: 3226,
        topic: 'الفلسفة والعقائد',
        era: 'حلقات حوارية',
        summary:
          'بحث فلسفي وقرآني حول معنى الموت باعتباره انتقالاً ونشأة روحية جديدة لا عدماً محضاً.',
        keyPoints: [
          { time: '00:00', label: 'تعريف الموت في القرآن والفلسفة' },
          { time: '18:50', label: 'تجرد النفس وبقاؤها بعد الموت' },
          { time: '38:10', label: 'تطبيقات قرآنية حول البرزخ' },
        ],
        youtubeId: '9gAE6-TLlxE',
        youtubeSearchUrl: ytWatch('9gAE6-TLlxE'),
        archiveUrl: 'https://alhaydari.com',
      },
    ],
    videoLectures: [
      {
        id: 'haydari-v1',
        title: 'من هو أول ما خلق الله؟ — دراسة حديثية وكلامية',
        series: 'برنامج مطارحات في العقيدة',
        type: 'video',
        duration: '55:18',
        durationSec: 3318,
        topic: 'العقائد والحديث',
        era: 'حلقات تلفزيونية',
        summary:
          'عرض ومناقشة لأقوال الفلاسفة والمتكلمين والمحدثين حول حقيقة الصادر الأول والنور المحمدي في الروايات.',
        keyPoints: [
          { time: '00:00', label: 'الروايات الواردة في أول المخلوقات' },
          { time: '22:00', label: 'التحليل الفلسفي لقاعدة الواحد' },
          { time: '41:30', label: 'الجمع بين النصوص الروائية' },
        ],
        youtubeId: 'y0Zw7uuJHs8',
        youtubeSearchUrl: ytWatch('y0Zw7uuJHs8'),
        archiveUrl: 'https://alhaydari.com',
      },
      {
        id: 'haydari-v2',
        title: 'مقتطف حواري من برنامج مطارحات في العقيدة',
        series: 'مطارحات في العقيدة',
        type: 'video',
        duration: '01:24',
        durationSec: 84,
        topic: 'العقائد',
        era: 'حلقات تلفزيونية',
        summary:
          'مقطع حواري مباشر يوضح أهمية إتاحة الوقت الكافي للبحث العلمي وتفصيل الأدلة في الحوارات العقدية.',
        keyPoints: [
          { time: '00:00', label: 'المداخلة الحوارية' },
          { time: '00:45', label: 'توجيه الحوار العلمي' },
        ],
        youtubeId: 'hkFkLcA-OXk',
        youtubeSearchUrl: ytWatch('hkFkLcA-OXk'),
        archiveUrl: 'https://alhaydari.com',
      },
    ],
  },
  {
    id: 'habib-alkadhimi',
    name: 'الشيخ حبيب الكاظمي',
    honorific: 'العالم والمربي الأخلاقي',
    city: 'الكويت · النجف الأشرف وقم',
    specialty: 'الأخلاق والسلوك',
    eraLabel: 'معاصر',
    photo: '/images/scholars/habib-alkadhimi.jpg',
    websiteLabel: 'alseraj.net',
    websiteUrl: 'https://alseraj.net',
    instagramLabel: 'ينشر عبر موقع شبكة السراج وقناة المعارف (لا يوجد حساب شخصي)',
    instagramUrl: null,
    shortBio:
      'أحد أبرز المربين الروحيين في العالم الإسلامي، اشتهر بمحاضراته في تهذيب النفس وأسرار الصلاة والتدبر القرآني.',
    fullBio:
      'تلقى علومه الحوزوية في النجف الأشرف وقم المقدسة وتتلمذ على يد كبار العرفاء والفقهاء كالشيخ محمد تقي بهجت والشيخ الوحيد الخراساني. تميز بأسلوبه التربوي الهادئ المؤثر الذي يربط بين السلوك العملي والآيات القرآنية والأدعية المأثورة.',
    youtubeChannelSearch: 'https://www.youtube.com/@habibalkazemi',
    officialArchiveUrl: 'https://alseraj.net',
    officialArchiveName: 'شبكة السراج في الطريق إلى الله',
    audioCountLabel: '+890 محاضرة صوتية',
    videoCountLabel: '+640 حلقة مرئية',
    books: [
      {
        title: 'الوصايا الأربعون',
        category: 'الأخلاق والسلوك',
        platformName: 'شبكة السراج',
        platformUrl: 'https://alseraj.net',
      },
      {
        title: 'أسرار الصلاة وحضور القلب',
        category: 'العبادات والعرفان',
        platformName: 'مكتبة الروضة الحيدرية',
        platformUrl: 'https://www.haydarya.com',
      },
      {
        title: 'وقفات مع سورة الفجر',
        category: 'التدبر القرآني',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
    ],
    audioLectures: [
      {
        id: 'kadhimi-a1',
        title: 'ثقافة التعامل مع النفس والآخرين',
        series: 'سلسلة التوجيه التربوي',
        type: 'audio',
        duration: '20:53',
        durationSec: 1253,
        topic: 'الأخلاق والسلوك',
        era: 'محاضرات السراج',
        summary:
          'إرشادات عملية للاتزان النفسي وحسن المعاشرة مع الأهل والمجتمع وضبط الانفعالات اليومية.',
        keyPoints: [
          { time: '00:00', label: 'معرفة النفس ومواطن الضعف' },
          { time: '08:15', label: 'الرفق والمداراة في التعامل' },
          { time: '15:30', label: 'ثمرات الصفاء الباطني' },
        ],
        youtubeId: 'oF_BYiODnpU',
        youtubeSearchUrl: ytWatch('oF_BYiODnpU'),
        archiveUrl: 'https://alseraj.net',
      },
      {
        id: 'kadhimi-a2',
        title: 'رحلة في تهذيب النفس وتزكيتها',
        series: 'برنامج تزكية النفوس',
        type: 'audio',
        duration: '39:19',
        durationSec: 2359,
        topic: 'الأخلاق والعرفان',
        era: 'محاضرات تربوية',
        summary:
          'خطوات عملية لمراقبة القلب وتصفية النية والارتقاء الروحي عبر الذكر والمحاسبة اليومية.',
        keyPoints: [
          { time: '00:00', label: 'أولوية التزكية في البعثة النبوية' },
          { time: '16:40', label: 'مراحل المجاهدة والمراقبة' },
          { time: '30:00', label: 'الحفاظ على المكتسبات الروحية' },
        ],
        youtubeId: 'I_pAKWCJMLw',
        youtubeSearchUrl: ytWatch('I_pAKWCJMLw'),
        archiveUrl: 'https://alseraj.net',
      },
    ],
    videoLectures: [
      {
        id: 'kadhimi-v1',
        title: 'كيف نواجه الشهوات في هذا العصر؟',
        series: 'سلسلة الحصانة الإيمانية',
        type: 'video',
        duration: '49:51',
        durationSec: 2991,
        topic: 'الأخلاق والشباب',
        era: 'قناة المعارف والسراج',
        summary:
          'معالجة واقعية وتربوية لسبل صيانة القلب والعين والفكر في عصر الانفتاح الرقمي والفتن.',
        keyPoints: [
          { time: '00:00', label: 'تشخيص التحديات المعاصرة' },
          { time: '17:20', label: 'سلاح الاستعانة بالله والحياء' },
          { time: '35:50', label: 'توجيهات عملية للشباب' },
        ],
        youtubeId: '_oAGB0dmYzs',
        youtubeSearchUrl: ytWatch('_oAGB0dmYzs'),
        archiveUrl: 'https://alseraj.net',
      },
      {
        id: 'kadhimi-v2',
        title: 'هل القرب من الله سبحانه يختص بالعرفاء؟',
        series: 'تأملات في السلوك إلى الله',
        type: 'video',
        duration: '55:18',
        durationSec: 3318,
        topic: 'السلوك والروحانيات',
        era: 'لقاءات مرئية',
        summary:
          'بيان ميسّر يفتح باب الأمل لكل مؤمن في نيل القرب الإلهي عبر أداء الفرائض والصدق في النية.',
        keyPoints: [
          { time: '00:00', label: 'باب القرب مفتوح للجميع' },
          { time: '20:10', label: 'أهمية الإخلاص في الأعمال اليومية' },
          { time: '40:40', label: 'أثر الدعاء والمناجاة' },
        ],
        youtubeId: 'Fa75m6QJVQ4',
        youtubeSearchUrl: ytWatch('Fa75m6QJVQ4'),
        archiveUrl: 'https://alseraj.net',
      },
    ],
  },
  {
    id: 'muneer-alkhabbaz',
    name: 'السيد منير الخباز',
    honorific: 'آية الله والباحث الفلسفي',
    city: 'القطيف · النجف الأشرف',
    specialty: 'العقائد والفكر',
    eraLabel: 'معاصر',
    photo: '/images/scholars/muneer-alkhabbaz.jpg',
    websiteLabel: 'alkhabaaz.com',
    websiteUrl: 'https://alkhabaaz.com',
    instagramLabel: '@almoneerorg',
    instagramUrl: 'https://www.instagram.com/almoneerorg',
    shortBio:
      'عالم دين ومحاضر فكري بارز يتميز بعمق الطرح الفلسفي والعقائدي ومعالجة قضايا الأسرة وفلسفة التاريخ.',
    fullBio:
      'تدرج في الدراسات الحوزوية العليا في النجف الأشرف وقم، ويُعد من أبرز الأساتذة والمفكرين المعاصرين في الساحة الخليجية والعراقية. تتسم محاضراته بالجمع بين الدقة العلمية الحوزوية ومخاطبة تساؤلات الشباب والجامعة.',
    youtubeChannelSearch: ytSearch('السيد منير الخباز محاضرات كاملة'),
    officialArchiveUrl: 'https://alkhabaaz.com',
    officialArchiveName: 'شبكة المنير — الموقع الرسمي',
    audioCountLabel: '+760 محاضرة صوتية',
    videoCountLabel: '+580 محاضرة مرئية',
    books: [
      {
        title: 'الرافد في علم الأصول',
        category: 'أصول الفقه',
        platformName: 'مكتبة مدرسة الفقاهة',
        platformUrl: 'https://lib.eshia.ir',
      },
      {
        title: 'المنبر الحسيني وقضايا العصر',
        category: 'الفكر الإسلامي',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
    ],
    audioLectures: [
      {
        id: 'khabbaz-a1',
        title: 'أين عدالة الله تعالى في الأرض؟',
        series: 'سلسلة العقيدة العقلانية',
        type: 'audio',
        duration: '39:41',
        durationSec: 2381,
        topic: 'الفلسفة والعقائد',
        era: 'محاضرات فكرية',
        summary:
          'معالجة كلامية وفلسفية لمسألة الشرور والابتلاءات في الكون والرد على الشبهات حول العدل الإلهي.',
        keyPoints: [
          { time: '00:00', label: 'طبيعة الابتلاء في النظام الكوني' },
          { time: '15:00', label: 'التمييز بين الشر الذاتي والنسبي' },
          { time: '29:30', label: 'الحكمة من تنوع الأقدار' },
        ],
        youtubeId: 'nS3Ld4F2Tsk',
        youtubeSearchUrl: ytWatch('nS3Ld4F2Tsk'),
        archiveUrl: 'https://alkhabaaz.com',
      },
      {
        id: 'khabbaz-a2',
        title: 'حاجتنا لعلاج الجفاف الروحي',
        series: 'مجالس شهر صفر 1446هـ',
        type: 'audio',
        duration: '1:05:15',
        durationSec: 3915,
        topic: 'التربية والروحانيات',
        era: 'محاضرات القطيف',
        summary:
          'تحليل لأسباب القسوة والفتور الروحي في الحياة المعاصرة، وبيان سبل إحياء القلب بالقرآن والذكر.',
        keyPoints: [
          { time: '00:00', label: 'مظاهر الجفاف الروحي المعاصر' },
          { time: '24:25', label: 'أثر المادية في ضمور الوجدان' },
          { time: '48:00', label: 'روشتة العلاج الإيماني' },
        ],
        youtubeId: 'r4_yaF6DlTc',
        youtubeSearchUrl: ytWatch('r4_yaF6DlTc'),
        archiveUrl: 'https://alkhabaaz.com',
      },
    ],
    videoLectures: [
      {
        id: 'khabbaz-v1',
        title: 'كيف نشأ الكون؟ — حوار الفلسفة والعلم',
        series: 'بحوث في الخلق والتوحيد',
        type: 'video',
        duration: '52:07',
        durationSec: 3127,
        topic: 'الفلسفة والعقائد',
        era: 'محاضرات مرئية',
        summary:
          'دراسة مقارنة بين نظريات الفيزياء الكونية الحديثة والبرهان الفلسفي على حاجة الكون إلى مبدأ واجب الوجود.',
        keyPoints: [
          { time: '00:00', label: 'الكون بين الفيزياء والميتافيزيقا' },
          { time: '21:10', label: 'قانون العلية واستحالة التسلسل' },
          { time: '38:20', label: 'النظام الدقيق والغائية' },
        ],
        youtubeId: 'Vz1_7LyY8RM',
        youtubeSearchUrl: ytWatch('Vz1_7LyY8RM'),
        archiveUrl: 'https://alkhabaaz.com',
      },
      {
        id: 'khabbaz-v2',
        title: 'فلسفة آية الكرسي وأسرارها العقدية',
        series: 'التفسير الموضوعي للقرآن',
        type: 'video',
        duration: '46:52',
        durationSec: 2812,
        topic: 'التفسير',
        era: 'مجالس قرآنية',
        summary:
          'قراءة معمّقة في مفردات القيومية والعلم المحيط والكرسي في أعظم آية في كتاب الله.',
        keyPoints: [
          { time: '00:00', label: 'معنى الحي القيوم' },
          { time: '20:40', label: 'دلالة الكرسي وسعة العلم الإلهي' },
          { time: '37:10', label: 'لا إكراه في الدين' },
        ],
        youtubeId: '1OegmzgVhjg',
        youtubeSearchUrl: ytWatch('1OegmzgVhjg'),
        archiveUrl: 'https://alkhabaaz.com',
      },
    ],
  },
  {
    id: 'sabah-shabbar',
    name: 'السيد صباح شبر',
    honorific: 'عالم الدين وأستاذ الفقه',
    city: 'الكويت',
    specialty: 'الفقه والأصول',
    eraLabel: 'معاصر',
    photo: '/images/scholars/sabah-shabbar.jpg',
    websiteLabel: 'shiavoice.com',
    websiteUrl: 'https://shiavoice.com',
    instagramLabel: 'مجالس الكويت (لا يوجد حساب شخصي مستقل)',
    instagramUrl: null,
    shortBio:
      'فقيه ومحاضر بارز يُعنى بتدريس الأبحاث الفقهية العالية وشرح العروة الوثقى وتقديم البرامج الشرعية الميسرة.',
    fullBio:
      'نشأ في بيت علمي عريق بالكويت ودرس المقدمات والسطوح والبحث الخارج على أيدي كبار مراجع الحوزة. يُعرف بدروسه اليومية المنتظمة في الفقه والأصول وتفسير القرآن والإجابة عن المسائل الفقهية المعاصرة بأسلوب واضح رصين.',
    youtubeChannelSearch: ytSearch('السيد صباح شبر محاضرات ودروس'),
    officialArchiveUrl: 'https://shiavoice.com',
    officialArchiveName: 'أرشيف صوت الشيعة والمرجع الإلكتروني',
    audioCountLabel: '+980 درس ومحاضرة',
    videoCountLabel: '+720 حلقة مرئية',
    books: [
      {
        title: 'دروس في شرح العروة الوثقى',
        category: 'الفقه الاستدلالي',
        platformName: 'مكتبة مدرسة الفقاهة',
        platformUrl: 'https://lib.eshia.ir',
      },
      {
        title: 'فقه المعاملات المصرفية والمعاصرة',
        category: 'الفقه المعاصر',
        platformName: 'مكتبة نور الرقمية',
        platformUrl: 'https://www.noorlib.ir',
      },
    ],
    audioLectures: [
      {
        id: 'shabbar-a1',
        title: 'تعليق العمل على المشيئة الإلهية — الحكم المستوحاة من قصة ذي القرنين',
        series: 'التفسير والفقه التربوي',
        type: 'audio',
        duration: '24:00',
        durationSec: 1440,
        topic: 'التفسير والفقه',
        era: 'دروس الكويت',
        summary:
          'استنباط الدروس العملية والفقهية في التواضع والاعتراف بالفضل الإلهي من قصة ذي القرنين في سورة الكهف.',
        keyPoints: [
          { time: '00:00', label: 'تأمل في قوله: هذا رحمة من ربي' },
          { time: '09:30', label: 'الأخذ بالأسباب مع التوكل' },
          { time: '18:15', label: 'العبرة في العمل الصالح' },
        ],
        youtubeId: 'zxELSvqCi_Y',
        youtubeSearchUrl: ytWatch('zxELSvqCi_Y'),
        archiveUrl: 'https://shiavoice.com',
      },
      {
        id: 'shabbar-a2',
        title: 'مسائل فقهية حول القرآن — أحكام وآداب التعامل مع المصحف',
        series: 'مسائل فقهية ميسرة',
        type: 'audio',
        duration: '19:48',
        durationSec: 1188,
        topic: 'الفقه العباداتي',
        era: 'حلقات فقهية',
        summary:
          'بيان شرعي دقيق لأحكام مسّ كتابة القرآن الكريم، الطهارة، واحترام المصحف الشريف في التطبيقات الرقمية والورقية.',
        keyPoints: [
          { time: '00:00', label: 'حرمة مس الخط القرآني دون طهارة' },
          { time: '08:40', label: 'حكم القراءة من الهاتف المحمول' },
          { time: '14:50', label: 'آداب التلاوة والحفظ' },
        ],
        youtubeId: 'KRyyyiMfo5Y',
        youtubeSearchUrl: ytWatch('KRyyyiMfo5Y'),
        archiveUrl: 'https://lib.eshia.ir',
      },
    ],
    videoLectures: [
      {
        id: 'shabbar-v1',
        title: 'ليتفقهوا في الدين — حكم شرعي مستفاد من قصة روائية',
        series: 'برنامج ليتفقهوا في الدين',
        type: 'video',
        duration: '26:30',
        durationSec: 1590,
        topic: 'الفقه والاستنباط',
        era: 'دروس مرئية',
        summary:
          'شرح تعليمي لطريقة استخراج الحكم الشرعي من النصوص الروائية مع تطبيق عملي واضح وميسر.',
        keyPoints: [
          { time: '00:00', label: 'عرض الرواية وسندها' },
          { time: '10:45', label: 'دلالة الألفاظ الفقهية' },
          { time: '20:10', label: 'التطبيق الشرعي المعاصر' },
        ],
        youtubeId: 'EadizasB6-Y',
        youtubeSearchUrl: ytWatch('EadizasB6-Y'),
        archiveUrl: 'https://lib.eshia.ir',
      },
      {
        id: 'shabbar-v2',
        title: 'عشرة أجوبة فقهية قصيرة ومفيدة',
        series: 'الاستفتاءات الشرعية',
        type: 'video',
        duration: '13:50',
        durationSec: 830,
        topic: 'الفقه اليومي',
        era: 'لقاءات أسبوعية',
        summary:
          'إجابات مركزة ومباشرة عن أبرز المسائل الشرعية المتكررة في الطهارة والصلاة والمعاملات.',
        keyPoints: [
          { time: '00:00', label: 'مسائل الوضوء والصلاة' },
          { time: '06:00', label: 'أحكام الخمس والزكاة' },
          { time: '10:30', label: 'توضيحات في المعاملات' },
        ],
        youtubeId: 'vvOO3bR58b4',
        youtubeSearchUrl: ytWatch('vvOO3bR58b4'),
        archiveUrl: 'https://shiavoice.com',
      },
    ],
  },
  {
    id: 'jafar-alibrahimi',
    name: 'الشيخ جعفر الإبراهيمي',
    honorific: 'الخطيب الحسيني',
    city: 'النجف وكربلاء · العراق',
    specialty: 'المنبر الحسيني والسيرة',
    eraLabel: 'معاصر',
    photo: '/images/scholars/jafar-alibrahimi.jpg',
    websiteLabel: 'youtube.com/@Jaafar.AlIbrahimi',
    websiteUrl: 'https://www.youtube.com/@Jaafar.AlIbrahimi',
    instagramLabel: 'ينشر عبر القناة الرسمية وشبكات المنبر الحسيني',
    instagramUrl: null,
    shortBio:
      'خطيب حسيني جماهيري بارز تتميز مجالسه بملامسة الهموم الاجتماعية واستخلاص العِبر التاريخية والأخلاقية.',
    fullBio:
      'يُعد من أشهر خطباء المنبر الحسيني في العراق والعالم العربي، عُرف بصوته المؤثر وقدرته على مزج القصيدة الحسينية بالعظة الاجتماعية والتاريخية، وله مشاركات واسعة في العتبات المقدسة والمحافل الكبرى.',
    youtubeChannelSearch: 'https://www.youtube.com/@Jaafar.AlIbrahimi',
    officialArchiveUrl: 'https://www.youtube.com/@Jaafar.AlIbrahimi',
    officialArchiveName: 'القناة الرسمية للشيخ جعفر الإبراهيمي',
    audioCountLabel: '+610 مجلساً صوتياً',
    videoCountLabel: '+520 مجلساً مرئياً',
    books: [
      {
        title: 'ملامح الخطاب الحسيني المعاصر',
        category: 'السيرة والخطابة',
        platformName: 'مكتبة العتبة الحسينية',
        platformUrl: 'https://imamhussain.org',
      },
    ],
    audioLectures: [
      {
        id: 'ibrahimi-a1',
        title: 'محاضرة توجيهية وأخلاقية — الشيخ جعفر الإبراهيمي',
        series: 'مجالس التوجيه الاجتماعي',
        type: 'audio',
        duration: '53:33',
        durationSec: 3213,
        topic: 'الأخلاق والاجتماع',
        era: 'مجالس العراق',
        summary:
          'مجلس حسيني مؤثر يتناول إصلاح العلاقات الاجتماعية والالتزام بالورع وتقوى الله في السر والعلن.',
        keyPoints: [
          { time: '00:00', label: 'القيم الأخلاقية في الأسرة' },
          { time: '22:00', label: 'مراقبة النفس في المعاملات' },
          { time: '40:20', label: 'المصيبة الحسينية والدروس المستفادة' },
        ],
        youtubeId: 'zvDW8gT2kss',
        youtubeSearchUrl: ytWatch('zvDW8gT2kss'),
        archiveUrl: 'https://www.youtube.com/@Jaafar.AlIbrahimi',
      },
      {
        id: 'ibrahimi-a2',
        title: 'الوعد الإلهي للمؤمنين والصابرين',
        series: 'ليالي محرم الحرام',
        type: 'audio',
        duration: '56:33',
        durationSec: 3393,
        topic: 'السيرة الحسينية',
        era: 'المجالس الحسينية',
        summary:
          'تأمل في سنة الله في نصرة الحق وثبات المؤمنين أمام البلاء مستلهماً مواقف أصحاب الحسين عليه السلام.',
        keyPoints: [
          { time: '00:00', label: 'صدق الوعد الإلهي في القرآن' },
          { time: '23:45', label: 'عاقبة الصبر واليقين' },
          { time: '42:00', label: 'النعي والمقتل' },
        ],
        youtubeId: 'tyLy39afhNU',
        youtubeSearchUrl: ytWatch('tyLy39afhNU'),
        archiveUrl: 'https://www.youtube.com/@Jaafar.AlIbrahimi',
      },
    ],
    videoLectures: [
      {
        id: 'ibrahimi-v1',
        title: 'من السنن الكونية: لكل موسى فرعون',
        series: 'محاضرات الصحن الحسيني',
        type: 'video',
        duration: '1:00:34',
        durationSec: 3634,
        topic: 'التاريخ والقرآن',
        era: 'مجلس مرئي كامل',
        summary:
          'قراءة تاريخية وقرآنية في صراع الحق والباطل عبر العصور، وكيف ينصر الله المستضعفين بالبصيرة.',
        keyPoints: [
          { time: '00:00', label: 'قوانين الصراع في القرآن الكريم' },
          { time: '25:10', label: 'دور الوعي الشعبي في مقاومة الطغيان' },
          { time: '45:00', label: 'ثورة كربلاء امتداد لخط الأنبياء' },
        ],
        youtubeId: 'SxUZIwPOSo8',
        youtubeSearchUrl: ytWatch('SxUZIwPOSo8'),
        archiveUrl: 'https://www.youtube.com/@Jaafar.AlIbrahimi',
      },
    ],
  },
  {
    id: 'baqer-alfali',
    name: 'السيد محمد باقر الفالي',
    honorific: 'الخطيب الحسيني (رحمه الله)',
    city: 'كربلاء المقدسة · العراق',
    specialty: 'المنبر الحسيني والسيرة',
    eraLabel: '1957 – 2023م',
    photo: '/images/scholars/baqer-alfali.jpg',
    websiteLabel: 'shiavoice.com',
    websiteUrl: 'https://shiavoice.com',
    instagramLabel: 'أرشيف المنبر الحسيني (توفي 2023م — لا يوجد حساب شخصي)',
    instagramUrl: null,
    shortBio:
      'أحد أبرز أعمدة المنبر الحسيني في العقود الأخيرة، عُرف بنبرته الحماسية وجولاته التبليغية والدفاع عن الشعائر.',
    fullBio:
      'وُلد في كربلاء المقدسة ودرس في حوزتي النجف وقم وحصل على شهادة جامعية في العلوم السياسية. امتاز خطابه بالحيوية والجمع بين التاريخ والأدب وإحياء الشعائر الحسينية في العراق والخليج وأوروبا وأمريكا.',
    youtubeChannelSearch: ytSearch('السيد محمد باقر الفالي محاضرات كاملة'),
    officialArchiveUrl: 'https://shiavoice.com',
    officialArchiveName: 'أرشيف صوت الشيعة والمنبر الحسيني',
    audioCountLabel: '+780 محاضرة صوتية',
    videoCountLabel: '+690 محاضرة مرئية',
    books: [
      {
        title: 'النهضة الحسينية في الضمير الإنساني',
        category: 'الشعائر والتاريخ',
        platformName: 'مكتبة العتبة الحسينية',
        platformUrl: 'https://imamhussain.org',
      },
    ],
    audioLectures: [
      {
        id: 'fali-a1',
        title: 'حسن الخلق وأثره في تقريب القلوب',
        series: 'سلسلة المحاضرات الأخلاقية',
        type: 'audio',
        duration: '57:02',
        durationSec: 3422,
        topic: 'الأخلاق والاجتماع',
        era: 'محرم 1437هـ',
        summary:
          'مجلس تربوي يسلط الضوء على مكانة الأخلاق الحسنة في ثقل الميزان يوم القيامة وسيرة النبي وآله.',
        keyPoints: [
          { time: '00:00', label: 'الخلق الحسن يبلغ درجة الصائم القائم' },
          { time: '22:15', label: 'مواقف من حلم الأئمة المعصومين' },
          { time: '42:40', label: 'الخاتمة الحسينية' },
        ],
        youtubeId: 'Cd90-LjSZjw',
        youtubeSearchUrl: ytWatch('Cd90-LjSZjw'),
        archiveUrl: 'https://shiavoice.com',
      },
      {
        id: 'fali-a2',
        title: 'آثار العمل الصالح في الدنيا والآخرة',
        series: 'مجالس 1441هـ',
        type: 'audio',
        duration: '56:49',
        durationSec: 3409,
        topic: 'العقيدة والسلوك',
        era: 'محاضرات منبرية',
        summary:
          'استعراض لثمرات الطاعات والصدقات وصلة الرحم في تيسير أمور الدنيا ونور البرزخ والآخرة.',
        keyPoints: [
          { time: '00:00', label: 'تأثير النية في مضاعفة الأجر' },
          { time: '21:15', label: 'حفظ الأعمال من المحبطات' },
          { time: '41:00', label: 'الدرس الحسيني' },
        ],
        youtubeId: 'A4RTAwftfxo',
        youtubeSearchUrl: ytWatch('A4RTAwftfxo'),
        archiveUrl: 'https://shiavoice.com',
      },
    ],
    videoLectures: [
      {
        id: 'fali-v1',
        title: 'معادلة الدنيا والآخرة في ميزان القرآن',
        series: 'المحاضرات الكبرى',
        type: 'video',
        duration: '1:34:37',
        durationSec: 5677,
        topic: 'السيرة والعقائد',
        era: 'أرشيف مرئي كامل',
        summary:
          'محاضرة شاملة توازن بين السعي المشروع في عمارة الدنيا وجعلها مزرعة للآخرة دون غفلة.',
        keyPoints: [
          { time: '00:00', label: 'ذم الدنيا لمن يركن إليها' },
          { time: '34:30', label: 'استثمار العمر في الباقيات الصالحات' },
          { time: '1:10:00', label: 'المجلس الحسيني' },
        ],
        youtubeId: 'XX1gWMlATV0',
        youtubeSearchUrl: ytWatch('XX1gWMlATV0'),
        archiveUrl: 'https://imamhussain.org',
      },
    ],
  },
  {
    id: 'abdulhamid-almuhajer',
    name: 'الشيخ عبد الحميد المهاجر',
    honorific: 'عميد الخطابة المعاصرة',
    city: 'كربلاء المقدسة · العراق',
    specialty: 'المنبر الحسيني والسيرة',
    eraLabel: 'معاصر',
    photo: '/images/scholars/abdulhamid-almuhajer.jpg',
    websiteLabel: 'al-mohajir.com',
    websiteUrl: 'http://al-mohajir.com',
    instagramLabel: 'القناة الرسمية على يوتيوب والموقع الرسمي',
    instagramUrl: null,
    shortBio:
      'من أشهر خطباء المنبر الحسيني، أسس كلية الإمام الحسين للخطابة وقدم مئات السلاسل الفضائية التاريخية والعقدية.',
    fullBio:
      'وُلد في كربلاء المقدسة وارتقى المنبر منذ شبابه المبكر. عُرف بأسلوبه الهادئ المتزن، وغزارة مادته التاريخية والروائية، وانتشار مجالسه الواسع عبر الفضائيات في العالم الإسلامي.',
    youtubeChannelSearch: 'https://www.youtube.com/@Al-muhajir',
    officialArchiveUrl: 'http://al-mohajir.com',
    officialArchiveName: 'الموقع الرسمي للشيخ عبد الحميد المهاجر',
    audioCountLabel: '+850 مجلساً صوتياً',
    videoCountLabel: '+740 حلقة مرئية',
    books: [
      {
        title: 'دروس في فن الخطابة الحسينية',
        category: 'أدب المنبر',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
    ],
    audioLectures: [
      {
        id: 'muhajer-a1',
        title: 'ماذا يفعل الاستغفار في حياة المؤمن؟',
        series: 'المجالس التربوية',
        type: 'audio',
        duration: '13:22',
        durationSec: 802,
        topic: 'التربية والأخلاق',
        era: 'محاضرات مختارة',
        summary:
          'تأمل في وعود القرآن الكريم للمستغفرين في تفريج الكروب وزيادة الرزق ونزول الرحمات.',
        keyPoints: [
          { time: '00:00', label: 'فقلت استغفروا ربكم إنه كان غفارا' },
          { time: '05:40', label: 'شروط الاستغفار الصادق' },
          { time: '10:15', label: 'ثمار التوبة في الأسرة' },
        ],
        youtubeId: 'c-0xNGDAkGg',
        youtubeSearchUrl: ytWatch('c-0xNGDAkGg'),
        archiveUrl: 'http://al-mohajir.com',
      },
      {
        id: 'muhajer-a2',
        title: 'دعاء الصباح بصوت الشيخ عبد الحميد المهاجر',
        series: 'الأدعية المأثورة',
        type: 'audio',
        duration: '11:21',
        durationSec: 681,
        topic: 'الأدعية والروحانيات',
        era: 'أرشيف صوتي',
        summary:
          'قراءة خاشعة لدعاء الصباح المروي عن أمير المؤمنين علي بن أبي طالب عليه السلام.',
        keyPoints: [
          { time: '00:00', label: 'مطلع الدعاء يا من دلع لسان الصباح' },
          { time: '06:00', label: 'الابتهال وطلب المغفرة' },
        ],
        youtubeId: 'W2dDckptbVs',
        youtubeSearchUrl: ytWatch('W2dDckptbVs'),
        archiveUrl: 'http://al-mohajir.com',
      },
    ],
    videoLectures: [
      {
        id: 'muhajer-v1',
        title: 'الإنسان في عوالم البرزخ وما بعد الموت',
        series: 'محاضرات العقيدة والآخرة',
        type: 'video',
        duration: '58:28',
        durationSec: 3508,
        topic: 'العقيدة والسلوك',
        era: 'أرشيف مرئي',
        summary:
          'بيان روائي وتفسيري لمراحل البرزخ، مرافقة الأعمال الصالحة، والرجاء برحمة الله وشفاعة أهل البيت.',
        keyPoints: [
          { time: '00:00', label: 'العمل الصالح هو الزاد الحقيقي' },
          { time: '24:00', label: 'عالم البرزخ في القرآن والحديث' },
          { time: '44:10', label: 'الاستعداد للقاء الله' },
        ],
        youtubeId: 'qbb-pgplfMk',
        youtubeSearchUrl: ytWatch('qbb-pgplfMk'),
        archiveUrl: 'http://al-mohajir.com',
      },
    ],
  },
  {
    id: 'mohammad-sanqoor',
    name: 'الشيخ محمد صنقور',
    honorific: 'أستاذ البحث الخارج',
    city: 'الدراز · البحرين',
    specialty: 'الفقه والأصول',
    eraLabel: 'معاصر',
    photo: '/images/scholars/mohammad-sanqoor.jpg',
    websiteLabel: 'alhodacenter.com',
    websiteUrl: 'https://www.alhodacenter.com',
    instagramLabel: 'ينشر عبر موقع مركز الهدى للدراسات (لا يوجد حساب شخصي)',
    instagramUrl: null,
    shortBio:
      'عالم دين بحريني بارز ورئيس حوزة الهدى، له شروح معمّقة في البحث الخارج والفقه والأصول والتفسير.',
    fullBio:
      'من الشخصيات العلمية البارزة في البحرين، يرأس حوزة الهدى للدراسات الإسلامية ويؤم المصلين في جامع الإمام الصادق عليه السلام بالدراز. قدّم عشرات المؤلفات والبحوث العلمية في الفقه الاستدلالي وأصول الفقه والمنطق وتفسير القرآن الكريم.',
    youtubeChannelSearch: ytSearch('الشيخ محمد صنقور دروس ومحاضرات'),
    officialArchiveUrl: 'https://www.alhodacenter.com',
    officialArchiveName: 'مركز الهدى للدراسات الإسلامية',
    audioCountLabel: '+1,400 درس حوزوي',
    videoCountLabel: '+480 محاضرة مرئية',
    books: [
      {
        title: 'المعجم الأصولي',
        category: 'أصول الفقه',
        platformName: 'مكتبة مدرسة الفقاهة',
        platformUrl: 'https://lib.eshia.ir',
      },
      {
        title: 'تأملات في العقيدة والقرآن',
        category: 'التفسير والعقائد',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
    ],
    audioLectures: [
      {
        id: 'sanqoor-a1',
        title: 'حديث حول التوفيق الإلهي وأسبابه',
        series: 'التوجيه الإيماني',
        type: 'audio',
        duration: '27:29',
        durationSec: 1649,
        topic: 'الأخلاق والفقه',
        era: 'جامع الإمام الصادق — البحرين',
        summary:
          'تحليل علمي لمفهوم التوفيق الإلهي وعلاقته بإرادة العبد وبذل الجهد في الطاعات وطلب العلم.',
        keyPoints: [
          { time: '00:00', label: 'معنى التوفيق في الروايات' },
          { time: '11:50', label: 'موانع التوفيق الروحي' },
          { time: '21:00', label: 'الدعاء وطلب العون الإلهي' },
        ],
        youtubeId: 'GKT4KubMhvI',
        youtubeSearchUrl: ytWatch('GKT4KubMhvI'),
        archiveUrl: 'https://www.alhodacenter.com',
      },
      {
        id: 'sanqoor-a2',
        title: 'آداب المجالس الحسينية وضوابطها الشرعية',
        series: 'محاضرات محرم',
        type: 'audio',
        duration: '1:18:44',
        durationSec: 4724,
        topic: 'الفقه والشعائر',
        era: 'البحرين',
        summary:
          'تأصيل فقهي وتربوي لأدب الحضور في المجالس الحسينية والارتقاء بمستوى الوعي والخشوع فيها.',
        keyPoints: [
          { time: '00:00', label: 'الغاية التربوية من المجلس الحسيني' },
          { time: '28:00', label: 'ضوابط النقد والالتزام الشرعي' },
          { time: '55:10', label: 'أثر المجالس في إصلاح المجتمع' },
        ],
        youtubeId: 'pj7Fxs-TY34',
        youtubeSearchUrl: ytWatch('pj7Fxs-TY34'),
        archiveUrl: 'https://www.alhodacenter.com',
      },
    ],
    videoLectures: [
      {
        id: 'sanqoor-v1',
        title: 'السيدة فاطمة (ع) وآية التطهير — دراسة استدلالية',
        series: 'الليالي الفاطمية',
        type: 'video',
        duration: '1:20:18',
        durationSec: 4818,
        topic: 'العقائد والتفسير',
        era: 'البحرين',
        summary:
          'بحث علمي مستفيض في تفسير آية التطهير ومقام الصديقة الزهراء عليها السلام في النصوص المعتبرة.',
        keyPoints: [
          { time: '00:00', label: 'تحليل سياق آية التطهير' },
          { time: '31:20', label: 'مناقشة الأقوال التفسيرية' },
          { time: '59:15', label: 'دلالات العصمة والطهارة' },
        ],
        youtubeId: 'ShZWmtWPMns',
        youtubeSearchUrl: ytWatch('ShZWmtWPMns'),
        archiveUrl: 'https://www.alhodacenter.com',
      },
    ],
  },
  {
    id: 'murtadha-alqazwini',
    name: 'السيد مرتضى القزويني',
    honorific: 'العالم المفسر والخطيب',
    city: 'كربلاء المقدسة · العراق',
    specialty: 'التفسير والقرآن',
    eraLabel: 'معاصر',
    photo: '/images/scholars/murtadha-alqazwini.jpg',
    websiteLabel: 'alqazwini.org',
    websiteUrl: 'http://www.alqazwini.org',
    instagramLabel: 'ينشر عبر مجموعة الإمام الحسين الإعلامية والموقع الرسمي',
    instagramUrl: null,
    shortBio:
      'خطيب ومفسر للقرآن الكريم، اشتهر بدروسه اليومية في التفسير من الصحن الحسيني الشريف عبر الفضائيات.',
    fullBio:
      'ينتمي إلى أسرة آل القزويني العلمية العريقة في كربلاء المقدسة. قضى عقوداً في التبليغ داخل العراق والولايات المتحدة، ويقدم تفسيراً يومياً متواصلاً للقرآن الكريم يجمع بين الرواية والموعظة الأخلاقية المباشرة.',
    youtubeChannelSearch: ytSearch('السيد مرتضى القزويني تفسير القران'),
    officialArchiveUrl: 'http://www.alqazwini.org',
    officialArchiveName: 'الموقع الرسمي للسيد مرتضى القزويني',
    audioCountLabel: '+1,100 درس تفسير',
    videoCountLabel: '+900 حلقة مرئية',
    books: [
      {
        title: 'نداء القرآن في تربية الإنسان',
        category: 'التفسير والتربية',
        platformName: 'مكتبة العتبة الحسينية',
        platformUrl: 'https://imamhussain.org',
      },
    ],
    audioLectures: [
      {
        id: 'qazwini-a1',
        title: 'من وحي القرآن: تفسير سورة ق',
        series: 'دروس الصحن الحسيني الشريف',
        type: 'audio',
        duration: '41:39',
        durationSec: 2499,
        topic: 'التفسير',
        era: 'كربلاء المقدسة',
        summary:
          'تفسير ميسّر لآيات سورة ق يركز على مشاهد البعث والحساب ورقابة الملائكة لأعمال الإنسان.',
        keyPoints: [
          { time: '00:00', label: 'تلاوة الآيات وبيان المفردات' },
          { time: '16:30', label: 'ما يلفظ من قول إلا لديه رقيب عتيد' },
          { time: '31:10', label: 'العبرة التربوية للمجتمع' },
        ],
        youtubeId: 'UA6mWbAcpcQ',
        youtubeSearchUrl: ytWatch('UA6mWbAcpcQ'),
        archiveUrl: 'http://www.alqazwini.org',
      },
      {
        id: 'qazwini-a2',
        title: 'من وحي القرآن: تفسير سورة النصر',
        series: 'دروس الصحن الحسيني الشريف',
        type: 'audio',
        duration: '53:27',
        durationSec: 3207,
        topic: 'التفسير',
        era: 'كربلاء المقدسة',
        summary:
          'تأملات في أسباب نزول سورة النصر ودلالات التسبيح والاستغفار عند تحقق الفتح الإلهي.',
        keyPoints: [
          { time: '00:00', label: 'بشارة الفتح والنصر' },
          { time: '22:00', label: 'روايات أهل البيت في السورة' },
          { time: '40:00', label: 'الدرس الأخلاقي في التواضع' },
        ],
        youtubeId: '6G6ZzBfZvrg',
        youtubeSearchUrl: ytWatch('6G6ZzBfZvrg'),
        archiveUrl: 'http://www.alqazwini.org',
      },
    ],
    videoLectures: [
      {
        id: 'qazwini-v1',
        title: 'من وحي القرآن: تفسير سورة الواقعة',
        series: 'مجالس التفسير في الصحن الحسيني',
        type: 'video',
        duration: '41:52',
        durationSec: 2512,
        topic: 'التفسير والقرآن',
        era: 'كربلاء المقدسة',
        summary:
          'وقفة تفسيرية مع آيات سورة الواقعة حول أصناف الناس يوم القيامة ومقام السابقين المقربين.',
        keyPoints: [
          { time: '00:00', label: 'مراتب أهل الجنة في السورة' },
          { time: '17:00', label: 'الأعمال الموجبة للقرب الإلهي' },
          { time: '31:45', label: 'موعظة وختام المجلس' },
        ],
        youtubeId: '0bQEz4_MX3Q',
        youtubeSearchUrl: ytWatch('0bQEz4_MX3Q'),
        archiveUrl: 'http://www.alqazwini.org',
      },
    ],
  },
  {
    id: 'ahmed-salman',
    name: 'الشيخ أحمد سلمان',
    honorific: 'الباحث والمحاور العقائدي',
    city: 'تونس · النجف الأشرف',
    specialty: 'العقائد والفكر',
    eraLabel: 'معاصر',
    photo: '/images/scholars/ahmed-salman.jpg',
    websiteLabel: 'linktr.ee/sh_ahmad_salman',
    websiteUrl: 'https://linktr.ee/sh_ahmad_salman',
    instagramLabel: 'متاح عبر البوابة الرسمية (sh_ahmad_salman)',
    instagramUrl: 'https://linktr.ee/sh_ahmad_salman',
    shortBio:
      'باحث إسلامي ومؤسس مركز أهل البيت في تونس، تلقى علومه في النجف الأشرف واشتهر بالحوارات العقائدية الموثقة.',
    fullBio:
      'وُلد في تونس لأب سعودي وأم تونسية، ودرس في حوزة النجف الأشرف. عُرف بقدرته الفائقة على استحضار المصادر والمخطوطات في المناظرات والحوارات المذهبية العلمية الهادئة عبر المنصات الرقمية والقنوات الفضائية.',
    youtubeChannelSearch: 'https://www.youtube.com/@Ahmdi_media',
    officialArchiveUrl: 'https://linktr.ee/sh_ahmad_salman',
    officialArchiveName: 'بوابة الحسابات الرسمية للشيخ أحمد سلمان',
    audioCountLabel: '+340 محاضرة صوتية',
    videoCountLabel: '+410 حلقة مرئية',
    books: [
      {
        title: 'أبحاث في علم الرجال والحديث المقارن',
        category: 'علم الحديث والرجال',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
    ],
    audioLectures: [
      {
        id: 'salman-a1',
        title: 'دور الإمام الهادي (ع) في إنقاذ العقل المسلم',
        series: 'السيرة التاريخية والفكرية',
        type: 'audio',
        duration: '43:24',
        durationSec: 2604,
        topic: 'التاريخ والعقائد',
        era: 'محاضرات علمية',
        summary:
          'قراءة في التحديات الكلامية والسياسية في عصر الإمام علي الهادي عليه السلام ودوره في تحصين العقيدة.',
        keyPoints: [
          { time: '00:00', label: 'الظروف الفكرية في القرن الثالث الهجري' },
          { time: '18:30', label: 'الزيارة الجامعة الكبيرة كوثيقة عقدية' },
          { time: '33:15', label: 'تأصيل منهج الوكالة والمرجعية' },
        ],
        youtubeId: 'eGWuUi9u-JQ',
        youtubeSearchUrl: ytWatch('eGWuUi9u-JQ'),
        archiveUrl: 'https://linktr.ee/sh_ahmad_salman',
      },
      {
        id: 'salman-a2',
        title: 'المناظرة العلمية من الفكرة إلى التوثيق',
        series: 'حوارات فكرية',
        type: 'audio',
        duration: '1:36:37',
        durationSec: 5797,
        topic: 'المناظرات',
        era: 'لقاءات موثقة',
        summary:
          'استعراض لمنهجية التوثيق العلمي في المناظرات المذهبية وأهمية الرجوع إلى الأصول والطبعات المعتمدة.',
        keyPoints: [
          { time: '00:00', label: 'آداب الحوار العلمي الهادئ' },
          { time: '35:00', label: 'قواعد التحقق من النصوص' },
          { time: '1:10:00', label: 'نماذج وتجارب عملية' },
        ],
        youtubeId: 'skIch0HXCTg',
        youtubeSearchUrl: ytWatch('skIch0HXCTg'),
        archiveUrl: 'https://linktr.ee/sh_ahmad_salman',
      },
    ],
    videoLectures: [
      {
        id: 'salman-v1',
        title: 'حوار شيعة وسنة — المنهج الموضوعي في قراءة التراث',
        series: 'حوارات فكرية معاصرة',
        type: 'video',
        duration: '1:24:09',
        durationSec: 5049,
        topic: 'المناظرات والحوار',
        era: 'لقاء مرئي كامل',
        summary:
          'وضع قواعد موضوعية للحوار الإسلامي القائم على احترام النصوص، والالتزام بالإنصاف، والبعد عن التعصب.',
        keyPoints: [
          { time: '00:00', label: 'شروط الباحث المنصف' },
          { time: '28:00', label: 'قراءة النص في سياقه التاريخي' },
          { time: '55:00', label: 'أمثلة تطبيقية من كتب التراث' },
        ],
        youtubeId: 'V196TI6nJa8',
        youtubeSearchUrl: ytWatch('V196TI6nJa8'),
        archiveUrl: 'https://linktr.ee/sh_ahmad_salman',
      },
    ],
  },
  {
    id: 'mohammad-reza-alshirazi',
    name: 'السيد محمد رضا الشيرازي',
    honorific: 'العالم الفقيه والزاهد (رحمه الله)',
    city: 'كربلاء · قم المقدسة',
    specialty: 'الأخلاق والسلوك',
    eraLabel: '1959 – 2008م',
    photo: '/images/scholars/mohammad-reza-alshirazi.jpg',
    websiteLabel: 'alshirazi.org',
    websiteUrl: 'https://alshirazi.org',
    instagramLabel: 'أرشيف التراث عبر alshirazi.org (توفي 2008م — لا يوجد حساب شخصي)',
    instagramUrl: null,
    shortBio:
      'فقيه وعالم رباني عُرف بغزارة العلم والزهد والأخلاق الرفيعة وله شروح عميقة في التفسير والأصول والتربية.',
    fullBio:
      'النجل الأكبر للمرجع السيد محمد الشيرازي، وُلد في كربلاء وقضى حياته في التدريس الحوزوي والبحث الخارج في قم المقدسة. ترك أثراً بالغاً في قلوب المستمعين عبر محاضراته الهادئة في السلوك والتواضع والتهذيب.',
    youtubeChannelSearch: ytSearch('السيد محمد رضا الشيرازي محاضرات'),
    officialArchiveUrl: 'https://alshirazi.org',
    officialArchiveName: 'بوابة تراث آل الشيرازي الرسمية',
    audioCountLabel: '+540 درس ومحاضرة',
    videoCountLabel: '+310 محاضرة مرئية',
    books: [
      {
        title: 'التدبر في القرآن',
        category: 'التفسير والتربية',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
      {
        title: 'الرسول الأعظم قدوة وأسوة',
        category: 'السيرة النبوية',
        platformName: 'شبكة رافد',
        platformUrl: 'https://rafed.net',
      },
    ],
    audioLectures: [
      {
        id: 'shirazi-a1',
        title: 'تربية النفس طريق حسن الخاتمة',
        series: 'سلسلة التوجيهات التربوية',
        type: 'audio',
        duration: '06:21',
        durationSec: 381,
        topic: 'الأخلاق والسلوك',
        era: 'قم المقدسة',
        summary:
          'كلمة روحانية موجزة ومؤثرة حول أهمية الاستعداد للآخرة عبر تقويم السلوك اليومي وتنقية السريرة.',
        keyPoints: [
          { time: '00:00', label: 'العلاقة بين الاستقامة وحسن العاقبة' },
          { time: '03:10', label: 'المداومة على محاسبة النفس' },
        ],
        youtubeId: 'e9Wad8KF4tA',
        youtubeSearchUrl: ytWatch('e9Wad8KF4tA'),
        archiveUrl: 'https://alshirazi.org',
      },
      {
        id: 'shirazi-a2',
        title: 'ومضات — التعامل الصحيح مع الدنيا',
        series: 'سلسلة ومضات',
        type: 'audio',
        duration: '31:08',
        durationSec: 1868,
        topic: 'الأخلاق والزهد',
        era: 'قم المقدسة',
        summary:
          'نظرة متوازنة للعمل في الدنيا باعتبارها وسيلة للخير والبناء مع حفظ القلب من التعلق المذموم.',
        keyPoints: [
          { time: '00:00', label: 'الدنيا مزرعة الآخرة' },
          { time: '14:20', label: 'حقيقة الزهد في مدرسة أهل البيت' },
          { time: '24:00', label: 'الإنفاق وحب الخير للناس' },
        ],
        youtubeId: 'hz8KZa_Sikc',
        youtubeSearchUrl: ytWatch('hz8KZa_Sikc'),
        archiveUrl: 'https://alshirazi.org',
      },
    ],
    videoLectures: [
      {
        id: 'shirazi-v1',
        title: 'ومضات — كيف نكون من الموفقين؟',
        series: 'سلسلة ومضات التربوية',
        type: 'video',
        duration: '1:01:50',
        durationSec: 3710,
        topic: 'التربية والأخلاق',
        era: 'أرشيف مرئي موثق',
        summary:
          'محاضرة تربوية شاملة تبين أسباب التوفيق في العلم والعمل والعبادة، بدءاً من بر الوالدين وحسن الظن بالله.',
        keyPoints: [
          { time: '00:00', label: 'مفتاح التوفيق: النية الخالصة' },
          { time: '24:50', label: 'أثر الدعاء ورضا الوالدين' },
          { time: '45:10', label: 'تنظيم الوقت والعمل الصالح' },
        ],
        youtubeId: 'tXOXoBXvLCQ',
        youtubeSearchUrl: ytWatch('tXOXoBXvLCQ'),
        archiveUrl: 'https://alshirazi.org',
      },
    ],
  },
  {
    id: 'fadhel-almalki',
    name: 'الشيخ فاضل المالكي',
    honorific: 'المرجع والخطيب الإسلامي',
    city: 'طويريج · النجف الأشرف',
    specialty: 'الفقه والأصول',
    eraLabel: 'معاصر',
    photo: '/images/scholars/fadhel-almalki.jpg',
    websiteLabel: 'lib.eshia.ir',
    websiteUrl: 'https://lib.eshia.ir',
    instagramLabel: '@fadhil_al_maliki',
    instagramUrl: 'https://www.instagram.com/fadhil_al_maliki',
    shortBio:
      'عالم دين وخطيب يجمع بين الدقة الحوزوية والأسلوب الأكاديمي، تتلمذ على يد السيد الخوئي والسيد الصدر.',
    fullBio:
      'وُلد في قضاء الهندية بالعراق ودرس في حوزة النجف الأشرف على يد كبار أساطين الفقه والأصول. يشتهر بمحاضراته التحليلية التي تعالج قضايا العقيدة، الاقتصاد الإسلامي، والفقه السياسي والحضاري.',
    youtubeChannelSearch: ytSearch('الشيخ فاضل المالكي محاضرات'),
    officialArchiveUrl: 'https://www.instagram.com/fadhil_al_maliki',
    officialArchiveName: 'المكتب الرسمي للشيخ فاضل المالكي',
    audioCountLabel: '+620 محاضرة صوتية',
    videoCountLabel: '+390 محاضرة مرئية',
    books: [
      {
        title: 'القواعد الفقهية وتطبيقاتها',
        category: 'الفقه والأصول',
        platformName: 'مكتبة مدرسة الفقاهة',
        platformUrl: 'https://lib.eshia.ir',
      },
    ],
    audioLectures: [
      {
        id: 'malki-a1',
        title: 'أزمات الشباب وحلولها في المنظور الإسلامي',
        series: 'سلسلة قضايا الشباب',
        type: 'audio',
        duration: '59:44',
        durationSec: 3584,
        topic: 'الفقه والفكر',
        era: 'محاضرات منبرية',
        summary:
          'تحليل علمي واجتماعي لأبرز التحديات التي يواجهها الشباب المعاصر، مع حلول فقهية وتربوية واقعية.',
        keyPoints: [
          { time: '00:00', label: 'تشخيص الأزمات النفسية والفكرية' },
          { time: '22:00', label: 'الحصانة بالمعرفة والعمل' },
          { time: '44:40', label: 'دور الأسرة والمجتمع' },
        ],
        youtubeId: 'JTiAjueTrWo',
        youtubeSearchUrl: ytWatch('JTiAjueTrWo'),
        archiveUrl: 'https://lib.eshia.ir',
      },
      {
        id: 'malki-a2',
        title: 'دعاء الصباح بصوت الشيخ فاضل المالكي',
        series: 'الأدعية والزيارات',
        type: 'audio',
        duration: '10:21',
        durationSec: 621,
        topic: 'الأدعية',
        era: 'أرشيف صوتي',
        summary:
          'تلاوة روحانية مؤثرة لدعاء الصباح المأثور عن أمير المؤمنين عليه السلام.',
        keyPoints: [
          { time: '00:00', label: 'استفتاح الدعاء' },
          { time: '05:30', label: 'مناجاة التوكل والرجاء' },
        ],
        youtubeId: '1Ri8oh4BKMM',
        youtubeSearchUrl: ytWatch('1Ri8oh4BKMM'),
        archiveUrl: 'https://www.instagram.com/fadhil_al_maliki',
      },
    ],
    videoLectures: [
      {
        id: 'malki-v1',
        title: 'محاضرة ليلة السادس من محرم الحرام — القيم الحسينية',
        series: 'مجالس محرم الحرام',
        type: 'video',
        duration: '1:05:42',
        durationSec: 3942,
        topic: 'السيرة والفقه',
        era: 'أرشيف مرئي',
        summary:
          'دراسة منبرية حول الأبعاد الحضارية والأخلاقية في مواقف أنصار الإمام الحسين عليه السلام.',
        keyPoints: [
          { time: '00:00', label: 'دلالات الثبات على الحق' },
          { time: '25:15', label: 'مقام الشباب في كربلاء' },
          { time: '48:30', label: 'الخلاصة الوجدانية' },
        ],
        youtubeId: 'e_fz0HnytWY',
        youtubeSearchUrl: ytWatch('e_fz0HnytWY'),
        archiveUrl: 'https://lib.eshia.ir',
      },
    ],
  },
  {
    id: 'ali-almilani',
    name: 'السيد علي الميلاني',
    honorific: 'آية الله المحقق والمتكلم',
    city: 'النجف · قم المقدسة',
    specialty: 'العقائد والفكر',
    eraLabel: 'معاصر',
    photo: '/images/scholars/ali-almilani.jpg',
    websiteLabel: 'al-milani.com',
    websiteUrl: 'https://al-milani.com',
    instagramLabel: 'ينشر عبر الموقع الرسمي al-milani.com (لا يوجد حساب شخصي)',
    instagramUrl: null,
    shortBio:
      'من أبرز المحققين المتخصصين في علم الكلام والعقائد الإمامية ومؤلف موسوعات توثيقية في الإمامة والحديث.',
    fullBio:
      'وُلد في النجف الأشرف وهو حفيد المرجع الكبير السيد محمد هادي الميلاني. كرّس حياته للتحقيق الكلامي والحديثي وإصدار الموسوعات العقائدية الموثقة بالرجوع إلى المخطوطات والأسانيد الأصلية.',
    youtubeChannelSearch: ytSearch('السيد علي الميلاني دروس ومحاضرات'),
    officialArchiveUrl: 'https://al-milani.com',
    officialArchiveName: 'الموقع الرسمي لآية الله السيد علي الميلاني',
    audioCountLabel: '+510 دروس كلامية',
    videoCountLabel: '+280 حلقة مرئية',
    books: [
      {
        title: 'نفحات الأزهار في خلاصة عبقات الأنوار',
        category: 'علم الكلام والحديث',
        platformName: 'مركز الأبحاث العقائدية',
        platformUrl: 'https://www.aqaed.com',
      },
      {
        title: 'تحقيقات في الإمامة والغدير',
        category: 'العقائد',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
    ],
    audioLectures: [
      {
        id: 'milani-a1',
        title: 'محاضرات في الإمامة ودفع شبهات المعاصرين (1)',
        series: 'دروس في علم الكلام',
        type: 'audio',
        duration: '51:29',
        durationSec: 3089,
        topic: 'علم الكلام',
        era: 'مركز الحقائق الإسلامية',
        summary:
          'تأصيل علمي لأدلة الإمامة في القرآن والسنة والرد المنهجي على الإشكالات الكلامية والحديثية.',
        keyPoints: [
          { time: '00:00', label: 'أهمية البحث الكلامي الموثق' },
          { time: '18:20', label: 'توثيق الأسانيد في كتب التراث' },
          { time: '36:45', label: 'أصول الحوار العقدي' },
        ],
        youtubeId: 'vcOjwY5p7QA',
        youtubeSearchUrl: ytWatch('vcOjwY5p7QA'),
        archiveUrl: 'https://al-milani.com',
      },
    ],
    videoLectures: [
      {
        id: 'milani-v1',
        title: 'مجلس ومحاضرة الليالي الفاطمية — جمادى الأولى',
        series: 'الدروس العقائدية والتاريخية',
        type: 'video',
        duration: '1:06:12',
        durationSec: 3972,
        topic: 'العقائد والتاريخ',
        era: 'دروس مرئية',
        summary:
          'تحقيق تاريخي وروائي حول سيرة الصديقة الطاهرة فاطمة الزهراء عليها السلام ومصادر توثيقها.',
        keyPoints: [
          { time: '00:00', label: 'الروايات التاريخية الموثقة' },
          { time: '25:50', label: 'مضامين الخطبة الفدكية' },
          { time: '48:10', label: 'الخلاصة العلمية' },
        ],
        youtubeId: 'diY4O45P9lM',
        youtubeSearchUrl: ytWatch('diY4O45P9lM'),
        archiveUrl: 'https://al-milani.com',
      },
    ],
  },
  {
    id: 'zaman-alhasnawi',
    name: 'الشيخ زمان الحسناوي',
    honorific: 'الخطيب والمحاضر القرآني',
    city: 'العراق',
    specialty: 'التفسير والقرآن',
    eraLabel: 'معاصر',
    photo: '/images/scholars/zaman-alhasnawi.jpg',
    websiteLabel: 'alkafeel.net',
    websiteUrl: 'https://alkafeel.net',
    instagramLabel: '@zamanalhasnawi',
    instagramUrl: 'https://www.instagram.com/zamanalhasnawi',
    shortBio:
      'من الخطباء المتميزين بالهدوء والعمق القرآني والربط الروحي بالزيارات المأثورة، صاحب سلاسل رمضانية واسعة الانتشار.',
    fullBio:
      'برز في السنوات الأخيرة كأحد أكثر الخطباء تأثيراً لدى فئة الشباب والباحثين، عبر سلاسل متكاملة في تدبر القرآن الكريم، شرح زيارة عاشوراء، وتأملات في سيرة المعصومين عليهم السلام بأسلوب وجداني رصين.',
    youtubeChannelSearch: ytSearch('الشيخ زمان الحسناوي محاضرات كاملة'),
    officialArchiveUrl: 'https://www.instagram.com/zamanalhasnawi',
    officialArchiveName: 'الحساب الرسمي للشيخ زمان الحسناوي',
    audioCountLabel: '+430 محاضرة صوتية',
    videoCountLabel: '+490 حلقة مرئية',
    books: [
      {
        title: 'إضاءات من سورة يوسف',
        category: 'التدبر القرآني',
        platformName: 'مكتبة الكفيل',
        platformUrl: 'https://alkafeel.net',
      },
    ],
    audioLectures: [
      {
        id: 'hasnawi-a1',
        title: 'إعجاز القرآن الكريم وبلاغته الروحية',
        series: 'السلاسل الرمضانية',
        type: 'audio',
        duration: '58:05',
        durationSec: 3485,
        topic: 'علوم القرآن',
        era: 'مجالس 1437هـ',
        summary:
          'وقفة تدبرية مع وجوه الإعجاز البياني والعلمي في القرآن الكريم وأثرها في ترسيخ اليقين.',
        keyPoints: [
          { time: '00:00', label: 'تحدي القرآن في البيان' },
          { time: '22:30', label: 'التناسب الموضوعي بين السور' },
          { time: '44:00', label: 'أثر التلاوة بتدبر' },
        ],
        youtubeId: 'aW0rCGxJLfA',
        youtubeSearchUrl: ytWatch('aW0rCGxJLfA'),
        archiveUrl: 'https://www.instagram.com/zamanalhasnawi',
      },
      {
        id: 'hasnawi-a2',
        title: 'رحلة التحول والصبر الإيجابي — 30 دقيقة',
        series: 'توجيهات للشباب',
        type: 'audio',
        duration: '30:42',
        durationSec: 1842,
        topic: 'التربية والسلوك',
        era: 'محاضرات مختارة',
        summary:
          'رسالة أمل وإرادة حول تجاوز الصعوبات بالاعتماد على الله وتطوير الذات بالعمل الصالح.',
        keyPoints: [
          { time: '00:00', label: 'أهمية البدايات الصادقة' },
          { time: '14:00', label: 'الصبر كوقود للنجاح' },
          { time: '24:00', label: 'خواتيم التوفيق' },
        ],
        youtubeId: 'tueTJEs5HSg',
        youtubeSearchUrl: ytWatch('tueTJEs5HSg'),
        archiveUrl: 'https://www.instagram.com/zamanalhasnawi',
      },
    ],
    videoLectures: [
      {
        id: 'hasnawi-v1',
        title: 'سلسلة محاضرات: الرحمة الإلهية',
        series: 'مجالس 1444هـ',
        type: 'video',
        duration: '54:18',
        durationSec: 3258,
        topic: 'العرفان والأخلاق',
        era: 'أرشيف مرئي',
        summary:
          'بيان سعة الرحمة الإلهية في القرآن والأدعية وكيفية تجلي الرحمة في تعامل المؤمن مع الخلق.',
        keyPoints: [
          { time: '00:00', label: 'كتب ربكم على نفسه الرحمة' },
          { time: '22:15', label: 'التراحم الأسري والاجتماعي' },
          { time: '40:40', label: 'مناجاة الرجاء' },
        ],
        youtubeId: 'xYBY7dlnjLg',
        youtubeSearchUrl: ytWatch('xYBY7dlnjLg'),
        archiveUrl: 'https://www.instagram.com/zamanalhasnawi',
      },
    ],
  },
  {
    id: 'hadi-almodarresi',
    name: 'السيد هادي المدرسي',
    honorific: 'المفكر والمفسر الإسلامي',
    city: 'كربلاء المقدسة',
    specialty: 'التفسير والقرآن',
    eraLabel: 'معاصر',
    photo: '/images/scholars/hadi-almodarresi.jpg',
    websiteLabel: 'modarresi.org',
    websiteUrl: 'https://www.modarresi.org',
    instagramLabel: '@hadialmodarresi',
    instagramUrl: 'https://www.instagram.com/hadialmodarresi',
    shortBio:
      'مفكر إسلامي بارز اشتهر بمحاضراته التربوية والتوجيهية للشباب والأسرة وتفسير القرآن بأسلوب عصري.',
    fullBio:
      'وُلد في كربلاء المقدسة وألّف عشرات الكتب في التربية، بناء الشخصية، علوم القرآن، والسيرة النبوية. تخاطب محاضراته مشكلات الشباب وتقدّم حلولاً إيمانية وعملية لبناء الذات والمجتمع.',
    youtubeChannelSearch: ytSearch('السيد هادي المدرسي محاضرات كاملة'),
    officialArchiveUrl: 'https://www.modarresi.org',
    officialArchiveName: 'الموقع الرسمي لمكتب السيد هادي المدرسي',
    audioCountLabel: '+720 محاضرة صوتية',
    videoCountLabel: '+650 حلقة مرئية',
    books: [
      {
        title: 'كيف تبني مستقبلك؟',
        category: 'التنمية والتربية',
        platformName: 'شبكة الفكر',
        platformUrl: 'https://alfeker.net',
      },
      {
        title: 'من هدى القرآن',
        category: 'التفسير',
        platformName: 'مكتبة يعسوب الدين',
        platformUrl: 'https://yasoob.com',
      },
    ],
    audioLectures: [
      {
        id: 'modarresi-a1',
        title: 'هل الرزق شأن الله أم أنه عمل الإنسان؟',
        series: 'محاضرات محرم',
        type: 'audio',
        duration: '49:20',
        durationSec: 2960,
        topic: 'التربية الإسلامية',
        era: 'محرم 1439هـ',
        summary:
          'توضيح قرآني يجمع بين السعي الجاد والأخذ بالأسباب وبين التوكل على الله الرزاق.',
        keyPoints: [
          { time: '00:00', label: 'التوكل كمحرك للعمل لا للتكاسل' },
          { time: '19:20', label: 'أسباب البركة في الرزق' },
          { time: '35:00', label: 'التوازن بين الجهد واليقين' },
        ],
        youtubeId: 'Qlt6k5KzTCs',
        youtubeSearchUrl: ytWatch('Qlt6k5KzTCs'),
        archiveUrl: 'https://www.modarresi.org',
      },
      {
        id: 'modarresi-a2',
        title: 'تطهير النفس من أدرانها',
        series: 'سلسلة بناء الذات',
        type: 'audio',
        duration: '21:07',
        durationSec: 1267,
        topic: 'الأخلاق والتربية',
        era: 'برامج توجيهية',
        summary:
          'خطوات عملية لتصفية القلب من الحسد والغضب والأنانية وتنميته بالمحبة والإخلاص.',
        keyPoints: [
          { time: '00:00', label: 'أهمية سلامة الصدر' },
          { time: '11:00', label: 'طرق التخلص من الآفات الباطنية' },
        ],
        youtubeId: 'NIL_M_C8L0w',
        youtubeSearchUrl: ytWatch('NIL_M_C8L0w'),
        archiveUrl: 'https://www.modarresi.org',
      },
    ],
    videoLectures: [
      {
        id: 'modarresi-v1',
        title: 'الأخلاق الحسنة — قصص وعبر واقعية',
        series: 'لقاءات فكرية وتربوية',
        type: 'video',
        duration: '54:07',
        durationSec: 3247,
        topic: 'الأخلاق والتربية',
        era: 'حلقات مرئية',
        summary:
          'مجموعة من القصص والشواهد المؤثرة حول أثر حسن الخلق والصفح في إصلاح القلوب والمجتمع.',
        keyPoints: [
          { time: '00:00', label: 'قوة الكلمة الطيبة' },
          { time: '21:40', label: 'مواقف من سيرة النبي وأهل البيت' },
          { time: '39:20', label: 'وصايا عملية للشباب' },
        ],
        youtubeId: 'JSd91KQg1zk',
        youtubeSearchUrl: ytWatch('JSd91KQg1zk'),
        archiveUrl: 'https://www.modarresi.org',
      },
    ],
  },
];
