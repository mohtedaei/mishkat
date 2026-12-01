export type HawzaStage =
  | 'الكل'
  | 'المقدمات'
  | 'السطوح الوسطى'
  | 'السطوح العليا'
  | 'البحث الخارج';

export const HAWZA_STAGES: HawzaStage[] = [
  'الكل',
  'المقدمات',
  'السطوح الوسطى',
  'السطوح العليا',
  'البحث الخارج',
];

export interface HawzaAudioLesson {
  id: string;
  title: string;
  playUrl: string;
  streamUrl: string;
}

export interface HawzaTeacherSeries {
  id: string;
  name: string;
  seriesTitle: string;
  shiavoiceUrl: string;
  lessons: HawzaAudioLesson[];
}

export interface HawzaBookChapter {
  title: string;
  pageHint: string;
  excerpt: string;
}

export interface HawzaPdfVolume {
  label: string;
  url: string;
}

export interface HawzaCourse {
  id: string;
  stage: Exclude<HawzaStage, 'الكل'>;
  subject: string;
  title: string;
  author: string;
  shortDesc: string;
  pdfUrl: string;
  pdfVolumes: HawzaPdfVolume[];
  archiveEmbedUrl: string;
  eshiaUrl: string;
  chapters: HawzaBookChapter[];
  teachers: HawzaTeacherSeries[];
}

