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
    shortBio:
      'مرجع أساسي في الخطابة الحسينية الواعية التي تجمع بين الأدب والتاريخ والتفسير والتحليل العلمي الرصين.',
    fullBio:
      'وُلد في النجف الأشرف ونشأ في حوزتها العلمية، وحصل على الدكتوراه من جامعة القاهرة. يُلقّب بعميد المنبر الحسيني لما أحدثه من نقلة نوعية في الخطاب الديني القائم على الاستدلال القرآني، والتحليل الاجتماعي، والأدب العربي الرفيع.',
    youtubeChannelSearch: ytSearch('محاضرات الشيخ أحمد الوائلي كاملة'),
    officialArchiveUrl: 'https://shiaonlinelibrary.com',
    officialArchiveName: 'أرشيف التراث الوائلي والمكتبة الشيعية',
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
        title: 'فلسفة العبادة وبناء الشخصية الرسالية',
        series: 'أرشيف المحاضرات الرمضانية',
        type: 'audio',
        duration: '46:15',
        durationSec: 2775,
        topic: 'الفكر الإسلامي',
        era: '1989م · دمشق',
        summary:
          'تحليل قرآني معمّق لمعنى العبودية الاختيارية وأثرها في تحرير الإنسان من التبعية والهوى، مع شواهد من نهج البلاغة.',
        keyPoints: [
          { time: '00:00', label: 'التمهيد القرآني ومفهوم العبودية' },
          { time: '14:20', label: 'أثر الصلاة في توازن الفرد والمجتمع' },
          { time: '31:05', label: 'شواهد من خطبة المتقين في نهج البلاغة' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ احمد الوائلي فلسفة العبادة'),
        archiveUrl: 'https://shiaonlinelibrary.com',
      },
      {
        id: 'waeli-a2',
        title: 'منهج الإمام الصادق (ع) في ترسيخ المدارس العلمية',
        series: 'سيرة المعصومين عليهم السلام',
        type: 'audio',
        duration: '51:40',
        durationSec: 3100,
        topic: 'التاريخ والعقائد',
        era: '1992م · لندن',
        summary:
          'قراءة تاريخية في الظروف السياسية والفكرية لعصر الإمام الصادق عليه السلام وكيف أسس لنهضة علمية استقطبت آلاف الفقهاء.',
        keyPoints: [
          { time: '00:00', label: 'التحولات الفكرية في القرن الثاني الهجري' },
          { time: '18:50', label: 'دور التلامذة والرواة في حفظ التراث' },
          { time: '37:10', label: 'المناظرات العلمية مع الاتجاهات الكلامية' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ احمد الوائلي الامام الصادق'),
        archiveUrl: 'https://alfeker.net',
      },
      {
        id: 'waeli-a3',
        title: 'حرية الفكر والاجتهاد في الإسلام',
        series: 'محاضرات عاشوراء الخالدة',
        type: 'audio',
        duration: '44:10',
        durationSec: 2650,
        topic: 'الفقه والفكر',
        era: '1994م',
        summary:
          'بحث حول مكانة العقل في التشريع الإسلامي، وحدود الاجتهاد المنضبط، وأهمية إعمال الفكر في فهم النصوص الشرعية.',
        keyPoints: [
          { time: '00:00', label: 'مكانة العقل كرسول باطني' },
          { time: '15:30', label: 'الفرق بين الرأي الشخصي والاجتهاد المنهجي' },
          { time: '33:45', label: 'النهضة الحسينية كحركة إحياء للوعي' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ احمد الوائلي حرية الفكر في الاسلام'),
        archiveUrl: 'https://lib.eshia.ir',
      },
    ],
    videoLectures: [
      {
        id: 'waeli-v1',
        title: 'تأملات في قوله تعالى: إنما يريد الله ليذهب عنكم الرجس',
        series: 'سلسلة التفسير الموضوعي',
        type: 'video',
        duration: '54:20',
        durationSec: 3260,
        topic: 'التفسير والعقائد',
        era: 'أرشيف مرئي موثق',
        summary:
          'محاضرة مرئية متكاملة تتناول دلالات آية التطهير من الناحيتين اللغوية والتفسيرية واستعراض أقوال المفسرين.',
        keyPoints: [
          { time: '00:00', label: 'السياق اللغوي لآية التطهير' },
          { time: '19:00', label: 'روايات حديث الكساء في المصادر' },
          { time: '40:15', label: 'العصمة ودورها في حفظ الرسالة' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ احمد الوائلي اية التطهير'),
        archiveUrl: 'https://www.aqaed.com',
      },
      {
        id: 'waeli-v2',
        title: 'الإنسان في القرآن الكريم — كرامته ومسؤوليته',
        series: 'مجالس شهر رمضان',
        type: 'video',
        duration: '49:05',
        durationSec: 2945,
        topic: 'التفسير والأخلاق',
        era: 'أرشيف مرئي موثق',
        summary:
          'استعراض لمقومات الكرامة الإنسانية في القرآن وكيف يرتقي الإنسان عبر العلم والعمل الصالح.',
        keyPoints: [
          { time: '00:00', label: 'ولقد كرمنا بني آدم' },
          { time: '21:10', label: 'الأمانة والمسؤولية الاجتماعية' },
          { time: '39:00', label: 'التربية الروحية في شهر رمضان' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ احمد الوائلي الانسان في القران'),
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
    shortBio:
      'عالم دين ومفكر معاصر اشتهر بدروسه الحوزوية في الفلسفة والعرفان وبرامجه الحوارية في العقيدة وتجديد الفكر.',
    fullBio:
      'وُلد في كربلاء المقدسة ودرس في حوزتي النجف الأشرف وقم المقدسة على يد كبار الأعلام كالسيد محمد باقر الصدر والسيد الخوئي. قدّم مئات السلاسل في التفسير الموضوعي، الفلسفة الإسلامية، علم الكلام الجديد، ومراجعات في التراث الحديثي.',
    youtubeChannelSearch: ytSearch('دروس ومحاضرات السيد كمال الحيدري'),
    officialArchiveUrl: 'https://lib.eshia.ir',
    officialArchiveName: 'مكتبة مدرسة الفقاهة وموقع الأبحاث',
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
        title: 'مناهج التفسير عند مدرسة أهل البيت (ع)',
        series: 'دروس في أصول التفسير',
        type: 'audio',
        duration: '52:30',
        durationSec: 3150,
        topic: 'علوم القرآن',
        era: 'دروس البحث الحوزوي',
        summary:
          'تأصيل منهجي لضوابط فهم النص القرآني بالقرآن نفسه، ومعايير عرض الروايات على كتاب الله.',
        keyPoints: [
          { time: '00:00', label: 'أولوية المنهج القرآني في الاستدلال' },
          { time: '20:15', label: 'قاعدة العرض على الكتاب والسنة' },
          { time: '38:40', label: 'تطبيقات عملية في آيات العقيدة' },
        ],
        youtubeSearchUrl: ytSearch('السيد كمال الحيدري مناهج التفسير'),
        archiveUrl: 'https://lib.eshia.ir',
      },
      {
        id: 'haydari-a2',
        title: 'مدخل إلى علم الكلام الجديد وتحديات العصر',
        series: 'مباحث العقيدة المقارنة',
        type: 'audio',
        duration: '48:12',
        durationSec: 2892,
        topic: 'العقائد والفكر',
        era: 'محاضرات فكرية',
        summary:
          'استعراض لأبرز الإشكالات المعرفية المعاصرة وكيفية صياغة البرهان الكلامي بلغة فلسفية رصينة.',
        keyPoints: [
          { time: '00:00', label: 'الفرق بين الكلام القديم والجديد' },
          { time: '17:50', label: 'مسألة التوحيد الأفعالي والربوبي' },
          { time: '35:10', label: 'منهجية الحوار العلمي الهادئ' },
        ],
        youtubeSearchUrl: ytSearch('السيد كمال الحيدري علم الكلام الجديد'),
        archiveUrl: 'https://www.noorlib.ir',
      },
    ],
    videoLectures: [
      {
        id: 'haydari-v1',
        title: 'التوحيد في القرآن ونهج البلاغة',
        series: 'برنامج مطارحات في العقيدة',
        type: 'video',
        duration: '58:40',
        durationSec: 3520,
        topic: 'العقائد',
        era: 'حلقات تلفزيونية',
        summary:
          'دراسة مقارنة لمراتب التوحيد في الخطبة الأولى من نهج البلاغة وأساليب التنزيه القرآنية.',
        keyPoints: [
          { time: '00:00', label: 'أول الدين معرفته وكمال معرفته التصديق به' },
          { time: '24:00', label: 'نفي الصفات الزائدة على الذات' },
          { time: '45:30', label: 'الخلاصة في التوحيد النظري والعملي' },
        ],
        youtubeSearchUrl: ytSearch('السيد كمال الحيدري مطارحات في العقيدة التوحيد'),
        archiveUrl: 'https://www.aqaed.com',
      },
      {
        id: 'haydari-v2',
        title: 'السنن التاريخية في القرآن الكريم',
        series: 'محاضرات التفسير الموضوعي',
        type: 'video',
        duration: '45:55',
        durationSec: 2755,
        topic: 'التفسير والفكر',
        era: 'سلسلة قرآنية',
        summary:
          'قراءة في القوانين الإلهية الحاكمة على صعود الأمم وسقوطها كما قررها القرآن الكريم.',
        keyPoints: [
          { time: '00:00', label: 'مفهوم السنة التاريخية وثباتها' },
          { time: '19:15', label: 'دور الإرادة البشرية ضمن السنن' },
          { time: '34:40', label: 'عوامل النهوض الحضاري' },
        ],
        youtubeSearchUrl: ytSearch('السيد كمال الحيدري السنن التاريخية في القران'),
        archiveUrl: 'https://alfeker.net',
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
    shortBio:
      'أحد أبرز المربين الروحيين في العالم الإسلامي، اشتهر بمحاضراته في تهذيب النفس وأسرار الصلاة والتدبر القرآني.',
    fullBio:
      'تلقى علومه الحوزوية في النجف الأشرف وقم المقدسة وتتلمذ على يد كبار العرفاء والفقهاء كالشيخ محمد تقي بهجت والشيخ الوحيد الخراساني. تميز بأسلوبه التربوي الهادئ المؤثر الذي يربط بين السلوك العملي والآيات القرآنية والأدعية المأثورة.',
    youtubeChannelSearch: ytSearch('الشيخ حبيب الكاظمي محاضرات كاملة'),
    officialArchiveUrl: 'https://www.alseraj.net',
    officialArchiveName: 'شبكة السراج في الطريق إلى الله',
    audioCountLabel: '+890 محاضرة صوتية',
    videoCountLabel: '+640 حلقة مرئية',
    books: [
      {
        title: 'الوصايا الأربعون',
        category: 'الأخلاق والسلوك',
        platformName: 'شبكة السراج',
        platformUrl: 'https://www.alseraj.net',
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
        title: 'مقامات القلب في صلاة الليل والمناجاة',
        series: 'سلسلة أسرار العبادات',
        type: 'audio',
        duration: '36:40',
        durationSec: 2200,
        topic: 'الأخلاق والعرفان',
        era: 'توجيهات تربوية',
        summary:
          'إرشادات عملية للوصول إلى الخشوع وحضور القلب في الصلاة، وطرق معالجة الشرود الذهني أثناء العبادة.',
        keyPoints: [
          { time: '00:00', label: 'تهيئة القلب قبل التكبير' },
          { time: '14:15', label: 'معاني السكينة في السجود' },
          { time: '27:30', label: 'أثر الاستغفار في جلاء البصيرة' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ حبيب الكاظمي اسرار الصلاة'),
        archiveUrl: 'https://www.alseraj.net',
      },
      {
        id: 'kadhimi-a2',
        title: 'كيف نبني علاقة حية مع القرآن الكريم؟',
        series: 'برنامج تدبر الآيات',
        type: 'audio',
        duration: '41:20',
        durationSec: 2480,
        topic: 'التدبر القرآني',
        era: 'محاضرات رمضانية',
        summary:
          'خطوات عملية للانتقال من التلاوة اللفظية السريعة إلى القراءة التدبرية التي تحيي القلب وتغيّر السلوك.',
        keyPoints: [
          { time: '00:00', label: 'آداب تلاوة كتاب الله' },
          { time: '16:40', label: 'التفاعل الوجداني مع آيات الوعد والوعيد' },
          { time: '32:00', label: 'العمل بالآية ولو واحدة في اليوم' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ حبيب الكاظمي تدبر القران'),
        archiveUrl: 'https://www.alseraj.net',
      },
    ],
    videoLectures: [
      {
        id: 'kadhimi-v1',
        title: 'أربعون خطوة في تهذيب النفس وإصلاح الباطن',
        series: 'سلسلة الوصايا الأربعون',
        type: 'video',
        duration: '43:15',
        durationSec: 2595,
        topic: 'الأخلاق',
        era: 'برامج قناة المعارف والسراج',
        summary:
          'عرض تربوي متسلسل لأهم مداخل الشيطان على النفس البشرية وكيفية تحصين القلب بالذكر والمحاسبة اليومية.',
        keyPoints: [
          { time: '00:00', label: 'مبدأ المراقبة والمحاسبة' },
          { time: '17:20', label: 'ضبط اللسان والنظرة' },
          { time: '33:50', label: 'الرفقة الصالحة وأثرها في الثبات' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ حبيب الكاظمي تهذيب النفس'),
        archiveUrl: 'https://www.alseraj.net',
      },
      {
        id: 'kadhimi-v2',
        title: 'حلاوة الأنس بالله في ليالي الأزمات',
        series: 'تأملات في مناجاة الساجدين',
        type: 'video',
        duration: '38:50',
        durationSec: 2330,
        topic: 'السلوك والروحانيات',
        era: 'لقاءات مرئية',
        summary:
          'شرح تربوي لمقاطع من الصحيفة السجادية تبعث الطمأنينة والرضا في قلب المؤمن عند الشدائد.',
        keyPoints: [
          { time: '00:00', label: 'مفهوم التسليم والرضا بالقضاء' },
          { time: '15:10', label: 'قراءة في مناجاة الذاكرين' },
          { time: '29:40', label: 'تطبيقات عملية للسكينة النفسية' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ حبيب الكاظمي الانس بالله'),
        archiveUrl: 'https://www.haydarya.com',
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
    shortBio:
      'عالم دين ومحاضر فكري بارز يتميز بعمق الطرح الفلسفي والعقائدي ومعالجة قضايا الأسرة وفلسفة التاريخ.',
    fullBio:
      'تدرج في الدراسات الحوزوية العليا في النجف الأشرف وقم، ويُعد من أبرز الأساتذة والمفكرين المعاصرين في الساحة الخليجية والعراقية. تتسم محاضراته بالجمع بين الدقة العلمية الحوزوية ومخاطبة تساؤلات الشباب والجامعة.',
    youtubeChannelSearch: ytSearch('السيد منير الخباز محاضرات كاملة'),
    officialArchiveUrl: 'https://alfeker.net',
    officialArchiveName: 'مكتبة شبكة الفكر وأرشيف المحاضرات',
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
        title: 'إشكالية الإلحاد المعاصر وبراهين إثبات الصانع',
        series: 'سلسلة العقيدة العقلانية',
        type: 'audio',
        duration: '55:10',
        durationSec: 3310,
        topic: 'الفلسفة والعقائد',
        era: 'موسم محرم الحرام',
        summary:
          'مناقشة علمية وفلسفية لأدلة وجود الله من خلال قانون العلية والنظم الدقيق، والرد على شبهات المادية الحديثة.',
        keyPoints: [
          { time: '00:00', label: 'طبيعة الجدل الفكري المعاصر' },
          { time: '22:00', label: 'برهان الإمكان والوجوب بلغة ميسرة' },
          { time: '41:30', label: 'الغاية والمعنى في الوجود الإنساني' },
        ],
        youtubeSearchUrl: ytSearch('السيد منير الخباز الالحاد وبراهين الصانع'),
        archiveUrl: 'https://www.aqaed.com',
      },
      {
        id: 'khabbaz-a2',
        title: 'الهندسة القيمية للأسرة المسلمة في زمن التحولات',
        series: 'ندوات الأسرة والمجتمع',
        type: 'audio',
        duration: '47:30',
        durationSec: 2850,
        topic: 'التربية والاجتماع',
        era: 'محاضرات القطيف',
        summary:
          'دراسة قرآنية ونفسية لعناصر الاستقرار الأسري، وفن الحوار بين الزوجين، وتربية الأبناء على الحصانة الفكرية.',
        keyPoints: [
          { time: '00:00', label: 'المودة والرحمة كأساس بنيوي' },
          { time: '18:25', label: 'تحديات الفضاء الرقمي على النشء' },
          { time: '36:00', label: 'نموذج بيت النبوة وفاطمة الزهراء' },
        ],
        youtubeSearchUrl: ytSearch('السيد منير الخباز الاسرة المسلمة'),
        archiveUrl: 'https://alfeker.net',
      },
    ],
    videoLectures: [
      {
        id: 'khabbaz-v1',
        title: 'تفسير سورة الحجرات ومنظومة الأخلاق الاجتماعية',
        series: 'مجالس التفسير القرآني',
        type: 'video',
        duration: '50:45',
        durationSec: 3045,
        topic: 'التفسير',
        era: 'محاضرات رمضانية',
        summary:
          'قراءة تحليلية لآداب التواصل الاجتماعي في سورة الحجرات، وحرمة السخرية والتجسس وسوء الظن.',
        keyPoints: [
          { time: '00:00', label: 'ضابط التثبت من الأخبار والشائعات' },
          { time: '21:10', label: 'معيار التفاضل: إن أكرمكم عند الله أتقاكم' },
          { time: '38:20', label: 'حصانة المجتمع المؤمن' },
        ],
        youtubeSearchUrl: ytSearch('السيد منير الخباز سورة الحجرات'),
        archiveUrl: 'https://lib.eshia.ir',
      },
      {
        id: 'khabbaz-v2',
        title: 'أبعاد المشروع الإصلاحي في ثورة الإمام الحسين (ع)',
        series: 'ليالي عاشوراء',
        type: 'video',
        duration: '53:15',
        durationSec: 3195,
        topic: 'فلسفة التاريخ',
        era: 'موسم عاشوراء',
        summary:
          'قراءة معمّقة لخطاب كربلاء باعتباره مشروعاً إصلاحياً لإحياء الضمير الجماعي وإقامة العدل.',
        keyPoints: [
          { time: '00:00', label: 'تشخيص أزمة الأمة قبل كربلاء' },
          { time: '23:40', label: 'دلالات كلمة: إنما خرجت لطلب الإصلاح' },
          { time: '42:10', label: 'امتداد النهضة في ضمير الأجيال' },
        ],
        youtubeSearchUrl: ytSearch('السيد منير الخباز المشروع الاصلاحي الحسين'),
        archiveUrl: 'https://imamhussain.org',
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
    shortBio:
      'فقيه ومحاضر بارز يُعنى بتدريس الأبحاث الفقهية العالية وشرح العروة الوثقى وتقديم البرامج الشرعية الميسرة.',
    fullBio:
      'نشأ في بيت علمي عريق بالكويت ودرس المقدمات والسطوح والبحث الخارج على أيدي كبار مراجع الحوزة. يُعرف بدروسه اليومية المنتظمة في الفقه والأصول وتفسير القرآن والإجابة عن المسائل الفقهية المعاصرة بأسلوب واضح رصين.',
    youtubeChannelSearch: ytSearch('السيد صباح شبر محاضرات ودروس'),
    officialArchiveUrl: 'https://lib.eshia.ir',
    officialArchiveName: 'الأرشيف الفقهي ومحاضرات المعارف',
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
        title: 'فقه المعاملات المالية المعاصرة وضوابطها الشرعية',
        series: 'الدروس الفقهية الميسرة',
        type: 'audio',
        duration: '44:50',
        durationSec: 2690,
        topic: 'الفقه والأصول',
        era: 'دروس الكويت',
        summary:
          'توضيح شرعي مفصّل لأحكام البيع والشراء، المعاملات البنكية، المضاربة، والالتزامات المالية الحديثة.',
        keyPoints: [
          { time: '00:00', label: 'القاعدة الفقهية: أوفوا بالعقود' },
          { time: '16:30', label: 'التمييز بين القرض الربوي والتمويل المشروع' },
          { time: '33:15', label: 'أسئلة الجمهور وأجوبتها الفقهية' },
        ],
        youtubeSearchUrl: ytSearch('السيد صباح شبر فقه المعاملات'),
        archiveUrl: 'https://lib.eshia.ir',
      },
      {
        id: 'shabbar-a2',
        title: 'أحكام الصلاة وآداب الطهارة للمكلفين',
        series: 'سلسلة تفقهوا في الدين',
        type: 'audio',
        duration: '39:25',
        durationSec: 2365,
        topic: 'الفقه العباداتي',
        era: 'حلقات فقهية',
        summary:
          'شرح تطبيقي لمسائل الوضوء والغسل وأركان الصلاة والشكوك التي تطرأ على المصلي وكيفية علاجها بيسر.',
        keyPoints: [
          { time: '00:00', label: 'شرائط صحة الوضوء والتيمم' },
          { time: '15:40', label: 'أركان الصلاة وما تبطل به' },
          { time: '29:50', label: 'قواعد الشك والسهو' },
        ],
        youtubeSearchUrl: ytSearch('السيد صباح شبر احكام الصلاة'),
        archiveUrl: 'https://shiaonlinelibrary.com',
      },
    ],
    videoLectures: [
      {
        id: 'shabbar-v1',
        title: 'قواعد الاستنباط الفقهي من الكتاب والسنة',
        series: 'دروس الحوزة العلمية',
        type: 'video',
        duration: '47:15',
        durationSec: 2835,
        topic: 'أصول الفقه',
        era: 'دروس مرئية',
        summary:
          'مدخل تعليمي لعلم أصول الفقه يوضح كيفية الجمع بين الأدلة وتطبيق الأصول العملية في المستجدات.',
        keyPoints: [
          { time: '00:00', label: 'تعريف علم الأصول وموضوعه' },
          { time: '19:45', label: 'حجية الظواهر القرآنية وخبر الثقة' },
          { time: '36:10', label: 'الاستصحاب والبراءة في الفروع' },
        ],
        youtubeSearchUrl: ytSearch('السيد صباح شبر اصول الفقه'),
        archiveUrl: 'https://lib.eshia.ir',
      },
      {
        id: 'shabbar-v2',
        title: 'نظرة الإسلام إلى الحقوق الأسرية وصلة الرحم',
        series: 'محاضرات جامع الإمام الصادق',
        type: 'video',
        duration: '42:00',
        durationSec: 2520,
        topic: 'الفقه الاجتماعي',
        era: 'لقاءات أسبوعية',
        summary:
          'تأصيل شرعي وأخلاقي لحقوق الوالدين والزوجين والأبناء ومكانة صلة الرحم في البركة وطول العمر.',
        keyPoints: [
          { time: '00:00', label: 'الحقوق المتبادلة في الأسرة' },
          { time: '18:00', label: 'أحكام النفقة والمعاشرة بالمعروف' },
          { time: '31:30', label: 'آثار صلة الرحم في الروايات' },
        ],
        youtubeSearchUrl: ytSearch('السيد صباح شبر صلة الرحم والاسرة'),
        archiveUrl: 'https://www.alseraj.net',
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
    shortBio:
      'خطيب حسيني جماهيري بارز تتميز مجالسه بملامسة الهموم الاجتماعية واستخلاص العِبر التاريخية والأخلاقية.',
    fullBio:
      'يُعد من أشهر خطباء المنبر الحسيني في العراق والعالم العربي، عُرف بصوته المؤثر وقدرته على مزج القصيدة الحسينية بالعظة الاجتماعية والتاريخية، وله مشاركات واسعة في العتبات المقدسة والمحافل الكبرى.',
    youtubeChannelSearch: ytSearch('الشيخ جعفر الابراهيمي محاضرات كاملة'),
    officialArchiveUrl: 'https://imamhussain.org',
    officialArchiveName: 'أرشيف العتبة الحسينية والمنبر',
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
        title: 'بر الوالدين وآثاره في الدنيا والآخرة',
        series: 'مجالس التوجيه الاجتماعي',
        type: 'audio',
        duration: '45:30',
        durationSec: 2730,
        topic: 'الأخلاق والاجتماع',
        era: 'مجالس العراق',
        summary:
          'مجلس مؤثر يتناول عظمة حق الوالدين في القرآن والسيرة النبوية مع شواهد واقعية وحسينية.',
        keyPoints: [
          { time: '00:00', label: 'اقتران التوحيد بالإحسان للوالدين' },
          { time: '18:00', label: 'خطورة العقوق وآثاره الاجتماعية' },
          { time: '33:20', label: 'المصيبة الحسينية وموقف علي الأكبر' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ جعفر الابراهيمي بر الوالدين'),
        archiveUrl: 'https://imamhussain.org',
      },
      {
        id: 'ibrahimi-a2',
        title: 'الوفاء والمواساة في مدرسة أبي الفضل العباس (ع)',
        series: 'ليالي محرم الحرام',
        type: 'audio',
        duration: '50:15',
        durationSec: 3015,
        topic: 'السيرة الحسينية',
        era: 'الصحن العباسي الشريف',
        summary:
          'قراءة في سيرة قمر بني هاشم عليه السلام ومواقف الإيثار والبصيرة والوفاء للإمام المعصوم.',
        keyPoints: [
          { time: '00:00', label: 'مفهوم البصيرة في زيارة العباس' },
          { time: '20:45', label: 'تجليات الإيثار يوم العاشر' },
          { time: '38:00', label: 'النعي والمقتل' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ جعفر الابراهيمي ابي الفضل العباس'),
        archiveUrl: 'https://alkafeel.net',
      },
    ],
    videoLectures: [
      {
        id: 'ibrahimi-v1',
        title: 'المسؤولية الأخلاقية تجاه الفقراء والأيتام',
        series: 'محاضرات الصحن الحسيني',
        type: 'video',
        duration: '48:40',
        durationSec: 2920,
        topic: 'التكافل الاجتماعي',
        era: 'كربلاء المقدسة',
        summary:
          'دعوة منبرية لتعزيز التكافل الاجتماعي ورعاية الأيتام اقتداءً بسيرة أمير المؤمنين علي بن أبي طالب عليه السلام.',
        keyPoints: [
          { time: '00:00', label: 'قضاء حوائج الناس في الروايات' },
          { time: '22:10', label: 'مواقف الإمام علي (ع) مع اليتامى' },
          { time: '37:00', label: 'دور الشباب في العمل الخيري' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ جعفر الابراهيمي التكافل واليتامى'),
        archiveUrl: 'https://imamhussain.org',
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
    shortBio:
      'أحد أبرز أعمدة المنبر الحسيني في العقود الأخيرة، عُرف بنبرته الحماسية وجولاته التبليغية والدفاع عن الشعائر.',
    fullBio:
      'وُلد في كربلاء المقدسة ودرس في حوزتي النجف وقم وحصل على شهادة جامعية في العلوم السياسية. امتاز خطابه بالحيوية والجمع بين التاريخ والأدب وإحياء الشعائر الحسينية في العراق والخليج وأوروبا وأمريكا.',
    youtubeChannelSearch: ytSearch('السيد محمد باقر الفالي محاضرات كاملة'),
    officialArchiveUrl: 'https://imamhussain.org',
    officialArchiveName: 'أرشيف المنبر الحسيني',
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
        title: 'الشعائر الحسينية ودورها في حفظ الهوية الإيمانية',
        series: 'مجالس كربلاء المقدسة',
        type: 'audio',
        duration: '52:00',
        durationSec: 3120,
        topic: 'الشعائر والعقائد',
        era: 'محرم الحرام',
        summary:
          'تأصيل شرعي وتاريخي لشعائر الحزن والإحياء الحسيني باعتبارها مدرسة متجددة للوعي والولاء.',
        keyPoints: [
          { time: '00:00', label: 'تعظيم شعائر الله من تقوى القلوب' },
          { time: '21:15', label: 'اهتمام الأئمة عليهم السلام بإقامة المآتم' },
          { time: '39:40', label: 'الارتباط الوجداني بكربلاء' },
        ],
        youtubeSearchUrl: ytSearch('السيد محمد باقر الفالي الشعائر الحسينية'),
        archiveUrl: 'https://imamhussain.org',
      },
    ],
    videoLectures: [
      {
        id: 'fali-v1',
        title: 'مقام السيدة فاطمة الزهراء (ع) في الكتاب والسنة',
        series: 'الليالي الفاطمية',
        type: 'video',
        duration: '56:10',
        durationSec: 3370,
        topic: 'السيرة والعقائد',
        era: 'أرشيف مرئي',
        summary:
          'استعراض لمكانة الصديقة الطاهرة عليها السلام في آية المباهلة وسورة الإنسان وحديث الكساء.',
        keyPoints: [
          { time: '00:00', label: 'أبعاد الخطبة الفدكية البلاغية والعقدية' },
          { time: '24:30', label: 'روايات فضائلها في مصادر المسلمين' },
          { time: '44:00', label: 'الأسوة الفاطمية في البيت والمجتمع' },
        ],
        youtubeSearchUrl: ytSearch('السيد محمد باقر الفالي فاطمة الزهراء'),
        archiveUrl: 'https://www.haydarya.com',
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
    shortBio:
      'من أشهر خطباء المنبر الحسيني، أسس كلية الإمام الحسين للخطابة وقدم مئات السلاسل الفضائية التاريخية والعقدية.',
    fullBio:
      'وُلد في كربلاء المقدسة وارتقى المنبر منذ شبابه المبكر. عُرف بأسلوبه الهادئ المتزن، وغزارة مادته التاريخية والروائية، وانتشار مجالسه الواسع عبر الفضائيات في العالم الإسلامي.',
    youtubeChannelSearch: ytSearch('الشيخ عبد الحميد المهاجر محاضرات'),
    officialArchiveUrl: 'https://imamhussain.org',
    officialArchiveName: 'مكتبة الخطباء والعتبة الحسينية',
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
        title: 'تاريخ أهل البيت (ع) في مواجهة التحريف الإعلامي',
        series: 'المجالس الرمضانية',
        type: 'audio',
        duration: '49:35',
        durationSec: 2975,
        topic: 'التاريخ الإسلامي',
        era: 'حلقات فضائية',
        summary:
          'تتبع تاريخي لنشأة التدوين والرواية، وكيفية التحقق من الروايات التاريخية بعرضها على السيرة الصحيحة.',
        keyPoints: [
          { time: '00:00', label: 'أهمية التوثيق التاريخي عند المؤرخين' },
          { time: '19:40', label: 'قراءة في مواقف السيدة زينب (ع) في الشام' },
          { time: '37:15', label: 'دروس الصبر والثبات على المبدأ' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ عبد الحميد المهاجر السيرة والتاريخ'),
        archiveUrl: 'https://imamhussain.org',
      },
    ],
    videoLectures: [
      {
        id: 'muhajer-v1',
        title: 'رحلة الإنسان نحو الآخرة والبركات الإلهية',
        series: 'محاضرات الأخلاق والعقيدة',
        type: 'video',
        duration: '51:20',
        durationSec: 3080,
        topic: 'العقيدة والسلوك',
        era: 'أرشيف مرئي',
        summary:
          'بيان لمنازل الآخرة، الشفاعة المحمدية، وأثر الأعمال الصالحة في مرافقة الإنسان في البرزخ والقيامة.',
        keyPoints: [
          { time: '00:00', label: 'العمل الصالح هو الزاد الحقيقي' },
          { time: '22:00', label: 'شفاعة أهل البيت وضوابطها القرآنية' },
          { time: '40:10', label: 'الرجاء والعمل في بناء المؤمن' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ عبد الحميد المهاجر الشفاعة والاخرة'),
        archiveUrl: 'https://www.aqaed.com',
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
    shortBio:
      'عالم دين بحريني بارز ورئيس حوزة الهدى، له شروح معمّقة في البحث الخارج والفقه والأصول والتفسير.',
    fullBio:
      'من الشخصيات العلمية البارزة في البحرين، يرأس حوزة الهدى للدراسات الإسلامية ويؤم المصلين في جامع الإمام الصادق عليه السلام بالدراز. قدّم عشرات المؤلفات والبحوث العلمية في الفقه الاستدلالي وأصول الفقه والمنطق وتفسير القرآن الكريم.',
    youtubeChannelSearch: ytSearch('الشيخ محمد صنقور دروس ومحاضرات'),
    officialArchiveUrl: 'https://lib.eshia.ir',
    officialArchiveName: 'مكتبة مدرسة الفقاهة والأبحاث الحوزوية',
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
        title: 'دروس البحث الخارج في كتاب الصلاة والمكاسب',
        series: 'الدروس الحوزوية العليا',
        type: 'audio',
        duration: '45:00',
        durationSec: 2700,
        topic: 'الفقه الاستدلالي',
        era: 'حوزة الهدى — البحرين',
        summary:
          'تحرير استدلالي لأقوال الفقهاء في المسائل الفقهية، ومناقشة الأسانيد الروائية والدلالات الأصولية.',
        keyPoints: [
          { time: '00:00', label: 'تحرير محل النزاع الفقهي' },
          { time: '16:50', label: 'تحقيق أسانيد الروايات الواردة' },
          { time: '34:00', label: 'المختار الفقهي وتطبيقاته' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ محمد صنقور بحث الخارج'),
        archiveUrl: 'https://lib.eshia.ir',
      },
    ],
    videoLectures: [
      {
        id: 'sanqoor-v1',
        title: 'دور العلماء في حفظ الشريعة وبناء الوعي المجتمعي',
        series: 'خطب جامع الإمام الصادق (ع)',
        type: 'video',
        duration: '39:30',
        durationSec: 2370,
        topic: 'الفكر والإرشاد',
        era: 'البحرين',
        summary:
          'محاضرة توجيهية تؤكد على ضرورة التفقه في الدين والتمسك بالمرجعية العلمية الرصينة في مواجهة التحديات.',
        keyPoints: [
          { time: '00:00', label: 'وظيفة الفقيه في الأمة' },
          { time: '15:20', label: 'أهمية التعليم الديني الممنهج' },
          { time: '29:15', label: 'الوحدة الإيمانية والتكافل' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ محمد صنقور جامع الامام الصادق'),
        archiveUrl: 'https://alfeker.net',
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
    shortBio:
      'خطيب ومفسر للقرآن الكريم، اشتهر بدروسه اليومية في التفسير من الصحن الحسيني الشريف عبر الفضائيات.',
    fullBio:
      'ينتمي إلى أسرة آل القزويني العلمية العريقة في كربلاء المقدسة. قضى عقوداً في التبليغ داخل العراق والولايات المتحدة، ويقدم تفسيراً يومياً متواصلاً للقرآن الكريم يجمع بين الرواية والموعظة الأخلاقية المباشرة.',
    youtubeChannelSearch: ytSearch('السيد مرتضى القزويني تفسير القران'),
    officialArchiveUrl: 'https://imamhussain.org',
    officialArchiveName: 'العتبة الحسينية المقدسة',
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
        title: 'دروس التفسير اليومي من الصحن الحسيني الشريف',
        series: 'تفسير القرآن الكريم',
        type: 'audio',
        duration: '34:45',
        durationSec: 2085,
        topic: 'التفسير',
        era: 'كربلاء المقدسة',
        summary:
          'تفسير ميسّر لآيات الذكر الحكيم يربط بين أسباب النزول وروايات أهل البيت عليهم السلام والواقع اليومي للمؤمن.',
        keyPoints: [
          { time: '00:00', label: 'تلاوة الآيات وبيان المفردات' },
          { time: '12:30', label: 'الأحاديث الواردة في تفسير الآية' },
          { time: '25:10', label: 'العبرة التربوية للمجتمع' },
        ],
        youtubeSearchUrl: ytSearch('السيد مرتضى القزويني الصحن الحسيني'),
        archiveUrl: 'https://imamhussain.org',
      },
    ],
    videoLectures: [
      {
        id: 'qazwini-v1',
        title: 'معالم الصدق والإخلاص في سورة البقرة',
        series: 'مجالس التفسير الرمضانية',
        type: 'video',
        duration: '40:20',
        durationSec: 2420,
        topic: 'التفسير والقرآن',
        era: 'أرشيف مرئي',
        summary:
          'وقفة تفسيرية مع آيات التقوى والإنفاق في سورة البقرة وأثر الإخلاص في قبول الأعمال.',
        keyPoints: [
          { time: '00:00', label: 'صفات المتقين في مطلع السورة' },
          { time: '17:00', label: 'دور اليقين بالغيب في السلوك' },
          { time: '31:45', label: 'موعظة وختام المجلس' },
        ],
        youtubeSearchUrl: ytSearch('السيد مرتضى القزويني سورة البقرة'),
        archiveUrl: 'https://imamhussain.org',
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
    shortBio:
      'باحث إسلامي ومؤسس مركز أهل البيت في تونس، تلقى علومه في النجف الأشرف واشتهر بالحوارات العقائدية الموثقة.',
    fullBio:
      'وُلد في تونس لأب سعودي وأم تونسية، ودرس في حوزة النجف الأشرف. عُرف بقدرته الفائقة على استحضار المصادر والمخطوطات في المناظرات والحوارات المذهبية العلمية الهادئة عبر المنصات الرقمية والقنوات الفضائية.',
    youtubeChannelSearch: ytSearch('الشيخ احمد سلمان محاضرات ومناظرات'),
    officialArchiveUrl: 'https://www.aqaed.com',
    officialArchiveName: 'مركز الأبحاث العقائدية وأرشيف الحوارات',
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
        title: 'ضوابط التوثيق التاريخي وحديث الثقلين في المصادر',
        series: 'سلسلة الدراسات الحديثية المقارنة',
        type: 'audio',
        duration: '46:20',
        durationSec: 2780,
        topic: 'الحديث والعقائد',
        era: 'ندوات علمية',
        summary:
          'تحقيق علمي مفصل لطرق وأسانيد حديث الثقلين في كتب الفريقين ومناقشة دلالاته على المرجعية العلمية.',
        keyPoints: [
          { time: '00:00', label: 'طرق الحديث في الصحاح والمسانيد' },
          { time: '18:30', label: 'المقارنة بين لفظتي عترتي وسنتي' },
          { time: '35:15', label: 'الدلالة العقلية والنقلية للحديث' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ احمد سلمان حديث الثقلين'),
        archiveUrl: 'https://www.aqaed.com',
      },
    ],
    videoLectures: [
      {
        id: 'salman-v1',
        title: 'منهجية البحث العلمي في القضايا الخلافية',
        series: 'حوارات فكرية معاصرة',
        type: 'video',
        duration: '52:10',
        durationSec: 3130,
        topic: 'المناظرات والحوار',
        era: 'حلقات مرئية',
        summary:
          'وضع قواعد موضوعية للحوار الإسلامي القائم على احترام النصوص، والالتزام بالإنصاف، والبعد عن التعصب.',
        keyPoints: [
          { time: '00:00', label: 'شروط الباحث المنصف' },
          { time: '21:00', label: 'قراءة النص في سياقه التاريخي' },
          { time: '40:00', label: 'أمثلة تطبيقية من كتب التراث' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ احمد سلمان منهجية البحث العلمي'),
        archiveUrl: 'https://www.aqaed.com',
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
    shortBio:
      'فقيه وعالم رباني عُرف بغزارة العلم والزهد والأخلاق الرفيعة وله شروح عميقة في التفسير والأصول والتربية.',
    fullBio:
      'النجل الأكبر للمرجع السيد محمد الشيرازي، وُلد في كربلاء وقضى حياته في التدريس الحوزوي والبحث الخارج في قم المقدسة. ترك أثراً بالغاً في قلوب المستمعين عبر محاضراته الهادئة في السلوك والتواضع والتهذيب.',
    youtubeChannelSearch: ytSearch('السيد محمد رضا الشيرازي محاضرات'),
    officialArchiveUrl: 'https://alfeker.net',
    officialArchiveName: 'شبكة الفكر ومكتبة التراث',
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
        title: 'التواضع والأدب الإلهي في سيرة الأنبياء',
        series: 'سلسلة التوجيهات التربوية',
        type: 'audio',
        duration: '37:15',
        durationSec: 2235,
        topic: 'الأخلاق والسلوك',
        era: 'قم المقدسة',
        summary:
          'تأملات عميقة في خلق التواضع باعتباره مفتاح الفلاح والقبول، وعلاج آفات الكبر والعجب.',
        keyPoints: [
          { time: '00:00', label: 'معنى الانكسار بين يدي الله' },
          { time: '14:20', label: 'شواهد من تواضع النبي (ص)' },
          { time: '28:00', label: 'تطبيقات التواضع في المحيط الأسري' },
        ],
        youtubeSearchUrl: ytSearch('السيد محمد رضا الشيرازي التواضع'),
        archiveUrl: 'https://alfeker.net',
      },
    ],
    videoLectures: [
      {
        id: 'shirazi-v1',
        title: 'الإخلاص في العمل وطلب العلم الحوزوي',
        series: 'وصايا لطلبة العلم',
        type: 'video',
        duration: '41:40',
        durationSec: 2500,
        topic: 'التربية والأخلاق',
        era: 'أرشيف مرئي موثق',
        summary:
          'توجيهات روحانية وعلمية لطالب العلم والباحث حول نقاء النية وتوظيف المعرفة لخدمة المجتمع.',
        keyPoints: [
          { time: '00:00', label: 'لماذا نطلب العلم؟' },
          { time: '17:50', label: 'الجمع بين العلم والعمل الصالح' },
          { time: '32:10', label: 'الورع عن المحارم' },
        ],
        youtubeSearchUrl: ytSearch('السيد محمد رضا الشيرازي الاخلاص'),
        archiveUrl: 'https://rafed.net',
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
    shortBio:
      'عالم دين وخطيب يجمع بين الدقة الحوزوية والأسلوب الأكاديمي، تتلمذ على يد السيد الخوئي والسيد الصدر.',
    fullBio:
      'وُلد في قضاء الهندية بالعراق ودرس في حوزة النجف الأشرف على يد كبار أساطين الفقه والأصول. يشتهر بمحاضراته التحليلية التي تعالج قضايا العقيدة، الاقتصاد الإسلامي، والفقه السياسي والحضاري.',
    youtubeChannelSearch: ytSearch('الشيخ فاضل المالكي محاضرات'),
    officialArchiveUrl: 'https://lib.eshia.ir',
    officialArchiveName: 'مكتبة مدرسة الفقاهة',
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
        title: 'المنظومة القيمية والحضارية في الإسلام',
        series: 'سلسلة الفكر الحضاري',
        type: 'audio',
        duration: '48:10',
        durationSec: 2890,
        topic: 'الفقه والفكر',
        era: 'محاضرات منبرية',
        summary:
          'قراءة شاملة لمرتكزات الحضارة الإسلامية من عدالة وتشريع ومؤسسات علمية.',
        keyPoints: [
          { time: '00:00', label: 'مقومات البناء الحضاري' },
          { time: '19:00', label: 'دور التشريع في استقرار المجتمع' },
          { time: '36:40', label: 'التحديات الفكرية الراهنة' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ فاضل المالكي محاضرات الفكر'),
        archiveUrl: 'https://lib.eshia.ir',
      },
    ],
    videoLectures: [
      {
        id: 'malki-v1',
        title: 'العلاقة بين العقل والوحي في الفكر الإمامي',
        series: 'بحوث عقائدية وفلسفية',
        type: 'video',
        duration: '50:00',
        durationSec: 3000,
        topic: 'العقائد والأصول',
        era: 'أرشيف مرئي',
        summary:
          'بيان التكامل التام بين أحكام العقل القطعية ونصوص الوحي في مدرسة أهل البيت عليهم السلام.',
        keyPoints: [
          { time: '00:00', label: 'قاعدة الملازمة عند الأصوليين' },
          { time: '22:15', label: 'الرد على مناهج التعطيل العقلي' },
          { time: '39:30', label: 'الخلاصة المنهجية' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ فاضل المالكي العقل والوحي'),
        archiveUrl: 'https://www.aqaed.com',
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
    shortBio:
      'من أبرز المحققين المتخصصين في علم الكلام والعقائد الإمامية ومؤلف موسوعات توثيقية في الإمامة والحديث.',
    fullBio:
      'وُلد في النجف الأشرف وهو حفيد المرجع الكبير السيد محمد هادي الميلاني. كرّس حياته للتحقيق الكلامي والحديثي وإصدار الموسوعات العقائدية الموثقة بالرجوع إلى المخطوطات والأسانيد الأصلية.',
    youtubeChannelSearch: ytSearch('السيد علي الميلاني دروس ومحاضرات'),
    officialArchiveUrl: 'https://www.aqaed.com',
    officialArchiveName: 'مركز الأبحاث العقائدية',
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
        title: 'تواتر حديث الغدير في المصادر الحديثية والتاريخية',
        series: 'دروس في علم الكلام',
        type: 'audio',
        duration: '43:50',
        durationSec: 2630,
        topic: 'علم الكلام',
        era: 'مؤسسة الإمامية',
        summary:
          'عرض توثيقي دقيق لأسانيد حديث الغدير ورواياته عن الصحابة والتابعين ومؤلفي الكتب الخاصة فيه.',
        keyPoints: [
          { time: '00:00', label: 'معنى التواتر عند المحدثين' },
          { time: '16:20', label: 'أشهر الكتب المؤلفة في واقعة الغدير' },
          { time: '32:45', label: 'توجيه الدلالة اللغوية للولاية' },
        ],
        youtubeSearchUrl: ytSearch('السيد علي الميلاني حديث الغدير'),
        archiveUrl: 'https://www.aqaed.com',
      },
    ],
    videoLectures: [
      {
        id: 'milani-v1',
        title: 'مباحث العصمة والأدلة العقلية والنقلية عليها',
        series: 'موسوعة العقائد الميسرة',
        type: 'video',
        duration: '47:30',
        durationSec: 2850,
        topic: 'العقائد الإمامية',
        era: 'دروس مرئية',
        summary:
          'تقرير علمي لمسألة عصمة الأنبياء والأئمة استناداً إلى قاعدة اللطف الإلهي والآيات المحكمة.',
        keyPoints: [
          { time: '00:00', label: 'حدود العصمة ومراتبها' },
          { time: '19:50', label: 'دلالة آية التطهير وأولي الأمر' },
          { time: '36:10', label: 'أجوبة الشبهات الكلامية' },
        ],
        youtubeSearchUrl: ytSearch('السيد علي الميلاني العصمة'),
        archiveUrl: 'https://www.aqaed.com',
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
    shortBio:
      'من الخطباء المتميزين بالهدوء والعمق القرآني والربط الروحي بالزيارات المأثورة، صاحب سلاسل رمضانية واسعة الانتشار.',
    fullBio:
      'برز في السنوات الأخيرة كأحد أكثر الخطباء تأثيراً لدى فئة الشباب والباحثين، عبر سلاسل متكاملة في تدبر القرآن الكريم، شرح زيارة عاشوراء، وتأملات في سيرة المعصومين عليهم السلام بأسلوب وجداني رصين.',
    youtubeChannelSearch: ytSearch('الشيخ زمان الحسناوي محاضرات كاملة'),
    officialArchiveUrl: 'https://alkafeel.net',
    officialArchiveName: 'مكتبة الكفيل وأرشيف المحاضرات',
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
        title: 'فلسفة الابتلاء والصبر في سورة يوسف',
        series: 'السلاسل الرمضانية',
        type: 'audio',
        duration: '44:15',
        durationSec: 2655,
        topic: 'التفسير والأخلاق',
        era: 'مجالس شهر رمضان',
        summary:
          'قراءة تربوية لمحطات البلاء في قصة نبي الله يوسف عليه السلام وكيف يحوّل اليقين المحنة إلى منحة.',
        keyPoints: [
          { time: '00:00', label: 'معنى الصبر الجميل' },
          { time: '17:30', label: 'الثبات على العفة في مواطن الفتنة' },
          { time: '34:00', label: 'العفو عند المقدرة وحسن الخاتمة' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ زمان الحسناوي سورة يوسف'),
        archiveUrl: 'https://alkafeel.net',
      },
    ],
    videoLectures: [
      {
        id: 'hasnawi-v1',
        title: 'مقامات العارفين في زيارة عاشوراء',
        series: 'ليالي محرم',
        type: 'video',
        duration: '49:20',
        durationSec: 2960,
        topic: 'العرفان والسيرة',
        era: 'أرشيف مرئي',
        summary:
          'شرح روحي وعقائدي لمفردات السلام والتولي والتبري في زيارة عاشوراء المباركة.',
        keyPoints: [
          { time: '00:00', label: 'السلم لمن سالمكم' },
          { time: '20:15', label: 'طلب الثبات على القدم الصادقة' },
          { time: '38:40', label: 'سجدة الشكر في ختام الزيارة' },
        ],
        youtubeSearchUrl: ytSearch('الشيخ زمان الحسناوي زيارة عاشوراء'),
        archiveUrl: 'https://imamhussain.org',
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
    shortBio:
      'مفكر إسلامي بارز اشتهر بمحاضراته التربوية والتوجيهية للشباب والأسرة وتفسير القرآن بأسلوب عصري.',
    fullBio:
      'وُلد في كربلاء المقدسة وألّف عشرات الكتب في التربية، بناء الشخصية، علوم القرآن، والسيرة النبوية. تخاطب محاضراته مشكلات الشباب وتقدّم حلولاً إيمانية وعملية لبناء الذات والمجتمع.',
    youtubeChannelSearch: ytSearch('السيد هادي المدرسي محاضرات كاملة'),
    officialArchiveUrl: 'https://alfeker.net',
    officialArchiveName: 'شبكة الفكر للكتب والمحاضرات',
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
        title: 'مفاتيح النجاح وبناء الإرادة في القرآن',
        series: 'سلسلة بناء الذات',
        type: 'audio',
        duration: '40:10',
        durationSec: 2410,
        topic: 'التربية الإسلامية',
        era: 'برامج توجيهية',
        summary:
          'منهجية قرآنية عملية لصناعة الأمل، إدارة الوقت، وتحويل التحديات اليومية إلى فرص للنمو الإيماني.',
        keyPoints: [
          { time: '00:00', label: 'التوكل كمحرك للإقدام لا التواكل' },
          { time: '16:20', label: 'قوة الأهداف السامية' },
          { time: '31:00', label: 'التوازن بين الروح والعقل' },
        ],
        youtubeSearchUrl: ytSearch('السيد هادي المدرسي بناء الذات والارادة'),
        archiveUrl: 'https://alfeker.net',
      },
    ],
    videoLectures: [
      {
        id: 'modarresi-v1',
        title: 'المجتمع القرآني ومقومات النهضة الأخلاقية',
        series: 'لقاءات فكرية',
        type: 'video',
        duration: '45:30',
        durationSec: 2730,
        topic: 'الفكر والقرآن',
        era: 'حلقات مرئية',
        summary:
          'تحليل لصفات المجتمع الصالح في القرآن الكريم وأهمية المبادرة الفردية في الإصلاح العام.',
        keyPoints: [
          { time: '00:00', label: 'مبدأ التعاون على البر والتقوى' },
          { time: '19:40', label: 'إصلاح الذات قبل إصلاح الآخرين' },
          { time: '35:20', label: 'وصايا عملية للشباب' },
        ],
        youtubeSearchUrl: ytSearch('السيد هادي المدرسي المجتمع القراني'),
        archiveUrl: 'https://yasoob.com',
      },
    ],
  },
];