export const HAWZA_COURSES: HawzaCourse[] = [
  {
    "id": "al-ajrumiyyah",
    "stage": "المقدمات",
    "subject": "النحو والصرف",
    "title": "متن الآجرومية والتمهيد النحوي",
    "author": "أبو عبد الله محمد بن محمد الصنهاجي (ابن آجروم)",
    "shortDesc": "المدخل الأول لضبط قواعد الإعراب والبناء ومعرفة علامات الأسماء والأفعال والحروف في المرحلة التمهيدية.",
    "pdfUrl": "https://archive.org/download/hm4402/hm4402.pdf",
    "pdfVolumes": [
      {
        "label": "تحميل المتن والشرح PDF",
        "url": "https://archive.org/download/hm4402/hm4402.pdf"
      },
      {
        "label": "شرح المقدمة الآجرومية PDF",
        "url": "https://archive.org/download/rain_bow2020_yahoo_20180817/%D8%B4%D8%B1%D8%AD%20%D8%A7%D9%84%D9%85%D9%82%D8%AF%D9%85%D8%A9%20%D8%A7%D9%84%D8%A2%D8%AC%D8%B1%D9%88%D9%85%D9%8A%D8%A9%20%D9%84%D9%84%D8%AE%D8%B6%D9%8A%D8%B1.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/hm4402",
    "eshiaUrl": "https://lib.eshia.ir/search/%D8%A7%D9%84%D8%A2%D8%AC%D8%B1%D9%88%D9%85%D9%8A%D8%A9",
    "chapters": [
      {
        "title": "١. باب الكلام وأقسامه",
        "pageHint": "المتن · القسم الأول",
        "excerpt": "«الكلام هو اللفظ المركب المفيد بالوضع، وأقسامه ثلاثة: اسم وفعل وحرف جاء لمعنى؛ فالاسم يُعرف بالخفض والتنوين ودخول الألف واللام وحروف الخفض، والفعل يُعرف بقد والسين وسوف وتاء التأنيث الساكنة، والحرف ما لا يصلح معه دليل الاسم ولا دليل الفعل»."
      },
      {
        "title": "٢. باب الإعراب وعلاماته",
        "pageHint": "المتن · القسم الثاني",
        "excerpt": "«الإعراب هو تغيير أواخر الكلم لاختلاف العوامل الداخلة عليها لفظاً أو تقديراً، وأقسامه أربعة: رفع ونصب وخفض وجزم؛ فللأسماء من ذلك الرفع والنصب والخفض ولا جزم فيها، وللأفعال الرفع والنصب والجزم ولا خفض فيها»."
      },
      {
        "title": "٣. مرفوعات ومنصوبات ومخفوضات الأسماء",
        "pageHint": "المتن · الأبواب الختامية",
        "excerpt": "«المرفوعات سبعة وهي: الفاعل، والمفعول الذي لم يُسمَّ فاعله، والمبتدأ وخبره، واسم كان وأخواتها، وخبر إنّ وأخواتها، والتابع للمرفوع وهو أربعة أشياء: النعت والعطف والتوكيد والبدل»."
      }
    ],
    "teachers": [
      {
        "id": "ajr-saeed",
        "name": "الشيخ محمد جعفر السعيد",
        "seriesTitle": "شرح متن الآجرومية (كامل)",
        "shiavoiceUrl": "https://shiavoice.com/cat-5260",
        "lessons": [
          {
            "id": "cat-5260-l1",
            "title": "الإعراب وأقسامه",
            "playUrl": "https://shiavoice.com/play-xqm8v",
            "streamUrl": "https://shiavoice.com/stream-xqm8v"
          },
          {
            "id": "cat-5260-l2",
            "title": "باب معرفة علامات الإعراب",
            "playUrl": "https://shiavoice.com/play-cKB8f",
            "streamUrl": "https://shiavoice.com/stream-cKB8f"
          },
          {
            "id": "cat-5260-l3",
            "title": "الكلام في النصب",
            "playUrl": "https://shiavoice.com/play-7x2sR",
            "streamUrl": "https://shiavoice.com/stream-7x2sR"
          },
          {
            "id": "cat-5260-l4",
            "title": "الأفعال المنصوبة و النواصب 1",
            "playUrl": "https://shiavoice.com/play-sped7",
            "streamUrl": "https://shiavoice.com/stream-sped7"
          },
          {
            "id": "cat-5260-l5",
            "title": "الأفعال المنصوبة و النواصب 2",
            "playUrl": "https://shiavoice.com/play-5txmu",
            "streamUrl": "https://shiavoice.com/stream-5txmu"
          },
          {
            "id": "cat-5260-l6",
            "title": "الأفعال المنصوبة و النواصب 3",
            "playUrl": "https://shiavoice.com/play-Yzk5f",
            "streamUrl": "https://shiavoice.com/stream-Yzk5f"
          },
          {
            "id": "cat-5260-l7",
            "title": "الفعل المضارع المنصوب بعد الاستفهام و الجوازم الجازمة لفعل واحد",
            "playUrl": "https://shiavoice.com/play-fdBR0",
            "streamUrl": "https://shiavoice.com/stream-fdBR0"
          },
          {
            "id": "cat-5260-l8",
            "title": "الجوازم الجازمة لفعلين",
            "playUrl": "https://shiavoice.com/play-jx8p4",
            "streamUrl": "https://shiavoice.com/stream-jx8p4"
          }
        ]
      },
      {
        "id": "ajr-alsendi",
        "name": "الشيخ حسين السندي",
        "seriesTitle": "الدروس النحوية التمهيدية (قطر الندى والمدخل)",
        "shiavoiceUrl": "https://shiavoice.com/cat-156",
        "lessons": [
          {
            "id": "cat-156-l1",
            "title": "قطرالندى وبل الصدى - درس 1",
            "playUrl": "https://shiavoice.com/play-3x9ar",
            "streamUrl": "https://shiavoice.com/stream-3x9ar"
          },
          {
            "id": "cat-156-l2",
            "title": "قطرالندى وبل الصدى - درس 2",
            "playUrl": "https://shiavoice.com/play-faazz",
            "streamUrl": "https://shiavoice.com/stream-faazz"
          },
          {
            "id": "cat-156-l3",
            "title": "قطرالندى وبل الصدى - درس 3",
            "playUrl": "https://shiavoice.com/play-m181x",
            "streamUrl": "https://shiavoice.com/stream-m181x"
          },
          {
            "id": "cat-156-l4",
            "title": "قطرالندى وبل الصدى - درس 4",
            "playUrl": "https://shiavoice.com/play-v6g4a",
            "streamUrl": "https://shiavoice.com/stream-v6g4a"
          }
        ]
      },
      {
        "id": "ajr-759",
        "name": "الشيخ صادق اخوان النجفي",
        "seriesTitle": "مغني اللبيب عن كتب الأعاريب",
        "shiavoiceUrl": "https://shiavoice.com/cat-759",
        "lessons": [
          {
            "id": "cat-759-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-759-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-759-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-759-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-759-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-759-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-759-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "ajr-11179",
        "name": "الشيخ حسين الأميري",
        "seriesTitle": "قطر الندى",
        "shiavoiceUrl": "https://shiavoice.com/cat-11179",
        "lessons": [
          {
            "id": "cat-11179-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11179-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11179-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11179-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11179-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11179-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11179-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "qatr-alnada",
    "stage": "المقدمات",
    "subject": "النحو العربي",
    "title": "شرح قطر الندى وبل الصدى",
    "author": "الإمام جمال الدين ابن هشام الأنصاري",
    "shortDesc": "الكتاب الأساسي المتوسط في النحو الحوزوي، يعالج الإعراب والبناء والمعارف والنكرات والأفعال والمنصوبات.",
    "pdfUrl": "https://archive.org/download/hm4400/hm4400-001.pdf",
    "pdfVolumes": [
      {
        "label": "تحميل قطر الندى PDF",
        "url": "https://archive.org/download/hm4400/hm4400-001.pdf"
      },
      {
        "label": "تيسير شرح قطر الندى PDF",
        "url": "https://archive.org/download/4201pdf/4201%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%82%D8%B1%D8%A7%20%D8%A7%D9%88%D9%86%D9%84%D8%A7%D9%8A%D9%86%20%20%20%20pdf%20%20%20%D8%B7%D8%B1%D9%8A%D9%82%20%D8%A7%D9%84%D9%87%D8%AF%D9%89%20%D8%A5%D9%84%D9%89%20%D8%AA%D9%8A%D8%B3%D9%8A%D8%B1%20%D8%B4%D8%B1%D8%AD%20%D9%82%D8%B7%D8%B1%20%D8%A7%D9%84%D9%86%D8%AF%D9%89%20%D9%88%D8%A8%D9%84%20%D8%A7%D9%84%D8%B5%D8%AF%D9%89%20%D9%84%D8%A7%D8%A8%D9%86%20%D9%87%D8%B4%D8%A7%D9%85%20%D8%A7%D9%84%D8%A3%D9%86%D8%B5%D8%A7%D8%B1%D9%8A.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/hm4400",
    "eshiaUrl": "https://lib.eshia.ir/71602/13/395",
    "chapters": [
      {
        "title": "١. الكلمة وأقسامها الثلاثة",
        "pageHint": "ص ١ – ٢٤",
        "excerpt": "«الكلمة قول مفرد، وهي اسم وفعل وحرف؛ فأما الاسم فَيُعرف بأل كالرجل، والتنوين كرجلٍ، وبالحديث عنه كالتاء من ضربتُ؛ وأما الفعل فثلاثة أقسام: ماضٍ ومضارع وأمر؛ وأما الحرف فما ليس اسماً ولا فعلاً كهل وفي ولم»."
      },
      {
        "title": "٢. الإعراب والبناء والنكرة والمعرفة",
        "pageHint": "ص ٢٥ – ٨٦",
        "excerpt": "«أنواع الإعراب أربعة: رفع ونصب، ويشترك فيهما الأسماء والأفعال؛ وجر ويختص بالأسماء؛ وجزم ويختص بالأفعال. والمبني ما لزم آخره حالة واحدة لغير عامل ولا اعتلال»."
      },
      {
        "title": "٣. المبتدأ والخبر والنواسخ والمنصوبات",
        "pageHint": "ص ٨٧ – ٢١٠",
        "excerpt": "«المبتدأ والخبر مرفوعان كـ(اللهُ ربُّنا)، ويدخل عليهما كان وأخواتها فترفع الاسم وتنصب الخبر، وإنّ وأخواتها فتنصب الاسم وترفع الخبر، وظنّ وأخواتها فتنصبهما معاً على أنهما مفعولان لها»."
      }
    ],
    "teachers": [
      {
        "id": "qatr-alsendi",
        "name": "الشيخ حسين السندي",
        "seriesTitle": "قطر الندى وبل الصدى (سلسلة كاملة)",
        "shiavoiceUrl": "https://shiavoice.com/cat-156",
        "lessons": [
          {
            "id": "cat-156-l1",
            "title": "قطرالندى وبل الصدى - درس 1",
            "playUrl": "https://shiavoice.com/play-3x9ar",
            "streamUrl": "https://shiavoice.com/stream-3x9ar"
          },
          {
            "id": "cat-156-l2",
            "title": "قطرالندى وبل الصدى - درس 2",
            "playUrl": "https://shiavoice.com/play-faazz",
            "streamUrl": "https://shiavoice.com/stream-faazz"
          },
          {
            "id": "cat-156-l3",
            "title": "قطرالندى وبل الصدى - درس 3",
            "playUrl": "https://shiavoice.com/play-m181x",
            "streamUrl": "https://shiavoice.com/stream-m181x"
          },
          {
            "id": "cat-156-l4",
            "title": "قطرالندى وبل الصدى - درس 4",
            "playUrl": "https://shiavoice.com/play-v6g4a",
            "streamUrl": "https://shiavoice.com/stream-v6g4a"
          },
          {
            "id": "cat-156-l5",
            "title": "قطرالندى وبل الصدى - درس 5",
            "playUrl": "https://shiavoice.com/play-wy95w",
            "streamUrl": "https://shiavoice.com/stream-wy95w"
          },
          {
            "id": "cat-156-l6",
            "title": "قطرالندى وبل الصدى - درس 6",
            "playUrl": "https://shiavoice.com/play-7bz1d",
            "streamUrl": "https://shiavoice.com/stream-7bz1d"
          },
          {
            "id": "cat-156-l7",
            "title": "قطرالندى وبل الصدى - درس 7",
            "playUrl": "https://shiavoice.com/play-debq3",
            "streamUrl": "https://shiavoice.com/stream-debq3"
          },
          {
            "id": "cat-156-l8",
            "title": "قطرالندى وبل الصدى - درس 8",
            "playUrl": "https://shiavoice.com/play-xybvw",
            "streamUrl": "https://shiavoice.com/stream-xybvw"
          }
        ]
      },
      {
        "id": "qatr-almohsen",
        "name": "الشيخ علي آل محسن",
        "seriesTitle": "شرح قطر الندى وبل الصدى",
        "shiavoiceUrl": "https://shiavoice.com/cat-5038",
        "lessons": [
          {
            "id": "cat-5038-l1",
            "title": "تعريف الكلمة ـ تقسيم الكلمة",
            "playUrl": "https://shiavoice.com/play-0brkw",
            "streamUrl": "https://shiavoice.com/stream-0brkw"
          },
          {
            "id": "cat-5038-l2",
            "title": "الاسم المعرب والمبني ـ انواع الفعل الثلاثة",
            "playUrl": "https://shiavoice.com/play-w709g",
            "streamUrl": "https://shiavoice.com/stream-w709g"
          },
          {
            "id": "cat-5038-l3",
            "title": "أقسام الفعل الثلاثة ـ وعلاماتها",
            "playUrl": "https://shiavoice.com/play-pzck5",
            "streamUrl": "https://shiavoice.com/stream-pzck5"
          },
          {
            "id": "cat-5038-l4",
            "title": "الحرف ـ وما يميزه ـ وحكمه",
            "playUrl": "https://shiavoice.com/play-xjhbn",
            "streamUrl": "https://shiavoice.com/stream-xjhbn"
          },
          {
            "id": "cat-5038-l5",
            "title": "أنواع الإعراب ـ الأسماء الستة",
            "playUrl": "https://shiavoice.com/play-7au2j",
            "streamUrl": "https://shiavoice.com/stream-7au2j"
          },
          {
            "id": "cat-5038-l6",
            "title": "جمع المؤنث السالم ـ الممنوع من الصرف",
            "playUrl": "https://shiavoice.com/play-uv67q",
            "streamUrl": "https://shiavoice.com/stream-uv67q"
          },
          {
            "id": "cat-5038-l7",
            "title": "رفع الفعل المضارع ـ نصبه بـ أن، لن، كي، إذن",
            "playUrl": "https://shiavoice.com/play-wskkw",
            "streamUrl": "https://shiavoice.com/stream-wskkw"
          },
          {
            "id": "cat-5038-l8",
            "title": "رفع الفعل المضارع ـ المضمرة جوازاً بعد اسم خالص من التقدير بالفعل",
            "playUrl": "https://shiavoice.com/play-6eftg",
            "streamUrl": "https://shiavoice.com/stream-6eftg"
          }
        ]
      },
      {
        "id": "qatr-baha",
        "name": "الشيخ عبدالرضا البهادلي",
        "seriesTitle": "شرح قطر الندى وبل الصدى",
        "shiavoiceUrl": "https://shiavoice.com/cat-6198",
        "lessons": [
          {
            "id": "cat-6198-l1",
            "title": "شرح قطر الندى وبل الصدى - 1",
            "playUrl": "https://shiavoice.com/play-J8EuA",
            "streamUrl": "https://shiavoice.com/stream-J8EuA"
          },
          {
            "id": "cat-6198-l2",
            "title": "شرح قطر الندى وبل الصدى - 2",
            "playUrl": "https://shiavoice.com/play-nQkqB",
            "streamUrl": "https://shiavoice.com/stream-nQkqB"
          },
          {
            "id": "cat-6198-l3",
            "title": "شرح قطر الندى وبل الصدى - 3",
            "playUrl": "https://shiavoice.com/play-hYrd5",
            "streamUrl": "https://shiavoice.com/stream-hYrd5"
          },
          {
            "id": "cat-6198-l4",
            "title": "شرح قطر الندى وبل الصدى - 4",
            "playUrl": "https://shiavoice.com/play-lInHx",
            "streamUrl": "https://shiavoice.com/stream-lInHx"
          },
          {
            "id": "cat-6198-l5",
            "title": "شرح قطر الندى وبل الصدى - 5",
            "playUrl": "https://shiavoice.com/play-OsX2E",
            "streamUrl": "https://shiavoice.com/stream-OsX2E"
          },
          {
            "id": "cat-6198-l6",
            "title": "شرح قطر الندى وبل الصدى - 6",
            "playUrl": "https://shiavoice.com/play-ML6tF",
            "streamUrl": "https://shiavoice.com/stream-ML6tF"
          },
          {
            "id": "cat-6198-l7",
            "title": "شرح قطر الندى وبل الصدى - 7",
            "playUrl": "https://shiavoice.com/play-rQBgg",
            "streamUrl": "https://shiavoice.com/stream-rQBgg"
          },
          {
            "id": "cat-6198-l8",
            "title": "شرح قطر الندى وبل الصدى - 8",
            "playUrl": "https://shiavoice.com/play-ag7rE",
            "streamUrl": "https://shiavoice.com/stream-ag7rE"
          }
        ]
      },
      {
        "id": "qatr-ghanim",
        "name": "الشيخ محمد حسين بيت غانم",
        "seriesTitle": "دروس قطر الندى",
        "shiavoiceUrl": "https://shiavoice.com/cat-11098",
        "lessons": [
          {
            "id": "cat-11098-l1",
            "title": "قطر الندى - 1",
            "playUrl": "https://shiavoice.com/play-81YBn",
            "streamUrl": "https://shiavoice.com/stream-81YBn"
          },
          {
            "id": "cat-11098-l2",
            "title": "قطر الندى - 2",
            "playUrl": "https://shiavoice.com/play-zpHns",
            "streamUrl": "https://shiavoice.com/stream-zpHns"
          },
          {
            "id": "cat-11098-l3",
            "title": "قطر الندى - 3",
            "playUrl": "https://shiavoice.com/play-uJntA",
            "streamUrl": "https://shiavoice.com/stream-uJntA"
          },
          {
            "id": "cat-11098-l4",
            "title": "قطر الندى - 4",
            "playUrl": "https://shiavoice.com/play-h5fRc",
            "streamUrl": "https://shiavoice.com/stream-h5fRc"
          },
          {
            "id": "cat-11098-l5",
            "title": "قطر الندى - 5",
            "playUrl": "https://shiavoice.com/play-Xtsy1",
            "streamUrl": "https://shiavoice.com/stream-Xtsy1"
          },
          {
            "id": "cat-11098-l6",
            "title": "قطر الندى - 6",
            "playUrl": "https://shiavoice.com/play-VitGM",
            "streamUrl": "https://shiavoice.com/stream-VitGM"
          },
          {
            "id": "cat-11098-l7",
            "title": "قطر الندى - 7",
            "playUrl": "https://shiavoice.com/play-uKoWT",
            "streamUrl": "https://shiavoice.com/stream-uKoWT"
          }
        ]
      },
      {
        "id": "qatr-11179",
        "name": "الشيخ حسين الأميري",
        "seriesTitle": "قطر الندى",
        "shiavoiceUrl": "https://shiavoice.com/cat-11179",
        "lessons": [
          {
            "id": "cat-11179-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11179-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11179-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11179-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11179-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11179-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11179-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "qatr-5265",
        "name": "الشيخ محمد جعفر السعيد",
        "seriesTitle": "كتاب شرح ابن عقيل - الجزء الأول",
        "shiavoiceUrl": "https://shiavoice.com/cat-5265",
        "lessons": [
          {
            "id": "cat-5265-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-5265-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-5265-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-5265-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-5265-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-5265-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-5265-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "alfiyyah-ibn-malik",
    "stage": "المقدمات",
    "subject": "النحو والصرف",
    "title": "ألفية ابن مالك (شرح ابن عقيل والسيوطي وابن الناظم)",
    "author": "ابن مالك الأندلسي · الشروح المعتمدة",
    "shortDesc": "المنظومة الألفية الجامعة لقواعد النحو والتصريف في مرحلة المقدمات العليا مع أشهر شروحها الحوزوية.",
    "pdfUrl": "https://archive.org/download/hachiyate_khadri01_02/hachiyate_khadri01_02.pdf",
    "pdfVolumes": [
      {
        "label": "شرح ابن عقيل وحاشية الخضري PDF",
        "url": "https://archive.org/download/hachiyate_khadri01_02/hachiyate_khadri01_02.pdf"
      },
      {
        "label": "التمييز من شرح ابن عقيل PDF",
        "url": "https://archive.org/download/46.0-pdf_20210508_1702/46.0%20-%20%D8%A7%D9%84%D8%AA%D9%85%D9%8A%D9%8A%D8%B2%20%D9%85%D9%86%20%20%D9%83%D8%AA%D8%A7%D8%A8%20%20%D8%B4%D8%B1%D8%AD%20%D8%A7%D8%A8%D9%86%20%D8%B9%D9%82%D9%8A%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A3%D9%84%D9%81%D9%8A%D8%A9%20%D8%A7%D8%A8%D9%86%20%D9%85%D8%A7%D9%84%D9%83%20%20%20%20%20%20%20%20pdf%20%20.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/hachiyate_khadri01_02",
    "eshiaUrl": "https://lib.eshia.ir/40741/1/1",
    "chapters": [
      {
        "title": "١. الكلام وما يتألف منه",
        "pageHint": "الأبيات ١ – ١٤",
        "excerpt": "«كلامُنا لفظٌ مُفيدٌ كاسْتَقِمْ ** واسْمٌ وفِعْلٌ ثُمَّ حَرْفٌ الكَلِمْ / بالجرِّ والتَّنوينِ والنِّدا وألْ ** ومُسْنَدٍ للاسمِ تَمييزٌ حَصَلْ»."
      },
      {
        "title": "٢. المعرب والمبني والنكرة والمعرفة",
        "pageHint": "الأبيات ١٥ – ١١٢",
        "excerpt": "«والاسْمُ مِنْهُ مُعْرَبٌ ومَبْني ** لشَبَهٍ مِنَ الحُروفِ مُدْنِي؛ ثم يبحث الشارح النكرة وما أُضيف لمعرفة والضمائر والأعلام وأسماء الإشارة والموصولات»."
      },
      {
        "title": "٣. الابتداء والنواسخ والفاعل والمفاعيل",
        "pageHint": "الأبيات ١١٣ – ٣٥٠",
        "excerpt": "«مُبتَدَأٌ زَيدٌ وعَاذِرٌ خَبَرْ ** إنْ قُلْتَ زَيدٌ عَاذِرٌ مَنِ اعْتَذَرْ؛ ثم تفصيل نواسخ الابتداء وأحكام الفاعل ونائبه والاشتغال والتنازع»."
      }
    ],
    "teachers": [
      {
        "id": "alf-almohsen",
        "name": "الشيخ علي آل محسن",
        "seriesTitle": "شرح كتاب الألفية لابن الناظم",
        "shiavoiceUrl": "https://shiavoice.com/cat-4867",
        "lessons": [
          {
            "id": "cat-4867-l1",
            "title": "المقدمة: الكلام وما يتألف منه",
            "playUrl": "https://shiavoice.com/play-uqsmf",
            "streamUrl": "https://shiavoice.com/stream-uqsmf"
          },
          {
            "id": "cat-4867-l2",
            "title": "قوله: وبين الكلام والكلم عموم من وجه",
            "playUrl": "https://shiavoice.com/play-meqh5",
            "streamUrl": "https://shiavoice.com/stream-meqh5"
          },
          {
            "id": "cat-4867-l3",
            "title": "قوله: سواهما الحرف كهل وفي ولم",
            "playUrl": "https://shiavoice.com/play-ogqj9",
            "streamUrl": "https://shiavoice.com/stream-ogqj9"
          },
          {
            "id": "cat-4867-l4",
            "title": "قوله: وأما المنادى المفرد المعرفة",
            "playUrl": "https://shiavoice.com/play-ro8ee",
            "streamUrl": "https://shiavoice.com/stream-ro8ee"
          },
          {
            "id": "cat-4867-l5",
            "title": "قوله: وكل حرف مستحق للبنا",
            "playUrl": "https://shiavoice.com/play-8fxc0",
            "streamUrl": "https://shiavoice.com/stream-8fxc0"
          },
          {
            "id": "cat-4867-l6",
            "title": "قوله: وفي أب وتالييه يندر",
            "playUrl": "https://shiavoice.com/play-uvbyf",
            "streamUrl": "https://shiavoice.com/stream-uvbyf"
          },
          {
            "id": "cat-4867-l7",
            "title": "قوله: ومن ضمير الرفع ما يستتر",
            "playUrl": "https://shiavoice.com/play-tdroq",
            "streamUrl": "https://shiavoice.com/stream-tdroq"
          },
          {
            "id": "cat-4867-l8",
            "title": "العلم: ووضعوا لبعض الاجناس علم",
            "playUrl": "https://shiavoice.com/play-ck5ab",
            "streamUrl": "https://shiavoice.com/stream-ck5ab"
          }
        ]
      },
      {
        "id": "alf-alsendi",
        "name": "الشيخ حسين السندي",
        "seriesTitle": "شرح ألفية ابن عقيل",
        "shiavoiceUrl": "https://shiavoice.com/cat-155",
        "lessons": [
          {
            "id": "cat-155-l1",
            "title": "ألفية ابن عقيل - درس 1",
            "playUrl": "https://shiavoice.com/play-9xaf7",
            "streamUrl": "https://shiavoice.com/stream-9xaf7"
          },
          {
            "id": "cat-155-l2",
            "title": "ألفية ابن عقيل - درس 2",
            "playUrl": "https://shiavoice.com/play-5zqxd",
            "streamUrl": "https://shiavoice.com/stream-5zqxd"
          },
          {
            "id": "cat-155-l3",
            "title": "ألفية ابن عقيل - درس 3",
            "playUrl": "https://shiavoice.com/play-z7d39",
            "streamUrl": "https://shiavoice.com/stream-z7d39"
          },
          {
            "id": "cat-155-l4",
            "title": "ألفية ابن عقيل - درس 4",
            "playUrl": "https://shiavoice.com/play-7xvm8",
            "streamUrl": "https://shiavoice.com/stream-7xvm8"
          }
        ]
      },
      {
        "id": "alf-amiri",
        "name": "الشيخ حسين الأميري",
        "seriesTitle": "شرح السيوطي (البهجة المرضية)",
        "shiavoiceUrl": "https://shiavoice.com/cat-10701",
        "lessons": [
          {
            "id": "cat-10701-l1",
            "title": "شرح السيوطي على ألفية ابن مالك - 1",
            "playUrl": "https://shiavoice.com/play-4lqlo",
            "streamUrl": "https://shiavoice.com/stream-4lqlo"
          },
          {
            "id": "cat-10701-l2",
            "title": "شرح السيوطي على ألفية ابن مالك - 2",
            "playUrl": "https://shiavoice.com/play-jLmAn",
            "streamUrl": "https://shiavoice.com/stream-jLmAn"
          }
        ]
      },
      {
        "id": "alf-2059",
        "name": "الشيخ محمد حسين بيت غانم",
        "seriesTitle": "شرح ابن عقيل",
        "shiavoiceUrl": "https://shiavoice.com/cat-2059",
        "lessons": [
          {
            "id": "cat-2059-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-2059-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-2059-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-2059-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-2059-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-2059-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-2059-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "alf-5265",
        "name": "الشيخ محمد جعفر السعيد",
        "seriesTitle": "كتاب شرح ابن عقيل - الجزء الأول",
        "shiavoiceUrl": "https://shiavoice.com/cat-5265",
        "lessons": [
          {
            "id": "cat-5265-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-5265-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-5265-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-5265-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-5265-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-5265-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-5265-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "alf-759",
        "name": "الشيخ صادق اخوان النجفي",
        "seriesTitle": "مغني اللبيب عن كتب الأعاريب",
        "shiavoiceUrl": "https://shiavoice.com/cat-759",
        "lessons": [
          {
            "id": "cat-759-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-759-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-759-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-759-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-759-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-759-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-759-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "alf-6707",
        "name": "السيد ابو القاسم الموسوي الخوئي (قده)",
        "seriesTitle": "شرح كتاب مغني اللبيب",
        "shiavoiceUrl": "https://shiavoice.com/cat-6707",
        "lessons": [
          {
            "id": "cat-6707-sy2ba",
            "title": "كتاب الكفاية - درس 1",
            "playUrl": "https://shiavoice.com/play-sy2ba",
            "streamUrl": "https://shiavoice.com/stream-sy2ba"
          },
          {
            "id": "cat-6707-YkLuv",
            "title": "من قوله الخامسة تحرم المعاوضة على الميتة",
            "playUrl": "https://shiavoice.com/play-YkLuv",
            "streamUrl": "https://shiavoice.com/stream-YkLuv"
          },
          {
            "id": "cat-6707-nc3h3",
            "title": "تفسير سورة الفاتحة المباركة - 1",
            "playUrl": "https://shiavoice.com/play-nc3h3",
            "streamUrl": "https://shiavoice.com/stream-nc3h3"
          },
          {
            "id": "cat-6707-rp997",
            "title": "كتاب تفسير الميزان - درس 1",
            "playUrl": "https://shiavoice.com/play-rp997",
            "streamUrl": "https://shiavoice.com/stream-rp997"
          },
          {
            "id": "cat-6707-31g5a",
            "title": "كتاب المنطق - درس 1",
            "playUrl": "https://shiavoice.com/play-31g5a",
            "streamUrl": "https://shiavoice.com/stream-31g5a"
          },
          {
            "id": "cat-6707-bzxg3",
            "title": "الاربعون حديث - درس 1",
            "playUrl": "https://shiavoice.com/play-bzxg3",
            "streamUrl": "https://shiavoice.com/stream-bzxg3"
          },
          {
            "id": "cat-6707-3x9ar",
            "title": "قطرالندى وبل الصدى - درس 1",
            "playUrl": "https://shiavoice.com/play-3x9ar",
            "streamUrl": "https://shiavoice.com/stream-3x9ar"
          }
        ]
      }
    ]
  },
  {
    "id": "shatha-al-arf",
    "stage": "المقدمات",
    "subject": "علم الصرف",
    "title": "شذا العرف في فن الصرف",
    "author": "الشيخ أحمد بن محمد الحملاوي",
    "shortDesc": "المقرر الصرفي المعتمد لتكوين الملكة في بنية الكلمة والميزان الصرفي والأفعال المعتلة والإعلال والإبدال.",
    "pdfUrl": "https://archive.org/download/elshandawily10423/%20%D8%B4%D8%B0%D8%A7%20%D8%A7%D9%84%D8%B9%D8%B1%D9%81%20%D9%81%D9%8A%20%D9%81%D9%86%20%D8%A7%D9%84%D8%B5%D8%B1%D9%81.pdf",
    "pdfVolumes": [
      {
        "label": "تحميل شذا العرف PDF",
        "url": "https://archive.org/download/elshandawily10423/%20%D8%B4%D8%B0%D8%A7%20%D8%A7%D9%84%D8%B9%D8%B1%D9%81%20%D9%81%D9%8A%20%D9%81%D9%86%20%D8%A7%D9%84%D8%B5%D8%B1%D9%81.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/elshandawily10423",
    "eshiaUrl": "https://lib.eshia.ir/search/%D8%B4%D8%B0%D8%A7%20%D8%A7%D9%84%D8%B9%D8%B1%D9%81",
    "chapters": [
      {
        "title": "١. الميزان الصرفي وتقسيمات الفعل",
        "pageHint": "الباب الأول",
        "excerpt": "«لما كان أكثر كلمات اللغة العربية ثلاثياً جعل العلماء الميزان الصرفي ثلاثة أحرف هي (ف ع ل)، وتُقابل الحروف الأصول بها، وما زيد على الأصل يُنطق به في الوزن كما هو أو يُضاعف»."
      },
      {
        "title": "٢. المجرد والمزيد والجامد والمشتق",
        "pageHint": "الباب الثاني",
        "excerpt": "«الفعل إما ثلاثي وإما رباعي، وكل منهما إما مجرد وإما مزيد فيه؛ ثم تقسيم الاسم إلى جامد ومصدر ومشتق (اسم الفاعل واسم المفعول والصفة المشبهة وأفعل التفضيل)»."
      },
      {
        "title": "٣. الإعلال والإبدال والوقف",
        "pageHint": "الخاتمة الصرفية",
        "excerpt": "«أحكام الهمزة وأحكام حروف العلة قلباً وإسكاناً وحذفاً، وضوابط التقاء الساكنين والوقف على أواخر الكلم»."
      }
    ],
    "teachers": [
      {
        "id": "shatha-salman",
        "name": "الشيخ أحمد سلمان",
        "seriesTitle": "شرح شذا العرف في فن الصرف",
        "shiavoiceUrl": "https://shiavoice.com/cat-9485",
        "lessons": [
          {
            "id": "cat-9485-l1",
            "title": "مقدمة",
            "playUrl": "https://shiavoice.com/play-dERp3",
            "streamUrl": "https://shiavoice.com/stream-dERp3"
          },
          {
            "id": "cat-9485-l2",
            "title": "تقسيم الكلمة",
            "playUrl": "https://shiavoice.com/play-deuXH",
            "streamUrl": "https://shiavoice.com/stream-deuXH"
          },
          {
            "id": "cat-9485-l3",
            "title": "الميزان الصرفي",
            "playUrl": "https://shiavoice.com/play-dewnb",
            "streamUrl": "https://shiavoice.com/stream-dewnb"
          },
          {
            "id": "cat-9485-l4",
            "title": "التقسيم الأول والثاني للفعل",
            "playUrl": "https://shiavoice.com/play-DExuc",
            "streamUrl": "https://shiavoice.com/stream-DExuc"
          },
          {
            "id": "cat-9485-l5",
            "title": "التقسيم الثالث",
            "playUrl": "https://shiavoice.com/play-dEyGe",
            "streamUrl": "https://shiavoice.com/stream-dEyGe"
          },
          {
            "id": "cat-9485-l6",
            "title": "معاني صيغ الزوائد",
            "playUrl": "https://shiavoice.com/play-DEyut",
            "streamUrl": "https://shiavoice.com/stream-DEyut"
          },
          {
            "id": "cat-9485-l7",
            "title": "التقسيم الرابع",
            "playUrl": "https://shiavoice.com/play-dEZ2h",
            "streamUrl": "https://shiavoice.com/stream-dEZ2h"
          },
          {
            "id": "cat-9485-l8",
            "title": "التقسيم الخامس",
            "playUrl": "https://shiavoice.com/play-DEz8T",
            "streamUrl": "https://shiavoice.com/stream-DEz8T"
          }
        ]
      },
      {
        "id": "shatha-almohsen",
        "name": "الشيخ علي آل محسن",
        "seriesTitle": "مباحث الإدغام والتصريف (من الألفية)",
        "shiavoiceUrl": "https://shiavoice.com/cat-4867",
        "lessons": [
          {
            "id": "cat-4867-l1",
            "title": "المقدمة: الكلام وما يتألف منه",
            "playUrl": "https://shiavoice.com/play-uqsmf",
            "streamUrl": "https://shiavoice.com/stream-uqsmf"
          },
          {
            "id": "cat-4867-l2",
            "title": "قوله: وبين الكلام والكلم عموم من وجه",
            "playUrl": "https://shiavoice.com/play-meqh5",
            "streamUrl": "https://shiavoice.com/stream-meqh5"
          },
          {
            "id": "cat-4867-l3",
            "title": "قوله: سواهما الحرف كهل وفي ولم",
            "playUrl": "https://shiavoice.com/play-ogqj9",
            "streamUrl": "https://shiavoice.com/stream-ogqj9"
          },
          {
            "id": "cat-4867-l4",
            "title": "قوله: وأما المنادى المفرد المعرفة",
            "playUrl": "https://shiavoice.com/play-ro8ee",
            "streamUrl": "https://shiavoice.com/stream-ro8ee"
          }
        ]
      },
      {
        "id": "shatha-10652",
        "name": "الشيخ علي الحسن",
        "seriesTitle": "شذا العرف",
        "shiavoiceUrl": "https://shiavoice.com/cat-10652",
        "lessons": [
          {
            "id": "cat-10652-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-10652-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-10652-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-10652-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-10652-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-10652-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-10652-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "shatha-2040",
        "name": "الشيخ محمد حسين بيت غانم",
        "seriesTitle": "شرح مغني اللبيب الباب الرابع",
        "shiavoiceUrl": "https://shiavoice.com/cat-2040",
        "lessons": [
          {
            "id": "cat-2040-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-2040-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-2040-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-2040-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-2040-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-2040-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-2040-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "mantiq-almuzaffar",
    "stage": "المقدمات",
    "subject": "علم المنطق",
    "title": "كتاب المنطق للشيخ محمد رضا المظفر",
    "author": "العلامة الشيخ محمد رضا المظفر (قده)",
    "shortDesc": "أشهر متن منطقي حديث في الحوزات العلمية؛ يدرس التصورات والتعريفات والتصديقات والقضايا والقياس والبرهان.",
    "pdfUrl": "https://archive.org/download/manteq-almuzafar/%D8%A7%D9%84%D9%85%D9%86%D8%B7%D9%82%20(1-3)%20-%20%D8%A7%D9%84%D9%85%D8%B8%D9%81%D8%B1%20-%20%D8%B4%D8%B1%D8%AD%D9%87%20%D9%86%D8%AC%D9%81%20%D8%A7%D9%84%D8%B9%D8%B1%D9%81%D8%A7%D9%86%D9%8A.pdf",
    "pdfVolumes": [
      {
        "label": "تحميل المنطق للمظفر PDF",
        "url": "https://archive.org/download/manteq-almuzafar/%D8%A7%D9%84%D9%85%D9%86%D8%B7%D9%82%20(1-3)%20-%20%D8%A7%D9%84%D9%85%D8%B8%D9%81%D8%B1%20-%20%D8%B4%D8%B1%D8%AD%D9%87%20%D9%86%D8%AC%D9%81%20%D8%A7%D9%84%D8%B9%D8%B1%D9%81%D8%A7%D9%86%D9%8A.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/manteq-almuzafar",
    "eshiaUrl": "https://lib.eshia.ir/10244/76/9",
    "chapters": [
      {
        "title": "١. المدخل: الحاجة إلى المنطق والعلم والدلالة",
        "pageHint": "الجزء الأول · ص ١٣ – ٦٨",
        "excerpt": "«المنطق آلة قانونية تعصم مراعاتها الذهن عن الخطأ في الفكر؛ والعلم ينقسم إلى تصور وتصديق، واللفظ يدل على المعنى بالمطابقة أو التضمن أو الالتزام»."
      },
      {
        "title": "٢. الكليات الخمس والتعريف (المعرِّف)",
        "pageHint": "الجزء الأول · ص ٦٩ – ١٤٥",
        "excerpt": "«الكليات الخمس هي: الجنس والفصل والنوع والعرض الخاص والعرض العام، ومنها يتألف الحد التام والحد الناقص والرسم التام والرسم الناقص»."
      },
      {
        "title": "٣. القضايا وأحكامها والقياس والبرهان",
        "pageHint": "الجزء الثاني والثالث",
        "excerpt": "«القضية الحمليّة والشرطيّة، وأحكام التناقض والعكس المستوي وعكس النقيض، ثم أشكال القياس الأربعة وقواعد الاستنتاج والبرهان والمغالطة»."
      }
    ],
    "teachers": [
      {
        "id": "mantiq-badawi",
        "name": "الشيخ إبراهيم بدوي",
        "seriesTitle": "شرح منطق المظفر (سلسلة متكاملة)",
        "shiavoiceUrl": "https://shiavoice.com/cat-11390",
        "lessons": [
          {
            "id": "cat-11390-l1",
            "title": "مقدمات في علم المنطق",
            "playUrl": "https://shiavoice.com/play-bgs8r",
            "streamUrl": "https://shiavoice.com/stream-bgs8r"
          },
          {
            "id": "cat-11390-l2",
            "title": "تعريف العلم",
            "playUrl": "https://shiavoice.com/play-hokpb",
            "streamUrl": "https://shiavoice.com/stream-hokpb"
          },
          {
            "id": "cat-11390-l3",
            "title": "الجهل واقسامه",
            "playUrl": "https://shiavoice.com/play-JSipf",
            "streamUrl": "https://shiavoice.com/stream-JSipf"
          },
          {
            "id": "cat-11390-l4",
            "title": "تمرينات الترادف والتباين",
            "playUrl": "https://shiavoice.com/play-KyJpV",
            "streamUrl": "https://shiavoice.com/stream-KyJpV"
          },
          {
            "id": "cat-11390-l5",
            "title": "المتواطئ والمشكك",
            "playUrl": "https://shiavoice.com/play-Zw9m4",
            "streamUrl": "https://shiavoice.com/stream-Zw9m4"
          },
          {
            "id": "cat-11390-l6",
            "title": "المفهوم والمصداق",
            "playUrl": "https://shiavoice.com/play-Iqs6U",
            "streamUrl": "https://shiavoice.com/stream-Iqs6U"
          },
          {
            "id": "cat-11390-l7",
            "title": "النسبة بين المتباينين",
            "playUrl": "https://shiavoice.com/play-uWTqX",
            "streamUrl": "https://shiavoice.com/stream-uWTqX"
          },
          {
            "id": "cat-11390-l8",
            "title": "تمرينات النسب الاربع",
            "playUrl": "https://shiavoice.com/play-JThYf",
            "streamUrl": "https://shiavoice.com/stream-JThYf"
          }
        ]
      },
      {
        "id": "mantiq-alawi",
        "name": "السيد محمد علي العلوي",
        "seriesTitle": "خلاصة المنطق ومبادئه",
        "shiavoiceUrl": "https://shiavoice.com/cat-8951",
        "lessons": [
          {
            "id": "cat-8951-l1",
            "title": "مقدمة",
            "playUrl": "https://shiavoice.com/play-5rW8J",
            "streamUrl": "https://shiavoice.com/stream-5rW8J"
          },
          {
            "id": "cat-8951-l2",
            "title": "من تعريف العلم وتقسيمه إلى تصور وتصديق",
            "playUrl": "https://shiavoice.com/play-5SO84",
            "streamUrl": "https://shiavoice.com/stream-5SO84"
          },
          {
            "id": "cat-8951-l3",
            "title": "من تقسيم العلم إلى ضروري ونظري، تعريف الدلالة",
            "playUrl": "https://shiavoice.com/play-5sWkB",
            "streamUrl": "https://shiavoice.com/stream-5sWkB"
          },
          {
            "id": "cat-8951-l4",
            "title": "أقسام الدلالة - 1",
            "playUrl": "https://shiavoice.com/play-5u69x",
            "streamUrl": "https://shiavoice.com/stream-5u69x"
          },
          {
            "id": "cat-8951-l5",
            "title": "أقسام الدلالة - 2",
            "playUrl": "https://shiavoice.com/play-5uisu",
            "streamUrl": "https://shiavoice.com/stream-5uisu"
          },
          {
            "id": "cat-8951-l6",
            "title": "أقسام الدلالة - 3",
            "playUrl": "https://shiavoice.com/play-5z5ZP",
            "streamUrl": "https://shiavoice.com/stream-5z5ZP"
          },
          {
            "id": "cat-8951-l7",
            "title": "المفرد والمركب، أنواع المعنى",
            "playUrl": "https://shiavoice.com/play-634yg",
            "streamUrl": "https://shiavoice.com/stream-634yg"
          },
          {
            "id": "cat-8951-l8",
            "title": "أنواع المفهوم، النسب الأربع",
            "playUrl": "https://shiavoice.com/play-64n2c",
            "streamUrl": "https://shiavoice.com/stream-64n2c"
          }
        ]
      },
      {
        "id": "mantiq-haydari",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "شرح منطق المظفر (التصور والتصديق)",
        "shiavoiceUrl": "https://shiavoice.com/cat-8060",
        "lessons": [
          {
            "id": "cat-8060-l1",
            "title": "شرح منطق المظفر - درس 1",
            "playUrl": "https://shiavoice.com/play-Bk7fT",
            "streamUrl": "https://shiavoice.com/stream-Bk7fT"
          },
          {
            "id": "cat-8060-l2",
            "title": "شرح منطق المظفر - درس 2",
            "playUrl": "https://shiavoice.com/play-XSPew",
            "streamUrl": "https://shiavoice.com/stream-XSPew"
          },
          {
            "id": "cat-8060-l3",
            "title": "شرح منطق المظفر - درس 3",
            "playUrl": "https://shiavoice.com/play-Yg2oY",
            "streamUrl": "https://shiavoice.com/stream-Yg2oY"
          }
        ]
      },
      {
        "id": "mantiq-sameen",
        "name": "الشيخ أحمد عبدالجبار السمين",
        "seriesTitle": "علم المنطق ومناهج البحث العلمي",
        "shiavoiceUrl": "https://shiavoice.com/cat-10131",
        "lessons": [
          {
            "id": "cat-10131-l1",
            "title": "نبذة تاريخ علم المنطق - مقدمة علم المنطق - تعريف علم المنطق",
            "playUrl": "https://shiavoice.com/play-bVRQ4",
            "streamUrl": "https://shiavoice.com/stream-bVRQ4"
          },
          {
            "id": "cat-10131-l2",
            "title": "موضوع علم المنطق - الغاية من تعلم المنطق",
            "playUrl": "https://shiavoice.com/play-BVsDh",
            "streamUrl": "https://shiavoice.com/stream-BVsDh"
          },
          {
            "id": "cat-10131-l3",
            "title": "تصنيف علم المنطق - علاقة المنطق بالعلوم الأخرى - تبويب علم المنطق - المصطلحات المنطقية العامة - الدلالة",
            "playUrl": "https://shiavoice.com/play-bVuRP",
            "streamUrl": "https://shiavoice.com/stream-bVuRP"
          }
        ]
      },
      {
        "id": "mantiq-jowair",
        "name": "الشيخ جابر جوير",
        "seriesTitle": "خلاصة المنطق للفضلي",
        "shiavoiceUrl": "https://shiavoice.com/cat-6400",
        "lessons": [
          {
            "id": "cat-6400-l1",
            "title": "خلاصة المنطق للفضلي - درس 1",
            "playUrl": "https://shiavoice.com/play-kz3DL",
            "streamUrl": "https://shiavoice.com/stream-kz3DL"
          },
          {
            "id": "cat-6400-l2",
            "title": "خلاصة المنطق للفضلي - درس 2",
            "playUrl": "https://shiavoice.com/play-wVyVe",
            "streamUrl": "https://shiavoice.com/stream-wVyVe"
          }
        ]
      },
      {
        "id": "man-9042",
        "name": "الشيخ جميل مانع البزوني",
        "seriesTitle": "درس المنطق - الجزء الثاني",
        "shiavoiceUrl": "https://shiavoice.com/cat-9042",
        "lessons": [
          {
            "id": "cat-9042-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9042-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9042-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9042-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9042-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9042-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9042-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "bidayat-alhikmah",
    "stage": "السطوح الوسطى",
    "subject": "الفلسفة الإسلامية",
    "title": "بداية الحكمة ونهاية الحكمة",
    "author": "العلامة السيد محمد حسين الطباطبائي (قده)",
    "shortDesc": "المتون التأسيسية في الفلسفة والحكمة المتعالية؛ يتدرج من أصالة الوجود والعلية والمقولات إلى الإلهيات بالمعنى الأخص.",
    "pdfUrl": "https://archive.org/download/20260810_20260810_1453/%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AD%D9%83%D9%85%D8%A9%20%23%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A7%D9%84%D8%B7%D8%A8%D8%A7%D8%B7%D8%A8%D8%A7%D8%A6%D9%8A.pdf",
    "pdfVolumes": [
      {
        "label": "تحميل بداية الحكمة PDF",
        "url": "https://archive.org/download/20260810_20260810_1453/%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AD%D9%83%D9%85%D8%A9%20%23%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D8%A7%D9%84%D8%B7%D8%A8%D8%A7%D8%B7%D8%A8%D8%A7%D8%A6%D9%8A.pdf"
      },
      {
        "label": "تحميل نهاية الحكمة PDF",
        "url": "https://archive.org/download/moamenquraish_gmail_44/%D9%86%D9%87%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AD%D9%83%D9%85%D8%A9%20%D9%80%20%D8%AC4%20%D9%80%20%D8%A7%D9%84%D8%B7%D8%A8%D8%A7%D8%B7%D8%A8%D8%A7%D8%A6%D9%8A%20%D9%80%20%D8%A7%D9%84%D9%81%D9%8A%D8%A7%D8%B6%D9%8A.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/20260810_20260810_1453",
    "eshiaUrl": "https://lib.eshia.ir/23021/1/85",
    "chapters": [
      {
        "title": "١. المرحلة الأولى: في كليات مباحث الوجود",
        "pageHint": "الفصل ١ – ١٢",
        "excerpt": "«مفهوم الوجود بديهي، والوجود زائد على الماهية عارض لها، وأنه هو الأصيل دون الماهية؛ وواجب الوجود واحد بالوحدة الحقيقية، وسائر الموجودات تشكيكية المراتب»."
      },
      {
        "title": "٢. المرحلة الثالثة والسادسة: المواد الثلاث والعلة والمعلول",
        "pageHint": "الفصول المتوسطة",
        "excerpt": "«انقسام النسبة بين المحمول والموضوع إلى الوجوب والإمكان والامتناع، ثم قاعدة الواحد لا يصدر عنه إلا الواحد وإبطال الدور والتسلسل في العلل»."
      },
      {
        "title": "٣. المرحلة الثانية عشرة: في الإلهيات بالمعنى الأخص",
        "pageHint": "المرحلة الختامية",
        "excerpt": "«إثبات واجب الوجود وصفاته الثبوتية والسلبية، وعلمه بالأشياء قبل الإيجاد ومعه وبعده، والقدرة الإلهية والحكمة والعدل في نظام الوجود»."
      }
    ],
    "teachers": [
      {
        "id": "bid-haydari",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "شرح كتاب بداية الحكمة",
        "shiavoiceUrl": "https://shiavoice.com/cat-165",
        "lessons": [
          {
            "id": "cat-165-l1",
            "title": "كتاب بداية الحكمة - درس 1",
            "playUrl": "https://shiavoice.com/play-xwcdm",
            "streamUrl": "https://shiavoice.com/stream-xwcdm"
          },
          {
            "id": "cat-165-l2",
            "title": "كتاب بداية الحكمة - درس 2",
            "playUrl": "https://shiavoice.com/play-yzcb7",
            "streamUrl": "https://shiavoice.com/stream-yzcb7"
          },
          {
            "id": "cat-165-l3",
            "title": "كتاب بداية الحكمة - درس 3",
            "playUrl": "https://shiavoice.com/play-bxs73",
            "streamUrl": "https://shiavoice.com/stream-bxs73"
          },
          {
            "id": "cat-165-l4",
            "title": "كتاب بداية الحكمة - درس 4",
            "playUrl": "https://shiavoice.com/play-kxvg8",
            "streamUrl": "https://shiavoice.com/stream-kxvg8"
          },
          {
            "id": "cat-165-l5",
            "title": "كتاب بداية الحكمة - درس 5",
            "playUrl": "https://shiavoice.com/play-phb5d",
            "streamUrl": "https://shiavoice.com/stream-phb5d"
          },
          {
            "id": "cat-165-l6",
            "title": "كتاب بداية الحكمة - درس 6",
            "playUrl": "https://shiavoice.com/play-dprye",
            "streamUrl": "https://shiavoice.com/stream-dprye"
          },
          {
            "id": "cat-165-l7",
            "title": "كتاب بداية الحكمة - درس 7",
            "playUrl": "https://shiavoice.com/play-bm34w",
            "streamUrl": "https://shiavoice.com/stream-bm34w"
          },
          {
            "id": "cat-165-l8",
            "title": "كتاب بداية الحكمة - درس 8",
            "playUrl": "https://shiavoice.com/play-h99d6",
            "streamUrl": "https://shiavoice.com/stream-h99d6"
          }
        ]
      },
      {
        "id": "bid-hamada",
        "name": "الشيخ حبيب حمادة",
        "seriesTitle": "دروس في بداية الحكمة",
        "shiavoiceUrl": "https://shiavoice.com/cat-5213",
        "lessons": [
          {
            "id": "cat-5213-l1",
            "title": "الوجود في نفسه وغيره",
            "playUrl": "https://shiavoice.com/play-ew90m",
            "streamUrl": "https://shiavoice.com/stream-ew90m"
          },
          {
            "id": "cat-5213-l2",
            "title": "اختلاف الرابط و المستقل",
            "playUrl": "https://shiavoice.com/play-zn0Fe",
            "streamUrl": "https://shiavoice.com/stream-zn0Fe"
          },
          {
            "id": "cat-5213-l3",
            "title": "الموجود في نفسه",
            "playUrl": "https://shiavoice.com/play-9or3f",
            "streamUrl": "https://shiavoice.com/stream-9or3f"
          },
          {
            "id": "cat-5213-l4",
            "title": "المواد الثلاث",
            "playUrl": "https://shiavoice.com/play-jCPt0",
            "streamUrl": "https://shiavoice.com/stream-jCPt0"
          },
          {
            "id": "cat-5213-l5",
            "title": "واجب الوجود 1",
            "playUrl": "https://shiavoice.com/play-36HzZ",
            "streamUrl": "https://shiavoice.com/stream-36HzZ"
          },
          {
            "id": "cat-5213-l6",
            "title": "واجب الوجود بالذات",
            "playUrl": "https://shiavoice.com/play-sXwkp",
            "streamUrl": "https://shiavoice.com/stream-sXwkp"
          },
          {
            "id": "cat-5213-l7",
            "title": "ما لم يجب لم يوجد",
            "playUrl": "https://shiavoice.com/play-OeNfA",
            "streamUrl": "https://shiavoice.com/stream-OeNfA"
          },
          {
            "id": "cat-5213-l8",
            "title": "معاني الإمكان 1",
            "playUrl": "https://shiavoice.com/play-pVaE5",
            "streamUrl": "https://shiavoice.com/stream-pVaE5"
          }
        ]
      },
      {
        "id": "bid-shirazi",
        "name": "السيد محمد رضا الشيرازي (قده)",
        "seriesTitle": "شرح نهاية الحكمة",
        "shiavoiceUrl": "https://shiavoice.com/cat-8389",
        "lessons": [
          {
            "id": "cat-8389-l1",
            "title": "شرح نهاية الحكمة - 1",
            "playUrl": "https://shiavoice.com/play-psMz8",
            "streamUrl": "https://shiavoice.com/stream-psMz8"
          },
          {
            "id": "cat-8389-l2",
            "title": "شرح نهاية الحكمة - 2",
            "playUrl": "https://shiavoice.com/play-Z1tFC",
            "streamUrl": "https://shiavoice.com/stream-Z1tFC"
          },
          {
            "id": "cat-8389-l3",
            "title": "شرح نهاية الحكمة - 3",
            "playUrl": "https://shiavoice.com/play-XCTrk",
            "streamUrl": "https://shiavoice.com/stream-XCTrk"
          },
          {
            "id": "cat-8389-l4",
            "title": "شرح نهاية الحكمة - 4",
            "playUrl": "https://shiavoice.com/play-Ch8iB",
            "streamUrl": "https://shiavoice.com/stream-Ch8iB"
          },
          {
            "id": "cat-8389-l5",
            "title": "شرح نهاية الحكمة - 5",
            "playUrl": "https://shiavoice.com/play-ubH6g",
            "streamUrl": "https://shiavoice.com/stream-ubH6g"
          }
        ]
      },
      {
        "id": "bid-3983",
        "name": "الشيخ أيمن المصري",
        "seriesTitle": "شرح كتاب الاشارات",
        "shiavoiceUrl": "https://shiavoice.com/cat-3983",
        "lessons": [
          {
            "id": "cat-3983-sy2ba",
            "title": "كتاب الكفاية - درس 1",
            "playUrl": "https://shiavoice.com/play-sy2ba",
            "streamUrl": "https://shiavoice.com/stream-sy2ba"
          },
          {
            "id": "cat-3983-YkLuv",
            "title": "من قوله الخامسة تحرم المعاوضة على الميتة",
            "playUrl": "https://shiavoice.com/play-YkLuv",
            "streamUrl": "https://shiavoice.com/stream-YkLuv"
          },
          {
            "id": "cat-3983-nc3h3",
            "title": "تفسير سورة الفاتحة المباركة - 1",
            "playUrl": "https://shiavoice.com/play-nc3h3",
            "streamUrl": "https://shiavoice.com/stream-nc3h3"
          },
          {
            "id": "cat-3983-rp997",
            "title": "كتاب تفسير الميزان - درس 1",
            "playUrl": "https://shiavoice.com/play-rp997",
            "streamUrl": "https://shiavoice.com/stream-rp997"
          },
          {
            "id": "cat-3983-31g5a",
            "title": "كتاب المنطق - درس 1",
            "playUrl": "https://shiavoice.com/play-31g5a",
            "streamUrl": "https://shiavoice.com/stream-31g5a"
          },
          {
            "id": "cat-3983-bzxg3",
            "title": "الاربعون حديث - درس 1",
            "playUrl": "https://shiavoice.com/play-bzxg3",
            "streamUrl": "https://shiavoice.com/stream-bzxg3"
          },
          {
            "id": "cat-3983-3x9ar",
            "title": "قطرالندى وبل الصدى - درس 1",
            "playUrl": "https://shiavoice.com/play-3x9ar",
            "streamUrl": "https://shiavoice.com/stream-3x9ar"
          }
        ]
      },
      {
        "id": "bid-5003",
        "name": "الشيخ أيمن المصري",
        "seriesTitle": "محاضرات في نظرية المعرفة",
        "shiavoiceUrl": "https://shiavoice.com/cat-5003",
        "lessons": [
          {
            "id": "cat-5003-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-5003-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-5003-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-5003-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-5003-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-5003-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-5003-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "bid-9346",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "كتاب المنهاج الجديد في الفلسفة",
        "shiavoiceUrl": "https://shiavoice.com/cat-9346",
        "lessons": [
          {
            "id": "cat-9346-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9346-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9346-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9346-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9346-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9346-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9346-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "tajrid-al-itiqad",
    "stage": "السطوح الوسطى",
    "subject": "علم الكلام والعقائد",
    "title": "تجريد الاعتقاد والإلهيات (كشف المراد)",
    "author": "الخواجه نصير الدين الطوسي · العلامة الحلي",
    "shortDesc": "العمود الفقري لعلم الكلام الإمامي؛ يتناول مباحث التوحيد والعدل والنبوة والإمامة والمعاد مع دروس الإلهيات الحديثة.",
    "pdfUrl": "https://archive.org/download/ashrekafals/ashrekafals.pdf",
    "pdfVolumes": [
      {
        "label": "تحميل المتن الكلامي PDF",
        "url": "https://archive.org/download/ashrekafals/ashrekafals.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/ashrekafals",
    "eshiaUrl": "https://lib.eshia.ir/search/%D9%83%D8%B4%D9%81%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AF%20%D9%81%D9%8A%20%D8%B4%D8%B1%D8%AD%20%D8%AA%D8%AC%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B9%D8%AA%D9%82%D8%A7%D8%AF",
    "chapters": [
      {
        "title": "١. المقصد الثالث: في إثبات الصانع وصفاته",
        "pageHint": "التوحيد والعدل",
        "excerpt": "«الممكن لا بد له من مؤثر واجب لذاته؛ وهو تعالى عالم قادر حي مريد مدرك قديم أزلي أبدي واحد لا شريك له ولا شبيه، وأفعاله معلّلة بالأغراض والحكم الإلهية»."
      },
      {
        "title": "٢. المقصد الرابع والخامس: النبوة والإمامة",
        "pageHint": "باب اللطف والعصمة",
        "excerpt": "«وجوب البعثة على قاعدة اللطف وعصمة الأنبياء والأئمة عليهم السلام من السهو والخطأ والذنب صوناً للتكليف عن العبثية»."
      },
      {
        "title": "٣. المقصد السادس: في المعاد والوعد والوعيد",
        "pageHint": "باب المعاد",
        "excerpt": "«إثبات المعاد الجسماني والروحاني بالدليل العقلي والنقلي، وحقيقة الميزان والصراط والشفاعة والتوبة»."
      }
    ],
    "teachers": [
      {
        "id": "taj-hamada",
        "name": "الشيخ حبيب حمادة",
        "seriesTitle": "شرح تجريد الاعتقاد (كامل)",
        "shiavoiceUrl": "https://shiavoice.com/cat-5057",
        "lessons": [
          {
            "id": "cat-5057-l1",
            "title": "شرح تجريد الاعتقاد 1",
            "playUrl": "https://shiavoice.com/play-h6nrn",
            "streamUrl": "https://shiavoice.com/stream-h6nrn"
          },
          {
            "id": "cat-5057-l2",
            "title": "التجريد صفاته سبحانه وتعالى 1",
            "playUrl": "https://shiavoice.com/play-03ubk",
            "streamUrl": "https://shiavoice.com/stream-03ubk"
          },
          {
            "id": "cat-5057-l3",
            "title": "التجريد صفاته سبحانه وتعالى 2",
            "playUrl": "https://shiavoice.com/play-s0b2u",
            "streamUrl": "https://shiavoice.com/stream-s0b2u"
          },
          {
            "id": "cat-5057-l4",
            "title": "القدرة الألهية",
            "playUrl": "https://shiavoice.com/play-8a0t6",
            "streamUrl": "https://shiavoice.com/stream-8a0t6"
          },
          {
            "id": "cat-5057-l5",
            "title": "صفة العلم الألهي",
            "playUrl": "https://shiavoice.com/play-540vj",
            "streamUrl": "https://shiavoice.com/stream-540vj"
          },
          {
            "id": "cat-5057-l6",
            "title": "عمومية العلة تستلزم عمومية الصفة",
            "playUrl": "https://shiavoice.com/play-je0b7",
            "streamUrl": "https://shiavoice.com/stream-je0b7"
          },
          {
            "id": "cat-5057-l7",
            "title": "درس شرح التجريد: صفة الحياة",
            "playUrl": "https://shiavoice.com/play-4zua7",
            "streamUrl": "https://shiavoice.com/stream-4zua7"
          },
          {
            "id": "cat-5057-l8",
            "title": "درس شرح التجريد: في أنه سميع بصير",
            "playUrl": "https://shiavoice.com/play-hxf7w",
            "streamUrl": "https://shiavoice.com/stream-hxf7w"
          }
        ]
      },
      {
        "id": "taj-salman",
        "name": "الشيخ أحمد سلمان",
        "seriesTitle": "الإلهيات — العلامة السبحاني",
        "shiavoiceUrl": "https://shiavoice.com/cat-9480",
        "lessons": [
          {
            "id": "cat-9480-l1",
            "title": "مقدمة في علم الكلام",
            "playUrl": "https://shiavoice.com/play-dBgim",
            "streamUrl": "https://shiavoice.com/stream-dBgim"
          },
          {
            "id": "cat-9480-l2",
            "title": "لماذا اخترنا هذا الكتاب",
            "playUrl": "https://shiavoice.com/play-DbgqJ",
            "streamUrl": "https://shiavoice.com/stream-DbgqJ"
          },
          {
            "id": "cat-9480-l3",
            "title": "لماذا البحث عن الدين",
            "playUrl": "https://shiavoice.com/play-DBji7",
            "streamUrl": "https://shiavoice.com/stream-DBji7"
          }
        ]
      },
      {
        "id": "taj-216",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "شرح تجريد الاعتقاد مباحث التوحيد",
        "shiavoiceUrl": "https://shiavoice.com/cat-216",
        "lessons": [
          {
            "id": "cat-216-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-216-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-216-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-216-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-216-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-216-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-216-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "taj-619",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "كتاب النافع يوم الحشر في شرح الباب الحادي عشر",
        "shiavoiceUrl": "https://shiavoice.com/cat-619",
        "lessons": [
          {
            "id": "cat-619-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-619-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-619-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-619-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-619-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-619-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-619-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "taj-9026",
        "name": "الشيخ جميل مانع البزوني",
        "seriesTitle": "باب حادي عشر",
        "shiavoiceUrl": "https://shiavoice.com/cat-9026",
        "lessons": [
          {
            "id": "cat-9026-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9026-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9026-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9026-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9026-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9026-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9026-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "taj-5425",
        "name": "الشيخ جابر جوير",
        "seriesTitle": "كتاب الباب الحادي عشر",
        "shiavoiceUrl": "https://shiavoice.com/cat-5425",
        "lessons": [
          {
            "id": "cat-5425-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-5425-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-5425-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-5425-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-5425-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-5425-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-5425-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "taj-263",
        "name": "السيد حسين الحكيم",
        "seriesTitle": "بداية المعارف الالهية",
        "shiavoiceUrl": "https://shiavoice.com/cat-263",
        "lessons": [
          {
            "id": "cat-263-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-263-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-263-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-263-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-263-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-263-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-263-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "taj-8339",
        "name": "السيد حسن النمر",
        "seriesTitle": "شرح بداية المعرفة",
        "shiavoiceUrl": "https://shiavoice.com/cat-8339",
        "lessons": [
          {
            "id": "cat-8339-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-8339-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-8339-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-8339-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-8339-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-8339-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-8339-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "lumah-aldimashqiyyah",
    "stage": "السطوح الوسطى",
    "subject": "الفقه الاستدلالي",
    "title": "اللمعة الدمشقية وشرحها (الروضة البهية) وشرائع الإسلام",
    "author": "الشهيد الأول · الشهيد الثاني · المحقق الحلي (قده)",
    "shortDesc": "الكتاب المحوري في مرحلة السطوح الوسطى للفقه الاستدلالي في العبادات والمعاملات والإيقاعات والقضاء.",
    "pdfUrl": "https://archive.org/download/ali95_20161004_0609/%20%D8%A7%D9%84%D8%AF%D9%85%D8%B4%D9%82%D9%8A%D8%A9%20%D9%81%D9%8A%20%D9%81%D9%82%D9%87%20%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85%D9%8A%D8%A9%20-%20%D8%A7%D9%84%D8%B4%D9%87%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D9%88%D9%84.pdf",
    "pdfVolumes": [
      {
        "label": "متن اللمعة الدمشقية PDF",
        "url": "https://archive.org/download/ali95_20161004_0609/%20%D8%A7%D9%84%D8%AF%D9%85%D8%B4%D9%82%D9%8A%D8%A9%20%D9%81%D9%8A%20%D9%81%D9%82%D9%87%20%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85%D9%8A%D8%A9%20-%20%D8%A7%D9%84%D8%B4%D9%87%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D9%88%D9%84.pdf"
      },
      {
        "label": "الروضة البهية في شرح اللمعة PDF",
        "url": "https://archive.org/download/McGillLibrary-rbsc_isl_al-rawdah_KBP370S52S531868-20201/rbsc_isl_al-rawdah_KBP370S52S531868.pdf"
      },
      {
        "label": "شرائع الإسلام للمحقق الحلي PDF",
        "url": "https://archive.org/download/20211211_20211211_1601/%D8%B4%D8%B1%D8%A7%D8%A6%D8%B9%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D9%81%D9%8A%20%D9%85%D8%B3%D8%A7%D8%A6%D9%84%20%D8%A7%D9%84%D8%AD%D9%84%D8%A7%D9%84%20%D9%88%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D9%85%20%20%D8%A7%D9%84%D9%85%D8%AD%D9%82%D9%82%20%D8%A7%D9%84%D8%AD%D9%84%D9%8A%20%20%D8%AA%D8%B9%D9%84%D9%8A%D9%82%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B3%D9%8A%D8%AF%20%D8%B5%D8%A7%D8%AF%D9%82%20%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A%20%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF%20%D8%A7%D9%84%D8%A3%D9%88%D9%84.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/ali95_20161004_0609",
    "eshiaUrl": "https://lib.eshia.ir/10243/45/100",
    "chapters": [
      {
        "title": "١. كتاب الطهارة والصلاة",
        "pageHint": "الجزء الأول",
        "excerpt": "«المياه أقسامها ومطهّريتها، والوضوء والغسل والتيمم وأحكام النجاسات، ثم كتاب الصلاة في أوقاتها ومقدماتها وأركانها وواجباتها والخلل الواقع فيها»."
      },
      {
        "title": "٢. كتاب الزكاة والخمس والصوم والحج",
        "pageHint": "الأجزاء ٢ – ٤",
        "excerpt": "«أجناس الزكاة التسعة ومصارفها، وأصناف الغنائم والأرباح الخمسية، وأحكام الصيام ومفطراته والاعتكاف ومناسك الحج»."
      },
      {
        "title": "٣. المعاملات والإيقاعات والفرائض (الإرث)",
        "pageHint": "الأجزاء ٥ – ١٠",
        "excerpt": "«أحكام المتاجر والرهن والإجارة والوكالة والشفعة والنكاح والطلاق والوصايا والفرائض والمواريث وفق طبقات الإرث الثلاث»."
      }
    ],
    "teachers": [
      {
        "id": "lumah-alawi",
        "name": "السيد عادل العلوي (قده)",
        "seriesTitle": "شرح اللمعة الدمشقية (المجلدات)",
        "shiavoiceUrl": "https://shiavoice.com/cat-1237",
        "lessons": [
          {
            "id": "cat-1237-l1",
            "title": "كتاب اللمعة الدمشقية - درس 1",
            "playUrl": "https://shiavoice.com/play-1bme6",
            "streamUrl": "https://shiavoice.com/stream-1bme6"
          },
          {
            "id": "cat-1237-l2",
            "title": "كتاب اللمعة الدمشقية - درس 2",
            "playUrl": "https://shiavoice.com/play-vcdcf",
            "streamUrl": "https://shiavoice.com/stream-vcdcf"
          },
          {
            "id": "cat-1237-l3",
            "title": "كتاب اللمعة الدمشقية - درس 3",
            "playUrl": "https://shiavoice.com/play-hx84g",
            "streamUrl": "https://shiavoice.com/stream-hx84g"
          },
          {
            "id": "cat-1237-l4",
            "title": "كتاب اللمعة الدمشقية - درس 4",
            "playUrl": "https://shiavoice.com/play-shddz",
            "streamUrl": "https://shiavoice.com/stream-shddz"
          },
          {
            "id": "cat-1237-l5",
            "title": "كتاب اللمعة الدمشقية - درس 5",
            "playUrl": "https://shiavoice.com/play-1wfxz",
            "streamUrl": "https://shiavoice.com/stream-1wfxz"
          },
          {
            "id": "cat-1237-l6",
            "title": "كتاب اللمعة الدمشقية - درس 6",
            "playUrl": "https://shiavoice.com/play-mwvgx",
            "streamUrl": "https://shiavoice.com/stream-mwvgx"
          },
          {
            "id": "cat-1237-l7",
            "title": "كتاب اللمعة الدمشقية - درس 7",
            "playUrl": "https://shiavoice.com/play-9yhxp",
            "streamUrl": "https://shiavoice.com/stream-9yhxp"
          },
          {
            "id": "cat-1237-l8",
            "title": "كتاب اللمعة الدمشقية - درس 8",
            "playUrl": "https://shiavoice.com/play-aeekv",
            "streamUrl": "https://shiavoice.com/stream-aeekv"
          }
        ]
      },
      {
        "id": "lumah-jawahiri",
        "name": "الشيخ حسن الجواهري",
        "seriesTitle": "اللمعة الدمشقية — الجزء الرابع",
        "shiavoiceUrl": "https://shiavoice.com/cat-187",
        "lessons": [
          {
            "id": "cat-187-l1",
            "title": "كتاب اللمعة الدمشقية - درس 1",
            "playUrl": "https://shiavoice.com/play-dyzdr",
            "streamUrl": "https://shiavoice.com/stream-dyzdr"
          },
          {
            "id": "cat-187-l2",
            "title": "كتاب اللمعة الدمشقية - درس 2",
            "playUrl": "https://shiavoice.com/play-hmw13",
            "streamUrl": "https://shiavoice.com/stream-hmw13"
          },
          {
            "id": "cat-187-l3",
            "title": "كتاب اللمعة الدمشقية - درس 3",
            "playUrl": "https://shiavoice.com/play-zzd1h",
            "streamUrl": "https://shiavoice.com/stream-zzd1h"
          },
          {
            "id": "cat-187-l4",
            "title": "كتاب اللمعة الدمشقية - درس 4",
            "playUrl": "https://shiavoice.com/play-fdyrd",
            "streamUrl": "https://shiavoice.com/stream-fdyrd"
          },
          {
            "id": "cat-187-l5",
            "title": "كتاب اللمعة الدمشقية - درس 5",
            "playUrl": "https://shiavoice.com/play-7se3e",
            "streamUrl": "https://shiavoice.com/stream-7se3e"
          }
        ]
      },
      {
        "id": "lumah-hamada",
        "name": "الشيخ حبيب حمادة",
        "seriesTitle": "اللمعة الدمشقية — كتاب الطهارة",
        "shiavoiceUrl": "https://shiavoice.com/cat-5048",
        "lessons": [
          {
            "id": "cat-5048-l1",
            "title": "باب الطهار 1",
            "playUrl": "https://shiavoice.com/play-bodt9",
            "streamUrl": "https://shiavoice.com/stream-bodt9"
          },
          {
            "id": "cat-5048-l2",
            "title": "باب الطهار 2",
            "playUrl": "https://shiavoice.com/play-x6z9k",
            "streamUrl": "https://shiavoice.com/stream-x6z9k"
          },
          {
            "id": "cat-5048-l3",
            "title": "باب الطهار 3",
            "playUrl": "https://shiavoice.com/play-75cfy",
            "streamUrl": "https://shiavoice.com/stream-75cfy"
          }
        ]
      },
      {
        "id": "sharai-tuq",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "كتاب الإرث من شرائع الإسلام",
        "shiavoiceUrl": "https://shiavoice.com/cat-7443",
        "lessons": [
          {
            "id": "cat-7443-l1",
            "title": "إرث الشرائع - 1",
            "playUrl": "https://shiavoice.com/play-2tzsg",
            "streamUrl": "https://shiavoice.com/stream-2tzsg"
          },
          {
            "id": "cat-7443-l2",
            "title": "إرث الشرائع - 2",
            "playUrl": "https://shiavoice.com/play-a4ihE",
            "streamUrl": "https://shiavoice.com/stream-a4ihE"
          },
          {
            "id": "cat-7443-l3",
            "title": "إرث الشرائع - 3",
            "playUrl": "https://shiavoice.com/play-ZA564",
            "streamUrl": "https://shiavoice.com/stream-ZA564"
          },
          {
            "id": "cat-7443-l4",
            "title": "إرث الشرائع - 4",
            "playUrl": "https://shiavoice.com/play-iBIKa",
            "streamUrl": "https://shiavoice.com/stream-iBIKa"
          },
          {
            "id": "cat-7443-l5",
            "title": "إرث الشرائع - 5",
            "playUrl": "https://shiavoice.com/play-mknpH",
            "streamUrl": "https://shiavoice.com/stream-mknpH"
          },
          {
            "id": "cat-7443-l6",
            "title": "إرث الشرائع - 6",
            "playUrl": "https://shiavoice.com/play-AZRNL",
            "streamUrl": "https://shiavoice.com/stream-AZRNL"
          }
        ]
      },
      {
        "id": "lum-716",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "اللمعة الدمشقية - الجزء 2",
        "shiavoiceUrl": "https://shiavoice.com/cat-716",
        "lessons": [
          {
            "id": "cat-716-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-716-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-716-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-716-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-716-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-716-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-716-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "lum-12001",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "اللمعة الدمشقية",
        "shiavoiceUrl": "https://shiavoice.com/cat-12001",
        "lessons": [
          {
            "id": "cat-12001-sy2ba",
            "title": "كتاب الكفاية - درس 1",
            "playUrl": "https://shiavoice.com/play-sy2ba",
            "streamUrl": "https://shiavoice.com/stream-sy2ba"
          },
          {
            "id": "cat-12001-YkLuv",
            "title": "من قوله الخامسة تحرم المعاوضة على الميتة",
            "playUrl": "https://shiavoice.com/play-YkLuv",
            "streamUrl": "https://shiavoice.com/stream-YkLuv"
          },
          {
            "id": "cat-12001-nc3h3",
            "title": "تفسير سورة الفاتحة المباركة - 1",
            "playUrl": "https://shiavoice.com/play-nc3h3",
            "streamUrl": "https://shiavoice.com/stream-nc3h3"
          },
          {
            "id": "cat-12001-rp997",
            "title": "كتاب تفسير الميزان - درس 1",
            "playUrl": "https://shiavoice.com/play-rp997",
            "streamUrl": "https://shiavoice.com/stream-rp997"
          },
          {
            "id": "cat-12001-31g5a",
            "title": "كتاب المنطق - درس 1",
            "playUrl": "https://shiavoice.com/play-31g5a",
            "streamUrl": "https://shiavoice.com/stream-31g5a"
          },
          {
            "id": "cat-12001-bzxg3",
            "title": "الاربعون حديث - درس 1",
            "playUrl": "https://shiavoice.com/play-bzxg3",
            "streamUrl": "https://shiavoice.com/stream-bzxg3"
          },
          {
            "id": "cat-12001-3x9ar",
            "title": "قطرالندى وبل الصدى - درس 1",
            "playUrl": "https://shiavoice.com/play-3x9ar",
            "streamUrl": "https://shiavoice.com/stream-3x9ar"
          }
        ]
      },
      {
        "id": "lum-9452",
        "name": "السيد يونس البطاط",
        "seriesTitle": "الفقه الاستدلالي",
        "shiavoiceUrl": "https://shiavoice.com/cat-9452",
        "lessons": [
          {
            "id": "cat-9452-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9452-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9452-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9452-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9452-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9452-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9452-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "lum-9456",
        "name": "الشيخ إبراهيم السعيد",
        "seriesTitle": "الفقه الاستدلالي",
        "shiavoiceUrl": "https://shiavoice.com/cat-9456",
        "lessons": [
          {
            "id": "cat-9456-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9456-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9456-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9456-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9456-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9456-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9456-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "halaqat-alsadr",
    "stage": "السطوح الوسطى",
    "subject": "أصول الفقه",
    "title": "دروس في علم الأصول (الحلقات الثلاث)",
    "author": "الشهيد آية الله العظمى السيد محمد باقر الصدر (قده)",
    "shortDesc": "المنهج الحوزوي المتدرج في علم أصول الفقه؛ يبدأ بمبادئ الحكم الشرعي والدليل المحرز وينتهي بالأصول العملية والتعارض.",
    "pdfUrl": "https://archive.org/download/kotob-alshahid-alsadr/Sharh-Alhalka-2-Vol1.pdf",
    "pdfVolumes": [
      {
        "label": "شرح الحلقة — الجزء الأول PDF",
        "url": "https://archive.org/download/kotob-alshahid-alsadr/Sharh-Alhalka-2-Vol1.pdf"
      },
      {
        "label": "شرح الحلقة — الجزء الثاني PDF",
        "url": "https://archive.org/download/kotob-alshahid-alsadr/Sharh-Alhalka-2-Vol2.pdf"
      },
      {
        "label": "شرح الحلقة — الجزء الثالث PDF",
        "url": "https://archive.org/download/kotob-alshahid-alsadr/Sharh-Alhalka-2-Vol3.pdf"
      },
      {
        "label": "شرح الحلقة — الجزء الرابع PDF",
        "url": "https://archive.org/download/kotob-alshahid-alsadr/Sharh-Alhalka-2-Vol4.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/kotob-alshahid-alsadr",
    "eshiaUrl": "https://lib.eshia.ir/12293/9/763",
    "chapters": [
      {
        "title": "١. الحلقة الأولى: تمهيد في تعريف العلم والحكم الشرعي",
        "pageHint": "الحلقة ١",
        "excerpt": "«علم الأصول هو العلم بالعناصر المشتركة في عملية استنباط الحكم الشرعي؛ وينقسم الحكم الشرعي إلى تكليفي ووضعي، ولكل منهما مبادئ الثبوت والإثبات والمنجزية والمعذرية»."
      },
      {
        "title": "٢. الحلقة الثانية: الدليل الشرعي اللفظي وغير اللفظي",
        "pageHint": "الحلقة ٢",
        "excerpt": "«البحث في الوضع والعلائم والحقيقة والمجاز، ودلالات الأوامر والنواهي والإطلاق والتقييد والمفاهيم، وإثبات صدور الدليل بالسند المتواتر أو خبر الثقة»."
      },
      {
        "title": "٣. الحلقة الثالثة: الأصول العملية والتعارض",
        "pageHint": "الحلقة ٣",
        "excerpt": "«الوظيفة العملية عند الشك في الحكم الشرعي: أصالة البراءة في الشبهة البدوية، ومنجزية العلم الإجمالي وأحكام الشبهة المحصورة وغير المحصورة، والاستصحاب والتعادل والترجيح»."
      }
    ],
    "teachers": [
      {
        "id": "hal-haydari-1",
        "name": "السيد كمال الحيدري (الحلقة ١)",
        "seriesTitle": "دروس في الحلقة الأولى",
        "shiavoiceUrl": "https://shiavoice.com/cat-171",
        "lessons": [
          {
            "id": "cat-171-l1",
            "title": "كتاب الحلقة الأولى - درس 1",
            "playUrl": "https://shiavoice.com/play-ff9vz",
            "streamUrl": "https://shiavoice.com/stream-ff9vz"
          },
          {
            "id": "cat-171-l2",
            "title": "كتاب الحلقة الأولى - درس 2",
            "playUrl": "https://shiavoice.com/play-45zb7",
            "streamUrl": "https://shiavoice.com/stream-45zb7"
          },
          {
            "id": "cat-171-l3",
            "title": "كتاب الحلقة الأولى - درس 3",
            "playUrl": "https://shiavoice.com/play-7xhy3",
            "streamUrl": "https://shiavoice.com/stream-7xhy3"
          },
          {
            "id": "cat-171-l4",
            "title": "كتاب الحلقة الأولى - درس 4",
            "playUrl": "https://shiavoice.com/play-hsry2",
            "streamUrl": "https://shiavoice.com/stream-hsry2"
          },
          {
            "id": "cat-171-l5",
            "title": "كتاب الحلقة الأولى - درس 5",
            "playUrl": "https://shiavoice.com/play-5z5zb",
            "streamUrl": "https://shiavoice.com/stream-5z5zb"
          },
          {
            "id": "cat-171-l6",
            "title": "كتاب الحلقة الأولى - درس 6",
            "playUrl": "https://shiavoice.com/play-3fq6s",
            "streamUrl": "https://shiavoice.com/stream-3fq6s"
          },
          {
            "id": "cat-171-l7",
            "title": "كتاب الحلقة الأولى - درس 7",
            "playUrl": "https://shiavoice.com/play-ovmc9",
            "streamUrl": "https://shiavoice.com/stream-ovmc9"
          },
          {
            "id": "cat-171-l8",
            "title": "كتاب الحلقة الأولى - درس 8",
            "playUrl": "https://shiavoice.com/play-3zf6d",
            "streamUrl": "https://shiavoice.com/stream-3zf6d"
          }
        ]
      },
      {
        "id": "hal-haydari-2",
        "name": "السيد كمال الحيدري (الحلقة ٢)",
        "seriesTitle": "دروس في الحلقة الثانية",
        "shiavoiceUrl": "https://shiavoice.com/cat-172",
        "lessons": [
          {
            "id": "cat-172-l1",
            "title": "كتاب الحلقة الثانية - درس 1",
            "playUrl": "https://shiavoice.com/play-y7nh3",
            "streamUrl": "https://shiavoice.com/stream-y7nh3"
          },
          {
            "id": "cat-172-l2",
            "title": "كتاب الحلقة الثانية - درس 2",
            "playUrl": "https://shiavoice.com/play-a1enp",
            "streamUrl": "https://shiavoice.com/stream-a1enp"
          },
          {
            "id": "cat-172-l3",
            "title": "كتاب الحلقة الثانية - درس 3",
            "playUrl": "https://shiavoice.com/play-ntp9f",
            "streamUrl": "https://shiavoice.com/stream-ntp9f"
          },
          {
            "id": "cat-172-l4",
            "title": "كتاب الحلقة الثانية - درس 4",
            "playUrl": "https://shiavoice.com/play-a11zx",
            "streamUrl": "https://shiavoice.com/stream-a11zx"
          },
          {
            "id": "cat-172-l5",
            "title": "كتاب الحلقة الثانية - درس 5",
            "playUrl": "https://shiavoice.com/play-hr51f",
            "streamUrl": "https://shiavoice.com/stream-hr51f"
          },
          {
            "id": "cat-172-l6",
            "title": "كتاب الحلقة الثانية - درس 6",
            "playUrl": "https://shiavoice.com/play-d9e19",
            "streamUrl": "https://shiavoice.com/stream-d9e19"
          },
          {
            "id": "cat-172-l7",
            "title": "كتاب الحلقة الثانية - درس 7",
            "playUrl": "https://shiavoice.com/play-961d8",
            "streamUrl": "https://shiavoice.com/stream-961d8"
          },
          {
            "id": "cat-172-l8",
            "title": "كتاب الحلقة الثانية - درس 8",
            "playUrl": "https://shiavoice.com/play-vdax7",
            "streamUrl": "https://shiavoice.com/stream-vdax7"
          }
        ]
      },
      {
        "id": "hal-hamada-3",
        "name": "الشيخ حبيب حمادة (الحلقة ٣)",
        "seriesTitle": "شرح الحلقة الثالثة في الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-5056",
        "lessons": [
          {
            "id": "cat-5056-l1",
            "title": "تعريف علم الأصول 1",
            "playUrl": "https://shiavoice.com/play-hscbf",
            "streamUrl": "https://shiavoice.com/stream-hscbf"
          },
          {
            "id": "cat-5056-l2",
            "title": "تعريف علم الأصول 2",
            "playUrl": "https://shiavoice.com/play-gdb73",
            "streamUrl": "https://shiavoice.com/stream-gdb73"
          },
          {
            "id": "cat-5056-l3",
            "title": "تعريف علم الأصول 3",
            "playUrl": "https://shiavoice.com/play-m89jg",
            "streamUrl": "https://shiavoice.com/stream-m89jg"
          },
          {
            "id": "cat-5056-l4",
            "title": "موضوع علم الأصول",
            "playUrl": "https://shiavoice.com/play-ycyyw",
            "streamUrl": "https://shiavoice.com/stream-ycyyw"
          },
          {
            "id": "cat-5056-l5",
            "title": "أصول الحكم الواقعي و الظاهري",
            "playUrl": "https://shiavoice.com/play-t82qn",
            "streamUrl": "https://shiavoice.com/stream-t82qn"
          },
          {
            "id": "cat-5056-l6",
            "title": "الحكم الشرعي وتقسيماته الأحكام التكليفية والوضعية",
            "playUrl": "https://shiavoice.com/play-noo2c",
            "streamUrl": "https://shiavoice.com/stream-noo2c"
          },
          {
            "id": "cat-5056-l7",
            "title": "الجمع بين الحكم الواقعي و الظاهري 1",
            "playUrl": "https://shiavoice.com/play-xvtcc",
            "streamUrl": "https://shiavoice.com/stream-xvtcc"
          }
        ]
      },
      {
        "id": "hal-bzooni-3",
        "name": "الشيخ جميل مانع البزوني (الحلقة ٣)",
        "seriesTitle": "دروس الحلقة الثالثة",
        "shiavoiceUrl": "https://shiavoice.com/cat-9049",
        "lessons": [
          {
            "id": "cat-9049-l1",
            "title": "الحلقة الثالثة في الاصول - 1",
            "playUrl": "https://shiavoice.com/play-RAqmO",
            "streamUrl": "https://shiavoice.com/stream-RAqmO"
          },
          {
            "id": "cat-9049-l2",
            "title": "الحلقة الثالثة في الاصول - 2",
            "playUrl": "https://shiavoice.com/play-Rb8kE",
            "streamUrl": "https://shiavoice.com/stream-Rb8kE"
          },
          {
            "id": "cat-9049-l3",
            "title": "الحلقة الثالثة في الاصول - 3",
            "playUrl": "https://shiavoice.com/play-RBeYk",
            "streamUrl": "https://shiavoice.com/stream-RBeYk"
          },
          {
            "id": "cat-9049-l4",
            "title": "الحلقة الثالثة في الاصول - 4",
            "playUrl": "https://shiavoice.com/play-RbFFC",
            "streamUrl": "https://shiavoice.com/stream-RbFFC"
          },
          {
            "id": "cat-9049-l5",
            "title": "الحلقة الثالثة في الاصول - 5",
            "playUrl": "https://shiavoice.com/play-rC76B",
            "streamUrl": "https://shiavoice.com/stream-rC76B"
          },
          {
            "id": "cat-9049-l6",
            "title": "الحلقة الثالثة في الاصول - 6",
            "playUrl": "https://shiavoice.com/play-rD3em",
            "streamUrl": "https://shiavoice.com/stream-rD3em"
          },
          {
            "id": "cat-9049-l7",
            "title": "الحلقة الثالثة في الاصول - 7",
            "playUrl": "https://shiavoice.com/play-RDA3f",
            "streamUrl": "https://shiavoice.com/stream-RDA3f"
          },
          {
            "id": "cat-9049-l8",
            "title": "الحلقة الثالثة في الاصول - 8",
            "playUrl": "https://shiavoice.com/play-rdbWM",
            "streamUrl": "https://shiavoice.com/stream-rdbWM"
          }
        ]
      },
      {
        "id": "hal-8201",
        "name": "السيد محمد علي العلوي",
        "seriesTitle": "كتاب أصول الفقه",
        "shiavoiceUrl": "https://shiavoice.com/cat-8201",
        "lessons": [
          {
            "id": "cat-8201-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-8201-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-8201-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-8201-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-8201-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-8201-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-8201-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "hal-11391",
        "name": "الشيخ إبراهيم بدوي",
        "seriesTitle": "شرح أصول المظفر",
        "shiavoiceUrl": "https://shiavoice.com/cat-11391",
        "lessons": [
          {
            "id": "cat-11391-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11391-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11391-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11391-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11391-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11391-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11391-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "hal-1958",
        "name": "السيد الترحيني العاملي",
        "seriesTitle": "شرح اصول المظفر",
        "shiavoiceUrl": "https://shiavoice.com/cat-1958",
        "lessons": [
          {
            "id": "cat-1958-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-1958-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-1958-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-1958-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-1958-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-1958-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-1958-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "hal-8300",
        "name": "السيد باسم الشرع",
        "seriesTitle": "الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-8300",
        "lessons": [
          {
            "id": "cat-8300-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-8300-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-8300-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-8300-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-8300-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-8300-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-8300-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "hal-6328",
        "name": "الشيخ بشير النجفي",
        "seriesTitle": "دروس في الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-6328",
        "lessons": [
          {
            "id": "cat-6328-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-6328-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-6328-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-6328-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-6328-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-6328-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-6328-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "hal-4654",
        "name": "السيد منير الخباز",
        "seriesTitle": "دروس الاصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-4654",
        "lessons": [
          {
            "id": "cat-4654-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-4654-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-4654-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-4654-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-4654-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-4654-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-4654-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "makasib-alansari",
    "stage": "السطوح العليا",
    "subject": "الفقه الاستدلالي العالي",
    "title": "كتاب المكاسب (المحرمة والبيع والخيارات)",
    "author": "الشيخ الأعظم مرتضى الأنصاري (قده)",
    "shortDesc": "أهم كتاب دراسي في السطوح العليا في فقه المعاملات الاستدلالي، يؤسس لقواعد البيع والشروط والخيارات والتكسب المحرم.",
    "pdfUrl": "https://archive.org/download/almkaseb-murtada-alansari_202006/Almkaseb01.pdf",
    "pdfVolumes": [
      {
        "label": "المكاسب — المجلد ١ PDF",
        "url": "https://archive.org/download/almkaseb-murtada-alansari_202006/Almkaseb01.pdf"
      },
      {
        "label": "المكاسب — المجلد ٢ PDF",
        "url": "https://archive.org/download/almkaseb-murtada-alansari_202006/Almkaseb02.pdf"
      },
      {
        "label": "المكاسب — المجلد ٣ PDF",
        "url": "https://archive.org/download/almkaseb-murtada-alansari_202006/Almkaseb03.pdf"
      },
      {
        "label": "المكاسب — المجلد ٤ PDF",
        "url": "https://archive.org/download/almkaseb-murtada-alansari_202006/Almkaseb04.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/almkaseb-murtada-alansari_202006",
    "eshiaUrl": "https://lib.eshia.ir/10243/3/147",
    "chapters": [
      {
        "title": "١. قسم المكاسب المحرمة",
        "pageHint": "المجلد الأول والثاني",
        "excerpt": "«تحليل حديث تحف العقول وتقسيم المكاسب إلى محرم لنفسه ومحرم لغيره، ثم أحكام المعاوضة على الأعيان النجسة والمتنجسة والغصب والربا وجوائز السلطان والغناء والولاية من قبل الجائر»."
      },
      {
        "title": "٢. كتاب البيع (حقيقة البيع وشروط العاقدين)",
        "pageHint": "المجلد الثالث والرابع",
        "excerpt": "«تعريف البيع بأنه إنشاء تمليك عين بعوض أو انتقالها، والبحث في المعاطاة وإفادتها الملك أو الإباحة، ثم شروط الصيغة من الموالاة والماضوية والعربية وشروط المتعاقدين والعوضين»."
      },
      {
        "title": "٣. كتاب الخيارات وأحكام الشرط",
        "pageHint": "المجلد الخامس والسادس",
        "excerpt": "«خيار المجلس والحيوان والشرط والغبن والتأخير والرؤية والعيب وتبعض الصفقة، ومسقطات الخيارات وضوابط الشرط الصحيح والفاسد والمفسد»."
      }
    ],
    "teachers": [
      {
        "id": "mak-al-tuq",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "المكاسب — كتاب البيع",
        "shiavoiceUrl": "https://shiavoice.com/cat-11998",
        "lessons": [
          {
            "id": "cat-11998-l1",
            "title": "المكاسب - البيع 1",
            "playUrl": "https://shiavoice.com/play-BeEKB",
            "streamUrl": "https://shiavoice.com/stream-BeEKB"
          },
          {
            "id": "cat-11998-l2",
            "title": "المكاسب - البيع 2",
            "playUrl": "https://shiavoice.com/play-qMd6e",
            "streamUrl": "https://shiavoice.com/stream-qMd6e"
          },
          {
            "id": "cat-11998-l3",
            "title": "المكاسب - البيع 3",
            "playUrl": "https://shiavoice.com/play-mihRG",
            "streamUrl": "https://shiavoice.com/stream-mihRG"
          },
          {
            "id": "cat-11998-l4",
            "title": "المكاسب - البيع 4",
            "playUrl": "https://shiavoice.com/play-dAA5f",
            "streamUrl": "https://shiavoice.com/stream-dAA5f"
          },
          {
            "id": "cat-11998-l5",
            "title": "المكاسب - البيع 5",
            "playUrl": "https://shiavoice.com/play-Vl9Xy",
            "streamUrl": "https://shiavoice.com/stream-Vl9Xy"
          },
          {
            "id": "cat-11998-l6",
            "title": "المكاسب - البيع 6",
            "playUrl": "https://shiavoice.com/play-Poq6p",
            "streamUrl": "https://shiavoice.com/stream-Poq6p"
          },
          {
            "id": "cat-11998-l7",
            "title": "المكاسب - البيع 7",
            "playUrl": "https://shiavoice.com/play-DNnrA",
            "streamUrl": "https://shiavoice.com/stream-DNnrA"
          },
          {
            "id": "cat-11998-l8",
            "title": "المكاسب - البيع 8",
            "playUrl": "https://shiavoice.com/play-FUFbL",
            "streamUrl": "https://shiavoice.com/stream-FUFbL"
          }
        ]
      },
      {
        "id": "mak-alsafi",
        "name": "السيد أحمد الصافي",
        "seriesTitle": "درس المكاسب للشيخ الأنصاري",
        "shiavoiceUrl": "https://shiavoice.com/cat-10656",
        "lessons": [
          {
            "id": "cat-10656-l1",
            "title": "درس المكاسب - 1",
            "playUrl": "https://shiavoice.com/play-45qu8",
            "streamUrl": "https://shiavoice.com/stream-45qu8"
          },
          {
            "id": "cat-10656-l2",
            "title": "درس المكاسب - 2",
            "playUrl": "https://shiavoice.com/play-45Spu",
            "streamUrl": "https://shiavoice.com/stream-45Spu"
          },
          {
            "id": "cat-10656-l3",
            "title": "درس المكاسب - 3",
            "playUrl": "https://shiavoice.com/play-45sSU",
            "streamUrl": "https://shiavoice.com/stream-45sSU"
          },
          {
            "id": "cat-10656-l4",
            "title": "درس المكاسب - 4",
            "playUrl": "https://shiavoice.com/play-45TaN",
            "streamUrl": "https://shiavoice.com/stream-45TaN"
          },
          {
            "id": "cat-10656-l5",
            "title": "درس المكاسب - 5",
            "playUrl": "https://shiavoice.com/play-4ejql",
            "streamUrl": "https://shiavoice.com/stream-4ejql"
          },
          {
            "id": "cat-10656-l6",
            "title": "درس المكاسب - 6",
            "playUrl": "https://shiavoice.com/play-4EJSh",
            "streamUrl": "https://shiavoice.com/stream-4EJSh"
          },
          {
            "id": "cat-10656-l7",
            "title": "درس المكاسب - 7",
            "playUrl": "https://shiavoice.com/play-4el9D",
            "streamUrl": "https://shiavoice.com/stream-4el9D"
          }
        ]
      },
      {
        "id": "mak-haydari",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "المكاسب المحرمة للشيخ الأنصاري",
        "shiavoiceUrl": "https://shiavoice.com/cat-614",
        "lessons": [
          {
            "id": "cat-614-l1",
            "title": "المكاسب المحرمة - الدرس 1",
            "playUrl": "https://shiavoice.com/play-55f1d",
            "streamUrl": "https://shiavoice.com/stream-55f1d"
          },
          {
            "id": "cat-614-l2",
            "title": "المكاسب المحرمة - الدرس 2",
            "playUrl": "https://shiavoice.com/play-wxabz",
            "streamUrl": "https://shiavoice.com/stream-wxabz"
          },
          {
            "id": "cat-614-l3",
            "title": "المكاسب المحرمة - الدرس 3",
            "playUrl": "https://shiavoice.com/play-b7hrc",
            "streamUrl": "https://shiavoice.com/stream-b7hrc"
          },
          {
            "id": "cat-614-l4",
            "title": "المكاسب المحرمة - الدرس 4",
            "playUrl": "https://shiavoice.com/play-t955w",
            "streamUrl": "https://shiavoice.com/stream-t955w"
          },
          {
            "id": "cat-614-l5",
            "title": "المكاسب المحرمة - الدرس 5",
            "playUrl": "https://shiavoice.com/play-ng2w1",
            "streamUrl": "https://shiavoice.com/stream-ng2w1"
          },
          {
            "id": "cat-614-l6",
            "title": "المكاسب المحرمة - الدرس 6",
            "playUrl": "https://shiavoice.com/play-x55kz",
            "streamUrl": "https://shiavoice.com/stream-x55kz"
          },
          {
            "id": "cat-614-l7",
            "title": "المكاسب المحرمة - الدرس 7",
            "playUrl": "https://shiavoice.com/play-tmddd",
            "streamUrl": "https://shiavoice.com/stream-tmddd"
          },
          {
            "id": "cat-614-l8",
            "title": "المكاسب المحرمة - الدرس 8",
            "playUrl": "https://shiavoice.com/play-qpf1p",
            "streamUrl": "https://shiavoice.com/stream-qpf1p"
          }
        ]
      },
      {
        "id": "mak-nemr",
        "name": "السيد جعفر النمر الصايغ",
        "seriesTitle": "كتاب المكاسب (البيع)",
        "shiavoiceUrl": "https://shiavoice.com/cat-4431",
        "lessons": [
          {
            "id": "cat-4431-l1",
            "title": "كتاب المكاسب البيع - درس 1",
            "playUrl": "https://shiavoice.com/play-u4ycg",
            "streamUrl": "https://shiavoice.com/stream-u4ycg"
          },
          {
            "id": "cat-4431-l2",
            "title": "كتاب المكاسب البيع - درس 2",
            "playUrl": "https://shiavoice.com/play-k305v",
            "streamUrl": "https://shiavoice.com/stream-k305v"
          },
          {
            "id": "cat-4431-l3",
            "title": "كتاب المكاسب البيع - درس 3",
            "playUrl": "https://shiavoice.com/play-8vscx",
            "streamUrl": "https://shiavoice.com/stream-8vscx"
          },
          {
            "id": "cat-4431-l4",
            "title": "كتاب المكاسب البيع - درس 4",
            "playUrl": "https://shiavoice.com/play-kzdpk",
            "streamUrl": "https://shiavoice.com/stream-kzdpk"
          },
          {
            "id": "cat-4431-l5",
            "title": "كتاب المكاسب البيع - درس 5",
            "playUrl": "https://shiavoice.com/play-pkxy3",
            "streamUrl": "https://shiavoice.com/stream-pkxy3"
          },
          {
            "id": "cat-4431-l6",
            "title": "كتاب المكاسب البيع - درس 6",
            "playUrl": "https://shiavoice.com/play-fdv7k",
            "streamUrl": "https://shiavoice.com/stream-fdv7k"
          },
          {
            "id": "cat-4431-l7",
            "title": "كتاب المكاسب البيع - درس 7",
            "playUrl": "https://shiavoice.com/play-8t8xd",
            "streamUrl": "https://shiavoice.com/stream-8t8xd"
          },
          {
            "id": "cat-4431-l8",
            "title": "كتاب المكاسب البيع - درس 8",
            "playUrl": "https://shiavoice.com/play-0c0xk",
            "streamUrl": "https://shiavoice.com/stream-0c0xk"
          }
        ]
      },
      {
        "id": "mak-barakat",
        "name": "الشيخ أكرم بركات",
        "seriesTitle": "المكاسب المحرمة — الجزء الأول",
        "shiavoiceUrl": "https://shiavoice.com/cat-10689",
        "lessons": [
          {
            "id": "cat-10689-l1",
            "title": "رواية تحف العقول في تقسيم المكاسب",
            "playUrl": "https://shiavoice.com/play-4guz7",
            "streamUrl": "https://shiavoice.com/stream-4guz7"
          },
          {
            "id": "cat-10689-l2",
            "title": "تتمة رواية تحف العقول في تقسيم المكاسب",
            "playUrl": "https://shiavoice.com/play-4guzd",
            "streamUrl": "https://shiavoice.com/stream-4guzd"
          },
          {
            "id": "cat-10689-l3",
            "title": "تتمة رواية تحف العقول في تقسيم المكاسب",
            "playUrl": "https://shiavoice.com/play-4gwsX",
            "streamUrl": "https://shiavoice.com/stream-4gwsX"
          },
          {
            "id": "cat-10689-l4",
            "title": "رواية الفقه الرضوي إلى آخر المقدمة",
            "playUrl": "https://shiavoice.com/play-4gWXl",
            "streamUrl": "https://shiavoice.com/stream-4gWXl"
          },
          {
            "id": "cat-10689-l5",
            "title": "المسألة الأولى: المعاوضة على الأبوال",
            "playUrl": "https://shiavoice.com/play-4gycz",
            "streamUrl": "https://shiavoice.com/stream-4gycz"
          },
          {
            "id": "cat-10689-l6",
            "title": "تتمة الفرع الأول من المسألة الأولى",
            "playUrl": "https://shiavoice.com/play-4Gz3o",
            "streamUrl": "https://shiavoice.com/stream-4Gz3o"
          },
          {
            "id": "cat-10689-l7",
            "title": "الفرع الثاني: المعاوضة على بول الإبل",
            "playUrl": "https://shiavoice.com/play-4GziH",
            "streamUrl": "https://shiavoice.com/stream-4GziH"
          },
          {
            "id": "cat-10689-l8",
            "title": "المسألة الثانية: المعاوضة على العذرة",
            "playUrl": "https://shiavoice.com/play-4h2Ae",
            "streamUrl": "https://shiavoice.com/stream-4h2Ae"
          }
        ]
      },
      {
        "id": "mak-616",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "فقه البيع الشيخ الانصاري",
        "shiavoiceUrl": "https://shiavoice.com/cat-616",
        "lessons": [
          {
            "id": "cat-616-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-616-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-616-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-616-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-616-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-616-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-616-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "mak-11058",
        "name": "السيد أحمد الصافي",
        "seriesTitle": "كتاب البيع للشيخ الأنصاري",
        "shiavoiceUrl": "https://shiavoice.com/cat-11058",
        "lessons": [
          {
            "id": "cat-11058-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11058-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11058-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11058-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11058-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11058-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11058-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "mak-11999",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "المكاسب - الخيارات",
        "shiavoiceUrl": "https://shiavoice.com/cat-11999",
        "lessons": [
          {
            "id": "cat-11999-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11999-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11999-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11999-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11999-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11999-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11999-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "mak-4334",
        "name": "السيد جعفر النمر الصايغ",
        "seriesTitle": "كتاب المكاسب المحرمة",
        "shiavoiceUrl": "https://shiavoice.com/cat-4334",
        "lessons": [
          {
            "id": "cat-4334-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-4334-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-4334-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-4334-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-4334-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-4334-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-4334-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "faraiid-alusul",
    "stage": "السطوح العليا",
    "subject": "أصول الفقه العالي",
    "title": "فرائد الأصول (الرسائل للشيخ الأنصاري)",
    "author": "الشيخ الأعظم مرتضى الأنصاري (قده)",
    "shortDesc": "كتاب الحجج والأصول العملية الأبرز في الحوزة؛ أسّس لمباحث القطع والظن والبراءة والاحتياط والتخيير والاستصحاب.",
    "pdfUrl": "https://archive.org/download/faraid-al-usul-ansari-hawzeh-isfahan-1403/Faraid-al-Usul-Rasail-Ansari-Vol1-Hawzeh-Isfahan-1403.pdf",
    "pdfVolumes": [
      {
        "label": "فرائد الأصول — المجلد ١ PDF",
        "url": "https://archive.org/download/faraid-al-usul-ansari-hawzeh-isfahan-1403/Faraid-al-Usul-Rasail-Ansari-Vol1-Hawzeh-Isfahan-1403.pdf"
      },
      {
        "label": "فرائد الأصول — المجلد ٣ PDF",
        "url": "https://archive.org/download/faraid-al-usul-ansari-hawzeh-isfahan-1403/Faraid-al-Usul-Rasail-Ansari-Vol3-Hawzeh-Isfahan-1403.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/faraid-al-usul-ansari-hawzeh-isfahan-1403",
    "eshiaUrl": "https://lib.eshia.ir/10251/27/2",
    "chapters": [
      {
        "title": "١. المقصد الأول: في القطع وأقسامه",
        "pageHint": "الرسالة الأولى",
        "excerpt": "«إن المكلف إذا التفت إلى حكم شرعي فإما أن يحصل له القطع به، أو الظن، أو الشك؛ والقطع حجة ذاتية لا تقبل الجعل لا إثباتاً ولا نفياً، وينقسم إلى طريقي وموضوعي»."
      },
      {
        "title": "٢. المقصد الثاني: في الظن وحجية الأمارات",
        "pageHint": "الرسالة الثانية",
        "excerpt": "«الأصل حرمة العمل بالظن إلا ما خرج بالدليل القطعي؛ كالظواهر والإجماع المنقول والشهرة وخبر الواحد الثقة، مع بحث انسداد باب العلم»."
      },
      {
        "title": "٣. المقصد الثالث والرابع: الشك والاستصحاب والتعادل",
        "pageHint": "الرسالة الثالثة والرابعة",
        "excerpt": "«تفصيل القول في مجاري البراءة والاحتياط والتخيير والاستصحاب، ثم باب التعادل والترجيح عند تعارض الخبرين»."
      }
    ],
    "teachers": [
      {
        "id": "ras-haydari",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "شرح الرسائل للأنصاري",
        "shiavoiceUrl": "https://shiavoice.com/cat-613",
        "lessons": [
          {
            "id": "cat-613-l1",
            "title": "الرسائل للانصاري - الدرس 1",
            "playUrl": "https://shiavoice.com/play-fxcmq",
            "streamUrl": "https://shiavoice.com/stream-fxcmq"
          },
          {
            "id": "cat-613-l2",
            "title": "الرسائل للانصاري - الدرس 2",
            "playUrl": "https://shiavoice.com/play-xh7vv",
            "streamUrl": "https://shiavoice.com/stream-xh7vv"
          },
          {
            "id": "cat-613-l3",
            "title": "الرسائل للانصاري - الدرس 3",
            "playUrl": "https://shiavoice.com/play-5sygz",
            "streamUrl": "https://shiavoice.com/stream-5sygz"
          },
          {
            "id": "cat-613-l4",
            "title": "الرسائل للانصاري - الدرس 4",
            "playUrl": "https://shiavoice.com/play-bhe1x",
            "streamUrl": "https://shiavoice.com/stream-bhe1x"
          },
          {
            "id": "cat-613-l5",
            "title": "الرسائل للانصاري - الدرس 5",
            "playUrl": "https://shiavoice.com/play-13zr5",
            "streamUrl": "https://shiavoice.com/stream-13zr5"
          },
          {
            "id": "cat-613-l6",
            "title": "الرسائل للانصاري - الدرس 6",
            "playUrl": "https://shiavoice.com/play-2x2xq",
            "streamUrl": "https://shiavoice.com/stream-2x2xq"
          },
          {
            "id": "cat-613-l7",
            "title": "الرسائل للانصاري - الدرس 7",
            "playUrl": "https://shiavoice.com/play-11xzx",
            "streamUrl": "https://shiavoice.com/stream-11xzx"
          },
          {
            "id": "cat-613-l8",
            "title": "الرسائل للانصاري - الدرس 8",
            "playUrl": "https://shiavoice.com/play-6dmzm",
            "streamUrl": "https://shiavoice.com/stream-6dmzm"
          }
        ]
      },
      {
        "id": "ras-al-tuq",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "فرائد الأصول (كامل)",
        "shiavoiceUrl": "https://shiavoice.com/cat-11996",
        "lessons": [
          {
            "id": "cat-11996-l1",
            "title": "فرائد الاصول - 1",
            "playUrl": "https://shiavoice.com/play-dShO8",
            "streamUrl": "https://shiavoice.com/stream-dShO8"
          },
          {
            "id": "cat-11996-l2",
            "title": "فرائد الاصول - 2",
            "playUrl": "https://shiavoice.com/play-CrlTh",
            "streamUrl": "https://shiavoice.com/stream-CrlTh"
          },
          {
            "id": "cat-11996-l3",
            "title": "فرائد الاصول - 3",
            "playUrl": "https://shiavoice.com/play-KVxpk",
            "streamUrl": "https://shiavoice.com/stream-KVxpk"
          },
          {
            "id": "cat-11996-l4",
            "title": "فرائد الاصول - 4",
            "playUrl": "https://shiavoice.com/play-jyY8z",
            "streamUrl": "https://shiavoice.com/stream-jyY8z"
          },
          {
            "id": "cat-11996-l5",
            "title": "فرائد الاصول - 5",
            "playUrl": "https://shiavoice.com/play-HCvGI",
            "streamUrl": "https://shiavoice.com/stream-HCvGI"
          },
          {
            "id": "cat-11996-l6",
            "title": "فرائد الاصول - 6",
            "playUrl": "https://shiavoice.com/play-iDLpe",
            "streamUrl": "https://shiavoice.com/stream-iDLpe"
          },
          {
            "id": "cat-11996-l7",
            "title": "فرائد الاصول - 7",
            "playUrl": "https://shiavoice.com/play-Gsz8E",
            "streamUrl": "https://shiavoice.com/stream-Gsz8E"
          },
          {
            "id": "cat-11996-l8",
            "title": "فرائد الاصول - 8",
            "playUrl": "https://shiavoice.com/play-Vod91",
            "streamUrl": "https://shiavoice.com/stream-Vod91"
          }
        ]
      },
      {
        "id": "ras-barakat",
        "name": "الشيخ أكرم بركات",
        "seriesTitle": "فرائد الأصول للشيخ الأنصاري",
        "shiavoiceUrl": "https://shiavoice.com/cat-10253",
        "lessons": [
          {
            "id": "cat-10253-l1",
            "title": "المقدمة (الحالات الاحتمالية للمكلف الملتفت إلى الحكم الشرعي)",
            "playUrl": "https://shiavoice.com/play-DfdPs",
            "streamUrl": "https://shiavoice.com/stream-DfdPs"
          },
          {
            "id": "cat-10253-l2",
            "title": "معنى حجية القطع / انقسام القطع إلى طريقي وموضوعي",
            "playUrl": "https://shiavoice.com/play-NMugy",
            "streamUrl": "https://shiavoice.com/stream-NMugy"
          }
        ]
      },
      {
        "id": "ras-nemr",
        "name": "السيد جعفر النمر الصايغ",
        "seriesTitle": "كتاب الفرائد — التعادل والتراجيح",
        "shiavoiceUrl": "https://shiavoice.com/cat-8530",
        "lessons": [
          {
            "id": "cat-8530-l1",
            "title": "الفرائد مبحث التعادل والتراجيح - 1",
            "playUrl": "https://shiavoice.com/play-3EtMv",
            "streamUrl": "https://shiavoice.com/stream-3EtMv"
          },
          {
            "id": "cat-8530-l2",
            "title": "الفرائد مبحث التعادل والتراجيح - 2",
            "playUrl": "https://shiavoice.com/play-2sG5y",
            "streamUrl": "https://shiavoice.com/stream-2sG5y"
          },
          {
            "id": "cat-8530-l3",
            "title": "الفرائد مبحث التعادل والتراجيح - 3",
            "playUrl": "https://shiavoice.com/play-fTTSz",
            "streamUrl": "https://shiavoice.com/stream-fTTSz"
          },
          {
            "id": "cat-8530-l4",
            "title": "الفرائد مبحث التعادل والتراجيح - 4",
            "playUrl": "https://shiavoice.com/play-Vtz4j",
            "streamUrl": "https://shiavoice.com/stream-Vtz4j"
          },
          {
            "id": "cat-8530-l5",
            "title": "الفرائد مبحث التعادل والتراجيح - 5",
            "playUrl": "https://shiavoice.com/play-z2Eaq",
            "streamUrl": "https://shiavoice.com/stream-z2Eaq"
          },
          {
            "id": "cat-8530-l6",
            "title": "الفرائد مبحث التعادل والتراجيح - 6",
            "playUrl": "https://shiavoice.com/play-XyMG6",
            "streamUrl": "https://shiavoice.com/stream-XyMG6"
          },
          {
            "id": "cat-8530-l7",
            "title": "الفرائد مبحث التعادل والتراجيح - 7",
            "playUrl": "https://shiavoice.com/play-M796J",
            "streamUrl": "https://shiavoice.com/stream-M796J"
          },
          {
            "id": "cat-8530-l8",
            "title": "الفرائد مبحث التعادل والتراجيح - 8",
            "playUrl": "https://shiavoice.com/play-gKgp6",
            "streamUrl": "https://shiavoice.com/stream-gKgp6"
          }
        ]
      },
      {
        "id": "far-12000",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "الرسائل - بحث الاستصحاب",
        "shiavoiceUrl": "https://shiavoice.com/cat-12000",
        "lessons": [
          {
            "id": "cat-12000-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-12000-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-12000-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-12000-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-12000-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-12000-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-12000-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "far-8622",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "مفاتيح عملية الاستنباط الفقهي",
        "shiavoiceUrl": "https://shiavoice.com/cat-8622",
        "lessons": [
          {
            "id": "cat-8622-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-8622-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-8622-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-8622-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-8622-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-8622-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-8622-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "kifayat-alusul",
    "stage": "السطوح العليا",
    "subject": "أصول الفقه العالي",
    "title": "كفاية الأصول للآخوند الخراساني",
    "author": "المحقق الشيخ محمد كاظم الخراساني (قده)",
    "shortDesc": "خاتمة مرحلة السطوح العليا في علم الأصول والتمهيد المباشر لمرحلة البحث الخارج؛ يمتاز بالإيجاز البليغ والدقة الفائقة.",
    "pdfUrl": "https://archive.org/download/abd-albaqir-359/%D9%83%D9%81%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D9%84%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%A2%D8%AE%D9%88%D9%86%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%83%D8%A7%D8%B8%D9%85%20%D8%A7%D9%84%D8%AE%D8%B1%D8%A7%D8%B3%D8%A7%D9%86%D9%8A%20-%20%D8%AC1%20-%20%D8%AA%20%D9%85%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A.pdf",
    "pdfVolumes": [
      {
        "label": "كفاية الأصول — ج١ PDF",
        "url": "https://archive.org/download/abd-albaqir-359/%D9%83%D9%81%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D9%84%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%A2%D8%AE%D9%88%D9%86%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%83%D8%A7%D8%B8%D9%85%20%D8%A7%D9%84%D8%AE%D8%B1%D8%A7%D8%B3%D8%A7%D9%86%D9%8A%20-%20%D8%AC1%20-%20%D8%AA%20%D9%85%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A.pdf"
      },
      {
        "label": "كفاية الأصول — ج٢ PDF",
        "url": "https://archive.org/download/abd-albaqir-359/%D9%83%D9%81%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D9%84%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%A2%D8%AE%D9%88%D9%86%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%83%D8%A7%D8%B8%D9%85%20%D8%A7%D9%84%D8%AE%D8%B1%D8%A7%D8%B3%D8%A7%D9%86%D9%8A%20-%20%D8%AC2%20-%20%D8%AA%20%D9%85%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/abd-albaqir-359",
    "eshiaUrl": "https://lib.eshia.ir/12320/1/450",
    "chapters": [
      {
        "title": "١. المقدمة والأمور الثلاثة عشر (موضوع العلم والوضع والمشتق)",
        "pageHint": "الجزء الأول · ص ٧ – ٦٠",
        "excerpt": "«موضوع كل علم هو ما يُبحث فيه عن عوارضه الذاتية، وموضوع علم الأصول الكلي المنطبق على موضوعات مسائله؛ ثم بحث حقيقة الوضع والمجاز والمشتق والصحيح والأعم»."
      },
      {
        "title": "٢. مباحث الألفاظ: الأوامر والنواهي والمفاهيم والعام والخاص",
        "pageHint": "الجزء الأول · ص ٦١ – ٢٥٦",
        "excerpt": "«الطلب والإرادة، اجتماع الأمر والنهي، دلالة النهي على الفساد، مفاهيم الشرط والغاية والوصف، والعموم والخصوص والمطلق والمقيد والمجمل والمبين»."
      },
      {
        "title": "٣. المقاصد الأصولية والحجج والأصول العملية والاجتهاد والتقليد",
        "pageHint": "الجزء الثاني",
        "excerpt": "«بحوث القطع والظن وحجية الخبر والجمع العرفي، والأصول العملية الأربعة (البراءة والاحتياط والتخيير والاستصحاب) وخاتمة الاجتهاد والتقليد»."
      }
    ],
    "teachers": [
      {
        "id": "kif-sadr",
        "name": "السيد محمد صادق الصدر (قده)",
        "seriesTitle": "شرح كفاية الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-4577",
        "lessons": [
          {
            "id": "cat-4577-l1",
            "title": "كتاب الكفاية - درس 1",
            "playUrl": "https://shiavoice.com/play-sy2ba",
            "streamUrl": "https://shiavoice.com/stream-sy2ba"
          },
          {
            "id": "cat-4577-l2",
            "title": "كتاب الكفاية - درس 2",
            "playUrl": "https://shiavoice.com/play-0h3mv",
            "streamUrl": "https://shiavoice.com/stream-0h3mv"
          },
          {
            "id": "cat-4577-l3",
            "title": "كتاب الكفاية - درس 3",
            "playUrl": "https://shiavoice.com/play-pt3ng",
            "streamUrl": "https://shiavoice.com/stream-pt3ng"
          },
          {
            "id": "cat-4577-l4",
            "title": "كتاب الكفاية - درس 4",
            "playUrl": "https://shiavoice.com/play-j67w7",
            "streamUrl": "https://shiavoice.com/stream-j67w7"
          },
          {
            "id": "cat-4577-l5",
            "title": "كتاب الكفاية - درس 5",
            "playUrl": "https://shiavoice.com/play-600gg",
            "streamUrl": "https://shiavoice.com/stream-600gg"
          },
          {
            "id": "cat-4577-l6",
            "title": "كتاب الكفاية - درس 6",
            "playUrl": "https://shiavoice.com/play-4h8kn",
            "streamUrl": "https://shiavoice.com/stream-4h8kn"
          },
          {
            "id": "cat-4577-l7",
            "title": "كتاب الكفاية - درس 7",
            "playUrl": "https://shiavoice.com/play-bcjhw",
            "streamUrl": "https://shiavoice.com/stream-bcjhw"
          },
          {
            "id": "cat-4577-l8",
            "title": "كتاب الكفاية - درس 8",
            "playUrl": "https://shiavoice.com/play-tb74h",
            "streamUrl": "https://shiavoice.com/stream-tb74h"
          }
        ]
      },
      {
        "id": "kif-barakat",
        "name": "الشيخ أكرم بركات",
        "seriesTitle": "شرح كفاية الأصول (منهجي)",
        "shiavoiceUrl": "https://shiavoice.com/cat-9267",
        "lessons": [
          {
            "id": "cat-9267-l1",
            "title": "موقع أصول الفقه في خارطة المعرفة الإسلامية",
            "playUrl": "https://shiavoice.com/play-taSGx",
            "streamUrl": "https://shiavoice.com/stream-taSGx"
          },
          {
            "id": "cat-9267-l2",
            "title": "الأمر الأول: موضوع العلم",
            "playUrl": "https://shiavoice.com/play-TBeez",
            "streamUrl": "https://shiavoice.com/stream-TBeez"
          },
          {
            "id": "cat-9267-l3",
            "title": "استكمال مبحث موضوع العلم",
            "playUrl": "https://shiavoice.com/play-TBKPc",
            "streamUrl": "https://shiavoice.com/stream-TBKPc"
          },
          {
            "id": "cat-9267-l4",
            "title": "مسائل العلم",
            "playUrl": "https://shiavoice.com/play-tcqFx",
            "streamUrl": "https://shiavoice.com/stream-tcqFx"
          },
          {
            "id": "cat-9267-l5",
            "title": "موضوع علم الأصول",
            "playUrl": "https://shiavoice.com/play-TE8CO",
            "streamUrl": "https://shiavoice.com/stream-TE8CO"
          },
          {
            "id": "cat-9267-l6",
            "title": "تعريف علم الأصول",
            "playUrl": "https://shiavoice.com/play-tG8ZB",
            "streamUrl": "https://shiavoice.com/stream-tG8ZB"
          },
          {
            "id": "cat-9267-l7",
            "title": "الأمر الثاني: الوضع",
            "playUrl": "https://shiavoice.com/play-TgJPG",
            "streamUrl": "https://shiavoice.com/stream-TgJPG"
          },
          {
            "id": "cat-9267-l8",
            "title": "أقسام الوضع",
            "playUrl": "https://shiavoice.com/play-tgwD5",
            "streamUrl": "https://shiavoice.com/stream-tgwD5"
          }
        ]
      },
      {
        "id": "kif-tuq",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "دروس كفاية الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-11090",
        "lessons": [
          {
            "id": "cat-11090-l1",
            "title": "كفاية الاصول - 1",
            "playUrl": "https://shiavoice.com/play-7XIJY",
            "streamUrl": "https://shiavoice.com/stream-7XIJY"
          },
          {
            "id": "cat-11090-l2",
            "title": "كفاية الاصول - 2",
            "playUrl": "https://shiavoice.com/play-lsfr3",
            "streamUrl": "https://shiavoice.com/stream-lsfr3"
          },
          {
            "id": "cat-11090-l3",
            "title": "كفاية الاصول - 3",
            "playUrl": "https://shiavoice.com/play-YuWVz",
            "streamUrl": "https://shiavoice.com/stream-YuWVz"
          },
          {
            "id": "cat-11090-l4",
            "title": "كفاية الاصول - 4",
            "playUrl": "https://shiavoice.com/play-vcSD8",
            "streamUrl": "https://shiavoice.com/stream-vcSD8"
          }
        ]
      },
      {
        "id": "kif-774",
        "name": "الشيخ عبدالكريم الحائري",
        "seriesTitle": "تهذيب الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-774",
        "lessons": [
          {
            "id": "cat-774-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-774-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-774-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-774-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-774-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-774-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-774-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kif-9723",
        "name": "السيد أحمد المددي",
        "seriesTitle": "الدورة الاصولية",
        "shiavoiceUrl": "https://shiavoice.com/cat-9723",
        "lessons": [
          {
            "id": "cat-9723-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9723-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9723-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9723-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9723-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9723-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9723-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kif-9713",
        "name": "السيد محمد رضا التبريزي (قده)",
        "seriesTitle": "الأبحاث الأصولية",
        "shiavoiceUrl": "https://shiavoice.com/cat-9713",
        "lessons": [
          {
            "id": "cat-9713-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9713-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9713-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9713-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9713-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9713-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9713-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kif-9711",
        "name": "الشيخ الأحمدي",
        "seriesTitle": "الأبحاث الأصولية",
        "shiavoiceUrl": "https://shiavoice.com/cat-9711",
        "lessons": [
          {
            "id": "cat-9711-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9711-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9711-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9711-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9711-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9711-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9711-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kif-9715",
        "name": "الشيخ الشهابي",
        "seriesTitle": "الأبحاث الأصولية",
        "shiavoiceUrl": "https://shiavoice.com/cat-9715",
        "lessons": [
          {
            "id": "cat-9715-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9715-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9715-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9715-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9715-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9715-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9715-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "kharij-alusul",
    "stage": "البحث الخارج",
    "subject": "الاجتهاد وأصول الفقه",
    "title": "البحث الخارج في علم الأصول (التقريرات والمتون العليا)",
    "author": "دروس المراجع والأساتذة المبرّزين في النجف وقم",
    "shortDesc": "المرحلة العليا لتخريج المجتهدين؛ مناقشة حرة معمقة لمباني الكفاية والرسائل والمحققين مع مقارنتها بمدارس النجف وقم.",
    "pdfUrl": "https://archive.org/download/abd-albaqir-359/%D9%83%D9%81%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D9%84%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%A2%D8%AE%D9%88%D9%86%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%83%D8%A7%D8%B8%D9%85%20%D8%A7%D9%84%D8%AE%D8%B1%D8%A7%D8%B3%D8%A7%D9%86%D9%8A%20-%20%D8%AC1%20-%20%D8%AA%20%D9%85%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A.pdf",
    "pdfVolumes": [
      {
        "label": "متن الكفاية المعتمد في الخارج PDF",
        "url": "https://archive.org/download/abd-albaqir-359/%D9%83%D9%81%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D9%84%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%A7%D9%84%D8%A2%D8%AE%D9%88%D9%86%D8%AF%20%D9%85%D8%AD%D9%85%D8%AF%20%D9%83%D8%A7%D8%B8%D9%85%20%D8%A7%D9%84%D8%AE%D8%B1%D8%A7%D8%B3%D8%A7%D9%86%D9%8A%20-%20%D8%AC1%20-%20%D8%AA%20%D9%85%D8%AC%D9%85%D8%B9%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A.pdf"
      },
      {
        "label": "فرائد الأصول المحور الأصولي PDF",
        "url": "https://archive.org/download/faraid-al-usul-ansari-hawzeh-isfahan-1403/Faraid-al-Usul-Rasail-Ansari-Vol1-Hawzeh-Isfahan-1403.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/abd-albaqir-359",
    "eshiaUrl": "https://lib.eshia.ir/12320/1/450",
    "chapters": [
      {
        "title": "١. منهج البحث الخارج ومقارنة مدارس الاستنباط",
        "pageHint": "المحور التمهيدي",
        "excerpt": "«في البحث الخارج ينتقل الأستاذ من شرح العبارة إلى محاكمة الأدلة نفسه؛ باستعراض أقوال الشيخ الأنصاري والآخوند والنائيني والعراقي والإصفهاني والخوئي والصدر، وتحقيق المختار مع الإشكالات والردود»."
      },
      {
        "title": "٢. حجية الأمارات والأدلة المحرزة",
        "pageHint": "مباحث الحجج",
        "excerpt": "«حجية الظواهر، حجية خبر الواحد الثقة وسير العقلاء، ودفع إشكالات الدور أو الجعل الشرعي عن الأمارات»."
      },
      {
        "title": "٣. تعارض الأدلة والأصول العملية الاستدلالية",
        "pageHint": "مباحث التعارض",
        "excerpt": "«حقيقة التعارض، الفرق بين الحكومة والورود والتخصيص، انقلاب النسبة، وحكم تساقط المتعارضين أو التخيير والرجوع إلى الترجيحات السندية والمضمونية»."
      }
    ],
    "teachers": [
      {
        "id": "kho-khoei",
        "name": "السيد أبو القاسم الخوئي (قده)",
        "seriesTitle": "بحث خارج علم الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-260",
        "lessons": [
          {
            "id": "cat-260-l1",
            "title": "بحث خارج علم الاصول - درس 1",
            "playUrl": "https://shiavoice.com/play-gz5h3",
            "streamUrl": "https://shiavoice.com/stream-gz5h3"
          },
          {
            "id": "cat-260-l2",
            "title": "بحث خارج علم الاصول - درس 2",
            "playUrl": "https://shiavoice.com/play-hazqd",
            "streamUrl": "https://shiavoice.com/stream-hazqd"
          },
          {
            "id": "cat-260-l3",
            "title": "بحث خارج علم الاصول - درس 3",
            "playUrl": "https://shiavoice.com/play-d7991",
            "streamUrl": "https://shiavoice.com/stream-d7991"
          },
          {
            "id": "cat-260-l4",
            "title": "بحث خارج علم الاصول - درس 4",
            "playUrl": "https://shiavoice.com/play-d6d9c",
            "streamUrl": "https://shiavoice.com/stream-d6d9c"
          },
          {
            "id": "cat-260-l5",
            "title": "بحث خارج علم الاصول - درس 5",
            "playUrl": "https://shiavoice.com/play-13xv3",
            "streamUrl": "https://shiavoice.com/stream-13xv3"
          },
          {
            "id": "cat-260-l6",
            "title": "بحث خارج علم الاصول - درس 6",
            "playUrl": "https://shiavoice.com/play-mnbnr",
            "streamUrl": "https://shiavoice.com/stream-mnbnr"
          },
          {
            "id": "cat-260-l7",
            "title": "بحث خارج علم الاصول - درس 7",
            "playUrl": "https://shiavoice.com/play-fxfqx",
            "streamUrl": "https://shiavoice.com/stream-fxfqx"
          },
          {
            "id": "cat-260-l8",
            "title": "بحث خارج علم الاصول - درس 8",
            "playUrl": "https://shiavoice.com/play-v321q",
            "streamUrl": "https://shiavoice.com/stream-v321q"
          }
        ]
      },
      {
        "id": "kho-khabbaz",
        "name": "السيد منير الخباز",
        "seriesTitle": "خارج الأصول (١٤٣٧ هـ)",
        "shiavoiceUrl": "https://shiavoice.com/cat-9718",
        "lessons": [
          {
            "id": "cat-9718-l1",
            "title": "خارج الاصول - 1",
            "playUrl": "https://shiavoice.com/play-1SCUS",
            "streamUrl": "https://shiavoice.com/stream-1SCUS"
          },
          {
            "id": "cat-9718-l2",
            "title": "خارج الاصول - 2",
            "playUrl": "https://shiavoice.com/play-mqgEM",
            "streamUrl": "https://shiavoice.com/stream-mqgEM"
          },
          {
            "id": "cat-9718-l3",
            "title": "خارج الاصول - 3",
            "playUrl": "https://shiavoice.com/play-mkPys",
            "streamUrl": "https://shiavoice.com/stream-mkPys"
          },
          {
            "id": "cat-9718-l4",
            "title": "خارج الاصول - 4",
            "playUrl": "https://shiavoice.com/play-3iYXx",
            "streamUrl": "https://shiavoice.com/stream-3iYXx"
          },
          {
            "id": "cat-9718-l5",
            "title": "خارج الاصول - 5",
            "playUrl": "https://shiavoice.com/play-ZiT2D",
            "streamUrl": "https://shiavoice.com/stream-ZiT2D"
          }
        ]
      },
      {
        "id": "kho-shahroudi",
        "name": "السيد محمود الهاشمي الشاهرودي",
        "seriesTitle": "بحث خارج أصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-194",
        "lessons": [
          {
            "id": "cat-194-l1",
            "title": "بحث خارج أصول - درس 1",
            "playUrl": "https://shiavoice.com/play-fad34",
            "streamUrl": "https://shiavoice.com/stream-fad34"
          },
          {
            "id": "cat-194-l2",
            "title": "بحث خارج أصول - درس 2",
            "playUrl": "https://shiavoice.com/play-hxydr",
            "streamUrl": "https://shiavoice.com/stream-hxydr"
          },
          {
            "id": "cat-194-l3",
            "title": "بحث خارج أصول - درس 3",
            "playUrl": "https://shiavoice.com/play-zc9dt",
            "streamUrl": "https://shiavoice.com/stream-zc9dt"
          },
          {
            "id": "cat-194-l4",
            "title": "بحث خارج أصول - درس 4",
            "playUrl": "https://shiavoice.com/play-57f5w",
            "streamUrl": "https://shiavoice.com/stream-57f5w"
          },
          {
            "id": "cat-194-l5",
            "title": "بحث خارج أصول - درس 5",
            "playUrl": "https://shiavoice.com/play-dbsxf",
            "streamUrl": "https://shiavoice.com/stream-dbsxf"
          },
          {
            "id": "cat-194-l6",
            "title": "بحث خارج أصول - درس 6",
            "playUrl": "https://shiavoice.com/play-whkgk",
            "streamUrl": "https://shiavoice.com/stream-whkgk"
          },
          {
            "id": "cat-194-l7",
            "title": "بحث خارج أصول - درس 7",
            "playUrl": "https://shiavoice.com/play-7bbnc",
            "streamUrl": "https://shiavoice.com/stream-7bbnc"
          },
          {
            "id": "cat-194-l8",
            "title": "بحث خارج أصول - درس 8",
            "playUrl": "https://shiavoice.com/play-hw9x3",
            "streamUrl": "https://shiavoice.com/stream-hw9x3"
          }
        ]
      },
      {
        "id": "kho-haydari",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "خارج علم أصول الفقه",
        "shiavoiceUrl": "https://shiavoice.com/cat-8598",
        "lessons": [
          {
            "id": "cat-8598-l1",
            "title": "مقدمات في علم الأصول",
            "playUrl": "https://shiavoice.com/play-DxSk5",
            "streamUrl": "https://shiavoice.com/stream-DxSk5"
          },
          {
            "id": "cat-8598-l2",
            "title": "تاريخ علم الأصول",
            "playUrl": "https://shiavoice.com/play-HJLTE",
            "streamUrl": "https://shiavoice.com/stream-HJLTE"
          },
          {
            "id": "cat-8598-l3",
            "title": "أهمية علم الأصول",
            "playUrl": "https://shiavoice.com/play-9XVDn",
            "streamUrl": "https://shiavoice.com/stream-9XVDn"
          },
          {
            "id": "cat-8598-l4",
            "title": "موضوع علم الأصول",
            "playUrl": "https://shiavoice.com/play-2uoaT",
            "streamUrl": "https://shiavoice.com/stream-2uoaT"
          },
          {
            "id": "cat-8598-l5",
            "title": "تحقيق مسألة أن لكل علم موضوعا",
            "playUrl": "https://shiavoice.com/play-TUWLY",
            "streamUrl": "https://shiavoice.com/stream-TUWLY"
          },
          {
            "id": "cat-8598-l6",
            "title": "النتائج المترتبة على أن لكل علم موضوعا",
            "playUrl": "https://shiavoice.com/play-mLJbF",
            "streamUrl": "https://shiavoice.com/stream-mLJbF"
          },
          {
            "id": "cat-8598-l7",
            "title": "الضابط في جعل عدة مسائل علما من العلوم - 1",
            "playUrl": "https://shiavoice.com/play-aWt1o",
            "streamUrl": "https://shiavoice.com/stream-aWt1o"
          },
          {
            "id": "cat-8598-l8",
            "title": "الضابط في جعل عدة مسائل علما من العلوم - 2",
            "playUrl": "https://shiavoice.com/play-Pq6Fr",
            "streamUrl": "https://shiavoice.com/stream-Pq6Fr"
          }
        ]
      },
      {
        "id": "kho-shirazi",
        "name": "السيد مرتضى الشيرازي",
        "seriesTitle": "بحث خارج الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-5438",
        "lessons": [
          {
            "id": "cat-5438-l1",
            "title": "الحديث حول الحجج والأمارات والأصول المعتبرة شرعا",
            "playUrl": "https://shiavoice.com/play-ZbgVx",
            "streamUrl": "https://shiavoice.com/stream-ZbgVx"
          },
          {
            "id": "cat-5438-l2",
            "title": "معاني الحجية",
            "playUrl": "https://shiavoice.com/play-EVAcN",
            "streamUrl": "https://shiavoice.com/stream-EVAcN"
          },
          {
            "id": "cat-5438-l3",
            "title": "أي معنى من المعاني التسعة للحجية مطابق للآيات",
            "playUrl": "https://shiavoice.com/play-hJwkg",
            "streamUrl": "https://shiavoice.com/stream-hJwkg"
          },
          {
            "id": "cat-5438-l4",
            "title": "تتمة البحث حول المعنى التاسع للحجية",
            "playUrl": "https://shiavoice.com/play-KKDfF",
            "streamUrl": "https://shiavoice.com/stream-KKDfF"
          },
          {
            "id": "cat-5438-l5",
            "title": "الكلام حول الإمام جعفر الصادق عليه السلام",
            "playUrl": "https://shiavoice.com/play-BWJsV",
            "streamUrl": "https://shiavoice.com/stream-BWJsV"
          },
          {
            "id": "cat-5438-l6",
            "title": "عندما نخاطب الإمام أو النبي فنقول أشهد أنك حجة الله",
            "playUrl": "https://shiavoice.com/play-o63F3",
            "streamUrl": "https://shiavoice.com/stream-o63F3"
          },
          {
            "id": "cat-5438-l7",
            "title": "معنى الحجية بالآية الكريمة: رسلا مبشرين ومنذرين",
            "playUrl": "https://shiavoice.com/play-Q3ih2",
            "streamUrl": "https://shiavoice.com/stream-Q3ih2"
          },
          {
            "id": "cat-5438-l8",
            "title": "في المعاني التي ذكرت للحجية",
            "playUrl": "https://shiavoice.com/play-T6t9p",
            "streamUrl": "https://shiavoice.com/stream-T6t9p"
          }
        ]
      },
      {
        "id": "kho-nemr",
        "name": "السيد جعفر النمر الصايغ",
        "seriesTitle": "دروس خارج أصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-3599",
        "lessons": [
          {
            "id": "cat-3599-l1",
            "title": "الجمع بين الحكم الظاهري والواقعي",
            "playUrl": "https://shiavoice.com/play-k4ehp",
            "streamUrl": "https://shiavoice.com/stream-k4ehp"
          },
          {
            "id": "cat-3599-l2",
            "title": "مناقشة الشهيد والمحقق العراقي والجواب عن المناقشة",
            "playUrl": "https://shiavoice.com/play-voz2g",
            "streamUrl": "https://shiavoice.com/stream-voz2g"
          },
          {
            "id": "cat-3599-l3",
            "title": "جواب آخر للمحقق العراقي - 1",
            "playUrl": "https://shiavoice.com/play-kw8u8",
            "streamUrl": "https://shiavoice.com/stream-kw8u8"
          },
          {
            "id": "cat-3599-l4",
            "title": "جواب آخر للمحقق العراقي - 2",
            "playUrl": "https://shiavoice.com/play-vsxwc",
            "streamUrl": "https://shiavoice.com/stream-vsxwc"
          },
          {
            "id": "cat-3599-l5",
            "title": "جواب آخر للمحقق العراقي - 3",
            "playUrl": "https://shiavoice.com/play-hmy6c",
            "streamUrl": "https://shiavoice.com/stream-hmy6c"
          },
          {
            "id": "cat-3599-l6",
            "title": "نظرية الشهيد الجمع بين الحكم الواقعي والظاهري - 1",
            "playUrl": "https://shiavoice.com/play-2vwts",
            "streamUrl": "https://shiavoice.com/stream-2vwts"
          },
          {
            "id": "cat-3599-l7",
            "title": "نظرية الشهيد الجمع بين الحكم الواقعي والظاهري - 2",
            "playUrl": "https://shiavoice.com/play-v4kxv",
            "streamUrl": "https://shiavoice.com/stream-v4kxv"
          }
        ]
      },
      {
        "id": "kha-9729",
        "name": "الشيخ بشير النجفي",
        "seriesTitle": "بحث الاصول 1437 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-9729",
        "lessons": [
          {
            "id": "cat-9729-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9729-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9729-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9729-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9729-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9729-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9729-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kha-11118",
        "name": "السيد علي السبزواري",
        "seriesTitle": "بحث الأصول 1439 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-11118",
        "lessons": [
          {
            "id": "cat-11118-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11118-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11118-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11118-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11118-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11118-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11118-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kha-11814",
        "name": "السيد علي رضا الحائري",
        "seriesTitle": "بحث الأصول 1440 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-11814",
        "lessons": [
          {
            "id": "cat-11814-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11814-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11814-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11814-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11814-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11814-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11814-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kha-11409",
        "name": "الشيخ حسن الجواهري",
        "seriesTitle": "بحث الأصول 1440 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-11409",
        "lessons": [
          {
            "id": "cat-11409-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11409-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11409-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11409-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11409-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11409-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11409-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "kha-12551",
        "name": "السيد عبدالكريم فضل الله",
        "seriesTitle": "بحث الأصول 1444 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-12551",
        "lessons": [
          {
            "id": "cat-12551-sy2ba",
            "title": "كتاب الكفاية - درس 1",
            "playUrl": "https://shiavoice.com/play-sy2ba",
            "streamUrl": "https://shiavoice.com/stream-sy2ba"
          },
          {
            "id": "cat-12551-YkLuv",
            "title": "من قوله الخامسة تحرم المعاوضة على الميتة",
            "playUrl": "https://shiavoice.com/play-YkLuv",
            "streamUrl": "https://shiavoice.com/stream-YkLuv"
          },
          {
            "id": "cat-12551-nc3h3",
            "title": "تفسير سورة الفاتحة المباركة - 1",
            "playUrl": "https://shiavoice.com/play-nc3h3",
            "streamUrl": "https://shiavoice.com/stream-nc3h3"
          },
          {
            "id": "cat-12551-rp997",
            "title": "كتاب تفسير الميزان - درس 1",
            "playUrl": "https://shiavoice.com/play-rp997",
            "streamUrl": "https://shiavoice.com/stream-rp997"
          },
          {
            "id": "cat-12551-31g5a",
            "title": "كتاب المنطق - درس 1",
            "playUrl": "https://shiavoice.com/play-31g5a",
            "streamUrl": "https://shiavoice.com/stream-31g5a"
          },
          {
            "id": "cat-12551-bzxg3",
            "title": "الاربعون حديث - درس 1",
            "playUrl": "https://shiavoice.com/play-bzxg3",
            "streamUrl": "https://shiavoice.com/stream-bzxg3"
          },
          {
            "id": "cat-12551-3x9ar",
            "title": "قطرالندى وبل الصدى - درس 1",
            "playUrl": "https://shiavoice.com/play-3x9ar",
            "streamUrl": "https://shiavoice.com/stream-3x9ar"
          }
        ]
      },
      {
        "id": "kha-10211",
        "name": "السيد علي مکي",
        "seriesTitle": "بحث الأصول",
        "shiavoiceUrl": "https://shiavoice.com/cat-10211",
        "lessons": [
          {
            "id": "cat-10211-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-10211-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-10211-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-10211-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-10211-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-10211-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-10211-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  },
  {
    "id": "kharij-alfiqh-urwah",
    "stage": "البحث الخارج",
    "subject": "الاجتهاد والفقه الاستدلالي",
    "title": "البحث الخارج في الفقه (العروة الوثقى وفقه المكاسب)",
    "author": "السيد محمد كاظم الطباطبائي اليزدي · بحوث الخارج",
    "shortDesc": "بحوث الفقه العليا على محور كتاب «العروة الوثقى» وكتاب «المكاسب»؛ دراسة الروايات أسانيدَ ودلالةً واستخراج الفتوى الاستدلالية.",
    "pdfUrl": "https://archive.org/download/oroetwethqa/volume1.pdf",
    "pdfVolumes": [
      {
        "label": "تحميل العروة الوثقى ج١ PDF",
        "url": "https://archive.org/download/oroetwethqa/volume1.pdf"
      },
      {
        "label": "تحميل المكاسب محور الخارج PDF",
        "url": "https://archive.org/download/almkaseb-murtada-alansari_202006/Almkaseb01.pdf"
      }
    ],
    "archiveEmbedUrl": "https://archive.org/embed/oroetwethqa",
    "eshiaUrl": "https://lib.eshia.ir/10257/73/9",
    "chapters": [
      {
        "title": "١. كتاب الاجتهاد والتقليد",
        "pageHint": "أول العروة الوثقى",
        "excerpt": "«يجب على كل مكلف لم يبلغ رتبة الاجتهاد أن يكون في جميع عباداته ومعاملاته وسائر أفعاله وتروكه مقلّداً أو محتاطاً، إلا أن يقطع بالحكم الشرعي؛ وتقليد الأعلم هو المتعين مع العلم بالاختلاف»."
      },
      {
        "title": "٢. مباحث العبادات (الطهارة والصلاة)",
        "pageHint": "متون العروة",
        "excerpt": "«دراسة تفصيلية للمسائل الفقهية الفرعية من أحكام المياه والخلل الواقع في الصلاة والشكوك والسهو وأحكام الأذان والإقامة والسفر»."
      },
      {
        "title": "٣. خارج فقه المعاملات والمكاسب",
        "pageHint": "فقه المعاملات العالي",
        "excerpt": "«تحقيق قواعد العقود والملكية والكشف والنقل في العقود والإجارة والمعاملات المعاصرة استناداً إلى العمومات القرآنية والنصوص الروائية»."
      }
    ],
    "teachers": [
      {
        "id": "khf-khabbaz-urwah",
        "name": "السيد منير الخباز (العروة الوثقى)",
        "seriesTitle": "مباني العروة الوثقى",
        "shiavoiceUrl": "https://shiavoice.com/cat-9583",
        "lessons": [
          {
            "id": "cat-9583-l1",
            "title": "مباني العروة الوثقى - 1",
            "playUrl": "https://shiavoice.com/play-fN7Dp",
            "streamUrl": "https://shiavoice.com/stream-fN7Dp"
          },
          {
            "id": "cat-9583-l2",
            "title": "مباني العروة الوثقى - 2",
            "playUrl": "https://shiavoice.com/play-Fnc4n",
            "streamUrl": "https://shiavoice.com/stream-Fnc4n"
          },
          {
            "id": "cat-9583-l3",
            "title": "مباني العروة الوثقى - 3",
            "playUrl": "https://shiavoice.com/play-FNfGT",
            "streamUrl": "https://shiavoice.com/stream-FNfGT"
          },
          {
            "id": "cat-9583-l4",
            "title": "مباني العروة الوثقى - 4",
            "playUrl": "https://shiavoice.com/play-FNfTX",
            "streamUrl": "https://shiavoice.com/stream-FNfTX"
          },
          {
            "id": "cat-9583-l5",
            "title": "مباني العروة الوثقى - 5",
            "playUrl": "https://shiavoice.com/play-FnGfv",
            "streamUrl": "https://shiavoice.com/stream-FnGfv"
          },
          {
            "id": "cat-9583-l6",
            "title": "مباني العروة الوثقى - 6",
            "playUrl": "https://shiavoice.com/play-FnjjY",
            "streamUrl": "https://shiavoice.com/stream-FnjjY"
          },
          {
            "id": "cat-9583-l7",
            "title": "مباني العروة الوثقى - 7",
            "playUrl": "https://shiavoice.com/play-fnjxx",
            "streamUrl": "https://shiavoice.com/stream-fnjxx"
          },
          {
            "id": "cat-9583-l8",
            "title": "مباني العروة الوثقى - 8",
            "playUrl": "https://shiavoice.com/play-FNKaf",
            "streamUrl": "https://shiavoice.com/stream-FNKaf"
          }
        ]
      },
      {
        "id": "khf-khabbaz-fiqh",
        "name": "السيد منير الخباز (البحث الخارج)",
        "seriesTitle": "البحث الخارج الفقه",
        "shiavoiceUrl": "https://shiavoice.com/cat-9584",
        "lessons": [
          {
            "id": "cat-9584-l1",
            "title": "البحث الخارج الفقه - 1",
            "playUrl": "https://shiavoice.com/play-FrHKT",
            "streamUrl": "https://shiavoice.com/stream-FrHKT"
          },
          {
            "id": "cat-9584-l2",
            "title": "البحث الخارج الفقه - 2",
            "playUrl": "https://shiavoice.com/play-fRicH",
            "streamUrl": "https://shiavoice.com/stream-fRicH"
          },
          {
            "id": "cat-9584-l3",
            "title": "البحث الخارج الفقه - 3",
            "playUrl": "https://shiavoice.com/play-fRiX4",
            "streamUrl": "https://shiavoice.com/stream-fRiX4"
          },
          {
            "id": "cat-9584-l4",
            "title": "البحث الخارج الفقه - 4",
            "playUrl": "https://shiavoice.com/play-Fro2N",
            "streamUrl": "https://shiavoice.com/stream-Fro2N"
          },
          {
            "id": "cat-9584-l5",
            "title": "البحث الخارج الفقه - 5",
            "playUrl": "https://shiavoice.com/play-fwwPM",
            "streamUrl": "https://shiavoice.com/stream-fwwPM"
          },
          {
            "id": "cat-9584-l6",
            "title": "البحث الخارج الفقه - 6",
            "playUrl": "https://shiavoice.com/play-FRqna",
            "streamUrl": "https://shiavoice.com/stream-FRqna"
          },
          {
            "id": "cat-9584-l7",
            "title": "البحث الخارج الفقه - 7",
            "playUrl": "https://shiavoice.com/play-FrrtE",
            "streamUrl": "https://shiavoice.com/stream-FrrtE"
          },
          {
            "id": "cat-9584-l8",
            "title": "البحث الخارج الفقه - 8",
            "playUrl": "https://shiavoice.com/play-frsrG",
            "streamUrl": "https://shiavoice.com/stream-frsrG"
          }
        ]
      },
      {
        "id": "khf-hakim",
        "name": "السيد جعفر الحكيم",
        "seriesTitle": "مبحث الاجتهاد والتقليد من العروة",
        "shiavoiceUrl": "https://shiavoice.com/cat-9655",
        "lessons": [
          {
            "id": "cat-9655-l2",
            "title": "مبحث الاجتهاد و التقليد من العروة - 2",
            "playUrl": "https://shiavoice.com/play-oYqop",
            "streamUrl": "https://shiavoice.com/stream-oYqop"
          },
          {
            "id": "cat-9655-l3",
            "title": "مبحث الاجتهاد و التقليد من العروة - 3",
            "playUrl": "https://shiavoice.com/play-oYR3B",
            "streamUrl": "https://shiavoice.com/stream-oYR3B"
          },
          {
            "id": "cat-9655-l4",
            "title": "مبحث الاجتهاد و التقليد من العروة - 4",
            "playUrl": "https://shiavoice.com/play-oYRdy",
            "streamUrl": "https://shiavoice.com/stream-oYRdy"
          },
          {
            "id": "cat-9655-l5",
            "title": "مبحث الاجتهاد و التقليد من العروة - 5",
            "playUrl": "https://shiavoice.com/play-oyTX7",
            "streamUrl": "https://shiavoice.com/stream-oyTX7"
          },
          {
            "id": "cat-9655-l6",
            "title": "مبحث الاجتهاد و التقليد من العروة - 6",
            "playUrl": "https://shiavoice.com/play-OYu6D",
            "streamUrl": "https://shiavoice.com/stream-OYu6D"
          },
          {
            "id": "cat-9655-l7",
            "title": "مبحث الاجتهاد و التقليد من العروة - 7",
            "playUrl": "https://shiavoice.com/play-OYwo3",
            "streamUrl": "https://shiavoice.com/stream-OYwo3"
          },
          {
            "id": "cat-9655-l8",
            "title": "مبحث الاجتهاد و التقليد من العروة - 8",
            "playUrl": "https://shiavoice.com/play-oywYE",
            "streamUrl": "https://shiavoice.com/stream-oywYE"
          }
        ]
      },
      {
        "id": "khf-haydari",
        "name": "السيد كمال الحيدري",
        "seriesTitle": "خارج فقه المكاسب",
        "shiavoiceUrl": "https://shiavoice.com/cat-615",
        "lessons": [
          {
            "id": "cat-615-l1",
            "title": "خارج فقه المكاسب - الدرس 2",
            "playUrl": "https://shiavoice.com/play-83cpz",
            "streamUrl": "https://shiavoice.com/stream-83cpz"
          },
          {
            "id": "cat-615-l2",
            "title": "خارج فقه المكاسب - الدرس 3",
            "playUrl": "https://shiavoice.com/play-rfm8n",
            "streamUrl": "https://shiavoice.com/stream-rfm8n"
          },
          {
            "id": "cat-615-l3",
            "title": "خارج فقه المكاسب - الدرس 4",
            "playUrl": "https://shiavoice.com/play-v7vfm",
            "streamUrl": "https://shiavoice.com/stream-v7vfm"
          },
          {
            "id": "cat-615-l4",
            "title": "خارج فقه المكاسب - الدرس 5",
            "playUrl": "https://shiavoice.com/play-b573d",
            "streamUrl": "https://shiavoice.com/stream-b573d"
          },
          {
            "id": "cat-615-l5",
            "title": "خارج فقه المكاسب - الدرس 6",
            "playUrl": "https://shiavoice.com/play-859e9",
            "streamUrl": "https://shiavoice.com/stream-859e9"
          },
          {
            "id": "cat-615-l6",
            "title": "خارج فقه المكاسب - الدرس 7",
            "playUrl": "https://shiavoice.com/play-xkzbm",
            "streamUrl": "https://shiavoice.com/stream-xkzbm"
          },
          {
            "id": "cat-615-l7",
            "title": "خارج فقه المكاسب - الدرس 8",
            "playUrl": "https://shiavoice.com/play-6vqag",
            "streamUrl": "https://shiavoice.com/stream-6vqag"
          },
          {
            "id": "cat-615-l8",
            "title": "خارج فقه المكاسب - الدرس 9",
            "playUrl": "https://shiavoice.com/play-1b86x",
            "streamUrl": "https://shiavoice.com/stream-1b86x"
          }
        ]
      },
      {
        "id": "khf-nemr",
        "name": "السيد جعفر النمر الصايغ",
        "seriesTitle": "دروس خارج الفقه",
        "shiavoiceUrl": "https://shiavoice.com/cat-3604",
        "lessons": [
          {
            "id": "cat-3604-l1",
            "title": "بحث الأذان",
            "playUrl": "https://shiavoice.com/play-qy48a",
            "streamUrl": "https://shiavoice.com/stream-qy48a"
          },
          {
            "id": "cat-3604-l2",
            "title": "حكم القصر في الأذان والإقامة في السفر والعجلة",
            "playUrl": "https://shiavoice.com/play-tatab",
            "streamUrl": "https://shiavoice.com/stream-tatab"
          },
          {
            "id": "cat-3604-l3",
            "title": "سقوط الأذان في عصر عرفة وليلة المزدلفة - 1",
            "playUrl": "https://shiavoice.com/play-4hhwq",
            "streamUrl": "https://shiavoice.com/stream-4hhwq"
          },
          {
            "id": "cat-3604-l4",
            "title": "سقوط الأذان في عصر عرفة وليلة المزدلفة - 2",
            "playUrl": "https://shiavoice.com/play-rv2xq",
            "streamUrl": "https://shiavoice.com/stream-rv2xq"
          }
        ]
      },
      {
        "id": "khf-10239",
        "name": "الشيخ بشير النجفي",
        "seriesTitle": "بحث الفقه 1435 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-10239",
        "lessons": [
          {
            "id": "cat-10239-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-10239-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-10239-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-10239-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-10239-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-10239-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-10239-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-203",
        "name": "السيد محمود الهاشمي الشاهرودي",
        "seriesTitle": "بحوث فقهية في منهاج الصالحين",
        "shiavoiceUrl": "https://shiavoice.com/cat-203",
        "lessons": [
          {
            "id": "cat-203-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-203-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-203-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-203-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-203-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-203-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-203-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-11477",
        "name": "السيد محمد تقي المدرسي",
        "seriesTitle": "بحث الفقه 1440 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-11477",
        "lessons": [
          {
            "id": "cat-11477-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11477-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11477-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11477-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11477-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11477-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11477-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-11111",
        "name": "السيد علي السبزواري",
        "seriesTitle": "بحث الفقه 1439 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-11111",
        "lessons": [
          {
            "id": "cat-11111-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11111-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11111-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11111-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11111-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11111-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11111-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-11375",
        "name": "الشيخ حسن الجواهري",
        "seriesTitle": "بحث الفقة 1440 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-11375",
        "lessons": [
          {
            "id": "cat-11375-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11375-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11375-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11375-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11375-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11375-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11375-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-9602",
        "name": "الشيخ حسان سويدان العاملي",
        "seriesTitle": "خارج الفقة 1435 هـ",
        "shiavoiceUrl": "https://shiavoice.com/cat-9602",
        "lessons": [
          {
            "id": "cat-9602-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9602-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9602-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9602-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9602-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9602-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9602-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-9659",
        "name": "السيد محمد علي المروج",
        "seriesTitle": "مستمسك العروة الوثقى",
        "shiavoiceUrl": "https://shiavoice.com/cat-9659",
        "lessons": [
          {
            "id": "cat-9659-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-9659-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-9659-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-9659-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-9659-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-9659-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-9659-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-7461",
        "name": "الشيخ جعفر آل الطوق",
        "seriesTitle": "منهاج الصالحين - كتاب النكاح",
        "shiavoiceUrl": "https://shiavoice.com/cat-7461",
        "lessons": [
          {
            "id": "cat-7461-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-7461-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-7461-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-7461-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-7461-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-7461-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-7461-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      },
      {
        "id": "khf-11653",
        "name": "السيد فاضل الميلاني",
        "seriesTitle": "دروس في الفقه",
        "shiavoiceUrl": "https://shiavoice.com/cat-11653",
        "lessons": [
          {
            "id": "cat-11653-OOhri",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-OOhri",
            "streamUrl": "https://shiavoice.com/stream-OOhri"
          },
          {
            "id": "cat-11653-g1xmz",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-g1xmz",
            "streamUrl": "https://shiavoice.com/stream-g1xmz"
          },
          {
            "id": "cat-11653-Wt1on",
            "title": "دعاء يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-Wt1on",
            "streamUrl": "https://shiavoice.com/stream-Wt1on"
          },
          {
            "id": "cat-11653-b6s47",
            "title": "زيارة الامام السجاد والباقر والصادق (ع) يوم الثلاثاء",
            "playUrl": "https://shiavoice.com/play-b6s47",
            "streamUrl": "https://shiavoice.com/stream-b6s47"
          },
          {
            "id": "cat-11653-7ufrc",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-7ufrc",
            "streamUrl": "https://shiavoice.com/stream-7ufrc"
          },
          {
            "id": "cat-11653-CV6Q5",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-CV6Q5",
            "streamUrl": "https://shiavoice.com/stream-CV6Q5"
          },
          {
            "id": "cat-11653-w75hs",
            "title": "دعاء مكارم الأخلاق",
            "playUrl": "https://shiavoice.com/play-w75hs",
            "streamUrl": "https://shiavoice.com/stream-w75hs"
          }
        ]
      }
    ]
  }
];
