// محتوى المنصة — من كتابي المقرر الرسميين (Part 1 وPart 2) وكتاب التقييمات
// وكتاب القصة وكتاب المعاصر (دليل القصة + ملحق Pre-Assessment).
// كل عنصر موثق بمرجعه (الكتاب + رقم الصفحة).
// محتوى المعاصر التفصيلي في lib/moasser-data.ts (مستخرج قراءة بصرية من Moasser-EB-L1.pdf).

import { MOASSER_STORY_CHAPTERS } from "./moasser-data";

export type MCQ = {
  id: string;
  question: string;
  options: string[];
  answer: number; // index of correct option
  explanation: string;
  skill: "Vocabulary" | "Grammar" | "Reading" | "Writing" | "Translation" | "JRE";
  source?: string; // مرجع السؤال: الكتاب + الصفحة
};

export type Lesson = {
  id: string;
  unitId: string;
  titleEn: string;
  titleAr: string;
  videoMinutes: string;
  image?: string; // صورة شرح مولدة للدرس
  keywords: string[];
  reading: string;
  readingTitle?: string; // عنوان النص كما في الكتاب
  summary: string;
  explanationImages: { title: string; body: string }[];
  practice: MCQ[];
  jre: string;
  extraTask: string;
  checkIn: { question: string; options: string[]; answer: number; extra: string };
  // محتوى اختياري يُملأ من كتاب المقرر والمعاصر عند توفرهما:
  vocabulary?: { word: string; meaning: string; pronunciation?: string; example?: string }[];
  grammar?: { title: string; explanation: string; examples: string[]; source?: string }[];
  translation?: { en: string; ar: string; source?: string }[];
};

export type Unit = {
  id: string;
  titleEn: string;
  titleAr: string;
  concept: string;
  lessons: Lesson[];
};

export const BOOKS_PENDING =
  "كتابا المقرر الرسميان (Part 1 وPart 2) وكتاب المعاصر (دليل القصة + ملحق Pre-Assessment) مدموجة محتوياتها في المنصة: قوائم الكلمات والقواعد ونصوص القراءة لكل الدروس، وكلمات القصة بمعانيها العربية من المعاصر. لا توجد كتب أخرى منتظرة لهذا المقرر.";

export const COURSES = [
  {
    id: "english-2nd-baccalaureate",
    title: "اللغة الإنجليزية — ثانية ثانوي بكالوريا",
    grade: "الصف الثاني الثانوي — نظام البكالوريا",
    term: "العام الدراسي كاملًا (Part 1: Units 1–5 • Part 2: Units 6–10)",
    description:
      "مقرر اللغة الإنجليزية (اللغة الأجنبية الأولى) لطلاب ثانية ثانوي بكالوريا — مادة أساسية لكل المسارات الأربعة. المنصة مرنة وتستقبل مقررات دراسية أخرى بعد الإنجليزي.",
    status: "متاح — الوحدات 1–10 (الترمان كاملان)",
  },
  {
    id: "coming-soon",
    title: "مقررات أخرى — قريبًا",
    grade: "يُضاف لاحقًا",
    term: "",
    description:
      "بنية المنصة مرنة: مقررات ووحدات ودروس. بعد الإنجليزي تُضاف مقررات دراسية أخرى بنفس النظام.",
    status: "قريبًا",
  },
];

// ===== مقررات الصف الثاني الثانوي — نظام البكالوريا المصرية =====
// حسب القرار الوزاري (المصدر: المصري اليوم عن القرار الوزاري).
// لا توجد مواد خارج هذه القائمة؛ وأي مادة بلا محتوى بعد تحمل شارة «قريبًا».
export type Grade2Subject = {
  id: string;
  name: string;
  group: "core" | "track" | "other"; // أساسية مشتركة | تخصص حسب المسار | مقررات أخرى
  track?: string; // اسم المسار لمادة التخصص
  countsInTotal: boolean; // تدخل في المجموع؟
  note: string;
  status: "available" | "soon";
  href?: string; // رابط المقرر المتاح فقط
};

export const GRADE_2_SUBJECTS: Grade2Subject[] = [
  // المواد الأساسية المشتركة — تدخل المجموع
  { id: "arabic", name: "اللغة العربية", group: "core", countsInTotal: true, note: "مادة أساسية مشتركة لكل المسارات الأربعة", status: "soon" },
  { id: "english", name: "اللغة الإنجليزية", group: "core", countsInTotal: true, note: "اللغة الأجنبية الأولى — مادة أساسية لكل المسارات الأربعة", status: "available", href: "/courses" },
  { id: "history", name: "التاريخ", group: "core", countsInTotal: true, note: "مادة أساسية مشتركة لكل المسارات الأربعة", status: "soon" },
  // مواد التخصص حسب المسار — يختار الطالب مادة واحدة من مواد مساره
  { id: "physics", name: "الفيزياء", group: "track", track: "مسار الطب وعلوم الحياة", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  { id: "math", name: "الرياضيات", group: "track", track: "مسار الطب وعلوم الحياة", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  { id: "chemistry", name: "الكيمياء", group: "track", track: "مسار الهندسة وعلوم الحاسب", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  { id: "programming-ai", name: "البرمجة والذكاء الاصطناعي", group: "track", track: "مسار الهندسة وعلوم الحاسب", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  { id: "accounting", name: "المحاسبة", group: "track", track: "مسار الأعمال", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  { id: "business-admin", name: "إدارة الأعمال", group: "track", track: "مسار الأعمال", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  { id: "psychology", name: "علم النفس", group: "track", track: "مسار الآداب والفنون", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  { id: "second-language", name: "اللغة الأجنبية الثانية", group: "track", track: "مسار الآداب والفنون", countsInTotal: true, note: "يختار الطالب مادة واحدة من مواد المسار", status: "soon" },
  // مقررات أخرى — لا تدخل المجموع
  { id: "financial-culture", name: "الثقافة المالية", group: "other", countsInTotal: false, note: "مقررة ولا تدخل المجموع", status: "soon" },
  { id: "sports", name: "التربية الرياضية", group: "other", countsInTotal: false, note: "نشاط إلزامي", status: "soon" },
];

export const GRADE_2_TRACKS = [
  "مسار الطب وعلوم الحياة",
  "مسار الهندسة وعلوم الحاسب",
  "مسار الأعمال",
  "مسار الآداب والفنون",
];

export const UNIT_1: Unit = {
  id: "unit-1",
  titleEn: "Living Well in a Complex World",
  titleAr: "العيش بصحة في عالم معقّد",
  concept: "Concept 1: Well-being",
  lessons: [
    {
      id: "lesson-1",
      unitId: "unit-1",
      titleEn: "Social Media and Self-Image",
      titleAr: "السوشيال ميديا والصورة الذاتية",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-1-highlight-reel.webp",
      keywords: ["curated content", "social comparison", "highlight-reel effect", "rhetorical question", "bias"],
      reading:
        "نص عن مقارنة الحياة اليومية بصور المؤثرين: الصور المنتقاة على السوشيال ميديا لا تعكس الحياة كاملة، ومقارنة نفسك بها تؤثر على تقديرك لذاتك.",
      summary:
        "الفكرة الرئيسية: الصور المنتقاة (curated content) تخلق مقارنة اجتماعية (social comparison) وتأثير لقطات الإبراز (highlight-reel effect) — انتبه للتحيز (bias) في ما تراه.",
      explanationImages: [
        { title: "curated content — محتوى منتقى", body: "صور ومقاطع مختارة بعناية لتبدو مثالية؛ ليست الحياة كاملة." },
        { title: "social comparison — المقارنة الاجتماعية", body: "مقارنة حياتك اليومية بحياة الآخرين كما تظهر على الشاشة." },
        { title: "highlight-reel effect — تأثير لقطات الإبراز", body: "نرى أفضل اللحظات فقط، فنظن أن حياة الآخرين كلها كذلك." },
        { title: "rhetorical question — سؤال بلاغي", body: "سؤال لا ينتظر إجابة، بل يثير التفكير — أداة شائعة في النصوص." },
        { title: "bias — تحيز", body: "ميل في العرض أو الفهم يجعل الصورة غير محايدة." },
      ],
      practice: [
        { id: "l1-q1", question: "ما المقصود بـ curated content؟", options: ["محتوى عشوائي بلا اختيار", "محتوى مختار بعناية ليبدو مثاليًا", "محتوى مكتوب بسرعة", "محتوى بلا صور"], answer: 1, explanation: "curated تعني منتقى ومختار بعناية.", skill: "Vocabulary" },
        { id: "l1-q2", question: "مقارنة حياتك اليومية بحياة المؤثرين كما تظهر على الشاشة تسمى…", options: ["social comparison", "highlight-reel effect", "bias", "rhetorical question"], answer: 0, explanation: "المقارنة الاجتماعية هي مقارنة النفس بالآخرين.", skill: "Vocabulary" },
        { id: "l1-q3", question: "لماذا يؤثر highlight-reel effect على تقدير المراهق لذاته؟", options: ["لأنه يرى أسوأ اللحظات فقط", "لأنه يرى أفضل اللحظات فقط فيظنها الحياة كلها", "لأنه لا يستخدم السوشيال ميديا", "لأنه يقرأ الكتب"], answer: 1, explanation: "نرى لقطات الإبراز فقط، فيبدو أن حياة الآخرين مثالية دائمًا.", skill: "Reading" },
        { id: "l1-q4", question: "ما وظيفة السؤال البلاغي (rhetorical question) في النص؟", options: ["طلب إجابة محددة", "إثارة التفكير دون انتظار إجابة", "إنهاء النص فجأة", "سرد قصة"], answer: 1, explanation: "السؤال البلاغي يثير التفكير ولا ينتظر إجابة.", skill: "Reading" },
        { id: "l1-q5", question: "وجود bias في عرض الصور يعني أن العرض…", options: ["محايد تمامًا", "منحاز وغير محايد", "بلا أي صور", "مكتوب بلغة أخرى"], answer: 1, explanation: "bias هو تحيز — ميل يجعل العرض غير محايد.", skill: "Vocabulary" },
        { id: "l1-q6", question: "أي مما يلي أفضل رد على المقارنة الاجتماعية السلبية؟", options: ["مقارنة نفسك بالآخرين أكثر", "تذكير نفسك أن ما تراه منتقى وليس الحياة كاملة", "حذف كل التطبيقات نهائيًا", "تجاهل الموضوع تمامًا"], answer: 1, explanation: "الوعي بأن المحتوى منتقى يقلل أثر المقارنة.", skill: "JRE" },
        { id: "l1-b1", question: "A lifestyle account shows only carefully selected achievements and removes ordinary moments. The account is best described as ............", options: ["balanced", "curated", "private", "unrelated"], answer: 1, explanation: "الحساب الذي يعرض إنجازات منتقاة فقط هو curated.", skill: "Vocabulary", source: "كتاب التقييمات، ص 3 — الدرس 1، أداء صفي" },
        { id: "l1-b2", question: "Hind begins to judge her ordinary school day against influencers’ holiday photographs. This is an example of ............", options: ["social comparison", "mindful consumption", "structural support", "personal agency"], answer: 0, explanation: "مقارنة الحياة اليومية بصور المؤثرين هي social comparison.", skill: "Vocabulary", source: "كتاب التقييمات، ص 3 — الدرس 1، أداء صفي" },
        { id: "l1-b3", question: "Which sentence is the most neutral?", options: ["Anyone who rests is lazy.", "This routine is absolutely perfect for everyone.", "Some students may find an early routine helpful.", "Only unsuccessful people miss a workout."], answer: 2, explanation: "الجملة المحايدة تتجنب التعميم المطلق.", skill: "Reading", source: "كتاب التقييمات، ص 3 — الدرس 1، أداء صفي" },
        { id: "l1-b4", question: "Which persuasive technique is used in “Can any teenager realistically maintain this routine every day?”", options: ["An intensifier", "A rhetorical question", "An absolute word", "A relative clause"], answer: 1, explanation: "سؤال للتأثير دون انتظار إجابة هو سؤال بلاغي.", skill: "Reading", source: "كتاب التقييمات، ص 3 — الدرس 1، أداء صفي" },
      ],
      jre: "JRE — رأي + تبرير + دليل من النص: هل تؤثر السوشيال ميديا على الصورة الذاتية للمراهق؟ اذكر رأيك، وبرّره، وقدّم دليلًا من النص.",
      extraTask: "اكتب رأيك في سطرين: هل الصور المنتقاة تعكس الواقع؟ ولماذا؟",
      checkIn: {
        question: "ما المقصود بـ curated content؟",
        options: ["محتوى منتقى بعناية", "محتوى عشوائي", "محتوى صوتي فقط"],
        answer: 0,
        extra: "شرح زيادة: المؤثرون يختارون أفضل اللقطات فقط — ما تراه ليس اليوم كاملًا.",
      },
    },
    {
      id: "lesson-2",
      unitId: "unit-1",
      titleEn: "Exploring Modern Lifestyles",
      titleAr: "أنماط الحياة الحديثة",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-2-healthy-habits.webp",
      keywords: ["mindfulness", "well-being"],
      reading:
        "النوم والحركة والغذاء واليقظة الذهنية (mindfulness) والرفاه (well-being) — موضوعات الدرس عن أنماط الحياة الحديثة.",
      summary:
        "الفكرة الرئيسية: الرفاه (well-being) يبنى بعادات يومية: نوم كافٍ، وحركة، وغذاء متوازن، ويقظة ذهنية (mindfulness).",
      explanationImages: [
        { title: "mindfulness — اليقظة الذهنية", body: "الانتباه للحظة الحاضرة بهدوء وتركيز." },
        { title: "well-being — الرفاه", body: "الشعور العام بالصحة والسعادة والتوازن." },
        { title: "النوم والحركة والغذاء", body: "ثلاثة أعمدة لعادات يومية صحية." },
      ],
      practice: [
        { id: "l2-q1", question: "ما المقصود بـ well-being؟", options: ["الثراء المالي", "الشعور العام بالصحة والتوازن", "السفر الدائم", "العمل المتواصل"], answer: 1, explanation: "well-being هو الرفاه والصحة العامة.", skill: "Vocabulary" },
        { id: "l2-q2", question: "mindfulness تعني…", options: ["النسيان", "اليقظة الذهنية والانتباه للحظة", "النوم العميق", "ممارسة الرياضة فقط"], answer: 1, explanation: "mindfulness هي الانتباه الواعي للحظة الحاضرة.", skill: "Vocabulary" },
        { id: "l2-q3", question: "أي مما يلي من عادات نمط الحياة الصحي؟", options: ["السهر الطويل", "النوم الكافي والحركة والغذاء المتوازن", "تخطي الوجبات", "الجلوس طوال اليوم"], answer: 1, explanation: "النوم والحركة والغذاء أعمدة العادات الصحية.", skill: "Reading" },
        { id: "l2-q4", question: "ترجم إلى الإنجليزية: «أنا أنام ثماني ساعات كل ليلة.»", options: ["I sleep eight hours every night.", "I sleep eight hours every morning.", "I eat eight hours every night.", "I run eight hours every night."], answer: 0, explanation: "ترجمة حرفية: I sleep eight hours every night.", skill: "Grammar" },
        { id: "l2-q5", question: "ترجم إلى العربية: «Mindfulness helps me focus.»", options: ["اليقظة الذهنية تساعدني على التركيز.", "النوم يساعدني على الجري.", "الغذاء يساعدني على النوم.", "الحركة تساعدني على الأكل."], answer: 0, explanation: "Mindfulness = اليقظة الذهنية، focus = التركيز.", skill: "Grammar" },
        { id: "l2-q6", question: "أي عادة يومية تؤثر أكثر في رفاهك؟ ولماذا؟ (اختر الأقرب لمنطق الدرس)", options: ["النوم المنتظم لأنه يجدد الطاقة", "مشاهدة الشاشات طوال الليل", "تخطي الإفطار يوميًا", "الجلوس بلا حركة"], answer: 0, explanation: "النوم المنتظم أساس الرفاه.", skill: "JRE" },
        { id: "l2-b1", question: "Doctors recommend regular exercise to counter the effects of a/an .......... routine.", options: ["active", "energetic", "sedentary", "mindful"], answer: 2, explanation: "الروتين قليل الحركة هو sedentary.", skill: "Vocabulary", source: "كتاب التقييمات، ص 4 — الدرس 2، أداء صفي" },
        { id: "l2-b2", question: "Health experts recommend combining a/an .......... lifestyle with physical activity to combat the risks of a sedentary routine.", options: ["biased", "underestimated", "balanced", "mindless"], answer: 2, explanation: "نمط الحياة المتوازن هو balanced.", skill: "Vocabulary", source: "كتاب التقييمات، ص 4 — الدرس 2، أداء صفي" },
        { id: "l2-b3", question: "Mindful consumption includes being aware of ............", options: ["only the amount of food on a plate", "food, media, products, and information we take in", "only the number of hours spent studying", "competitive sports results"], answer: 1, explanation: "الاستهلاك الواعي يشمل الطعام والإعلام والمنتجات والمعلومات.", skill: "Reading", source: "كتاب التقييمات، ص 4 — الدرس 2، أداء صفي" },
        { id: "l2-b4", question: "Maintaining physical health and mental balance is essential for achieving overall well-being. Based on the context, what does “well-being” mean?", options: ["The ability to succeed in difficult tasks", "A state of being healthy, comfortable, and happy", "The habit of following a strict daily routine", "A feeling of excitement caused by achievement"], answer: 1, explanation: "well-being هي حالة الصحة والراحة والسعادة.", skill: "Reading", source: "كتاب التقييمات، ص 4 — الدرس 2، أداء صفي" },
        { id: "l2-b5", question: "Choose the grammatically correct sentence.", options: ["Students who sleep regularly often concentrate more effectively.", "Students slept regularly often concentrate more effectively.", "Students sleeping regularly often concentrate more effectively.", "Sleeping regularly, concentration improves the students."], answer: 0, explanation: "الجملة الموصولة الصحيحة: Students who sleep regularly…", skill: "Grammar", source: "كتاب التقييمات، ص 5 — الدرس 2، نحو: الجملة الصحيحة الوحيدة" },
        { id: "l2-b6", question: "Choose the grammatically correct sentence.", options: ["Supported by family members, many teenagers maintain healthier routines.", "Supporting by family members, many teenagers maintain healthier routines.", "Supported family members, many teenagers, maintain healthier routines.", "Many teenagers supported by family members, they maintain healthier routines."], answer: 0, explanation: "المشاركة الماضية الصحيحة: Supported by family members…", skill: "Grammar", source: "كتاب التقييمات، ص 5 — الدرس 2، نحو: الجملة الصحيحة الوحيدة" },
      ],
      jre: "JRE — رأي + تبرير + دليل: أي عادة من عادات نمط الحياة الحديثة تؤثر أكثر في الرفاه؟ ولماذا؟",
      extraTask: "فلاش كاردز: احفظ mindfulness وwell-being مع مثال لكل كلمة.",
      checkIn: {
        question: "ما المقصود بـ well-being؟",
        options: ["الرفاه والصحة العامة", "الثراء فقط", "السفر"],
        answer: 0,
        extra: "شرح زيادة: الرفاه ليس مالًا فقط — نوم وحركة وغذاء ويقظة ذهنية.",
      },
    },
    {
      id: "lesson-3",
      unitId: "unit-1",
      titleEn: "Whose Responsibility Is It?",
      titleAr: "مسؤولية مَن؟ — الصحة مسؤولية الفرد أم المجتمع؟",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-3-agency-vs-barriers.webp",
      keywords: ["agency", "self-efficacy", "resilience", "structural barriers", "nudges"],
      reading:
        "مناقشة المسؤولية عن الصحة: هل الصحة مسؤولية الفرد وحده أم المجتمع أيضًا؟",
      summary:
        "الفكرة الرئيسية: الصحة بين قدرة الفرد (agency) وإيمانه بنفسه (self-efficacy) ومرونته (resilience)، وبين العوائق البنيوية (structural barriers) والتنبيهات السلوكية (nudges) من المجتمع.",
      explanationImages: [
        { title: "agency — القدرة على الفعل", body: "قدرة الفرد على اتخاذ قرارات تؤثر في حياته." },
        { title: "self-efficacy — الكفاءة الذاتية", body: "إيمان الشخص بقدرته على النجاح في مهمة ما." },
        { title: "resilience — المرونة", body: "القدرة على التعافي والتكيف بعد الصعوبات." },
        { title: "structural barriers — العوائق البنيوية", body: "عقبات في المجتمع أو النظام تعيق الوصول للصحة." },
        { title: "nudges — تنبيهات سلوكية", body: "دفعات لطيفة توجه الناس لخيار صحي دون إجبار." },
      ],
      practice: [
        { id: "l3-q1", question: "ما المقصود بـ agency؟", options: ["وكالة سفر", "قدرة الفرد على الفعل واتخاذ القرار", "مبنى حكومي", "نوع من الأدوية"], answer: 1, explanation: "agency هي الفاعلية — قدرة الفرد على التصرف.", skill: "Vocabulary" },
        { id: "l3-q2", question: "self-efficacy تعني…", options: ["الثقة بالآخرين", "إيمان الشخص بقدرته على النجاح", "الاعتماد الكامل على الغير", "تجاهل الصعوبات"], answer: 1, explanation: "الكفاءة الذاتية هي إيمانك بقدرتك.", skill: "Vocabulary" },
        { id: "l3-q3", question: "resilience تعني القدرة على…", options: ["الاستسلام بسرعة", "التعافي والتكيف بعد الصعوبات", "تجنب كل التحديات", "نسيان الماضي"], answer: 1, explanation: "المرونة هي التعافي والتكيف.", skill: "Vocabulary" },
        { id: "l3-q4", question: "structural barriers هي…", options: ["حواجز شخصية فقط", "عقبات في المجتمع أو النظام تعيق الوصول للصحة", "أنواع من الطعام", "تمارين رياضية"], answer: 1, explanation: "بنيوية تعني متعلقة ببنية المجتمع والنظام.", skill: "Reading" },
        { id: "l3-q5", question: "nudges في سياق الصحة تعني…", options: ["أوامر إجبارية", "دفعات لطيفة نحو خيار صحي دون إجبار", "غرامات مالية", "إعلانات تجارية"], answer: 1, explanation: "nudge هو تنبيه لطيف يدفع للخيار الأفضل.", skill: "Vocabulary" },
        { id: "l3-q6", question: "هل الصحة مسؤولية الفرد وحده؟ (اختر الرد الأقرب لمنطق الدرس)", options: ["نعم، الفرد وحده ولا دور للمجتمع", "لا، الفرد والمجتمع معًا: قدرة الفرد وعوائق النظام", "الصحة ليست مسؤولية أحد", "المجتمع وحده دون أي دور للفرد"], answer: 1, explanation: "الدرس يوازن بين agency الفرد وstructural barriers المجتمع.", skill: "JRE" },
        { id: "l3-b1", question: "“Actions can improve health, even if change takes time.” This belief best shows ............", options: ["self-efficacy", "social comparison", "highlight-reel effect", "sedentary behavior"], answer: 0, explanation: "الإيمان بأن الأفعال تحسّن الصحة هو self-efficacy.", skill: "Vocabulary", source: "كتاب التقييمات، ص 8 — الدرس 3، أداء صفي" },
        { id: "l3-b2", question: "Which situation is a structural barrier?", options: ["A student chooses not to bring sneakers.", "A neighborhood has no safe pavement or affordable sports facility.", "A teenager prefers reading to football.", "A family reminds a child to sleep earlier."], answer: 1, explanation: "غياب الرصيف الآمن والمنشأة الميسورة عائق بنيوي.", skill: "Reading", source: "كتاب التقييمات، ص 8 — الدرس 3، أداء صفي" },
        { id: "l3-b3", question: "Which example is a nudge?", options: ["Banning every drink except water.", "Placing free water stations beside school entrances.", "Punishing students who buy snacks.", "Removing all choice from the cafeteria."], answer: 1, explanation: "وضع محطات مياه مجانية دفعة لطيفة دون إجبار.", skill: "Reading", source: "كتاب التقييمات، ص 8 — الدرس 3، أداء صفي" },
        { id: "l3-b4", question: "Agency refers to a person’s ability to ............", options: ["make choices and take independent action", "copy the behavior of influencers", "avoid all social expectations", "control other people’s decisions"], answer: 0, explanation: "agency هي القدرة على اتخاذ القرارات والتصرف المستقل.", skill: "Vocabulary", source: "كتاب التقييمات، ص 8 — الدرس 3، أداء صفي" },
      ],
      jre: "JRE — رأي + تبرير + دليل: هل الصحة مسؤولية الفرد وحده؟ برّر بدليل من الدرس.",
      extraTask: "كتابة: فقرة رأي قصيرة (150–180 كلمة) عن مسؤولية الصحة — فرد أم مجتمع؟",
      checkIn: {
        question: "ما المقصود بـ self-efficacy؟",
        options: ["إيمان الشخص بقدرته على النجاح", "الاعتماد على الغير", "تجاهل الصعوبات"],
        answer: 0,
        extra: "شرح زيادة: من يؤمن بقدرته يبذل جهدًا أكبر ويستمر رغم الصعوبة.",
      },
    },
    {
      id: "lesson-4",
      unitId: "unit-1",
      titleEn: "Understanding Mental Health",
      titleAr: "فهم الصحة النفسية",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-4-opinion-vs-evidence.webp",
      keywords: ["opinion", "evidence"],
      reading:
        "نص عن الصحة النفسية + أسئلة فهم: التمييز بين الرأي والدليل عند مناقشة الصحة النفسية.",
      summary:
        "الفكرة الرئيسية: عند مناقشة الصحة النفسية، فرّق بين الرأي (opinion) والدليل (evidence) — الرأي وجهة نظر، والدليل حقيقة أو بيانات تدعمه.",
      explanationImages: [
        { title: "opinion — رأي", body: "وجهة نظر شخصية قد تكون صحيحة أو لا." },
        { title: "evidence — دليل", body: "حقيقة أو بيانات تدعم فكرة ما." },
        { title: "الرأي مقابل الدليل", body: "في الكتابة والقراءة: كل رأي يحتاج دليلًا." },
      ],
      practice: [
        { id: "l4-q1", question: "ما الفرق بين opinion وevidence؟", options: ["لا فرق بينهما", "الرأي وجهة نظر، والدليل حقيقة تدعمه", "الدليل وجهة نظر، والرأي حقيقة", "كلاهما أرقام فقط"], answer: 1, explanation: "opinion رأي، وevidence دليل.", skill: "Reading" },
        { id: "l4-q2", question: "أي مما يلي يُعد evidence؟", options: ["أظن أن هذا صحيح.", "أظهرت دراسة أن…", "أشعر أن الأمر كذلك.", "برأيي الشخصي…"], answer: 1, explanation: "الدراسة والبيانات دليل، أما «أظن» فرأي.", skill: "Reading" },
        { id: "l4-q3", question: "Word Formation: ما الاسم من resilient؟", options: ["resilience", "resiliently", "resilate", "resiliencying"], answer: 0, explanation: "resilient (صفة) ← resilience (اسم).", skill: "Grammar" },
        { id: "l4-q4", question: "Word Formation: ما الصفة من health؟", options: ["healthly", "healthy", "healthfuly", "healthness"], answer: 1, explanation: "health (اسم) ← healthy (صفة).", skill: "Grammar" },
        { id: "l4-q5", question: "عند قراءة نص عن الصحة النفسية، أول ما تبحث عنه هو…", options: ["رأي الكاتب فقط", "الدليل الذي يدعم كل فكرة", "عدد الكلمات", "اسم الكاتب فقط"], answer: 1, explanation: "الفهم النقدي يبحث عن الدليل وراء الرأي.", skill: "Reading" },
        { id: "l4-q6", question: "لماذا التمييز بين الرأي والدليل مهم في الصحة النفسية؟", options: ["لأنه يطيل النص", "لأنه يمنع الخلط بين وجهات النظر والحقائق", "لأنه يقلل القراءة", "لأنه غير مهم"], answer: 1, explanation: "التمييز يمنع الخلط بين الرأي والحقيقة.", skill: "JRE" },
        { id: "l4-b1", question: "Which factor is most likely to weaken a claim based on a school survey?", options: ["A clearly described sample", "A very small or unrepresentative sample", "A question about stress", "A table showing percentages"], answer: 1, explanation: "عينة صغيرة غير ممثلة تضعف الادعاء.", skill: "Reading", source: "كتاب التقييمات، ص 9 — الدرس 4، أداء صفي" },
        { id: "l4-b2", question: "Why might access to counselling affect mental health outcomes?", options: ["Support is useful only for top-performing students.", "Students cannot manage stress in any other way.", "Students need a realistic opportunity to seek guidance when problems arise.", "Counselling removes all academic demands."], answer: 2, explanation: "الطالب يحتاج فرصة واقعية لطلب التوجيه.", skill: "Reading", source: "كتاب التقييمات، ص 9 — الدرس 4، أداء صفي" },
        { id: "l4-b3", question: "A sedentary lifestyle with little physical movement can harm health. The word “sedentary” means “............”.", options: ["energetic", "active", "inactive", "mindful"], answer: 2, explanation: "sedentary تعني قليل الحركة (inactive).", skill: "Vocabulary", source: "كتاب التقييمات، ص 9 — الدرس 4، أداء صفي" },
        { id: "l4-b4", question: "A __________ is a health expert who gives advice on diet and nutrition.", options: ["nutritionist", "curator", "representative", "psychologist"], answer: 0, explanation: "خبير التغذية هو nutritionist.", skill: "Vocabulary", source: "كتاب التقييمات، ص 9 — الدرس 4، أداء صفي" },
        { id: "l4-b5", question: "The workshop aims to __________ students to take control of their financial future.", options: ["weaken", "empower", "restrain", "deprive"], answer: 1, explanation: "الهدف تمكين الطلاب (empower).", skill: "Vocabulary", source: "كتاب التقييمات، ص 10 — الدرس 4، أداء صفي" },
      ],
      jre: "JRE — رأي + تبرير + دليل: هل مناقشة الصحة النفسية تحتاج دليلًا أم يكفي الرأي؟ ولماذا؟",
      extraTask: "اقرأ نص الصحة النفسية، وحدد جملة رأي وجملة دليل من النص.",
      checkIn: {
        question: "ما الفرق بين opinion وevidence؟",
        options: ["الرأي وجهة نظر، والدليل حقيقة تدعمه", "لا فرق بينهما", "الدليل رأي"],
        answer: 0,
        extra: "شرح زيادة: كل رأي قوي يحتاج دليلًا — هذه قاعدة JRE في الامتحان.",
      },
    },
  ],
};

// اختبار الوحدة — 10 أسئلة بدرجة فورية (كلها من كتاب التقييمات، مع مرجع كل سؤال).
export const UNIT_TEST: MCQ[] = [
  { id: "t1", question: "A lifestyle account shows only carefully selected achievements and removes ordinary moments. The account is best described as ............", options: ["balanced", "curated", "private", "unrelated"], answer: 1, explanation: "curated = منتقى بعناية.", skill: "Vocabulary", source: "كتاب التقييمات، ص 3" },
  { id: "t2", question: "Hind begins to judge her ordinary school day against influencers’ holiday photographs. This is an example of ............", options: ["social comparison", "mindful consumption", "structural support", "personal agency"], answer: 0, explanation: "المقارنة الاجتماعية.", skill: "Vocabulary", source: "كتاب التقييمات، ص 3" },
  { id: "t3", question: "What does “well-being” mean?", options: ["The ability to succeed in difficult tasks", "A state of being healthy, comfortable, and happy", "The habit of following a strict daily routine", "A feeling of excitement caused by achievement"], answer: 1, explanation: "الرفاه: صحة وراحة وسعادة.", skill: "Reading", source: "كتاب التقييمات، ص 4" },
  { id: "t4", question: "Paying careful attention to the present moment is ............", options: ["mindfulness", "bias", "agency", "pressure"], answer: 0, explanation: "اليقظة الذهنية والانتباه للحظة.", skill: "Vocabulary", source: "كتاب التقييمات، ص 6 — التقييم الأسبوعي، المجموعة B" },
  { id: "t5", question: "“Actions can improve health, even if change takes time.” This belief best shows ............", options: ["self-efficacy", "social comparison", "highlight-reel effect", "sedentary behavior"], answer: 0, explanation: "الكفاءة الذاتية.", skill: "Vocabulary", source: "كتاب التقييمات، ص 8" },
  { id: "t6", question: "The ability to recover after difficulty is ............", options: ["resilience", "curation", "nutrition", "pressure"], answer: 0, explanation: "المرونة والتعافي.", skill: "Vocabulary", source: "كتاب التقييمات، ص 11 — التقييم الأسبوعي، المجموعة B" },
  { id: "t7", question: "A barrier in the environment that limits genuine choice is a ............", options: ["structural barrier", "highlight reel", "rhetorical question", "intensifier"], answer: 0, explanation: "عائق بنيوي في المجتمع والنظام.", skill: "Reading", source: "كتاب التقييمات، ص 11 — التقييم الأسبوعي، المجموعة A" },
  { id: "t8", question: "A sedentary lifestyle with little physical movement can harm health. The word “sedentary” means “............”.", options: ["energetic", "active", "inactive", "mindful"], answer: 2, explanation: "sedentary = inactive.", skill: "Vocabulary", source: "كتاب التقييمات، ص 9" },
  { id: "t9", question: "The noun form of “resilient” is ............", options: ["resilience", "resiliently", "resilate", "resiliencying"], answer: 0, explanation: "resilience — Word Formation.", skill: "Grammar", source: "كتاب التقييمات، ص 15 — التقييم الأسبوعي، المجموعة A" },
  { id: "t10", question: "A gentle policy that encourages a choice without forcing it is a ............", options: ["nudge", "bias", "comparison", "claim"], answer: 0, explanation: "nudge هو دفعة لطيفة دون إجبار.", skill: "Vocabulary", source: "كتاب التقييمات، ص 12 — التقييم الأسبوعي، المجموعة C" },
];

// التقييم الأسبوعي — نماذج A/B/C الحقيقية من كتاب التقييمات (ص 6–7، 11–12، 15–16).
export const WEEKLY_MODELS = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 6 و15)", items: ["اختيار من متعدد: A post showing only perfect moments is (curated / sedentary / structural / measurable).", "صيغة صحيحة: Students ______ regularly often concentrate better. (sleep / sleeping / slept / sleeps)", "قراءة: Mona — لماذا تؤثر الحسابات المثالية على صورتها الذاتية؟ وما الذي يظهر أنها أصبحت مستخدمة واعية؟", "JRE: Should teenagers be fully responsible for protecting their own well-being online?", "قصة: The phrase “highlight-reel effect” is closest in meaning to (curated reality / complete picture / honest presentation / real image).", "Word Formation: Supportive relationships can strengthen a young person’s ...................... (resilient)."] },
  { id: "B", title: "النموذج B — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 6–7 و15)", items: ["اختيار من متعدد: Paying careful attention to the present moment is (mindfulness / bias / agency / pressure).", "صيغة صحيحة: Teenagers ______ by supportive families may maintain healthier habits. (encouraged / encouraging / encourage / encourages)", "قراءة: Omar — عادة ضارة وعادة إيجابية، وأثر كل منهما.", "JRE: Which is more important for everyday well-being: balanced habits or online self-control?", "قصة: A person confident in the ability to succeed has high (self-efficacy / bias / social comparison / curation).", "JRE للقصة: Is Gladys a positive influence on Malone at the beginning of the story?"] },
  { id: "C", title: "النموذج C — الدروسان 3 و4 + القصة (كتاب التقييمات، ص 7 و12 و16)", items: ["اختيار من متعدد: Language that strongly favors one side shows (bias / resilience / mindfulness / nutrition).", "صيغة صحيحة: ______ by family members, many teenagers maintain healthier routines. (Supported / Supporting / Support / Supports)", "قراءة: Salma — عادتان داعمتان وعادة يجب تغييرها.", "JRE: Can social media support well-being and also create pressure at the same time?", "قصة: The ability to recover after difficulty is (resilience / bias / nutrition / agency).", "JRE للقصة: Was Malone justified in using deception to obtain the interview?"] },
];

// القصة المقررة — الفصل الأول من The Lost World (من كتاب القصة، PDF ص 3–8).
export const STORY = {
  title: "The Lost World — الفصل الأول: A Dream of Adventure",
  author: "Arthur Conan Doyle",
  intro:
    "الفصل الأول يقدّم البطل الشاب إدوارد مالون (23 عامًا، صحفي في Daily Gazette)، الذي ترفضه Gladys Hungerton لأنها تريد رجلًا شجاعًا — فالشجاعة عنده جزء من الشخصية لا وسيلة لإثارة الإعجاب. يطلب Malone من محرره Mr McArdle مهمة خطرة، فيكلفه بمقابلة البروفيسور Challenger، عالم الحيوان العبقري صعب الطباع الذي عاد من أمريكا الجنوبية بادعاء مثير. يتظاهر Malone بأنه طالب علم في خطاب ليحصل على مقابلة الأربعاء 11 صباحًا، وفي نهاية الفصل تحذره Mrs Challenger قبل أن يظهر Challenger خلف مكتب مغطى بالكتب والخرائط والحفريات.",
  characters: [
    "Edward Malone — صحفي شاب 23 عامًا، بطل الرواية وراويها",
    "Gladys Hungerton — دافع المغامرة؛ تعريفها للشجاعة يغيّر خطط Malone",
    "Mr McArdle — محرر Daily Gazette؛ يكلف Malone بالمقابلة الخطرة",
    "Professor George Edward Challenger — عالم حيوان عبقري صعب الطباع، عاد من أمريكا الجنوبية",
    "Mrs Challenger — تحذّر Malone قبل المقابلة وتبني التشويق",
    "Tarp Henry — صديق Malone في مجلة علمية؛ ينصحه ألا يذكر الصحف",
    "Austin — خادم Challenger الهادئ",
  ],
  questions: [
    "كيف تغيّر فكرة Gladys عن الشجاعة خطط Malone لمستقبله؟ (كتاب القصة، ص 7)",
    "لماذا يطلب Malone من Mr McArdle مهمة خطرة؟ (كتاب القصة، ص 7)",
    "لماذا يكتب Malone إلى البروفيسور Challenger وكأنه يفهم عمله العلمي؟ (كتاب القصة، ص 7)",
    "ماذا يكشف رد فعل Mr McArdle عن موقف Malone من الخطر؟ (كتاب القصة، ص 7)",
    "كيف يبني تحذير Mrs Challenger وظهور Challenger الأول التشويق في نهاية الفصل؟ (كتاب القصة، ص 7)",
    "قيّم قرار Malone باستخدام الخداع للحصول على المقابلة — هل كانت طريقته مقبولة؟ (كتاب القصة، ص 7)",
    "قيّم رغبة Malone في المغامرة — هل تُظهر نضجًا أم اندفاعًا أم كليهما؟ (كتاب القصة، ص 7)",
  ],
  jre: [
    "Is Gladys a positive influence on Malone at the beginning of the story؟ (كتاب القصة، ص 8 — حكم + تبرير + دليلان)",
    "Is Malone truly ready for the kind of adventure he is seeking by the end of this chapter؟ (كتاب القصة، ص 8 — دليل من سلوكه مع McArdle أو Tarp Henry أو Challenger)",
  ],
  note: "الأسئلة التحليلية وأسئلة JRE من كتاب القصة (ص 7–8) وكتاب التقييمات (ص 13–16). الفصول 2–5 للترم الأول تُبنى عند وحداتها.",
};

// قسم القصة المستقل — الفصل الأول كاملًا من كتاب القصة.
export const STORY_CHAPTER_1 = {
  book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
  totalChapters: 10,
  chapterNumber: 1,
  chapterTitle: "A Dream of Adventure",
  source: "كتاب القصة، PDF صفحات 3–8 (الصفحات المطبوعة 3–8)",
  image: "/images/story-ch1-malone-challenger.webp",
  summary:
    "مالون صحفي شاب (23 عامًا) ترفضه Gladys لأنه لم يقم بشيء شجاع بعد؛ فالشجاعة عندها جزء من الشخصية لا وسيلة لإثارة الإعجاب. يطلب من محرره McArdle مهمة خطرة، فيكلفه بمقابلة البروفيسور Challenger، عالم الحيوان الذي عاد من أمريكا الجنوبية بادعاء عن عالم مفقود. يتظاهر مالون بأنه طالب علم في خطاب، فيحصل على موعد الأربعاء 11 صباحًا. في بيت Challenger في Kensington تحذره Mrs Challenger، ثم يظهر Challenger: قصير عريض، لحية سوداء، عينان رماديتان زرقاوان حادتان، خلف مكتب مغطى بالكتب والخرائط والحفريات.",
  characters: [
    { name: "Edward Malone", role: "البطل الراوي — صحفي شاب 23 عامًا في Daily Gazette" },
    { name: "Gladys Hungerton", role: "دافع المغامرة — تعريفها للشجاعة يغيّر خطط Malone" },
    { name: "Mr McArdle", role: "محرر Daily Gazette — يكلف Malone بالمقابلة الخطرة" },
    { name: "Professor George Edward Challenger", role: "عالم حيوان عبقري صعب الطباع، عاد من أمريكا الجنوبية" },
    { name: "Mrs Challenger", role: "تحذّر Malone قبل المقابلة وتبني التشويق" },
    { name: "Tarp Henry", role: "صديق Malone — ينصحه ألا يذكر الصحف" },
    { name: "Austin", role: "خادم Challenger الهادئ" },
  ],
  summative: [
    "Explain how Gladys's idea of courage changes Malone's plans for his future.",
    "Why does Malone ask Mr McArdle to give him a dangerous assignment?",
    "Explain why Malone writes to Professor Challenger as if he understands Challenger's scientific work.",
    "Analyze what Mr McArdle's reaction to Malone's request reveals about Malone's attitude to danger.",
    "How do Mrs Challenger's warning and Challenger's first appearance build suspense at the end of the chapter?",
    "Evaluate Malone's decision to use deception in order to get an interview with Challenger. Was his method acceptable? Give reasons.",
    "Evaluate Malone's desire for adventure at this stage. Does it show maturity, impulsiveness, or both? Explain.",
  ],
  jre: [
    "Is Gladys a positive influence on Malone at the beginning of the story? — حكم + تبرير + دليلان من الفصل.",
    "Is Malone truly ready for the kind of adventure he is seeking by the end of this chapter? — دليل من سلوكه مع McArdle أو Tarp Henry أو Challenger.",
  ],
  assessmentQuestions: [
    "Which part of Gladys’s definition of courage most strongly shapes Malone’s decision, and why? (كتاب التقييمات، ص 13 — JRE منزلي)",
    "Is Malone truly ready for the kind of adventure he is seeking by the end of this chapter? (كتاب التقييمات، ص 14 — JRE منزلي)",
    "Malone asks McArdle for a dangerous assignment mainly because he wants (a real challenge / a quiet job / to avoid reporting / to study zoology). (كتاب التقييمات، ص 15)",
    "Give one detail showing that Malone is willing to take risks. Why does he pretend to be a science student when writing to Challenger? (كتاب التقييمات، ص 15)",
  ],
};

// الواجبات المنزلية للوحدة الأولى — من كتاب التقييمات.
export const HOME_ASSESSMENTS = [
  { lessonId: "lesson-1", title: "الدرس 1 — أداء منزلي", task: "True/False مع تبرير: (أ) السوشيال ميديا تشكّل نظرة المراهق لنفسه وتخلق توقعات غير واقعية وضغطًا. (ب) الإفراط في التطبيقات الإدمانية يؤدي إلى تمرير سلبي وقلة تركيز وعزلة.", source: "كتاب التقييمات، ص 4" },
  { lessonId: "lesson-2", title: "الدرس 2 — أداء منزلي", task: "إكمال نص بأشكال الأفعال: follow / choose / encourage / reduce / practice — عن عادات النوم والغذاء واليقظة الذهنية.", source: "كتاب التقييمات، ص 5" },
  { lessonId: "lesson-3", title: "الدرس 3 — أداء منزلي (فقرة الرأي الرسمية)", task: "مقال تحليلي 150–180 كلمة: مشروع مجتمعي واحد يجعل الخيارات الصحية أسهل للشباب (فتح ملاعب المدرسة بعد الحصص / وجبات صحية ميسورة / مناطق مشي وركوب دراجات آمنة) — أي مشروع يُختار ومن المسؤول عن نجاحه؟", source: "كتاب التقييمات، ص 9" },
  { lessonId: "lesson-4", title: "الدرس 4 — أداء منزلي", task: "إكمال نص بصيغ الأفعال — الجمل الشرطية (برنامج دعم الأقران): meet / provide / had been / begins / take part.", source: "كتاب التقييمات، ص 10" },
  { lessonId: "story", title: "القصة — أداء منزلي", task: "JRE: أي جزء من تعريف Gladys للشجاعة يشكّل قرار Malone بقوة، ولماذا؟ + هل Malone جاهز للمغامرة بنهاية الفصل؟", source: "كتاب التقييمات، ص 13–14" },
];

// مصادر المحتوى المعتمدة.
export const BOOK_SOURCES = [
  { id: "course-part1", title: "English — Egyptian Baccalaureate, 2nd Year — Part 1 (Student's Book)", file: "Eng-L1-EB-Part1.pdf", pages: "172 صفحة — الوحدات 1–5 (الوحدة 1: ص 12 • الوحدة 2: ص 39 • الوحدة 3: ص 74 • الوحدة 4: ص 102 • الوحدة 5: ص 140)", usedFor: "قوائم الكلمات والقواعد الرسمية ونصوص القراءة وملخصات الدروس للوحدات 1–5" },
  { id: "course-part2", title: "English — Egyptian Baccalaureate, 2nd Year — Part 2 (Student's Book)", file: "Eng-L1-EB-Part2.pdf", pages: "164 صفحة — الوحدات 6–10 (الوحدة 6: ص 6 • الوحدة 7: ص 40 • الوحدة 8: ص 66 • الوحدة 9: ص 101 • الوحدة 10: ص 126)", usedFor: "قوائم الكلمات والقواعد الرسمية ونصوص القراءة وملخصات الدروس للوحدات 6–10" },
  { id: "assessments", title: "Performance Tasks and Assessments — Egyptian Baccalaureate, 2nd Year, First Term", file: "Eng-L1-EB-Assessments-1.pdf", pages: "88 صفحة — الوحدة الأولى: PDF ص 3–16 • الوحدات 2–5: PDF ص 17–82", usedFor: "كل أسئلة الدروس والتقييمات الأسبوعية والواجبات المنزلية وأسئلة القصة" },
  { id: "story", title: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)", file: "Story-En-EB-L1.pdf", pages: "78 صفحة — الفصل الأول: PDF ص 3–8 • الفصول 2–10: PDF ص 9–71 • التقييم التلخيصي: ص 72–75 • Key Terms: ص 76", usedFor: "ملخص الفصول العشرة والشخصيات والأسئلة التلخيصية وأسئلة JRE" },
  { id: "moasser", title: "Elmoasser — The Lost World Guide + Pre-Assessment (Term 1, 2027)", file: "Moasser-EB-L1.pdf", pages: "128 صفحة — دليل القصة الفصول 1–5 (PDF ص 5–61) + ملحق Pre-Assessment (PDF ص 65–128)", usedFor: "كلمات فصول القصة 1–5 بمعانيها العربية، وتدريبات الفصول بإجاباتها النموذجية حيث وردت، وملحق Pre-Assessment (مفردات في السياق، فهم مقروء، إجابة إنشائية، صح/خطأ، كتابة، مراجعتا تجميع A وB). لا يحتوي وحدات منهج ولا صناديق قواعد ولا الترم الثاني." },
  { id: "unit1-map", title: "خريطة الوحدة الأولى الجاهزة", file: "unit-1-map-living-well.md", pages: "—", usedFor: "عناوين الدروس والكلمات المفتاحية وبنية الوحدة وتقرير المستوى" },
];

// أنماط نحوية ظهرت في أسئلة كتاب التقييمات — وليست قائمة القواعد الرسمية للدرس.
// القواعد الرسمية الكاملة الآن من كتاب المقرر (Part 1 وPart 2) في حقول grammar لكل درس.
export const GRAMMAR_PATTERNS_FROM_BOOK = [
  { pattern: "الجمل الموصولة (relative clauses: who / which)", where: "كتاب التقييمات، ص 5 — الدرس 2", example: "Students who sleep regularly often concentrate more effectively. / The habits which reduce stress can be practiced daily." },
  { pattern: "المشاركات (participles: Choosing… / Supported by… / encouraged)", where: "كتاب التقييمات، ص 5 و7 — الدرس 2", example: "Choosing balanced meals, teenagers can support steady energy. / Supported by family members, many teenagers maintain healthier routines." },
  { pattern: "الجمل الشرطية (conditionals: النوع الأول والثاني والثالث)", where: "كتاب التقييمات، ص 10 و11–12 — الدرس 4", example: "If trained students meet younger students weekly… / If the school provided a private room, more students would ask for help. / If support had been available earlier, they might have managed the pressure more effectively." },
  { pattern: "Word Formation (تحويل الكلمة: اسم/صفة)", where: "كتاب التقييمات، ص 15 — التقييم الأسبوعي", example: "resilient (صفة) ← resilience (اسم) / accessible (صفة) ← accessibility (اسم)." },
];

// صور الشروح المولدة للوحدة الأولى.
export const UNIT1_IMAGES = [
  { lessonId: "lesson-1", file: "/images/lesson-1-highlight-reel.webp", alt: "مراهق ينظر إلى صور مثالية على هاتفه مقابل حياته اليومية العادية — highlight-reel effect" },
  { lessonId: "lesson-2", file: "/images/lesson-2-healthy-habits.webp", alt: "نوم وحركة وغذاء متوازن ويقظة ذهنية — عادات الحياة الصحية" },
  { lessonId: "lesson-3", file: "/images/lesson-3-agency-vs-barriers.webp", alt: "ميزان بين قدرة الفرد على الاختيار والعوائق البنيوية في المجتمع — agency مقابل structural barriers" },
  { lessonId: "lesson-4", file: "/images/lesson-4-opinion-vs-evidence.webp", alt: "عمودان متقابلان: فقاعة رأي فارغة مقابل رسم بياني وبيانات — opinion مقابل evidence" },
];

export const SYLLABUS_CONTEXT = {
  term1: ["Unit 1 Living Well in a Complex World", "Unit 2 Leisure Time", "Unit 3 Echoes of the Past", "Unit 4 The Power of Choice", "Unit 5 The Greenhouse Effect"],
  term2: ["Unit 6 The Space We Share", "Unit 7 Discovering Your Passion", "Unit 8 Pathways to Progress", "Unit 9 Circles of Belonging", "Unit 10 Behind the Buy"],
  totalMarks: "المجموع الكلي للصف الثاني 400 درجة (100 لكل مادة من 4 مواد)، والإنجليزي مادة أساسية لكل المسارات الأربعة.",
};

// ================= الوحدة الثانية — من كتاب التقييمات (PDF ص 17–30) =================
export const UNIT_2: Unit = {
  id: "unit-2",
  titleEn: "Leisure Time",
  titleAr: "وقت الفراغ",
  concept: "Concept 2: Leisure Time",
  lessons: [
    {
      id: "lesson-5",
      unitId: "unit-2",
      titleEn: "Screen Time and Young People",
      titleAr: "وقت الشاشة والشباب",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-5-screen-boundaries.webp",
      keywords: ["screen-time boundaries", "addictive", "fulfilling", "mindful", "withdrawal"],
      reading:
        "نص عن حدود استخدام الشاشات: بعض الألعاب صعبة التوقف لأنها تكافئ اللاعب باستمرار، والوعي بهذا الأثر يساعد على اختيارات واعية، وحد واضح مثل وضع الهاتف خارج غرفة النوم يحمي النوم ووقت العائلة.",
      summary:
        "الفكرة الرئيسية: وقت الفراغ قيّم عندما يكون مُرضيًا (fulfilling) ويعطي إحساسًا بالإنجاز — ضع حدودًا واضحة لاستخدام الشاشات (screen-time boundaries) وكن واعيًا (mindful) بما تفعله.",
      explanationImages: [
        { title: "screen-time boundaries — حدود وقت الشاشة", body: "قواعد واضحة مثل: بلا هاتف أثناء الأكل أو قبل النوم." },
        { title: "addictive — مُدمن / يصعب التوقف عنه", body: "لعبة تخلق حاجة قوية للاستمرار في اللعب." },
        { title: "fulfilling — مُرضٍ ومُشبع", body: "نشاط يعطي إحساسًا حقيقيًا بالإنجاز." },
        { title: "mindful — واعٍ ومنتبه", body: "يفكر قبل أن يشارك أو يلعب أو يتصفح." },
        { title: "withdrawal — الانسحاب المؤقت", body: "أخذ استراحة من نشاط رقمي بدأ يؤثر على النوم أو العلاقات." },
      ],
      practice: [
        { id: "l5-q1", question: "ما المقصود بـ screen-time boundaries؟", options: ["قواعد واضحة لوقت استخدام الشاشات", "ألعاب بلا حدود", "شاشات أكبر حجمًا", "إنترنت أسرع"], answer: 0, explanation: "حدود واضحة مثل: بلا هاتف أثناء الأكل أو قبل النوم.", skill: "Vocabulary" },
        { id: "l5-q2", question: "نشاط fulfilling يعني أنه…", options: ["ممل ومتعب", "مُرضٍ ويعطي إحساسًا بالإنجاز", "سريع وبلا فائدة", "مكلف جدًا"], answer: 1, explanation: "fulfilling = يعطي شعورًا بالإنجاز والرضا.", skill: "Vocabulary" },
        { id: "l5-q3", question: "لماذا يصعب التوقف عن بعض الألعاب؟", options: ["لأنها تكافئ اللاعب باستمرار", "لأنها بلا صور", "لأنها قصيرة جدًا", "لأنها مجانية فقط"], answer: 0, explanation: "المكافآت المستمرة تجعل اللعبة addictive.", skill: "Reading" },
        { id: "l5-q4", question: "وضع الهاتف خارج غرفة النوم مثال على…", options: ["boundary واضح", "إدمان", "مقارنة اجتماعية", "سؤال بلاغي"], answer: 0, explanation: "حد واضح يحمي النوم ووقت العائلة.", skill: "Reading" },
        { id: "l5-q5", question: "mindful student يفكر قبل أن…", options: ["ينام فقط", "يشارك صورًا على الإنترنت", "يأكل فقط", "يلعب كرة القدم"], answer: 1, explanation: "الطالب الواعي يفكر قبل المشاركة.", skill: "Vocabulary" },
        { id: "l5-q6", question: "أي مما يلي أفضل لوقت فراغ متوازن؟", options: ["اللعب بلا توقف طوال الليل", "حد زمني للشاشات + هواية إبداعية", "تجاهل النوم تمامًا", "مقارنة نفسك بالآخرين"], answer: 1, explanation: "التوازن: حدود للشاشات وأنشطة مُرضية خارجها.", skill: "JRE" },
        { id: "l5-b1", question: "Leila has decided not to use a phone during meals or before bed. These rules are screen-time ............", options: ["rehearsals", "boundaries", "comparisons", "achievements"], answer: 1, explanation: "قواعد استخدام الهاتف هي boundaries.", skill: "Vocabulary", source: "كتاب التقييمات، ص 17 — الدرس 1، أداء صفي" },
        { id: "l5-b2", question: "A game that creates a very strong need to continue playing may be described as ............", options: ["addictive", "mindful", "fulfilling", "authentic"], answer: 0, explanation: "الحاجة القوية للاستمرار تعني addictive.", skill: "Vocabulary", source: "كتاب التقييمات، ص 17 — الدرس 1، أداء صفي" },
        { id: "l5-b3", question: "Which sentence is the most neutral?", options: ["Screens always destroy teenagers’ social lives.", "Every young person must completely avoid gaming for good.", "A teenager may benefit from setting regular screen breaks.", "Only irresponsible students spend time online chatting carelessly."], answer: 2, explanation: "الجملة المحايدة تتجنب التعميم المطلق.", skill: "Reading", source: "كتاب التقييمات، ص 17 — الدرس 1، أداء صفي" },
        { id: "l5-b4", question: "Which persuasive technique is used in “Do we really want screens to replace every face-to-face experience?”", options: ["An intensifier", "A rhetorical question", "A hedging word", "A word family"], answer: 1, explanation: "سؤال للتأثير دون انتظار إجابة هو سؤال بلاغي.", skill: "Reading", source: "كتاب التقييمات، ص 17 — الدرس 1، أداء صفي" },
        { id: "l5-b5", question: "“A mindful student thinks before sharing photos online.” The word “mindful” has an antonymous meaning to ............", options: ["attentive", "aware", "thoughtful", "careless"], answer: 3, explanation: "عكس mindful (واعٍ) هو careless (مهمل).", skill: "Vocabulary", source: "كتاب التقييمات، ص 17 — الدرس 1، أداء صفي" },
      ],
      jre: "JRE — من التقييم الأسبوعي (كتاب التقييمات، ص 20): Karim يلعب لعبة أونلاين كل مساء وبدأ يضع حدًا ساعة واحدة ويقضي باقي وقته يتعلم الجيتار — اشرح كيف يساعده الحد، ولماذا قد يكون تعلم الجيتار نشاطًا مُرضيًا (fulfilling).",
      extraTask: "اكتب قاعدة واحدة لاستخدام الشاشات في بيتك (boundary) واشرح فائدتها في سطرين.",
      checkIn: {
        question: "ما المقصود بـ screen-time boundary؟",
        options: ["حد واضح لاستخدام الشاشات", "لعبة جديدة", "نوع من الهواتف"],
        answer: 0,
        extra: "شرح زيادة: الحد الواضح مثل وضع الهاتف خارج غرفة النوم يحمي نومك ووقت عائلتك.",
      },
    },
    {
      id: "lesson-6",
      unitId: "unit-2",
      titleEn: "Creative Arts as Leisure Activities",
      titleAr: "الفنون الإبداعية كأنشطة لوقت الفراغ",
      videoMinutes: "5–10 دقائق",
      keywords: ["flow", "rehearsal", "authentic", "cognitive flexibility", "absorbed"],
      reading:
        "مايا ترسم ساعة أو ساعتين عدة أمسيات أسبوعيًا وتحضر بروفة مسرحية كل خميس، وغالبًا ما تنغمس تمامًا في النشاطين (absorbed)، وتكتب قصصًا قصيرة لكنها تقارن عملها بغيرها وتستسلم أحيانًا عند أول فكرة غير ناجحة.",
      summary:
        "الفكرة الرئيسية: الانغماس الكامل في نشاط ذي معنى يسمى flow (التدفق)، والبروفة (rehearsal) قبل العرض، والمرونة المعرفية (cognitive flexibility) هي تعديل الأفكار وتجربة حلول مختلفة.",
      explanationImages: [
        { title: "flow — التدفق", body: "انغماس كامل في نشاط ذي معنى حتى ينسى المرء الوقت." },
        { title: "rehearsal — بروفة", body: "جلسة تدريب قبل عرض عام." },
        { title: "authentic — أصيل وحقيقي", body: "صادق مع أصله وطبيعته، مثل وصفة عائلية قديمة." },
        { title: "cognitive flexibility — المرونة المعرفية", body: "القدرة على تعديل الأفكار وتجربة حلول مختلفة." },
        { title: "absorbed — منغمس تمامًا", body: "يعطي كل انتباهه لنشاط واحد." },
      ],
      practice: [
        { id: "l6-q1", question: "ما المقصود بـ flow في سياق الهوايات؟", options: ["الملل من النشاط", "الانغماس الكامل في نشاط ذي معنى", "التوقف عن النشاط", "مقارنة النفس بالآخرين"], answer: 1, explanation: "flow هو حالة التدفق والانغماس الكامل.", skill: "Vocabulary" },
        { id: "l6-q2", question: "rehearsal تعني…", options: ["العرض النهائي", "جلسة تدريب قبل العرض", "بيع التذاكر", "كتابة القصة"], answer: 1, explanation: "البروفة تدريب قبل الأداء العام.", skill: "Vocabulary" },
        { id: "l6-q3", question: "لماذا تستسلم مايا أحيانًا عند أول فكرة غير ناجحة؟", options: ["لأنها تقارن عملها بغيرها", "لأنها لا ترسم أبدًا", "لأنها لا تحب الكتابة", "لأنها لا تحضر البروفات"], answer: 0, explanation: "المقارنة بالآخرين تضعف الثقة — من نص الدرس.", skill: "Reading" },
        { id: "l6-q4", question: "cognitive flexibility تساعد الفنان على…", options: ["تكرار نفس الفكرة فقط", "تعديل الأفكار وتجربة حلول مختلفة", "تجنب كل التغيير", "نسخ عمل الآخرين"], answer: 1, explanation: "المرونة المعرفية هي تعديل الأفكار وتجربة حلول.", skill: "Vocabulary" },
        { id: "l6-q5", question: "أي عادة من عادات مايا تدعم تطورها الإبداعي أكثر؟", options: ["الرسم المنتظم والبروفة الأسبوعية", "الاستسلام عند أول فشل", "مقارنة عملها بغيرها", "الكتابة بلا ممارسة"], answer: 0, explanation: "الممارسة المنتظمة والانغماس يدعمان الإبداع.", skill: "JRE" },
        { id: "l6-q6", question: "كلمة authentic تصف شيئًا…", options: ["مزيفًا", "أصيلًا وحقيقيًا مع أصله", "حديثًا ومغيرًا", "غاليًا فقط"], answer: 1, explanation: "authentic = أصيل وحقيقي.", skill: "Vocabulary" },
        { id: "l6-b1", question: "Ali has become completely absorbed in chess. This means Ali ............", options: ["is ignoring chess to focus on tennis", "is giving all his attention to chess", "is forced to play chess", "rarely plays chess"], answer: 1, explanation: "absorbed تعني منغمس يعطي كل انتباهه.", skill: "Vocabulary", source: "كتاب التقييمات، ص 18 — الدرس 2، أداء صفي" },
        { id: "l6-b2", question: "A practice session held before a public performance is called a ............", options: ["rehearsal", "boundary", "pedal stroke", "comparison"], answer: 0, explanation: "جلسة التدريب قبل العرض هي rehearsal.", skill: "Vocabulary", source: "كتاب التقييمات، ص 18 — الدرس 2، أداء صفي" },
        { id: "l6-b3", question: "The restaurant is known for its authentic Egyptian dishes, prepared from recipes that have been used by the same family for generations. Which meaning best matches “authentic” as used here?", options: ["genuine and true to its original character or source", "modern and changed to suit current popular tastes", "unusual and difficult for most people to recognize", "valuable mainly because it is expensive or difficult to find"], answer: 0, explanation: "authentic = أصيل وحقيقي مع أصله.", skill: "Reading", source: "كتاب التقييمات، ص 18 — الدرس 2، أداء صفي" },
        { id: "l6-b4", question: "The ability to adjust ideas and try different solutions is called ............", options: ["cognitive flexibility", "social comparison", "withdrawal", "screen dependence"], answer: 0, explanation: "تعديل الأفكار وتجربة حلول مختلفة هي cognitive flexibility.", skill: "Vocabulary", source: "كتاب التقييمات، ص 19 — الدرس 2، أداء صفي" },
        { id: "l6-b5", question: "Choose the grammatically correct sentence.", options: ["Students enjoy to create art in their free time.", "Students enjoy creating art in their free time.", "Students enjoy create art in their free time.", "Students enjoying art in their free time."], answer: 1, explanation: "بعد enjoy يأتي الفعل + ing: enjoy creating.", skill: "Grammar", source: "كتاب التقييمات، ص 19 — الدرس 2، نحو: الجملة الصحيحة الوحيدة" },
        { id: "l6-b6", question: "Choose the grammatically correct sentence.", options: ["Nour decided joining the school orchestra.", "Nour decided to join the school orchestra.", "Nour decided join the school orchestra.", "Nour decided to joining the school orchestra."], answer: 1, explanation: "بعد decided يأتي to + المصدر: decided to join.", skill: "Grammar", source: "كتاب التقييمات، ص 19 — الدرس 2، نحو: الجملة الصحيحة الوحيدة" },
        { id: "l6-b7", question: "Choose the grammatically correct sentence.", options: ["Lina remembered bringing her violin to the rehearsal.", "Lina remembered to bring her violin to the rehearsal.", "Lina remembered bring her violin to the rehearsal.", "Lina remembered to bringing her violin to the rehearsal."], answer: 1, explanation: "remembered to bring = تذكرت أن تحضر (قبل الحدث).", skill: "Grammar", source: "كتاب التقييمات، ص 19 — الدرس 2، نحو: الجملة الصحيحة الوحيدة" },
      ],
      jre: "JRE — من التقييم الأسبوعي (كتاب التقييمات، ص 20–21، المجموعة B): حدد عادتين تدعمان تطور مايا الإبداعي واشرح كيف تساعد كل منهما، وأي عادة تساعدها أكثر على دخول حالة التدفق (flow)؟ بدليل من النص.",
      extraTask: "جرّب هواية إبداعية 30 دقيقة بلا مقاطعة، واكتب: هل دخلت حالة flow؟ ولماذا؟",
      checkIn: {
        question: "ما المقصود بـ flow؟",
        options: ["الانغماس الكامل في نشاط ذي معنى", "الملل من النشاط", "التوقف عن الهواية"],
        answer: 0,
        extra: "شرح زيادة: في حالة التدفق تنسى الوقت لأن النشاط ممتع ومناسب لمستواك.",
      },
    },
    {
      id: "lesson-7",
      unitId: "unit-2",
      titleEn: "Sport and Physical Activity as Leisure",
      titleAr: "الرياضة والنشاط البدني كوقت فراغ",
      videoMinutes: "5–10 دقائق",
      keywords: ["access", "enjoyment", "inactive", "life skills", "psychological benefits", "participation"],
      reading:
        "في نهاية اليوم قد تلعب العائلة الورق أو تُعد العشاء معًا أو تتمشى مشيًا قصيرًا؛ هذه الأنشطة استراحة من الروتين قليل الحركة (sedentary) ولها فوائد نفسية (psychological benefits)، وتطوّر مهارات حياتية (life skills) مثل التخطيط والتعاون — لكن الحق في دخول أماكن آمنة للمشي وأنشطة ميسورة غير متساوٍ بين المناطق.",
      summary:
        "الفكرة الرئيسية: الرياضة من أنفع أنشطة وقت الفراغ للشباب — صحة جسدية ونفسية وعادات تدوم، لكن الوصول (access) إليها ليس متساويًا، والمتعة (enjoyment) هي أهم سبب للاستمرار.",
      explanationImages: [
        { title: "access — الوصول / الحق في الاستخدام", body: "الفرصة أو الحق في استخدام منشأة أو نشاط." },
        { title: "enjoyment — المتعة", body: "أهم سبب لقضاء وقت الفراغ معًا — والمتعة تدفع للاستمرار." },
        { title: "inactive — قليل الحركة", body: "يقضي معظم اليوم جالسًا ويمارس القليل من الرياضة." },
        { title: "life skills — مهارات حياتية", body: "التخطيط والتعاون وحل المشكلات الصغيرة." },
        { title: "psychological benefits — فوائد نفسية", body: "فوائد للصحة النفسية بعد يوم مرهق." },
      ],
      practice: [
        { id: "l7-q1", question: "ما المقصود بـ access في سياق الرياضة؟", options: ["الملكية", "الفرصة أو الحق في استخدام شيء", "القدرة على الإصلاح", "المسؤولية عن شيء"], answer: 1, explanation: "access = فرصة أو حق استخدام المنشأة.", skill: "Vocabulary" },
        { id: "l7-q2", question: "أي مما يلي عائق وصول (access barrier) للرياضة؟", options: ["تفضيل السباحة على كرة السلة", "عدم القدرة على دفع رسوم النادي وغياب مواصلات آمنة", "تشجيع العائلة على الحركة", "تفضيل التمرين في وقت آخر"], answer: 1, explanation: "التكلفة والمواصلات عائق وصول حقيقي.", skill: "Reading" },
        { id: "l7-q3", question: "لماذا المتعة (enjoyment) مهمة للاستمرار في الرياضة؟", options: ["لأنها تجعل النشاط مملًا", "لأن من يستمتع يستمر طويلًا", "لأنها تمنع الحركة", "لأنها تكلف أكثر"], answer: 1, explanation: "المتعة أهم سبب للاستمرار في النشاط.", skill: "Reading" },
        { id: "l7-q4", question: "Word Formation: ما الصفة من significance؟", options: ["significantly", "significant", "signify", "signification"], answer: 1, explanation: "significant صفة؛ significantly ظرف.", skill: "Grammar" },
        { id: "l7-q5", question: "Word Formation: ما الاسم من participate؟", options: ["participating", "participation", "participative", "participantive"], answer: 1, explanation: "participation هو الاسم من participate.", skill: "Grammar" },
        { id: "l7-q6", question: "طالب يريد ناديًا رياضيًا لكنه غالٍ وبعيد، فبدأ يستخدم طريق مشي آمن قرب المدرسة — ما رأيك؟", options: ["البديل يدعم المشاركة طويلة المدى", "لا فائدة من المشي أبدًا", "يجب التوقف عن الحركة", "الرياضة للأغنياء فقط"], answer: 0, explanation: "البديل الآمن القريب يدعم الاستمرار.", skill: "JRE" },
        { id: "l7-b1", question: "A teenager who spends most of the day sitting and does very little exercise is described as ............", options: ["inactive", "flexible", "fulfilling", "competitive"], answer: 0, explanation: "قليل الحركة هو inactive.", skill: "Vocabulary", source: "كتاب التقييمات، ص 23 — الدرس 3، أداء منزلي" },
        { id: "l7-b2", question: "“Many people now have access to computers and the internet.” What does “access” mean in this context?", options: ["the opportunity or right to use something", "the responsibility for taking care of something", "the ability to repair or improve something", "the ownership or possession of something"], answer: 0, explanation: "access = فرصة أو حق الاستخدام.", skill: "Reading", source: "كتاب التقييمات، ص 23 — الدرس 3، أداء منزلي" },
        { id: "l7-b3", question: "Which situation is an access barrier to sport?", options: ["A student prefers swimming to basketball.", "A student prefers exercising at a different time.", "A student cannot afford the club fee and has no safe transport to the sports centre.", "A family encourages regular movement."], answer: 2, explanation: "التكلفة وغياب المواصلات الآمنة عائق وصول.", skill: "Reading", source: "كتاب التقييمات، ص 23 — الدرس 3، أداء منزلي" },
        { id: "l7-b4", question: "Regular exercise has a ..................... (significance) effect on teenagers’ mental health.", options: ["significance", "significantly", "significant", "signify"], answer: 2, explanation: "الصفة significant تصف effect.", skill: "Grammar", source: "كتاب التقييمات، ص 23 — الدرس 3، أداء منزلي (Word Formation)" },
        { id: "l7-b5", question: "Schools should encourage every student to ..................... (participation) in physical activity.", options: ["participation", "participate", "participating", "participated"], answer: 1, explanation: "بعد to يأتي المصدر: to participate.", skill: "Grammar", source: "كتاب التقييمات، ص 23 — الدرس 3، أداء منزلي (Word Formation)" },
        { id: "l7-b6", question: "The final match was highly ..................... (compete) until the final whistle.", options: ["compete", "competition", "competitive", "competitively"], answer: 2, explanation: "الصفة competitive بعد highly.", skill: "Grammar", source: "كتاب التقييمات، ص 23 — الدرس 3، أداء منزلي (Word Formation)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 25، المجموعة A): Is enjoyment more important than competition for keeping teenagers physically active? Give judgment, reasoning, and one example.",
      extraTask: "اختر نشاطًا بدنيًا تستمتع به، واكتب لماذا تستمر فيه أكثر من نشاط لا تستمتع به.",
      checkIn: {
        question: "ما المقصود بـ access barrier؟",
        options: ["عائق يمنع الوصول لنشاط أو منشأة", "نوع من الرياضة", "مهارة حياتية"],
        answer: 0,
        extra: "شرح زيادة: التكلفة والبعد وغياب المواصلات الآمنة عوائق وصول حقيقية.",
      },
    },
    {
      id: "lesson-8",
      unitId: "unit-2",
      titleEn: "Not Exactly a Relaxing Day",
      titleAr: "يوم ليس مريحًا تمامًا — يوميات رحلة دراجة",
      videoMinutes: "5–10 دقائق",
      keywords: ["wore on", "shimmered", "pedal stroke", "diary entry", "achievement"],
      reading:
        "يوميات رحلة دراجة طويلة: مريم ركبت دراجتها السبت الماضي على النيل، وكلما مرّ الصباح (wore on) اشتدت الحرارة وشعرت بالإرهاق، وكادت تتوقف لكن صديقتها شجعتها، وبعد أن أنهت الرحلة شعرت بإحساس قوي بالإنجاز.",
      summary:
        "الفكرة الرئيسية: يوميات (diary entry) عن تجربة صعبة في وقت الفراغ تحتاج تأملًا شخصيًا (personal reflection) فيما تعلمه الكاتب — والتجربة الصعبة قد تكون ذات معنى.",
      explanationImages: [
        { title: "wore on — مرّ تدريجيًا", body: "في عبارة as the morning wore on: مرّ الصباح ببطء." },
        { title: "shimmered — لمع وتموّج", body: "ضوء يلمع ويخفت مع الحركة، مثل خيوط فضية في ستارة تتمايل." },
        { title: "pedal stroke — دفعة دواسة واحدة", body: "دفعة واحدة لدواسة الدراجة." },
        { title: "diary entry — مدخل يوميات", body: "كتابة شخصية عن تجربة، فيها تأمل فيما تعلمه الكاتب." },
        { title: "achievement — إنجاز", body: "إحساس قوي بالإنجاز بعد إنهاء رحلة صعبة." },
      ],
      practice: [
        { id: "l8-q1", question: "ما المقصود بـ wore on في as the morning wore on؟", options: ["انتهى فجأة", "مرّ تدريجيًا", "أصبح ممتعًا أكثر", "أضاء فجأة"], answer: 1, explanation: "wore on = مرّ تدريجيًا.", skill: "Vocabulary" },
        { id: "l8-q2", question: "ما أهم عنصر في diary entry عن تجربة صعبة؟", options: ["قائمة مصادر ومراجع", "تأمل شخصي فيما تعلمه الكاتب", "تعليمات بصيغة المبني للمجهول", "حقائق فقط بلا مشاعر"], answer: 1, explanation: "اليوميات تحتاج تأملًا شخصيًا.", skill: "Reading" },
        { id: "l8-q3", question: "pedal stroke تعني…", options: ["رحلة كاملة بالدراجة", "دفعة واحدة لدواسة الدراجة", "دوران سريع للمقود", "استخدام الفرامل"], answer: 1, explanation: "دفعة واحدة للدواسة.", skill: "Vocabulary" },
        { id: "l8-q4", question: "لماذا شعرت مريم بإنجاز بعد الرحلة؟", options: ["لأن الرحلة كانت سهلة", "لأنها أكملت رحلة صعبة رغم الإرهاق", "لأنها توقفت مبكرًا", "لأنها لم تركب الدراجة"], answer: 1, explanation: "إنهاء تحدٍّ صعب يعطي إحساسًا بالإنجاز.", skill: "Reading" },
        { id: "l8-q5", question: "أي مما يلي يجعل تجربة صعبة ذات معنى؟", options: ["تجاهل ما حدث", "التأمل فيما تعلمته منها", "إخفاؤها عن الجميع", "تكرار الخطأ نفسه"], answer: 1, explanation: "التأمل يحوّل الصعوبة إلى تعلم.", skill: "JRE" },
        { id: "l8-q6", question: "أكمل بالصيغة الصحيحة: By the time she (reach) the river, the sun (rise).", options: ["reached / had risen", "reach / rise", "reaching / rising", "reached / rises"], answer: 0, explanation: "الماضي التام للحدث الأسبق: had risen.", skill: "Grammar" },
        { id: "l8-b1", question: "In the phrase “as the morning wore on”, the words “wore on” mean ............", options: ["became more enjoyable", "passed gradually", "ended suddenly", "shone brightly"], answer: 1, explanation: "wore on = مرّ تدريجيًا.", skill: "Vocabulary", source: "كتاب التقييمات، ص 23 — الدرس 4، أداء صفي" },
        { id: "l8-b2", question: "At sunset, the river shimmered as the breeze moved across the water. Which situation best illustrates the same effect?", options: ["A glass bowl stayed completely clear under the kitchen light.", "Silver threads in a curtain seemed to brighten and fade as the fabric moved in the breeze.", "A torch sent one steady beam across the wall throughout the night.", "A painted plate looked exactly the same when it was turned towards the window."], answer: 1, explanation: "اللمعان المتموج مع الحركة يطابق shimmered.", skill: "Reading", source: "كتاب التقييمات، ص 23–24 — الدرس 4، أداء صفي" },
        { id: "l8-b3", question: "“With each pedal stroke, Hady pushed the bicycle farther up the steep road.” What does “pedal stroke” mean in this context?", options: ["a sudden turn of the bicycle handlebars", "a quick use of the bicycle brake", "a complete journey made on a bicycle", "a single push of a bicycle pedal"], answer: 3, explanation: "pedal stroke = دفعة واحدة للدواسة.", skill: "Vocabulary", source: "كتاب التقييمات، ص 24 — الدرس 4، أداء صفي" },
        { id: "l8-b4", question: "Which feature is most appropriate in a diary entry about a difficult leisure experience?", options: ["A personal reflection on what the writer learned", "A list of sources and references", "Instructions written in the passive voice", "Only factual information with no feelings"], answer: 0, explanation: "اليوميات تحتاج تأملًا شخصيًا.", skill: "Reading", source: "كتاب التقييمات، ص 24 — الدرس 4، أداء صفي" },
        { id: "l8-b5", question: "While she (cycle) beside the Nile, the heat grew stronger. Choose the correct form.", options: ["cycles", "cycled", "was cycling", "has cycled"], answer: 2, explanation: "حدث مستمر في الماضي: was cycling.", skill: "Grammar", source: "كتاب التقييمات، ص 24 — الدرس 4، أداء صفي (إكمال النص)" },
        { id: "l8-b6", question: "After she (finish) the trip, she felt a powerful sense of achievement. Choose the correct form.", options: ["finishes", "finish", "had finished", "finishing"], answer: 2, explanation: "الحدث الأسبق في الماضي التام: had finished.", skill: "Grammar", source: "كتاب التقييمات، ص 24 — الدرس 4، أداء صفي (إكمال النص)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 26، المجموعة C): Can a difficult physical leisure experience still be meaningful? Give judgment, reasoning, and one relevant example.",
      extraTask: "اكتب مدخل يوميات قصير عن تجربة صعبة في وقت فراغك: ماذا حدث؟ وماذا تعلمت؟",
      checkIn: {
        question: "ما الذي يجعل diary entry جيدة؟",
        options: ["تأمل شخصي فيما تعلمه الكاتب", "قائمة مصادر فقط", "حقائق بلا مشاعر"],
        answer: 0,
        extra: "شرح زيادة: اليوميات الجيدة تروي ما حدث وتتأمل فيما تعلمته منه.",
      },
    },
  ],
};

// ================= الوحدة الثالثة — من كتاب التقييمات (PDF ص 36–49) =================
export const UNIT_3: Unit = {
  id: "unit-3",
  titleEn: "Echoes of the Past",
  titleAr: "أصداء الماضي",
  concept: "Concept 3: Echoes of the Past",
  lessons: [
    {
      id: "lesson-9",
      unitId: "unit-3",
      titleEn: "Sites of Memory",
      titleAr: "مواقع الذاكرة",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-9-sites-of-memory.webp",
      keywords: ["site of memory", "massive", "encoded", "accumulation", "inscription", "devotion", "representation"],
      reading:
        "معبد الكرنك تغيّر خلال عهود (reigns) فراعنة عدة؛ أعمدته الضخمة (massive) ونقوشه (inscriptions) تحفظ ذاكرة جماعية وهوية مشتركة — المكان التاريخي ليس حجارة فقط، بل ذاكرة شعب.",
      summary:
        "الفكرة الرئيسية: موقع الذاكرة (site of memory) مكان تاريخي يحفظ تجارب مشتركة وهوية جماعية — مثل معبد الكرنك بأعمدته الضخمة ونقوشه.",
      explanationImages: [
        { title: "site of memory — موقع ذاكرة", body: "مكان تاريخي يحفظ تجارب مشتركة وهوية جماعية." },
        { title: "massive — ضخم (عكسه tiny)", body: "أعمدة ضخمة في قاعة الأعمدة بالكرنك." },
        { title: "encoded — رمّز / حوّل إلى صيغة خاصة", body: "الكمبيوتر يحوّل المعلومات إلى صيغة تُحفظ أو تُقرأ إلكترونيًا." },
        { title: "inscription — نقش", body: "كتابة محفورة على الحجر تحكي قصة عهد." },
        { title: "prepositional phrase of time — عبارة ظرفية للزمن", body: "مثل: during the reigns of several pharaohs (خلال عهود فراعنة عدة)." },
      ],
      practice: [
        { id: "l9-q1", question: "ما المقصود بـ site of memory؟", options: ["أرشيف رقمي", "مكان تاريخي يحفظ تجارب مشتركة وهوية جماعية", "ادعاء منتشر على الإنترنت", "تقرير إخباري"], answer: 1, explanation: "موقع الذاكرة يحفظ الهوية الجماعية.", skill: "Vocabulary" },
        { id: "l9-q2", question: "ما عكس كلمة massive؟", options: ["enormous", "tiny", "impressive", "ancient"], answer: 1, explanation: "massive ضخم، وعكسها tiny صغير جدًا.", skill: "Vocabulary" },
        { id: "l9-q3", question: "لماذا يهم موقع تاريخي مثل الكرنك حتى اليوم؟", options: ["لأنه يحفظ ذاكرة وهوية المصريين", "لأنه مكان للتسوق", "لأنه بلا نقوش", "لأنه حديث البناء"], answer: 0, explanation: "المواقع تحفظ الذاكرة الجماعية.", skill: "Reading" },
        { id: "l9-q4", question: "Word Formation: ما الاسم من accumulate؟", options: ["accumulating", "accumulation", "accumulated", "accumulative"], answer: 1, explanation: "accumulation هو الاسم.", skill: "Grammar" },
        { id: "l9-q5", question: "Word Formation: ما الاسم من represent؟", options: ["representing", "representation", "representative", "represented"], answer: 1, explanation: "representation هو الاسم (التمثيل/التجسيد).", skill: "Grammar" },
        { id: "l9-q6", question: "أي عبارة زمنية صحيحة؟", options: ["at the reigns of several pharaohs", "on the reigns of several pharaohs", "during the reigns of several pharaohs", "along the reigns of several pharaohs"], answer: 2, explanation: "during the reigns هي الصيغة الصحيحة.", skill: "Grammar" },
        { id: "l9-b1", question: "A historical place that preserves shared experiences and collective identity can be described as a ............", options: ["digital archive", "site of memory", "viral claim", "news report"], answer: 1, explanation: "المكان الذي يحفظ الهوية الجماعية هو site of memory.", skill: "Vocabulary", source: "كتاب التقييمات، ص 36 — الدرس 1، أداء صفي" },
        { id: "l9-b2", question: "The columns in the Hypostyle Hall are massive. What is the antonym of “massive”?", options: ["enormous", "tiny", "impressive", "ancient"], answer: 1, explanation: "عكس massive هو tiny.", skill: "Vocabulary", source: "كتاب التقييمات، ص 36 — الدرس 1، أداء صفي" },
        { id: "l9-b3", question: "The scientist encoded the research data before sending it to the team. Which situation best reflects the meaning of “encoded”?", options: ["A student copies notes from the board into a notebook.", "A computer changes information into a special form that can be stored or read electronically.", "A teacher arranges books on a shelf by subject.", "A photographer prints several pictures for an exhibition."], answer: 1, explanation: "encoded = حوّل المعلومات إلى صيغة خاصة.", skill: "Reading", source: "كتاب التقييمات، ص 36 — الدرس 1، أداء صفي" },
        { id: "l9-b4", question: "Which sentence uses a prepositional phrase of time correctly?", options: ["Karnak Temple changed at the reigns of several pharaohs.", "Karnak Temple changed on the reigns of several pharaohs.", "Karnak Temple changed during the reigns of several pharaohs.", "Karnak Temple changed along the reigns of several pharaohs."], answer: 2, explanation: "during the reigns هي الصيغة الصحيحة.", skill: "Grammar", source: "كتاب التقييمات، ص 36 — الدرس 1، أداء صفي" },
        { id: "l9-b5", question: "Over the years, the continuous .............. (accumulate) of sand completely covered the ancient ruins.", options: ["accumulate", "accumulation", "accumulating", "accumulated"], answer: 1, explanation: "بعد the continuous يأتي الاسم: accumulation.", skill: "Grammar", source: "كتاب التقييمات، ص 36 — الدرس 1، أداء صفي (Word Formation)" },
        { id: "l9-b6", question: "The large stone statues are a powerful .............. (represent) of the wealth and strength of the ancient kingdom.", options: ["represent", "representing", "representation", "representative"], answer: 2, explanation: "الاسم representation بعد a powerful.", skill: "Grammar", source: "كتاب التقييمات، ص 36 — الدرس 1، أداء صفي (Word Formation)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 40، المجموعة C): Should historical sites be treated mainly as tourist attractions or as sites of memory? Give judgment, reasoning, and one example.",
      extraTask: "اختر موقعًا تاريخيًا مصريًا واكتب فقرة تحليلية 150–180 كلمة: أين هو؟ وما أهميته؟ ولماذا يهم اليوم؟ مع ثلاث عبارات ظرفية للمكان والزمن.",
      checkIn: {
        question: "ما المقصود بـ site of memory؟",
        options: ["مكان يحفظ ذاكرة وهوية جماعية", "أرشيف رقمي", "تقرير إخباري"],
        answer: 0,
        extra: "شرح زيادة: الكرنك ليس حجارة فقط — نقوشه وأعمدته تحكي قصة شعب.",
      },
    },
    {
      id: "lesson-10",
      unitId: "unit-3",
      titleEn: "The Museum as a Storyteller",
      titleAr: "المتحف كراوٍ للتاريخ",
      videoMinutes: "5–10 دقائق",
      keywords: ["curator", "chronological", "multilingual", "artifact", "dynasty", "conservation", "accessible"],
      reading:
        "كل عام يصل آلاف الزوار إلى المتحف لاستكشاف مجموعته الرائعة من الآثار والكنوز؛ أمين المجموعة (curator) يقرر بعناية ما يعرض وكيف يرتبه، والعروض المرتبة زمنيًا (chronological) تساعد الزوار على تتبع صعود وسقوط الأسر الحاكمة (dynasties)، والشروح بلغات عدة (multilingual) تجعل التجربة ميسّرة للجميع.",
      summary:
        "الفكرة الرئيسية: المتحف يروي التاريخ — أمين المجموعة (curator) يختار ويرتب، والعرض الزمني (chronological) والحفاظ (conservation) والشروح متعددة اللغات (multilingual) تجعل القصة واضحة للجميع.",
      explanationImages: [
        { title: "curator — أمين المجموعة", body: "يختار وينظم ويشرح معروضات المتحف." },
        { title: "chronological — مرتب زمنيًا", body: "معروضات مرتبة حسب ترتيب حدوث الأحداث." },
        { title: "multilingual — متعدد اللغات", body: "متاح بعدة لغات مختلفة." },
        { title: "artifact — قطعة أثرية", body: "شيء قديم محفوظ في المتحف." },
        { title: "conservation — الحفاظ", body: "حماية القطع للأجيال القادمة." },
        { title: "concession connectors — روابط التنازل", body: "Despite / Although / However / But — لإظهار وجهة نظر مخالفة ثم الرد عليها." },
      ],
      practice: [
        { id: "l10-q1", question: "ما دور الـ curator في المتحف؟", options: ["زائر عادي", "يختار وينظم ويشرح المعروضات", "صحفي", "حارس البوابة"], answer: 1, explanation: "الأمين يختار وينظم ويشرح.", skill: "Vocabulary" },
        { id: "l10-q2", question: "معروضات مرتبة حسب ترتيب الأحداث تسمى…", options: ["selective", "chronological", "remarkable", "accessible"], answer: 1, explanation: "chronological = مرتب زمنيًا.", skill: "Vocabulary" },
        { id: "l10-q3", question: "شروح بعدة لغات تعني أن المتحف…", options: ["multilingual", "colossal", "interactive", "breathtaking"], answer: 0, explanation: "multilingual = متعدد اللغات.", skill: "Vocabulary" },
        { id: "l10-q4", question: "أي عبارة تقدم وجهة نظر مخالفة في فقرة نقاشية؟", options: ["In my opinion,", "On the other hand,", "In conclusion,", "For example,"], answer: 1, explanation: "On the other hand تقدم الرأي المقابل.", skill: "Reading" },
        { id: "l10-q5", question: "لماذا العرض الزمني يساعد الزائر؟", options: ["لأنه يخفي التواريخ", "لأنه يساعد على تتبع القصة بالترتيب", "لأنه يزيل الشروح", "لأنه يصعّب الفهم"], answer: 1, explanation: "الترتيب الزمني يوضح تسلسل الأحداث.", skill: "Reading" },
        { id: "l10-q6", question: "أكمل برابط تنازل مناسب: ______ the Grand Egyptian Museum is modern, it presents thousands of years of Egyptian history.", options: ["Despite", "Because", "So", "And"], answer: 0, explanation: "Despite + اسم/جملة اسمية: رغم حداثته يعرض التاريخ.", skill: "Grammar" },
        { id: "l10-b1", question: "A person who selects, organizes, and explains objects in a museum is a ............", options: ["representative", "curator", "journalist", "visitor"], answer: 1, explanation: "أمين المجموعة هو curator.", skill: "Vocabulary", source: "كتاب التقييمات، ص 37 — الدرس 2، أداء صفي" },
        { id: "l10-b2", question: "Objects arranged according to the order in which events happened are displayed in ............ order.", options: ["selective", "chronological", "remarkable", "accessible"], answer: 1, explanation: "الترتيب الزمني هو chronological.", skill: "Vocabulary", source: "كتاب التقييمات، ص 37 — الدرس 2، أداء صفي" },
        { id: "l10-b3", question: "Which word describes something that is available in several different languages?", options: ["multilingual", "colossal", "interactive", "breathtaking"], answer: 0, explanation: "متعدد اللغات هو multilingual.", skill: "Vocabulary", source: "كتاب التقييمات، ص 37 — الدرس 2، أداء صفي" },
        { id: "l10-b4", question: "Which expression is most suitable for introducing an opposite perspective in a discursive paragraph?", options: ["In my opinion,", "On the other hand,", "In conclusion,", "For example,"], answer: 1, explanation: "On the other hand تقدم الرأي المقابل.", skill: "Reading", source: "كتاب التقييمات، ص 37 — الدرس 2، أداء صفي" },
        { id: "l10-b5", question: "Complete with a concession connector: ______ its enormous size, visitors can follow a clear journey through the displays.", options: ["Despite", "Although", "But", "However"], answer: 0, explanation: "Despite يتبعها اسم: Despite its enormous size.", skill: "Grammar", source: "كتاب التقييمات، ص 37 — الدرس 2، أداء صفي (روابط التنازل)" },
        { id: "l10-b6", question: "Complete with a concession connector: ______ some visitors may prefer smaller museums, the GEM presents a remarkable selection of artifacts.", options: ["Despite", "Although", "But", "However"], answer: 1, explanation: "Although يتبعها جملة كاملة.", skill: "Grammar", source: "كتاب التقييمات، ص 37 — الدرس 2، أداء صفي (روابط التنازل)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 39، المجموعة B): Is chronological display the best way for a museum to tell a historical story? Give judgment, reasoning, and evidence/example.",
      extraTask: "صف متحفًا زرته أو تتمنى زيارته: ما الذي يعرضه؟ وكيف يرتب معروضاته؟",
      checkIn: {
        question: "ما دور الـ curator؟",
        options: ["يختار وينظم ويشرح المعروضات", "يزور المتحف فقط", "يكتب التقارير الإخبارية"],
        answer: 0,
        extra: "شرح زيادة: الأمين هو من يقرر ما يُعرض وكيف يُرتب ليروي القصة.",
      },
    },
    {
      id: "lesson-11",
      unitId: "unit-3",
      titleEn: "The Viral Past",
      titleAr: "الماضي المنتشر — التاريخ على السوشيال ميديا",
      videoMinutes: "5–10 دقائق",
      keywords: ["claim", "significant", "trivial", "verify", "prioritize", "literacy", "media literacy"],
      reading:
        "التصريحات التاريخية تنتشر بسرعة على الإنترنت لأن المنصات تعطي أهمية للمحتوى الجذاب، والمحتوى العاطفي يجذب انتباهًا أكثر من المعلومات الدقيقة؛ الوعي الإعلامي (media literacy) يساعد المستخدم على التساؤل عن المصادر وتأكيد التفاصيل ومقارنة وجهات النظر المختلفة.",
      summary:
        "الفكرة الرئيسية: المنشورات المنتشرة (viral) قد تحمل ادعاءات (claims) بلا دليل — تحقق (verify) من المصدر والتاريخ قبل المشاركة، فالشعبية لا تعني الصحة.",
      explanationImages: [
        { title: "claim — ادعاء", body: "تصريح بأن شيئًا ما صحيح، حتى بلا دليل." },
        { title: "significant — مهم وملحوظ", body: "كبير أو مهم بما يكفي ليُلاحظ." },
        { title: "trivial — تافه وغير مهم", body: "غير جدي أو غير مؤثر." },
        { title: "verify — يتحقق", body: "يتأكد من المصدر والتاريخ قبل المشاركة." },
        { title: "media literacy — الوعي الإعلامي", body: "القدرة على التساؤل عن المصادر ومقارنة وجهات النظر." },
      ],
      practice: [
        { id: "l11-q1", question: "ما المقصود بـ claim في منشور تاريخي؟", options: ["حقيقة علمية موثقة", "تصريح بأن شيئًا صحيح حتى بلا دليل", "طلب وظيفة رسمي", "تقرير مخبري"], answer: 1, explanation: "الادعاء تصريح بلا دليل.", skill: "Vocabulary" },
        { id: "l11-q2", question: "لماذا تنتشر القصص التاريخية الكاذبة بسرعة؟", options: ["لأنها دقيقة دائمًا", "لأن المحتوى العاطفي يجذب الانتباه أكثر", "لأن الباحثين ينشرونها", "لأنها طويلة"], answer: 1, explanation: "المحتوى العاطفي ينتشر أسرع من الدقيق.", skill: "Reading" },
        { id: "l11-q3", question: "ما أول خطوة قبل مشاركة منشور تاريخي؟", options: ["المشاركة فورًا", "التحقق من المصدر والتاريخ", "إضافة صور درامية", "كتابة تعليق غاضب"], answer: 1, explanation: "verify أولًا: المصدر والتاريخ.", skill: "Reading" },
        { id: "l11-q4", question: "كلمة trivial تعني…", options: ["مهم جدًا", "غير جدي أو غير مهم", "سري", "مؤثر"], answer: 1, explanation: "trivial = تافه وغير مهم.", skill: "Vocabulary" },
        { id: "l11-q5", question: "Word Formation: ما الاسم من literate؟", options: ["literate", "literacy", "literately", "literature"], answer: 1, explanation: "literacy هو الاسم (محو الأممية/الوعي).", skill: "Grammar" },
        { id: "l11-q6", question: "منشور بلا مصدر يطلب المشاركة فورًا — ما رأيك فيه؟", options: ["موثوق لأنه منتشر", "مشكوك فيه: بلا مصدر ويستعجل المشاركة", "أفضل من التقرير الرسمي", "دليل قاطع"], answer: 1, explanation: "غياب المصدر والاستعجال علامتا تحذير.", skill: "JRE" },
        { id: "l11-b1", question: "Rahma, don’t trust some viral posts; they may contain false claims even if they are widely liked and shared by thousands. Which meaning best matches “claims” as used here?", options: ["Statements that ask people to accept or support something", "statements that something is true, even without proof", "verified and scientifically proven research facts", "formal job applications submitted to a company"], answer: 1, explanation: "claim = تصريح بأن شيئًا صحيح حتى بلا دليل.", skill: "Reading", source: "كتاب التقييمات، ص 41 — الدرس 3، أداء صفي" },
        { id: "l11-b2", question: "The new exhibition was a significant addition to the museum. What does “significant” mean in this context?", options: ["small and unimportant", "secret and hidden from view", "great or important enough to be noticed", "temporary and lasting for only a moment"], answer: 2, explanation: "significant = مهم وملحوظ.", skill: "Vocabulary", source: "كتاب التقييمات، ص 41 — الدرس 3، أداء صفي" },
        { id: "l11-b3", question: "The word “trivial” in this context “The dispute was a trivial matter that didn’t affect our friendship.” means ............", options: ["the dispute was crucial", "the dispute was serious", "the dispute was not serious or significant", "the dispute was influential"], answer: 2, explanation: "trivial = غير جدي أو غير مهم.", skill: "Vocabulary", source: "كتاب التقييمات، ص 41 — الدرس 3، أداء صفي" },
        { id: "l11-b4", question: "“The post made a claim that the match will be replayed. Fans waited for an official announcement but in vain.” Based on the sentence above, what does “claim” mean?", options: ["A statement that something is true.", "A request for someone to take action.", "A warning about a possible problem.", "A detailed account of an event."], answer: 0, explanation: "claim = تصريح بأن شيئًا صحيح.", skill: "Reading", source: "كتاب التقييمات، ص 41 — الدرس 3، أداء صفي" },
        { id: "l11-b5", question: "Before sharing historical content, students should __________ (verificate) the source and date.", options: ["verificate", "verify", "verification", "verified"], answer: 1, explanation: "بعد should يأتي المصدر: verify.", skill: "Grammar", source: "كتاب التقييمات، ص 42 — الدرس 3، أداء منزلي (Word Formation)" },
        { id: "l11-b6", question: "Strong __________ (literate) helps users recognize emotional or misleading posts.", options: ["literate", "literacy", "literately", "literature"], answer: 1, explanation: "الاسم literacy بعد Strong.", skill: "Grammar", source: "كتاب التقييمات، ص 42 — الدرس 3، أداء منزلي (Word Formation)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 45، المجموعة C): Does popularity make a historical claim trustworthy? Give judgment, reasoning, and one relevant example.",
      extraTask: "ابحث عن منشور تاريخي منتشر وحدد: هل فيه مصدر؟ وهل فيه علامات تحذير؟",
      checkIn: {
        question: "ما المقصود بـ claim؟",
        options: ["تصريح بأن شيئًا صحيح حتى بلا دليل", "حقيقة موثقة", "طلب وظيفة"],
        answer: 0,
        extra: "شرح زيادة: الادعاء يحتاج دليلًا — الشعبية وحدها لا تثبت صحته.",
      },
    },
    {
      id: "lesson-12",
      unitId: "unit-3",
      titleEn: "Social Media and Historical Events",
      titleAr: "السوشيال ميديا والأحداث التاريخية",
      videoMinutes: "5–10 دقائق",
      keywords: ["fragile", "documentation", "excavation", "submerged", "selective framing", "citizen journalism", "digital archive", "hashtag"],
      reading:
        "طالب شهد اكتشافًا أثريًا ونشر فيديو أثناء حدوثه — توثيق فوري (real-time documentation) وصحافة مواطن (citizen journalism)؛ ثم حفظت الفصول الصور والتقارير الموثقة في أرشيف رقمي (digital archive)، وحذّر المعلم من أن عرض الصور الدرامية فقط يخلق تأطيرًا انتقائيًا (selective framing).",
      summary:
        "الفكرة الرئيسية: السوشيال ميديا تنشر الاكتشافات للعالم لحظيًا، لكن السرعة بلا تحقق تنشر معلومات مضللة — التوثيق (documentation) والأرشيف الرقمي (digital archive) يحفظان الحقيقة.",
      explanationImages: [
        { title: "fragile — هش وسهل الكسر", body: "زجاجة قديمة يحملها الموظفون بحذر." },
        { title: "documentation — توثيق", body: "صور وخرائط وملاحظات توثق الاكتشافات." },
        { title: "excavation — تنقيب", body: "حفر يبدأ بعد العثور على أحجار مدفونة قرب المعبد." },
        { title: "submerged — مغمور تحت الماء", body: "مغطى أو مخفي تحت الماء." },
        { title: "selective framing — تأطير انتقائي", body: "عرض تفاصيل مختارة فقط لتشكيل الفهم." },
        { title: "citizen journalism — صحافة المواطن", body: "تقرير من شاهد عادي غير صحفي محترف." },
      ],
      practice: [
        { id: "l12-q1", question: "ما المقصود بـ selective framing؟", options: ["عرض كل التفاصيل", "عرض تفاصيل مختارة فقط لتشكيل الفهم", "حفظ التقارير", "التنقيب عن الآثار"], answer: 1, explanation: "التأطير الانتقائي يختار ما يُعرض ليوجّه الفهم.", skill: "Vocabulary" },
        { id: "l12-q2", question: "فيديو ينشره شاهد عادي أثناء حدث يسمى…", options: ["citizen journalism", "digital archive", "excavation", "conservation"], answer: 0, explanation: "صحافة المواطن: تقرير من شاهد عادي.", skill: "Vocabulary" },
        { id: "l12-q3", question: "ما فائدة الـ digital archive؟", options: ["حفظ التقارير الموثقة للاستخدام المستقبلي", "نشر الشائعات", "حذف المصادر", "تسريع الانتشار فقط"], answer: 0, explanation: "الأرشيف الرقمي يحفظ المواد الموثقة.", skill: "Reading" },
        { id: "l12-q4", question: "كلمة submerged تعني…", options: ["مغطى أو مخفي تحت الماء", "متوقف على أرض مرتفعة", "مغسول ولامع", "مسحوب بعيدًا"], answer: 0, explanation: "submerged = مغمور تحت الماء.", skill: "Vocabulary" },
        { id: "l12-q5", question: "منشور فيروسي بلا مصدر عن اكتشاف أثري — ما الخطر؟", options: ["لا خطر إطلاقًا", "ينشر معلومة غير موثقة قد تشوّه فهم التاريخ", "يساعد الباحثين دائمًا", "يوثق الاكتشاف"], answer: 1, explanation: "بلا مصدر = معلومة غير موثقة.", skill: "JRE" },
        { id: "l12-q6", question: "أي مما يلي يدل على وعي إعلامي جيد؟", options: ["مشاركة أي منشور عاطفي فورًا", "مقارنة المصادر والتواريخ ووجهات النظر", "تصديق الأكثر انتشارًا", "تجاهل المصادر"], answer: 1, explanation: "الوعي الإعلامي يقارن المصادر والتواريخ.", skill: "Reading" },
        { id: "l12-b1", question: "The old glass bottle was so ............ that staff carried it carefully.", options: ["remarkable", "fragile", "submerged", "accurate"], answer: 1, explanation: "زجاجة قديمة هشة: fragile.", skill: "Vocabulary", source: "كتاب التقييمات، ص 42 — الدرس 4، أداء صفي" },
        { id: "l12-b2", question: "Photographs, maps, and notes provide ............ of discoveries.", options: ["accuracy", "documentation", "excavation", "tradition"], answer: 1, explanation: "الصور والخرائط والملاحظات توثيق.", skill: "Vocabulary", source: "كتاب التقييمات، ص 42 — الدرس 4، أداء صفي" },
        { id: "l12-b3", question: "Workers started a/an ............ after buried stones were found near the temple.", options: ["documentation", "accuracy", "tradition", "excavation"], answer: 3, explanation: "بعد العثور على أحجار مدفونة يبدأ التنقيب.", skill: "Vocabulary", source: "كتاب التقييمات، ص 42 — الدرس 4، أداء صفي" },
        { id: "l12-b4", question: "“Heavy rainfall caused the local river to burst its banks, leaving several parked cars submerged up to their windows.” In the sentence above, “submerged” most nearly means:", options: ["covered or hidden under water", "parked safely on high ground", "washed and polished until shiny", "towed away by local authorities"], answer: 0, explanation: "submerged = مغطى تحت الماء.", skill: "Reading", source: "كتاب التقييمات، ص 43 — الدرس 4، أداء صفي" },
        { id: "l12-b5", question: "A student witnessed an archaeological discovery and posted a video while it was happening. This is an example of (1) ............", options: ["real-time documentation", "selective framing", "citizen journalism", "digital archive"], answer: 0, explanation: "النشر أثناء الحدث هو توثيق فوري.", skill: "Vocabulary", source: "كتاب التقييمات، ص 43 — الدرس 4، أداء صفي" },
        { id: "l12-b6", question: "Because the student was not a trained reporter, the post also illustrates (2) ............", options: ["real-time documentation", "selective framing", "citizen journalism", "digital archive"], answer: 2, explanation: "شاهد عادي غير صحفي = صحافة مواطن.", skill: "Vocabulary", source: "كتاب التقييمات، ص 43 — الدرس 4، أداء صفي" },
      ],
      jre: "JRE (كتاب التقييمات، ص 44، المجموعة A): Can social media help preserve history while also spreading misinformation? Give judgment, reasoning, and one example.",
      extraTask: "مقال نقاشي 150–180 كلمة: كيف تنقل السوشيال ميديا الاكتشافات المصرية إلى العالم؟ اذكر الفوائد والمخاطر.",
      checkIn: {
        question: "ما المقصود بـ digital archive؟",
        options: ["أرشيف رقمي للمواد الموثقة", "منشور منتشر", "تأطير انتقائي"],
        answer: 0,
        extra: "شرح زيادة: الأرشيف يحفظ الصور والتقارير الموثقة للرجوع إليها لاحقًا.",
      },
    },
  ],
};

// ================= الوحدة الرابعة — من كتاب التقييمات (PDF ص 50–64) =================
export const UNIT_4: Unit = {
  id: "unit-4",
  titleEn: "The Power of Choice",
  titleAr: "قوة الاختيار",
  concept: "Concept 4: The Power of Choice",
  lessons: [
    {
      id: "lesson-13",
      unitId: "unit-4",
      titleEn: "Food Waste",
      titleAr: "هدر الطعام",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-13-food-waste.webp",
      keywords: ["leftover food", "significantly", "fronting", "generosity", "recommendation", "reduce", "confusion"],
      reading:
        "كثير من الأسر المصرية تريد تقليل هدر الطعام، لكن هناك ارتباك (confusion) حول تواريخ العبوات؛ بعض الناس يرمون الطعام المتبقي (leftover) رغم أنه آمن، والمدارس تساعد باقتراحات (recommendations) عن التسوق والتخزين، وبكرم (generosity) تشارك المطاعم وجباتها الزائدة مع بنوك الطعام.",
      summary:
        "الفكرة الرئيسية: هدر الطعام مشكلة أسبابها سوء التخزين وسوء فهم التواريخ — والحل عادات أفضل: تسوق واعٍ وتخزين صحيح ومشاركة الفائض.",
      explanationImages: [
        { title: "leftover food — طعام متبقٍ", body: "طعام يبقى بعد الوجبة وما زال صالحًا للأكل." },
        { title: "significantly — بشكل ملحوظ", body: "بطريقة مهمة أو ملحوظة." },
        { title: "fronting — تقديم السبب أولًا", body: "مثل: As a result of poor storage, bread goes bad quickly — تقديم السبب للتأكيد." },
        { title: "generosity — الكرم", body: "الاستعداد للعطاء بسخاء للآخرين." },
        { title: "recommendation — اقتراح / توصية", body: "نصيحة عملية عما يجب فعله." },
      ],
      practice: [
        { id: "l13-q1", question: "ما المقصود بـ leftover food؟", options: ["طعام فاسد", "طعام يبقى بعد الوجبة وما زال صالحًا", "طعام معلب فقط", "طعام للمطاعم فقط"], answer: 1, explanation: "المتبقي الصالح للأكل هو leftover food.", skill: "Vocabulary" },
        { id: "l13-q2", question: "لماذا يرمي بعض الناس طعامًا آمنًا؟", options: ["لسوء فهم تواريخ العبوات", "لأن الطعام لذيذ", "لأن التخزين جيد", "لأنهم جائعون"], answer: 0, explanation: "الارتباك حول التواريخ سبب شائع للهدر.", skill: "Reading" },
        { id: "l13-q3", question: "أي مما يلي يقلل هدر الطعام؟", options: ["شراء أكثر من الحاجة", "تسوق واعٍ وتخزين صحيح ومشاركة الفائض", "رمي الطعام فورًا", "تجاهل التواريخ"], answer: 1, explanation: "العادات الأفضل تقلل الهدر.", skill: "Reading" },
        { id: "l13-q4", question: "كلمة significantly تعني…", options: ["بطريقة مهمة أو ملحوظة", "بلا أي تغيير", "بطريقة مربكة", "لفترة قصيرة فقط"], answer: 0, explanation: "significantly = بشكل ملحوظ.", skill: "Vocabulary" },
        { id: "l13-q5", question: "أي جملة تستخدم fronting بشكل صحيح للتأكيد على السبب؟", options: ["Bread goes bad quickly as a result of poor storage.", "As a result of poor storage, bread goes bad quickly.", "As a result poor storage, bread quickly goes bad.", "Bread as a result of poor storage goes bad quickly."], answer: 1, explanation: "تقديم السبب أولًا: As a result of poor storage, …", skill: "Grammar" },
        { id: "l13-q6", question: "مطعم يشارك وجباته الزائدة مع بنك الطعام — هذا مثال على…", options: ["الهدر", "generosity — الكرم", "الأنانية", "سوء التخزين"], answer: 1, explanation: "مشاركة الفائض كرم.", skill: "Reading" },
        { id: "l13-b1", question: "Food that remains after a meal and can still be eaten is called ............", options: ["storage", "leftover food", "brand loyalty", "digital data"], answer: 1, explanation: "الطعام المتبقي الصالح هو leftover food.", skill: "Vocabulary", source: "كتاب التقييمات، ص 50 — الدرس 1، أداء صفي" },
        { id: "l13-b2", question: "In the formal report, “significantly” most nearly means ............", options: ["in an important or noticeable way", "without any change", "in a confusing way", "only for a short time"], answer: 0, explanation: "significantly = بشكل مهم وملحوظ.", skill: "Vocabulary", source: "كتاب التقييمات، ص 50 — الدرس 1، أداء صفي" },
        { id: "l13-b3", question: "Which sentence uses fronting correctly to emphasize a cause?", options: ["Bread goes bad quickly as a result of poor storage.", "As a result of poor storage, bread goes bad quickly.", "As a result poor storage, bread quickly goes bad.", "Bread as a result of poor storage goes bad quickly."], answer: 1, explanation: "تقديم عبارة السبب أولًا هو fronting الصحيح.", skill: "Grammar", source: "كتاب التقييمات، ص 50 — الدرس 1، أداء صفي" },
        { id: "l13-b4", question: "“Ahmed’s generosity was clear when he gave up several free afternoons to help an elderly neighbor repair his home.” What does “generosity” mean in this context?", options: ["Being patient when a task takes a long time", "Being willing to follow another person’s advice", "Being kind and willing to give a lot to others", "Being confident when making difficult decisions"], answer: 2, explanation: "generosity = الكرم والعطاء.", skill: "Reading", source: "كتاب التقييمات، ص 50 — الدرس 1، أداء صفي" },
        { id: "l13-b5", question: "Better habits can ..................... (reduce) waste at home, and the results can improve noticeably within a few years.", options: ["reduce", "reduction", "reducing", "reduced"], answer: 0, explanation: "بعد can يأتي المصدر: reduce.", skill: "Grammar", source: "كتاب التقييمات، ص 50–51 — الدرس 1، أداء صفي (مطابقة مفردات)" },
        { id: "l13-b6", question: "Schools can help by giving students useful ..................... (recommend) about shopping and storing food.", options: ["recommend", "recommendation", "recommendations", "recommended"], answer: 2, explanation: "الجمع recommendations بعد useful.", skill: "Grammar", source: "كتاب التقييمات، ص 50–51 — الدرس 1، أداء صفي (مطابقة مفردات)" },
      ],
      jre: "JRE — من التقييم الأسبوعي (كتاب التقييمات، ص 53، المجموعة A): عائلة تشتري أكثر من حاجتها وتفهم ملصقات «best before» خطأً وترمي بقايا آمنة — حدد سببين للهدر وقدّم توصية واقعية واحدة.",
      extraTask: "تقرير رسمي 150–180 كلمة عن هدر الطعام في مدرستك أو بيتك أو مجتمعك: سببان رئيسيان + توصيتان واقعيتان + خاتمة واضحة + مثال واحد على fronting.",
      checkIn: {
        question: "ما المقصود بـ leftover food؟",
        options: ["طعام متبقٍ صالح للأكل", "طعام فاسد", "طعام معلب"],
        answer: 0,
        extra: "شرح زيادة: فهم تواريخ العبوات والتخزين الصحيح يقللان الهدر.",
      },
    },
    {
      id: "lesson-14",
      unitId: "unit-4",
      titleEn: "Beyond the Brand",
      titleAr: "ما وراء العلامة التجارية",
      videoMinutes: "5–10 دقائق",
      keywords: ["brand loyalty", "belonging", "preference", "resist", "opinion article", "concession"],
      reading:
        "العلامة التجارية أكثر من شعار: تربط المنتجات بالمشاعر والهوية والانتماء (belonging)؛ كثير من الشباب يريدون الانتماء لمجموعة عبر ملابسهم، وتفضيل (preference) تصاميم بسيطة على ملابس بأسماء كبيرة، ومقاومة (resist) العروض رغم السعر المنخفض صعبة.",
      summary:
        "الفكرة الرئيسية: الولاء للعلامة (brand loyalty) تفضيل قوي لشراء منتجات الشركة نفسها مرارًا — والعلامة تبيع هوية وانتماءً لا منتجًا فقط، فكن مستهلكًا واعيًا.",
      explanationImages: [
        { title: "brand loyalty — الولاء للعلامة", body: "تفضيل قوي لشراء منتجات نفس الشركة مرارًا." },
        { title: "belonging — الانتماء", body: "الشعور بأنك جزء من مجموعة." },
        { title: "preference — تفضيل", body: "ميل لشيء على آخر." },
        { title: "resist — يقاوم", body: "يرفض الانجذاب لعرض أو ضغط." },
        { title: "opinion article — مقال رأي", body: "رأي واضح + سببان بأمثلة + تنازل (concession) + خاتمة قوية." },
      ],
      practice: [
        { id: "l14-q1", question: "ما المقصود بـ brand loyalty؟", options: ["شراء منتجات مختلفة كل مرة", "تفضيل قوي لشراء منتجات نفس الشركة مرارًا", "كراهية العلامات", "تجاهل الجودة"], answer: 1, explanation: "الولاء للعلامة هو تكرار الشراء من نفس الشركة.", skill: "Vocabulary" },
        { id: "l14-q2", question: "«A brand is more than a logo» تعني أن العلامة…", options: ["تضمن الجودة دائمًا", "تربط المنتجات بالمشاعر والهوية والانتماء", "تجعل المنتج أرخص دائمًا", "تمنع المقارنة بين المنتجات"], answer: 1, explanation: "العلامة تبيع هوية وانتماءً.", skill: "Reading" },
        { id: "l14-q3", question: "ما عكس resist؟", options: ["surrender — يستسلم", "loyalty", "preference", "belonging"], answer: 0, explanation: "عكس يقاوم هو يستسلم.", skill: "Vocabulary" },
        { id: "l14-q4", question: "أي جملة تصلح مقدمة لمقال رأي عن اللياقة اليومية؟", options: ["First of all, regular workouts boost endurance.", "Today, physical activity is a major public focus.", "However, keeping a workout routine is quite hard.", "In short, small habits lead to major results."], answer: 1, explanation: "المقدمة تقدم الموضوع العام.", skill: "Writing" },
        { id: "l14-q5", question: "أي جملة تقدم مثالًا يدعم سببًا أولًا عن أهمية الغذاء المتوازن؟", options: ["Overall, nutritious eating enhances daily energy levels.", "Some critics argue that organic foods are too expensive.", "For instance, eating fresh vegetables strengthens the immune system.", "Another factor is that proper hydration improves mental focus."], answer: 2, explanation: "For instance تقدم مثالًا.", skill: "Writing" },
        { id: "l14-q6", question: "متسوق يختار منتجًا بعلامة غالية لأن أصدقاءه يرتدونها رغم وجود منتج بلا علامة بنفس الفائدة — ما تفسيرك؟", options: ["تأثير ثقافة العلامة والانتماء", "تفكير عقلاني كامل", "لا تأثير للعلامة إطلاقًا", "الجودة هي السبب الوحيد"], answer: 0, explanation: "ثقافة العلامة والانتماء تؤثران في الاختيار.", skill: "JRE" },
        { id: "l14-b1", question: "A strong preference for repeatedly buying products from the same company is called brand ............", options: ["storage", "loyalty", "urgency", "consumption"], answer: 1, explanation: "الولاء للعلامة هو brand loyalty.", skill: "Vocabulary", source: "كتاب التقييمات، ص 51 — الدرس 2، أداء صفي" },
        { id: "l14-b2", question: "“A brand is more than a logo.” This means it ............", options: ["guarantees that every product is high quality", "connects products with feelings, identity, and belonging", "always makes a product less expensive", "prevents consumers from comparing products"], answer: 1, explanation: "العلامة تربط المنتج بالمشاعر والهوية.", skill: "Reading", source: "كتاب التقييمات، ص 51 — الدرس 2، أداء صفي" },
        { id: "l14-b3", question: "Which sentence would work best as an introduction to an opinion article about daily fitness?", options: ["First of all, regular workouts boost endurance.", "Today, physical activity is a major public focus.", "However, keeping a workout routine is quite hard.", "In short, small habits lead to major results."], answer: 1, explanation: "المقدمة الجيدة تقدم الموضوع العام.", skill: "Writing", source: "كتاب التقييمات، ص 51–52 — الدرس 2، أداء صفي" },
        { id: "l14-b4", question: "Which sentence provides an example supporting the first main reason why balanced diets matter?", options: ["Overall, nutritious eating enhances daily energy levels.", "Some critics argue that organic foods are too expensive.", "For instance, eating fresh vegetables strengthens the immune system.", "Another factor is that proper hydration improves mental focus."], answer: 2, explanation: "For instance تقدم مثالًا داعمًا.", skill: "Writing", source: "كتاب التقييمات، ص 52 — الدرس 2، أداء صفي" },
        { id: "l14-b5", question: "Which sentence is most suitable for beginning the second supporting Body Paragraph of an essay on fitness?", options: ["To begin with, regular training builds physical strength.", "However, maintaining a steady gym routine can feel inconvenient.", "In conclusion, healthy choices yield lasting benefits.", "Furthermore, getting enough hours of sleep enhances daily focus."], answer: 3, explanation: "Furthermore تبدأ فقرة داعمة ثانية.", skill: "Writing", source: "كتاب التقييمات، ص 52 — الدرس 2، أداء صفي" },
        { id: "l14-b6", question: "Many young people want to __________ (belonging) to a group through the clothes they wear.", options: ["belonging", "belong", "belongs", "belonged"], answer: 1, explanation: "بعد want to يأتي المصدر: belong.", skill: "Grammar", source: "كتاب التقييمات، ص 52 — الدرس 2، أداء صفي (Word Formation)" },
        { id: "l14-b7", question: "Good service can make customers more __________ (loyalty) to a shop.", options: ["loyalty", "loyal", "loyally", "loyalness"], answer: 1, explanation: "الصفة loyal بعد more.", skill: "Grammar", source: "كتاب التقييمات، ص 52 — الدرس 2، أداء صفي (Word Formation)" },
        { id: "l14-b8", question: "It was difficult to __________ (resistance) the offer because the price was very low.", options: ["resistance", "resist", "resisting", "resisted"], answer: 1, explanation: "بعد to يأتي المصدر: resist.", skill: "Grammar", source: "كتاب التقييمات، ص 52 — الدرس 2، أداء صفي (Word Formation)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 53، المجموعة A): Do brand names influence teenagers more than product quality? State your judgment, give one reason, and support it with an example.",
      extraTask: "مقال رأي 150–180 كلمة: «هل أسماء العلامات تؤثر في المراهقين أكثر من جودة المنتج؟» — عنوان قصير + رأي واضح + سببان بأمثلة + تنازل واحد + خاتمة قوية.",
      checkIn: {
        question: "ما المقصود بـ brand loyalty؟",
        options: ["تكرار الشراء من نفس الشركة", "شراء منتجات مختلفة كل مرة", "كراهية العلامات"],
        answer: 0,
        extra: "شرح زيادة: العلامة تبيع هوية وانتماءً — قارن الجودة قبل السعر والاسم.",
      },
    },
    {
      id: "lesson-15",
      unitId: "unit-4",
      titleEn: "Digital Consumption",
      titleAr: "الاستهلاك الرقمي",
      videoMinutes: "5–10 دقائق",
      keywords: ["scroll", "app", "notification", "concentration", "review", "balanced review"],
      reading:
        "وضع حدود زمنية يومية لتطبيقات السوشيال ميديا يساعد على التركيز ويمنع ضياع الساعات في التمرير بلا تفكير (mindless scrolling)، وإيقاف الإشعارات غير الضرورية يقلل المشتتات الرقمية ويحسّن التركيز على العمل أو الدراسة.",
      summary:
        "الفكرة الرئيسية: الاستهلاك الرقمي الواعي يعني حدودًا زمنية وإشعارات أقل وتركيزًا أعلى — والمراجعة المتوازنة (balanced review) تذكر الفوائد والعيوب معًا ثم توصية واضحة.",
      explanationImages: [
        { title: "scroll — يمرّر", body: "يتصفح المنشورات لفترة طويلة." },
        { title: "app — تطبيق", body: "برنامج مصمم لوظيفة معينة." },
        { title: "notification — إشعار", body: "تنبيه من التطبيق قد يشتت التركيز." },
        { title: "concentration — التركيز", body: "الانتباه الكامل لعمل مهم." },
        { title: "balanced review — مراجعة متوازنة", body: "فوائد وعيوب معًا + توصية واضحة ولمن يناسب التطبيق." },
      ],
      practice: [
        { id: "l15-q1", question: "ما المقصود بـ scroll في سياق التطبيقات؟", options: ["إيقاف الهاتف", "تمرير المنشورات لفترة طويلة", "حذف التطبيق", "كتابة مراجعة"], answer: 1, explanation: "scroll = التمرير عبر المنشورات.", skill: "Vocabulary" },
        { id: "l15-q2", question: "ما فائدة إيقاف الإشعارات غير الضرورية؟", options: ["زيادة التشتت", "تقليل المشتتات وتحسين التركيز", "ضياع الوقت", "إضعاف النوم"], answer: 1, explanation: "إيقاف الإشعارات يحسّن التركيز.", skill: "Reading" },
        { id: "l15-q3", question: "ما الذي يجعل المراجعة متوازنة؟", options: ["مدح فقط", "شكوى فقط", "فوائد وعيوب معًا + توصية", "بلا توصية"], answer: 2, explanation: "المراجعة المتوازنة تذكر الطرفين.", skill: "Writing" },
        { id: "l15-q4", question: "طالب يبقي كل الإشعارات مفتوحة أثناء المذاكرة ويمرّر حتى وقت النوم — ما مشكلتاه؟", options: ["تركيز أعلى ونوم أفضل", "تشتت مستمر ونوم متأخر", "لا مشكلة إطلاقًا", "ذاكرة أقوى"], answer: 1, explanation: "الإشعارات والتمرير يشتتان ويؤخران النوم.", skill: "Reading" },
        { id: "l15-q5", question: "أي تغيير واقعي يقترحه الدرس؟", options: ["حد زمني يومي للتطبيقات", "حذف كل التطبيقات للأبد", "زيادة الإشعارات", "التمرير طوال الليل"], answer: 0, explanation: "الحد الزمني تغيير واقعي ومفيد.", skill: "JRE" },
        { id: "l15-q6", question: "أكمل: The app will ______ users when a new lesson is uploaded. (notification)", options: ["notification", "notify", "notifies", "notifying"], answer: 1, explanation: "بعد will يأتي المصدر: notify.", skill: "Grammar" },
        { id: "l15-b1", question: "Which sentence best develops a positive point in a review?", options: ["The app has several sections.", "The app became popular last year.", "It helps users access information quickly.", "The app loads slowly on many phones."], answer: 2, explanation: "الوصول السريع للمعلومات نقطة إيجابية.", skill: "Writing", source: "كتاب التقييمات، ص 55 — الدرس 3، أداء صفي" },
        { id: "l15-b2", question: "Which conclusion is most suitable for a balanced review?", options: ["Although it’s useful, it needs no improvement for users.", "Although it’s useful, it suits all users equally well.", "Although it’s useful, it should be avoided by most users.", "Although it’s useful, I recommend it only to regular users."], answer: 3, explanation: "الخاتمة المتوازنة توصي بفئة محددة.", skill: "Writing", source: "كتاب التقييمات، ص 55 — الدرس 3، أداء صفي" },
        { id: "l15-b3", question: "Don’t ............ for hours before sleeping. It may affect your rest.", options: ["access", "notify", "concentrate", "scroll"], answer: 3, explanation: "لا تمرّر لساعات قبل النوم.", skill: "Vocabulary", source: "كتاب التقييمات، ص 55 — الدرس 3، أداء صفي" },
        { id: "l15-b4", question: "I use a fitness ............ to count my steps every day.", options: ["notification", "concentration", "app", "access"], answer: 2, explanation: "تطبيق اللياقة هو app.", skill: "Vocabulary", source: "كتاب التقييمات، ص 55 — الدرس 3، أداء صفي" },
        { id: "l15-b5", question: "Keeping all phone notifications turned on helps improve your concentration while studying or working. True or False?", options: ["True — الإشعارات تحسّن التركيز", "False — الإشعارات تشتت التركيز وتقلله", "True — بشرط أن تكون كثيرة", "False — لأن الهاتف لا إشعارات له"], answer: 1, explanation: "إيقاف الإشعارات غير الضرورية يحسّن التركيز.", skill: "Reading", source: "كتاب التقييمات، ص 55 — الدرس 3، أداء صفي (True/False مع تبرير)" },
        { id: "l15-b6", question: "Good ______ is necessary when reading long texts online. (concentrate)", options: ["concentrate", "concentration", "concentrating", "concentrated"], answer: 1, explanation: "الاسم concentration بعد Good.", skill: "Grammar", source: "كتاب التقييمات، ص 59 — التقييم الأسبوعي، المجموعة B" },
      ],
      jre: "JRE (كتاب التقييمات، ص 54، المجموعة C): Can mindful consumption help teenagers make freer choices? Give judgment, reasoning, and one relevant example.",
      extraTask: "مراجعة 150–180 كلمة عن تطبيق سوشيال ميديا أو منصة رقمية: فائدتان بأمثلة + عيبان (منها أثر التصميم على الوقت والانتباه) + توصية واضحة ولمن يناسب.",
      checkIn: {
        question: "ما فائدة الحد الزمني للتطبيقات؟",
        options: ["يمنع ضياع الساعات ويحسّن التركيز", "يزيد التشتت", "يمنع النوم"],
        answer: 0,
        extra: "شرح زيادة: حد يومي + إشعارات أقل = تركيز أعلى ونوم أفضل.",
      },
    },
    {
      id: "lesson-16",
      unitId: "unit-4",
      titleEn: "Black Friday and Sales Culture",
      titleAr: "الجمعة السوداء وثقافة التخفيضات",
      videoMinutes: "5–10 دقائق",
      keywords: ["loss aversion", "urgency", "impulse buying", "present perfect", "curb", "24/7 availability"],
      reading:
        "نص «The Evolution of Retail: From Shopping Streets to the Metaverse»: في الماضي كان التسوق تجربة اجتماعية وجسدية في الأسواق والمتاجر؛ اليوم التجارة الإلكترونية مريحة لكنها منعزلة، وسهولة الشراء تؤدي للشراء الاندفاعي والديون، والمتاجر تستخدم خوارزميات وإعلانات مخصصة لخلق إحساس زائف بالاستعجال — وينصح الخبراء بميزانية وانتظار 24 ساعة قبل أي شراء غير ضروري.",
      summary:
        "الفكرة الرئيسية: تخفيضات الجمعة السوداء تستخدم حيلًا نفسية — النفور من الخسارة (loss aversion) وندرة مصطنعة وعدّادات تنازلية تخلق استعجالًا (urgency) — فقاوم (curb) الشراء الاندفاعي بميزانية وانتظار 24 ساعة.",
      explanationImages: [
        { title: "loss aversion — النفور من الخسارة", body: "خوف من فقدان فائدة محتملة يدفع للشراء بلا حاجة." },
        { title: "urgency — الاستعجال", body: "«بقي 3 فقط!» وعدّاد تنازلي يضغطان لاتخاذ قرار سريع." },
        { title: "impulse buying — الشراء الاندفاعي", body: "شراء بلا تفكير بسبب سهولة الشراء أونلاين." },
        { title: "present perfect — المضارع التام", body: "has/have + التصريف الثالث: He has written a report — للحديث عن تجربة أو نتيجة في الحاضر." },
        { title: "curb — يكبح / يضبط", body: "يتحكم في الشراء الاندفاعي ويحدّه." },
      ],
      practice: [
        { id: "l16-q1", question: "ما المقصود بـ loss aversion؟", options: ["حب الخسارة", "خوف من فقدان فائدة محتملة يدفع للشراء", "توفير المال", "مقارنة الأسعار"], answer: 1, explanation: "النفور من الخسارة حيلة نفسية تدفع للشراء.", skill: "Vocabulary" },
        { id: "l16-q2", question: "«Only three left!» مع عدّاد تنازلي يخلقان…", options: ["هدوءًا", "urgency — استعجالًا وضغط وقت", "ثقة كاملة", "مللًا"], answer: 1, explanation: "الندرة والعدّاد يخلقان استعجالًا.", skill: "Reading" },
        { id: "l16-q3", question: "ما نصيحة الخبراء الماليين للشراء غير الضروري؟", options: ["اشترِ فورًا", "انتظر 24 ساعة والتزم بميزانية", "تجاهل الميزانية", "اشترِ أكثر"], answer: 1, explanation: "انتظار 24 ساعة يكبح الاندفاع.", skill: "Reading" },
        { id: "l16-q4", question: "ما الفرق بين تسوق الماضي واليوم حسب النص؟", options: ["لا فرق", "الماضي اجتماعي وجسدي، واليوم رقمي مريح لكن منعزل", "اليوم أصعب دائمًا", "الماضي كان أونلاين"], answer: 1, explanation: "من نص The Evolution of Retail.", skill: "Reading" },
        { id: "l16-q5", question: "كلمة curb في «curb impulse buying» تعني…", options: ["تشجيع", "ضبط وكبح", "تجاهل", "احتفال"], answer: 1, explanation: "curb = يكبح ويضبط.", skill: "Vocabulary" },
        { id: "l16-q6", question: "تطبيق تسوق يرسل «بقي قطعتان!» مع عدّاد — ما تصرف المستهلك الواعي؟", options: ["الشراء فورًا بلا تفكير", "التوقف والمقارنة والانتظار قبل الشراء", "شراء قطعتين", "تجاهل الميزانية"], answer: 1, explanation: "المستهلك الواعي يقاوم ضغط الاستعجال.", skill: "JRE" },
        { id: "l16-b1", question: "Choose the grammatically correct sentence.", options: ["He has write a report for the manager.", "He have written a report for the manager.", "He has written a report for the manager.", "He has writing a report for the manager."], answer: 2, explanation: "المضارع التام: has + written.", skill: "Grammar", source: "كتاب التقييمات، ص 56 — الدرس 4، أداء صفي (المضارع التام)" },
        { id: "l16-b2", question: "Choose the grammatically correct sentence.", options: ["The local library have received many new books this week.", "The local library has received many new books this week.", "The local library has receive many new books this week.", "The local library has been receive many new books this week."], answer: 1, explanation: "المضارع التام: has + received.", skill: "Grammar", source: "كتاب التقييمات، ص 57 — الدرس 4، أداء صفي (المضارع التام)" },
        { id: "l16-b3", question: "Choose the grammatically correct sentence.", options: ["The science project have been sign by the teacher.", "The science project has been sign by the teacher.", "The science project have signed by the teacher.", "The science project has been signed by the teacher."], answer: 3, explanation: "المبني للمجهول في التام: has been + signed.", skill: "Grammar", source: "كتاب التقييمات، ص 57 — الدرس 4، أداء صفي (المضارع التام)" },
        { id: "l16-b4", question: "In the text, the author states that online shopping offers “24/7 availability.” What does this phrase mean in the context of e-commerce?", options: ["Products are usually delivered to your door within 24 to 7 hours.", "Online stores are open and accessible at all times, day and night, without closing.", "Consumers should wait 24 hours before buying 7 different items.", "Online customer service is only available during specific days of the week."], answer: 1, explanation: "متاجر مفتوحة طوال الوقت بلا إغلاق.", skill: "Reading", source: "كتاب التقييمات، ص 58 — الدرس 4، أداء منزلي (نص The Evolution of Retail)" },
        { id: "l16-b5", question: "In the final paragraph, financial experts advise consumers to “curb” impulse buying. Which word is the best synonym for “curb” in this context?", options: ["Encourage", "Control", "Ignore", "Celebrate"], answer: 1, explanation: "curb = يضبط ويتحكم.", skill: "Vocabulary", source: "كتاب التقييمات، ص 58 — الدرس 4، أداء منزلي (نص The Evolution of Retail)" },
        { id: "l16-b6", question: "Shops ______ countdown clocks for years. (use – present perfect)", options: ["use", "have used", "used", "are using"], answer: 1, explanation: "المضارع التام مع for years: have used.", skill: "Grammar", source: "كتاب التقييمات، ص 59 — التقييم الأسبوعي، المجموعة A" },
      ],
      jre: "JRE (كتاب التقييمات، ص 54، المجموعة B): Should consumers resist brand pressure when a cheaper unbranded product has the same quality? Give judgment, reasoning, and an example.",
      extraTask: "اقرأ نص «The Evolution of Retail» (كتاب التقييمات، ص 57–58) وأجب: كيف يختلف التسوق الاجتماعي في الماضي عن التسوق أونلاين اليوم؟ ولماذا ينصح الخبراء بانتظار 24 ساعة؟",
      checkIn: {
        question: "ما المقصود بـ loss aversion؟",
        options: ["خوف من فقدان فائدة يدفع للشراء", "توفير المال", "مقارنة الأسعار"],
        answer: 0,
        extra: "شرح زيادة: «بقي قطعتان!» وعدّاد تنازلي حيل لخلق استعجال — توقف وقارن قبل الشراء.",
      },
    },
  ],
};

// ================= الوحدة الخامسة — من كتاب التقييمات (PDF ص 69–82) =================
export const UNIT_5: Unit = {
  id: "unit-5",
  titleEn: "The Greenhouse Effect",
  titleAr: "تأثير الاحتباس الحراري",
  concept: "Concept 5: The Greenhouse Effect",
  lessons: [
    {
      id: "lesson-17",
      unitId: "unit-5",
      titleEn: "The Climate Crisis",
      titleAr: "أزمة المناخ",
      videoMinutes: "5–10 دقائق",
      image: "/images/lesson-17-climate-crisis.webp",
      keywords: ["greenhouse effect", "biodiversity", "consensus", "acidification", "due to", "cause-and-effect connectors"],
      reading:
        "النشاط البشري، خاصة حرق الوقود الأحفوري، يطلق كميات كبيرة من ثاني أكسيد الكربون؛ هذه الانبعاثات تقوّي تأثير الاحتباس الحراري وترفع درجات الحرارة العالمية. وتغير المناخ يزيد الطقس المتطرف ويهدد الأمن الغذائي ويرفع مستوى البحر ويضر بالتنوع البيولوجي.",
      summary:
        "الفكرة الرئيسية: تأثير الاحتباس الحراري (greenhouse effect) يحدث عندما تحبس غازات الغلاف الجوي الحرارة — وحرق الوقود الأحفوري يقوّيه ويرفع الحرارة العالمية.",
      explanationImages: [
        { title: "greenhouse effect — تأثير الاحتباس الحراري", body: "غازات الغلاف الجوي تحبس الحرارة." },
        { title: "biodiversity — التنوع البيولوجي", body: "تنوع الحياة النباتية والحيوانية في منطقة ما." },
        { title: "consensus — إجماع / اتفاق عام", body: "اتفاق عام بين مجموعة من الناس." },
        { title: "acidification — التحمض", body: "عملية تصبح فيها المحيطات أكثر حمضية." },
        { title: "cause-and-effect connectors — روابط السبب والنتيجة", body: "because / since / due to / therefore — لربط السبب بنتيجته." },
      ],
      practice: [
        { id: "l17-q1", question: "ما المقصود بـ greenhouse effect؟", options: ["إزالة الحرارة", "حبس غازات الغلاف الجوي للحرارة", "تدوير الحرارة", "تقسيم الحرارة"], answer: 1, explanation: "الغازات تحبس الحرارة.", skill: "Vocabulary" },
        { id: "l17-q2", question: "ما المقصود بـ biodiversity؟", options: ["شدة الطقس", "تنوع الحياة النباتية والحيوانية", "جزء صغير", "اتفاق عام"], answer: 1, explanation: "التنوع البيولوجي = تنوع الكائنات.", skill: "Vocabulary" },
        { id: "l17-q3", question: "ما علاقة حرق الوقود الأحفوري بارتفاع الحرارة؟", options: ["لا علاقة", "يطلق ثاني أكسيد الكربون فيقوّي الاحتباس الحراري", "يبرّد الكوكب", "يقلل الانبعاثات"], answer: 1, explanation: "الانبعاثات تقوّي الاحتباس الحراري.", skill: "Reading" },
        { id: "l17-q4", question: "أي رابط يتبعه اسم (noun phrase)؟", options: ["because", "since", "due to", "therefore"], answer: 2, explanation: "due to يتبعها اسم: due to changing rainfall patterns.", skill: "Grammar" },
        { id: "l17-q5", question: "أكمل برابط سبب مناسب: ______ the planet is warming, glaciers are melting faster than ever.", options: ["Because", "Due to", "Therefore", "So"], answer: 0, explanation: "Because يتبعها جملة كاملة.", skill: "Grammar" },
        { id: "l17-q6", question: "آثار تغير المناخ تقتصر على الطقس ولا تؤثر على النظم البيئية أو الغذاء — صح أم خطأ؟", options: ["صح", "خطأ — تؤثر على النظم البيئية والغذاء ومستوى البحر والتنوع البيولوجي", "صح جزئيًا فقط", "لا أحد يعرف"], answer: 1, explanation: "الآثار تشمل النظم البيئية والغذاء والبحر.", skill: "Reading" },
        { id: "l17-b1", question: "The greenhouse effect happens when gases in the atmosphere ............ heat.", options: ["trap", "recycle", "remove", "divide"], answer: 0, explanation: "الغازات تحبس الحرارة: trap.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69 — الدرس 1، أداء صفي" },
        { id: "l17-b2", question: "The variety of plant and animal life in an area is called ............", options: ["intensity", "biodiversity", "fraction", "consensus"], answer: 1, explanation: "تنوع الحياة هو biodiversity.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69 — الدرس 1، أداء صفي" },
        { id: "l17-b3", question: "A general agreement among a group of people is a ............", options: ["consensus", "hurricane", "fraction", "bleaching"], answer: 0, explanation: "الاتفاق العام هو consensus.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69 — الدرس 1، أداء صفي" },
        { id: "l17-b4", question: "The process in which oceans become more acidic is called ............", options: ["acidification", "irrigation", "adaptation", "conservation"], answer: 0, explanation: "تحمض المحيطات هو acidification.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69 — الدرس 1، أداء صفي" },
        { id: "l17-b5", question: "Which connector is followed by a noun phrase?", options: ["because", "since", "due to", "therefore"], answer: 2, explanation: "due to يتبعها اسم.", skill: "Grammar", source: "كتاب التقييمات، ص 69 — الدرس 1، أداء صفي" },
        { id: "l17-b6", question: "Burning fossil fuels has no connection with the rise in global temperatures. True or False?", options: ["True", "False — حرق الوقود الأحفوري يطلق ثاني أكسيد الكربون ويرفع الحرارة", "True — في بعض الدول فقط", "False — لأنه يبرّد الكوكب"], answer: 1, explanation: "الانبعاثات تقوّي الاحتباس الحراري.", skill: "Reading", source: "كتاب التقييمات، ص 69 — الدرس 1، أداء صفي (True/False مع تبرير)" },
      ],
      jre: "JRE — من التقييم الأسبوعي (كتاب التقييمات، ص 72، المجموعة B): Can renewable energy significantly reduce the effects of the climate crisis? Give judgment, reasoning, and a relevant example.",
      extraTask: "فقرة جدلية 150–180 كلمة: «الإنسان مسؤول أساسًا عن تغير المناخ» — ادعاء واضح + أسباب/أدلة + الاعتراف بوجهة نظر مخالفة + رابطان للسبب والنتيجة على الأقل.",
      checkIn: {
        question: "ما المقصود بـ greenhouse effect؟",
        options: ["غازات تحبس الحرارة", "إزالة الحرارة", "تدوير الحرارة"],
        answer: 0,
        extra: "شرح زيادة: حرق الوقود الأحفوري يطلق ثاني أكسيد الكربون فيقوّي الاحتباس الحراري.",
      },
    },
    {
      id: "lesson-18",
      unitId: "unit-5",
      titleEn: "Renewable Energy - Powering a Sustainable Future",
      titleAr: "الطاقة المتجددة — نحو مستقبل مستدام",
      videoMinutes: "5–10 دقائق",
      keywords: ["solar photovoltaic", "kinetic energy", "geothermal", "modal verbs", "should", "might", "leaflet"],
      reading:
        "حديقة بنبان للطاقة الشمسية من مشاريع مصر الكبرى للطاقة النظيفة؛ الطاقة الشمسية تقلل الاعتماد على الوقود الأحفوري، لكن أنظمة الطاقة المتجددة تحتاج أيضًا استثمارًا وبنية تحتية وتخزينًا موثوقًا.",
      summary:
        "الفكرة الرئيسية: الطاقة المتجددة — شمسية (solar) ورياح (wind) وحرارية أرضية (geothermal) ومائية (hydro) — تقلل الاعتماد على الوقود الأحفوري، والأفعال الناقصة (modals) تعبّر عن النصيحة والاحتمال والضرورة.",
      explanationImages: [
        { title: "solar photovoltaic — ألواح شمسية كهروضوئية", body: "تحوّل ضوء الشمس إلى كهرباء." },
        { title: "kinetic energy — طاقة حركية", body: "توربينات الرياح تستغل طاقة حركة الرياح." },
        { title: "geothermal — حرارية أرضية", body: "تستخدم حرارة الأرض." },
        { title: "modal verbs — الأفعال الناقصة", body: "should للنصيحة، might لاحتمال ضعيف، must للضرورة القوية." },
        { title: "leaflet — نشرة معلوماتية", body: "عنوان جذاب + عناوين فرعية + نقاط مختصرة + دعوة واضحة للعمل." },
      ],
      practice: [
        { id: "l18-q1", question: "ماذا تحوّل الألواح الشمسية الكهروضوئية ضوء الشمس إليه؟", options: ["كهرباء", "وقود أحفوري", "فحم", "غاز طبيعي"], answer: 0, explanation: "الألواح الشمسية تحوّل الضوء إلى كهرباء.", skill: "Vocabulary" },
        { id: "l18-q2", question: "توربينات الرياح تستغل طاقة الرياح…", options: ["الكيميائية", "الحركية kinetic", "النووية", "المخزنة"], answer: 1, explanation: "طاقة حركة الرياح kinetic.", skill: "Vocabulary" },
        { id: "l18-q3", question: "أي مصدر يستخدم حرارة الأرض؟", options: ["hydro", "solar", "geothermal", "wind"], answer: 2, explanation: "الطاقة الحرارية الأرضية geothermal.", skill: "Vocabulary" },
        { id: "l18-q4", question: "أي فعل ناقص (modal) يعطي توصية؟", options: ["should", "might", "could", "can"], answer: 0, explanation: "should للنصيحة والتوصية.", skill: "Grammar" },
        { id: "l18-q5", question: "أي فعل ناقص يعبر عن احتمال ضعيف؟ It ______ rain later.", options: ["might", "must", "should", "ought to"], answer: 0, explanation: "might = احتمال ضعيف.", skill: "Grammar" },
        { id: "l18-q6", question: "ما ميزة الطاقة الشمسية في بنبان؟ وما تحدّيها؟", options: ["تقلل الاعتماد على الوقود الأحفوري لكنها تحتاج بنية تحتية وتخزينًا", "لا ميزة لها", "لا تحتاج أي استثمار", "تعمل بلا شمس"], answer: 0, explanation: "من نص القراءة عن بنبان.", skill: "Reading" },
        { id: "l18-b1", question: "Solar photovoltaic panels convert sunlight into ............", options: ["electricity", "fossil fuel", "coal", "natural gas"], answer: 0, explanation: "الألواح تحوّل الضوء إلى كهرباء.", skill: "Vocabulary", source: "كتاب التقييمات، ص 70 — الدرس 2، أداء صفي" },
        { id: "l18-b2", question: "Wind turbines harness the ............ energy of wind.", options: ["kinetic", "chemical", "nuclear", "stored"], answer: 0, explanation: "طاقة حركة الرياح kinetic.", skill: "Vocabulary", source: "كتاب التقييمات، ص 70 — الدرس 2، أداء صفي" },
        { id: "l18-b3", question: "Which source uses the Earth’s heat?", options: ["hydro", "solar", "geothermal", "wind"], answer: 2, explanation: "الحرارة الأرضية geothermal.", skill: "Vocabulary", source: "كتاب التقييمات، ص 70 — الدرس 2، أداء صفي" },
        { id: "l18-b4", question: "Which modal best gives a recommendation?", options: ["should", "might", "could", "can"], answer: 0, explanation: "should للتوصية.", skill: "Grammar", source: "كتاب التقييمات، ص 70 — الدرس 2، أداء صفي" },
        { id: "l18-b5", question: "Which modal completes the sentence to show a weak possibility? It ______ rain later.", options: ["might", "must", "should", "ought to"], answer: 0, explanation: "might لاحتمال ضعيف.", skill: "Grammar", source: "كتاب التقييمات، ص 70 — الدرس 2، أداء صفي" },
        { id: "l18-b6", question: "Which feature is essential in an informational leaflet?", options: ["an eye-catching headline", "a long fictional plot", "dialogue between characters", "a secret ending"], answer: 0, explanation: "النشرة تحتاج عنوانًا جذابًا.", skill: "Writing", source: "كتاب التقييمات، ص 70 — الدرس 2، أداء صفي" },
        { id: "l18-b7", question: "Governments __________ invest more in renewable energy. (advice/recommendation)", options: ["might", "should", "must", "could"], answer: 1, explanation: "النصيحة بـ should.", skill: "Grammar", source: "كتاب التقييمات، ص 71 — الدرس 2، أداء صفي (الأفعال الناقصة)" },
        { id: "l18-b8", question: "Governments __________ act quickly when environmental damage becomes severe. (strong necessity)", options: ["might", "should", "must", "could"], answer: 2, explanation: "الضرورة القوية بـ must.", skill: "Grammar", source: "كتاب التقييمات، ص 71 — الدرس 2، أداء صفي (الأفعال الناقصة)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 72، المجموعة A): Should governments invest urgently in renewable energy? Justify your judgment, give reasoning, and support it with evidence/example.",
      extraTask: "اكتب محتوى نشرة معلوماتية بعنوان «Power Your Future with Renewable Energy»: عنوان جذاب + عنوانان فرعيان + نقاط مختصرة + فعلان ناقصان على الأقل + دعوة واضحة للعمل.",
      checkIn: {
        question: "أي فعل ناقص يعطي توصية؟",
        options: ["should", "might", "must"],
        answer: 0,
        extra: "شرح زيادة: should للنصيحة، might لاحتمال ضعيف، must لضرورة قوية.",
      },
    },
    {
      id: "lesson-19",
      unitId: "unit-5",
      titleEn: "Greening Projects in Egypt",
      titleAr: "مشاريع التخضير في مصر",
      videoMinutes: "5–10 دقائق",
      keywords: ["awareness", "initiative", "recycling", "sustainability", "emissions", "adverbs of degree", "adverbs of frequency"],
      reading:
        "مصر وسّعت بشكل كبير (significantly) مشاريع الطاقة النظيفة؛ الوعي (awareness) بالقضية والمبادرات (initiatives) وإعادة التدوير (recycling) والاستدامة (sustainability) — القدرة على تلبية احتياجات الحاضر دون الإضرار بالأجيال القادمة — كلها مفاهيم الدرس.",
      summary:
        "الفكرة الرئيسية: مشاريع مصر الخضراء — مثل بنبان — مبادرات (initiatives) تحقق الاستدامة (sustainability)، وظروف الدرجة والتكرار (adverbs of degree/frequency) تصف مدى التوسع وتكرار الأنشطة.",
      explanationImages: [
        { title: "awareness — الوعي", body: "حالة المعرفة والفهم بقضية ما." },
        { title: "initiative — مبادرة", body: "خطة أو برنامج يُطلق لتحقيق هدف محدد." },
        { title: "recycling — إعادة التدوير", body: "تحويل مواد النفايات إلى منتجات جديدة قابلة لإعادة الاستخدام." },
        { title: "sustainability — الاستدامة", body: "تلبية احتياجات الحاضر دون الإضرار بالأجيال القادمة." },
        { title: "adverbs of degree/frequency — ظروف الدرجة والتكرار", body: "significantly (بشكل كبير) للدرجة، وregularly (بانتظام) للتكرار." },
      ],
      practice: [
        { id: "l19-q1", question: "ما المقصود بـ awareness؟", options: ["إعادة التدوير", "حالة المعرفة والفهم بقضية", "انبعاثات", "كفاءة"], answer: 1, explanation: "awareness = الوعي بالقضية.", skill: "Vocabulary" },
        { id: "l19-q2", question: "ما المقصود بـ initiative؟", options: ["انبعاث", "خطة أو برنامج لتحقيق هدف محدد", "تكرار", "حجة"], answer: 1, explanation: "المبادرة خطة لتحقيق هدف.", skill: "Vocabulary" },
        { id: "l19-q3", question: "ما المقصود بـ sustainability؟", options: ["الاستعجال", "تلبية احتياجات الحاضر دون الإضرار بالأجيال القادمة", "الولاء", "الشدة"], answer: 1, explanation: "الاستدامة تحفظ حقوق الأجيال القادمة.", skill: "Vocabulary" },
        { id: "l19-q4", question: "كلمة significantly في «Egypt has significantly expanded clean-energy projects» توضح…", options: ["الدرجة degree", "المكان", "الزمن فقط", "الطريقة فقط"], answer: 0, explanation: "significantly ظرف درجة.", skill: "Grammar" },
        { id: "l19-q5", question: "كلمة regularly توضح أساسًا…", options: ["التكرار frequency", "السبب", "التباين", "النتيجة"], answer: 0, explanation: "regularly ظرف تكرار.", skill: "Grammar" },
        { id: "l19-q6", question: "إلى أي مدى تساعد حديقة بنبان في حماية البيئة؟", options: ["لا تساعد إطلاقًا", "تساعد بتقليل الاعتماد على الوقود الأحفوري — طاقة نظيفة واسعة", "تزيد الانبعاثات", "لا علاقة لها بالبيئة"], answer: 1, explanation: "بنبان طاقة شمسية نظيفة واسعة النطاق.", skill: "JRE" },
        { id: "l19-b1", question: "The state of knowing about and understanding an issue is ............", options: ["awareness", "recycling", "emissions", "efficiency"], answer: 0, explanation: "الوعي بالقضية هو awareness.", skill: "Vocabulary", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي" },
        { id: "l19-b2", question: "A plan or program introduced to achieve a specific goal is an ............", options: ["initiative", "emission", "frequency", "argument"], answer: 0, explanation: "المبادرة خطة لتحقيق هدف.", skill: "Vocabulary", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي" },
        { id: "l19-b3", question: "Converting waste materials into new, reusable products is ............", options: ["recycling", "bleaching", "consumption", "extraction"], answer: 0, explanation: "تحويل النفايات لمنتجات جديدة هو recycling.", skill: "Vocabulary", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي" },
        { id: "l19-b4", question: "The ability to meet present needs without harming future generations is ............", options: ["sustainability", "urgency", "intensity", "loyalty"], answer: 0, explanation: "الاستدامة تحفظ حقوق الأجيال القادمة.", skill: "Vocabulary", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي" },
        { id: "l19-b5", question: "Egypt has significantly expanded clean-energy projects: “significantly” shows here?", options: ["degree", "place", "time only", "manner only"], answer: 0, explanation: "significantly ظرف درجة.", skill: "Grammar", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي" },
        { id: "l19-b6", question: "“Regularly” mainly shows ............", options: ["frequency", "cause", "contrast", "result"], answer: 0, explanation: "regularly ظرف تكرار.", skill: "Grammar", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي" },
        { id: "l19-b7", question: "Egypt has __________ expanded several clean-energy projects. (degree)", options: ["slightly", "significantly", "never", "rarely"], answer: 1, explanation: "ظرف الدرجة المناسب: significantly.", skill: "Grammar", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي (ظروف الدرجة والتكرار)" },
        { id: "l19-b8", question: "Recycling can __________ reduce the amount of waste sent to landfills. (degree)", options: ["greatly", "never", "rarely", "hardly"], answer: 0, explanation: "ظرف الدرجة المناسب: greatly.", skill: "Grammar", source: "كتاب التقييمات، ص 74 — الدرس 3، أداء صفي (ظروف الدرجة والتكرار)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 74، الدرس 3): To what extent does Benban Solar Park help protect the environment? Justify, give reasoning, and support with evidence.",
      extraTask: "فقرة جدلية 150–180 كلمة: «المشاريع الحكومية أكثر فاعلية من الأفعال الفردية في حماية بيئة مصر» — ادعاء واضح + أدلة من مشاريع مصر الخضراء + تنازل + ظروف درجة وتكرار.",
      checkIn: {
        question: "ما المقصود بـ sustainability؟",
        options: ["تلبية احتياجات الحاضر دون الإضرار بالأجيال القادمة", "الاستعجال", "الولاء"],
        answer: 0,
        extra: "شرح زيادة: الاستدامة تعني أن نلبي حاجاتنا اليوم دون سرقة حق الأجيال القادمة.",
      },
    },
    {
      id: "lesson-20",
      unitId: "unit-5",
      titleEn: "Individual and Collective Actions",
      titleAr: "الأفعال الفردية والجماعية",
      videoMinutes: "5–10 دقائق",
      keywords: ["determination", "eco-activism", "innovation", "participation", "affordable", "collective action"],
      reading:
        "مجموعة طلاب تصمم جهازًا شمسيًا منخفض التكلفة، وتعرضه في قمة للشباب، ثم تعمل مع متطوعين لتركيب أجهزة مشابهة في مجتمعها — مشروع يجمع الابتكار (innovation) والعمل الجماعي (collective action)، وتُقاس نجاحه بأدلة واقعية.",
      summary:
        "الفكرة الرئيسية: التغيير البيئي يحتاج الفرد والمجتمع معًا — الإصرار (determination) والابتكار والنشاط البيئي (eco-activism) والمشاركة (participation) الجماعية تصنع فرقًا قابلًا للقياس.",
      explanationImages: [
        { title: "determination — الإصرار", body: "إرادة قوية لإنهاء مهمة." },
        { title: "eco-activism — النشاط البيئي", body: "مثل تنظيم حملة إعادة تدوير مجتمعية." },
        { title: "innovation — الابتكار", body: "فكرة أو طريقة أو منتج جديد." },
        { title: "collective action — العمل الجماعي", body: "أشخاص يعملون معًا لتحقيق هدف مشترك." },
        { title: "affordable — ميسور التكلفة", body: "مواد تكلف أقل من الميزانية المحددة." },
      ],
      practice: [
        { id: "l20-q1", question: "ما المقصود بـ determination؟", options: ["إرادة قوية لإنهاء مهمة", "تواصل", "ابتكار", "مشاركة"], answer: 0, explanation: "determination = الإصرار.", skill: "Vocabulary" },
        { id: "l20-q2", question: "أي فعل يمثل eco-activism؟", options: ["تنظيم حملة إعادة تدوير مجتمعية", "تجاهل النفايات المحلية", "زيادة الاستهلاك غير الضروري", "تجنب كل العمل الجماعي"], answer: 0, explanation: "الحملة المجتمعية نشاط بيئي.", skill: "Vocabulary" },
        { id: "l20-q3", question: "ما الذي يدل على أن مشروعًا ميسور التكلفة (affordable)؟", options: ["نوقش في مؤتمر", "يستخدم الطاقة الشمسية", "مواده تكلف أقل من 3000 جنيه ضمن الميزانية", "له اسم جذاب"], answer: 2, explanation: "التكلفة ضمن الميزانية تدل على أنه ميسور.", skill: "Reading" },
        { id: "l20-q4", question: "كيف يصنع القادة البيئيون الشباب التغيير؟", options: ["بالابتكار والعمل الجماعي", "بالصمت والعزلة", "بالهدر والإفراط", "بتجنب الأدلة"], answer: 0, explanation: "الابتكار والعمل الجماعي يصنعان التغيير.", skill: "Vocabulary" },
        { id: "l20-q5", question: "فريق شباب يدير حملة إعادة تدوير كل شهر ويقيس كمية النفايات المجموعة — ما قوة المشروع؟", options: ["لا قوة فيه", "الانتظام + قياس الأثر بدليل", "العمل بلا قياس", "الاعتماد على شخص واحد"], answer: 1, explanation: "الانتظام وقياس الأثر قوة المشروع.", skill: "Reading" },
        { id: "l20-q6", question: "أي تغيير يدوم أكثر: مشاريع كبيرة أم أفعال صغيرة متكررة؟ ولماذا؟", options: ["الكبيرة دائمًا", "الصغيرة المتكررة تبني عادات دائمة", "لا فرق إطلاقًا", "لا شيء يدوم"], answer: 1, explanation: "الأفعال الصغيرة المتكررة تبني عادات دائمة.", skill: "JRE" },
        { id: "l20-b1", question: "A strong will to finish a task is ............", options: ["determination", "communication", "innovation", "participation"], answer: 0, explanation: "الإرادة القوية لإنهاء مهمة هي determination.", skill: "Vocabulary", source: "كتاب التقييمات، ص 75 — الدرس 4، أداء صفي" },
        { id: "l20-b2", question: "Which action best represents eco-activism?", options: ["organizing a community recycling campaign", "ignoring local waste", "increasing unnecessary consumption", "avoiding all teamwork"], answer: 0, explanation: "حملة إعادة التدوير المجتمعية نشاط بيئي.", skill: "Vocabulary", source: "كتاب التقييمات، ص 75 — الدرس 4، أداء صفي" },
        { id: "l20-b3", question: "Which detail best shows that a project is affordable?", options: ["It is discussed at a conference.", "It uses solar energy.", "Its materials cost less than 3000 Egyptian pounds, which is within the project’s stated budget.", "It has a memorable name."], answer: 2, explanation: "التكلفة ضمن الميزانية تدل على أنه ميسور.", skill: "Reading", source: "كتاب التقييمات، ص 75 — الدرس 4، أداء صفي" },
        { id: "l20-b4", question: "Young environmental leaders can create change through ............", options: ["innovation and community action", "silence and isolation", "waste and overconsumption", "avoiding evidence"], answer: 0, explanation: "الابتكار والعمل المجتمعي يصنعان التغيير.", skill: "Vocabulary", source: "كتاب التقييمات، ص 75 — الدرس 4، أداء صفي" },
        { id: "l20-b5", question: "A group of students designs a low-cost solar device and works with volunteers to install similar devices in their community. What shows that the project combines innovation and collective action?", options: ["The device is expensive", "A new device + working with volunteers to install it", "The students work alone", "The device is never used"], answer: 1, explanation: "جهاز جديد + عمل تطوعي جماعي.", skill: "Reading", source: "كتاب التقييمات، ص 75 — الدرس 4، أداء صفي (قراءة وإجابة)" },
        { id: "l20-b6", question: "What evidence would you need to evaluate whether the project is successful?", options: ["اسم المشروع فقط", "أدلة قابلة للقياس: عدد الأجهزة وعدد الأسر المستفيدة والتكلفة", "لون الجهاز", "عدد الاجتماعات فقط"], answer: 1, explanation: "النجاح يُقاس بأدلة: عدد الأجهزة والأسر والتكلفة.", skill: "Reading", source: "كتاب التقييمات، ص 75 — الدرس 4، أداء صفي (قراءة وإجابة)" },
      ],
      jre: "JRE (كتاب التقييمات، ص 78، المجموعة C): Which creates more lasting environmental change: large-scale projects or repeated small actions? Give judgment, reasoning, and evidence/example.",
      extraTask: "أعدّ مقترحًا قصيرًا لمشروع Eco-Leaders في مدرستك: المشكلة البيئية + الإجراء المقترح + المشاركون + دليل على واقعيته + كيف تقيس نجاحه.",
      checkIn: {
        question: "ما المقصود بـ eco-activism؟",
        options: ["تنظيم حملة بيئية مجتمعية", "تجاهل النفايات", "زيادة الاستهلاك"],
        answer: 0,
        extra: "شرح زيادة: النشاط البيئي عمل جماعي منظم — حملة، أو تركيب أجهزة، أو تنظيف.",
      },
    },
  ],
};

// ================= قائمة وحدات الترم الأول =================
export const UNITS: Unit[] = [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5];

// ================= اختبارات الوحدات 2–5 — 10 أسئلة لكل وحدة (من كتاب التقييمات) =================
export const UNIT_TEST_2: MCQ[] = [
  { id: "t2-1", question: "Leila has decided not to use a phone during meals or before bed. These rules are screen-time ............", options: ["rehearsals", "boundaries", "comparisons", "achievements"], answer: 1, explanation: "قواعد استخدام الهاتف هي boundaries.", skill: "Vocabulary", source: "كتاب التقييمات، ص 17" },
  { id: "t2-2", question: "A game that creates a very strong need to continue playing may be described as ............", options: ["addictive", "mindful", "fulfilling", "authentic"], answer: 0, explanation: "الحاجة القوية للاستمرار تعني addictive.", skill: "Vocabulary", source: "كتاب التقييمات، ص 17" },
  { id: "t2-3", question: "A practice session held before a public performance is called a ............", options: ["rehearsal", "boundary", "pedal stroke", "comparison"], answer: 0, explanation: "جلسة التدريب قبل العرض هي rehearsal.", skill: "Vocabulary", source: "كتاب التقييمات، ص 18" },
  { id: "t2-4", question: "The ability to adjust ideas and try different solutions is called ............", options: ["cognitive flexibility", "social comparison", "withdrawal", "screen dependence"], answer: 0, explanation: "تعديل الأفكار وتجربة حلول مختلفة هي cognitive flexibility.", skill: "Vocabulary", source: "كتاب التقييمات، ص 19" },
  { id: "t2-5", question: "Students enjoy ............ art in their free time. (choose the correct form)", options: ["to create", "creating", "create", "created"], answer: 1, explanation: "بعد enjoy يأتي الفعل + ing.", skill: "Grammar", source: "كتاب التقييمات، ص 19" },
  { id: "t2-6", question: "A teenager who spends most of the day sitting and does very little exercise is described as ............", options: ["inactive", "flexible", "fulfilling", "competitive"], answer: 0, explanation: "قليل الحركة هو inactive.", skill: "Vocabulary", source: "كتاب التقييمات، ص 23" },
  { id: "t2-7", question: "“Many people now have access to computers and the internet.” What does “access” mean in this context?", options: ["the opportunity or right to use something", "the responsibility for taking care of something", "the ability to repair or improve something", "the ownership or possession of something"], answer: 0, explanation: "access = فرصة أو حق الاستخدام.", skill: "Reading", source: "كتاب التقييمات، ص 23" },
  { id: "t2-8", question: "In the phrase “as the morning wore on”, the words “wore on” mean ............", options: ["became more enjoyable", "passed gradually", "ended suddenly", "shone brightly"], answer: 1, explanation: "wore on = مرّ تدريجيًا.", skill: "Vocabulary", source: "كتاب التقييمات، ص 23" },
  { id: "t2-9", question: "“With each pedal stroke, Hady pushed the bicycle farther up the steep road.” What does “pedal stroke” mean in this context?", options: ["a sudden turn of the bicycle handlebars", "a quick use of the bicycle brake", "a complete journey made on a bicycle", "a single push of a bicycle pedal"], answer: 3, explanation: "pedal stroke = دفعة واحدة للدواسة.", skill: "Vocabulary", source: "كتاب التقييمات، ص 24" },
  { id: "t2-10", question: "Which feature is most appropriate in a diary entry about a difficult leisure experience?", options: ["A personal reflection on what the writer learned", "A list of sources and references", "Instructions written in the passive voice", "Only factual information with no feelings"], answer: 0, explanation: "اليوميات تحتاج تأملًا شخصيًا.", skill: "Reading", source: "كتاب التقييمات، ص 24" },
];

export const UNIT_TEST_3: MCQ[] = [
  { id: "t3-1", question: "A historical place that preserves shared experiences and collective identity can be described as a ............", options: ["digital archive", "site of memory", "viral claim", "news report"], answer: 1, explanation: "المكان الذي يحفظ الهوية الجماعية هو site of memory.", skill: "Vocabulary", source: "كتاب التقييمات، ص 36" },
  { id: "t3-2", question: "The columns in the Hypostyle Hall are massive. What is the antonym of “massive”?", options: ["enormous", "tiny", "impressive", "ancient"], answer: 1, explanation: "عكس massive هو tiny.", skill: "Vocabulary", source: "كتاب التقييمات، ص 36" },
  { id: "t3-3", question: "Which sentence uses a prepositional phrase of time correctly?", options: ["Karnak Temple changed at the reigns of several pharaohs.", "Karnak Temple changed on the reigns of several pharaohs.", "Karnak Temple changed during the reigns of several pharaohs.", "Karnak Temple changed along the reigns of several pharaohs."], answer: 2, explanation: "during the reigns هي الصيغة الصحيحة.", skill: "Grammar", source: "كتاب التقييمات، ص 36" },
  { id: "t3-4", question: "A person who selects, organizes, and explains objects in a museum is a ............", options: ["representative", "curator", "journalist", "visitor"], answer: 1, explanation: "أمين المجموعة هو curator.", skill: "Vocabulary", source: "كتاب التقييمات، ص 37" },
  { id: "t3-5", question: "Objects arranged according to the order in which events happened are displayed in ............ order.", options: ["selective", "chronological", "remarkable", "accessible"], answer: 1, explanation: "الترتيب الزمني هو chronological.", skill: "Vocabulary", source: "كتاب التقييمات، ص 37" },
  { id: "t3-6", question: "Which word describes something that is available in several different languages?", options: ["multilingual", "colossal", "interactive", "breathtaking"], answer: 0, explanation: "متعدد اللغات هو multilingual.", skill: "Vocabulary", source: "كتاب التقييمات، ص 37" },
  { id: "t3-7", question: "Rahma, don’t trust some viral posts; they may contain false claims even if they are widely liked and shared by thousands. Which meaning best matches “claims” as used here?", options: ["Statements that ask people to accept or support something", "statements that something is true, even without proof", "verified and scientifically proven research facts", "formal job applications submitted to a company"], answer: 1, explanation: "claim = تصريح بأن شيئًا صحيح حتى بلا دليل.", skill: "Reading", source: "كتاب التقييمات، ص 41" },
  { id: "t3-8", question: "The word “trivial” in this context “The dispute was a trivial matter that didn’t affect our friendship.” means ............", options: ["the dispute was crucial", "the dispute was serious", "the dispute was not serious or significant", "the dispute was influential"], answer: 2, explanation: "trivial = غير جدي أو غير مهم.", skill: "Vocabulary", source: "كتاب التقييمات، ص 41" },
  { id: "t3-9", question: "The old glass bottle was so ............ that staff carried it carefully.", options: ["remarkable", "fragile", "submerged", "accurate"], answer: 1, explanation: "زجاجة قديمة هشة: fragile.", skill: "Vocabulary", source: "كتاب التقييمات، ص 42" },
  { id: "t3-10", question: "Photographs, maps, and notes provide ............ of discoveries.", options: ["accuracy", "documentation", "excavation", "tradition"], answer: 1, explanation: "الصور والخرائط والملاحظات توثيق.", skill: "Vocabulary", source: "كتاب التقييمات، ص 42" },
];

export const UNIT_TEST_4: MCQ[] = [
  { id: "t4-1", question: "Food that remains after a meal and can still be eaten is called ............", options: ["storage", "leftover food", "brand loyalty", "digital data"], answer: 1, explanation: "الطعام المتبقي الصالح هو leftover food.", skill: "Vocabulary", source: "كتاب التقييمات، ص 50" },
  { id: "t4-2", question: "In the formal report, “significantly” most nearly means ............", options: ["in an important or noticeable way", "without any change", "in a confusing way", "only for a short time"], answer: 0, explanation: "significantly = بشكل مهم وملحوظ.", skill: "Vocabulary", source: "كتاب التقييمات، ص 50" },
  { id: "t4-3", question: "Which sentence uses fronting correctly to emphasize a cause?", options: ["Bread goes bad quickly as a result of poor storage.", "As a result of poor storage, bread goes bad quickly.", "As a result poor storage, bread quickly goes bad.", "Bread as a result of poor storage goes bad quickly."], answer: 1, explanation: "تقديم عبارة السبب أولًا هو fronting الصحيح.", skill: "Grammar", source: "كتاب التقييمات، ص 50" },
  { id: "t4-4", question: "A strong preference for repeatedly buying products from the same company is called brand ............", options: ["storage", "loyalty", "urgency", "consumption"], answer: 1, explanation: "الولاء للعلامة هو brand loyalty.", skill: "Vocabulary", source: "كتاب التقييمات، ص 51" },
  { id: "t4-5", question: "“A brand is more than a logo.” This means it ............", options: ["guarantees that every product is high quality", "connects products with feelings, identity, and belonging", "always makes a product less expensive", "prevents consumers from comparing products"], answer: 1, explanation: "العلامة تربط المنتج بالمشاعر والهوية.", skill: "Reading", source: "كتاب التقييمات، ص 51" },
  { id: "t4-6", question: "Which sentence best develops a positive point in a review?", options: ["The app has several sections.", "The app became popular last year.", "It helps users access information quickly.", "The app loads slowly on many phones."], answer: 2, explanation: "الوصول السريع للمعلومات نقطة إيجابية.", skill: "Writing", source: "كتاب التقييمات، ص 55" },
  { id: "t4-7", question: "Don’t ............ for hours before sleeping. It may affect your rest.", options: ["access", "notify", "concentrate", "scroll"], answer: 3, explanation: "لا تمرّر لساعات قبل النوم.", skill: "Vocabulary", source: "كتاب التقييمات، ص 55" },
  { id: "t4-8", question: "I use a fitness ............ to count my steps every day.", options: ["notification", "concentration", "app", "access"], answer: 2, explanation: "تطبيق اللياقة هو app.", skill: "Vocabulary", source: "كتاب التقييمات، ص 55" },
  { id: "t4-9", question: "Choose the grammatically correct sentence.", options: ["He has write a report for the manager.", "He have written a report for the manager.", "He has written a report for the manager.", "He has writing a report for the manager."], answer: 2, explanation: "المضارع التام: has + written.", skill: "Grammar", source: "كتاب التقييمات، ص 56" },
  { id: "t4-10", question: "Choose the grammatically correct sentence.", options: ["The science project have been sign by the teacher.", "The science project has been sign by the teacher.", "The science project have signed by the teacher.", "The science project has been signed by the teacher."], answer: 3, explanation: "المبني للمجهول في التام: has been + signed.", skill: "Grammar", source: "كتاب التقييمات، ص 57" },
];

export const UNIT_TEST_5: MCQ[] = [
  { id: "t5-1", question: "The greenhouse effect happens when gases in the atmosphere ............ heat.", options: ["trap", "recycle", "remove", "divide"], answer: 0, explanation: "الغازات تحبس الحرارة: trap.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69" },
  { id: "t5-2", question: "The variety of plant and animal life in an area is called ............", options: ["intensity", "biodiversity", "fraction", "consensus"], answer: 1, explanation: "تنوع الحياة هو biodiversity.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69" },
  { id: "t5-3", question: "A general agreement among a group of people is a ............", options: ["consensus", "hurricane", "fraction", "bleaching"], answer: 0, explanation: "الاتفاق العام هو consensus.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69" },
  { id: "t5-4", question: "The process in which oceans become more acidic is called ............", options: ["acidification", "irrigation", "adaptation", "conservation"], answer: 0, explanation: "تحمض المحيطات هو acidification.", skill: "Vocabulary", source: "كتاب التقييمات، ص 69" },
  { id: "t5-5", question: "Which connector is followed by a noun phrase?", options: ["because", "since", "due to", "therefore"], answer: 2, explanation: "due to يتبعها اسم.", skill: "Grammar", source: "كتاب التقييمات، ص 69" },
  { id: "t5-6", question: "Solar photovoltaic panels convert sunlight into ............", options: ["electricity", "fossil fuel", "coal", "natural gas"], answer: 0, explanation: "الألواح تحوّل الضوء إلى كهرباء.", skill: "Vocabulary", source: "كتاب التقييمات، ص 70" },
  { id: "t5-7", question: "Wind turbines harness the ............ energy of wind.", options: ["kinetic", "chemical", "nuclear", "stored"], answer: 0, explanation: "طاقة حركة الرياح kinetic.", skill: "Vocabulary", source: "كتاب التقييمات، ص 70" },
  { id: "t5-8", question: "Which source uses the Earth’s heat?", options: ["hydro", "solar", "geothermal", "wind"], answer: 2, explanation: "الحرارة الأرضية geothermal.", skill: "Vocabulary", source: "كتاب التقييمات، ص 70" },
  { id: "t5-9", question: "The state of knowing about and understanding an issue is ............", options: ["awareness", "recycling", "emissions", "efficiency"], answer: 0, explanation: "الوعي بالقضية هو awareness.", skill: "Vocabulary", source: "كتاب التقييمات، ص 74" },
  { id: "t5-10", question: "A strong will to finish a task is ............", options: ["determination", "communication", "innovation", "participation"], answer: 0, explanation: "الإرادة القوية لإنهاء مهمة هي determination.", skill: "Vocabulary", source: "كتاب التقييمات، ص 75" },
];

// ================= التقييمات الأسبوعية للوحدات 2–5 — نماذج A/B/C من كتاب التقييمات =================
export const WEEKLY_MODELS_2 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 20 و29)", items: ["اختيار من متعدد: A clear limit on device use is a (boundary / rehearsal / achievement / comparison).", "اختيار من متعدد: Complete absorption in a meaningful activity is (flow / withdrawal / screen dependence / boundary).", "قراءة: Karim — كيف يساعده الحد الزمني (ساعة واحدة) ولماذا قد يكون تعلم الجيتار نشاطًا مُرضيًا؟", "قصة: A state of deep absorption and loss of awareness of time is (flow / access / withdrawal / boundary).", "قصة: Challenger’s evidence includes a sketchbook, a damaged photograph, and (a wing fragment / a newspaper / a map of London / a fossil collection from a museum).", "JRE للقصة: Was Challenger justified in keeping the exact location of the plateau secret?"] },
  { id: "B", title: "النموذج B — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 20 و29–30)", items: ["اختيار من متعدد: A game that creates a strong need to keep playing may be (addictive / authentic / mindful / fulfilling).", "اختيار من متعدد: A practice before a performance is a (rehearsal / boundary / comparison / withdrawal).", "قراءة: Maya — حدد عادتين تدعمان تطورها الإبداعي واشرح كيف تساعد كل منهما.", "قصة: The ability to adjust ideas and try different solutions is (cognitive flexibility / screen dependence / access / competition).", "قصة: Maple White’s drawing resembles a prehistoric (stegosaurus / bird / bat / fish).", "JRE للقصة: Can Challenger be a trustworthy scientist despite his aggressive behavior?"] },
  { id: "C", title: "النموذج C — الدروسان 3 و4 + القصة (كتاب التقييمات، ص 21 و26 و30)", items: ["اختيار من متعدد: Being fully aware and deliberate is (mindful / addictive / careless / passive).", "اختيار من متعدد: The ability to adjust ideas and try new solutions is (cognitive flexibility / screen dependence / withdrawal / comparison).", "قراءة: Mariam — حدد قوتين واقترح تغييرًا واحدًا بدليل من الملف.", "قراءة: Omar — ماذا يقول تفضيله للمشي مع الأصدقاء عن المتعة والمشاركة طويلة المدى؟", "JRE: Can a difficult physical leisure experience still be meaningful?", "JRE للقصة: Was Challenger justified in keeping the location secret?"] },
];

export const WEEKLY_MODELS_3 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 39 و48)", items: ["اختيار من متعدد: A place preserving shared identity is a (site of memory / viral claim / archive post / report).", "اختيار من متعدد: A person who selects museum objects is a (curator / journalist / visitor / representative).", "إكمال: Karnak changed ______ the reigns of several pharaohs. (during / at / on / along)", "قراءة: متحف يرتب معروضاته حسب التاريخ ويقدم شروحًا بلغات عدة — حدد ميزتين تساعدان المتحف على رواية التاريخ بوضوح.", "JRE: Do museums preserve identity as well as objects?", "JRE للقصة: Was forming a team with such different personalities a wise decision?"] },
  { id: "B", title: "النموذج B — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 39 و48)", items: ["اختيار من متعدد: Objects arranged by time are in (chronological / selective / remarkable / accessible) order.", "اختيار من متعدد: “Massive” is opposite in meaning to (tiny / enormous / ancient / impressive).", "إكمال: ______ its large size, the museum can guide visitors through a clear story. (Despite / Although / But / However)", "قراءة: موقع تاريخي فيه نقوش من عصور عدة — ما الذي يجعله موقع ذاكرة؟ اذكر تفصيلين.", "JRE: Is chronological display the best way for a museum to tell a historical story?", "JRE للقصة: Identify one moment when Summerlee’s skepticism protects scientific reasoning and one moment when it may delay agreement."] },
  { id: "C", title: "النموذج C — الدروسان 3 و4 + القصة (كتاب التقييمات، ص 40 و45 و49)", items: ["اختيار من متعدد: Labels in several languages are (multilingual / colossal / selective / fragile).", "اختيار من متعدد: Safeguarding objects for the future is (conservation / accumulation / framing / excavation).", "إكمال: ______ some visitors prefer smaller museums, large museums can offer wider collections. (Although / Despite / But / However)", "قراءة: متحف يعرض آثارًا قديمة بلا تواريخ أو شروح — اشرح طريقتين يضعف بهما ذلك قصة الزوار.", "JRE: Should historical sites be treated mainly as tourist attractions or as sites of memory?", "JRE للقصة: Was Challenger’s decision to hide his plan to join the expedition sensible?"] },
];

export const WEEKLY_MODELS_4 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 53 و63)", items: ["اختيار من متعدد: Food remaining after a meal is (leftover food / storage / digital data / brand loyalty).", "اختيار من متعدد: Repeatedly choosing the same company shows brand (loyalty / urgency / storage / consumption).", "اختيار fronting الصحيح: (As a result of poor storage, bread goes bad quickly. / As a result poor storage, bread quickly goes bad.)", "قراءة: عائلة تشتري أكثر من حاجتها وتفهم ملصقات «best before» خطأً — حدد سببين للهدر وقدّم توصية واقعية.", "JRE: Do brand names influence teenagers more than product quality?", "JRE للقصة: Who handles danger more responsibly during the journey: Lord John or Challenger?"] },
  { id: "B", title: "النموذج B — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 53–54 و63)", items: ["اختيار من متعدد: “Significantly” means (in an important or noticeable way / without change / confusingly / briefly).", "اختيار من متعدد: A brand can connect products with feelings, identity and (belonging / excavation / storage / access).", "إكمال بالصيغة الصحيحة: Good service can make customers more ______ to a shop. (loyalty)", "قراءة: مقصف مدرسي يسجل كميات كبيرة من طعام لم يُمس كل يوم — اقترح سببين محتملين وإجراءين عمليين.", "JRE: Should consumers resist brand pressure when a cheaper unbranded product has the same quality?", "JRE للقصة: Do Lord John’s past actions help explain Gomez’s betrayal?"] },
  { id: "C", title: "النموذج C — الدروسان 3 و4 + القصة (كتاب التقييمات، ص 54 و60 و64)", items: ["اختيار من متعدد: “Only three left!” creates (urgency / generosity / belonging / confusion).", "اختيار من متعدد: A balanced review should include (benefits and drawbacks / only praise / only complaints / no recommendation).", "إكمال: Stop ______ and finish your homework first. (scroll)", "قراءة: مستخدم يحب تطبيقًا لوصوله السريع للمعلومات لكن التنبيهات المتكررة تضيع وقته — اذكر فائدة وعيبين وتوصية مناسبة.", "JRE: Can mindful consumption help teenagers make freer choices?", "JRE للقصة: Was crossing the tree bridge worth the physical risk?"] },
];

export const WEEKLY_MODELS_5 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 72 و81)", items: ["اختيار من متعدد: An area with many different kinds of plants and animals has rich ______. (biodiversity / intensity / fraction / consensus)", "اختيار من متعدد: Which modal verb is most commonly used to give advice or make a recommendation? (should / might / can / could)", "إعادة كتابة برابط سبب: “The ice melts. Sea levels rise.”", "إكمال: Battery storage technology ______ solve intermittency, but this is not certain.", "JRE: Should governments invest urgently in renewable energy?", "JRE للقصة: Is scientific curiosity mainly a strength or a danger in Chapter 5?"] },
  { id: "B", title: "النموذج B — الدروسان 1 و2 + القصة (كتاب التقييمات، ص 72 و81)", items: ["اختيار من متعدد: A general agreement is a (consensus / hurricane / fraction / bleaching).", "اختيار من متعدد: Geothermal energy uses (Earth’s heat / moving water / sunlight / coal).", "إكمال: ______ the planet is warming, glaciers are melting faster.", "إكمال: Schools ______ consider installing solar panels. (recommendation)", "JRE: Can renewable energy significantly reduce the effects of the climate crisis?", "JRE للقصة: Has Challenger’s scientific claim been convincingly proved by the discoveries in Chapter 5?"] },
  { id: "C", title: "النموذج C — الدروسان 3 و4 + القصة (كتاب التقييمات، ص 72–73 و78 و82)", items: ["اختيار من متعدد: Ocean acidification means oceans become more (acidic / fertile / stable / dry).", "اختيار من متعدد: A leaflet should usually include a clear (call to action / fictional climax / dialogue / secret).", "إكمال: ______ the extreme heat, crops failed.", "إكمال: Solar energy ______ power entire cities by 2050. (possibility/potential)", "JRE: Which is more important for a sustainable energy future: technology or public action?", "JRE للقصة: Were the explorers careful enough when they approached the pterodactyl rookery?"] },
];

// ================= الواجبات المنزلية للوحدات 2–5 — من كتاب التقييمات =================
export const HOME_ASSESSMENTS_2 = [
  { lessonId: "lesson-5", title: "الدرس 1 — أداء منزلي", task: "True/False مع تبرير: (أ) الشاشات بلا أي أثر على الصحة النفسية أو الحياة اليومية للمراهقين. (ب) أخذ استراحات منتظمة من الشاشات يقلل التركيز ويُضعف جودة النوم.", source: "كتاب التقييمات، ص 18" },
  { lessonId: "lesson-6", title: "الدرس 2 — أداء منزلي", task: "اقرأ ملف مايا (ترسم عدة أمسيات أسبوعيًا وتحضر بروفة مسرحية كل خميس): حدد عادتين تدعمان تطورها الإبداعي واشرح كيف تساعد كل منهما، وأي عادة تساعدها أكثر على دخول حالة flow؟", source: "كتاب التقييمات، ص 19" },
  { lessonId: "lesson-7", title: "الدرس 3 — أداء منزلي", task: "اختيار من متعدد + Word Formation: inactive / access / access barrier + significant / participate / competitive.", source: "كتاب التقييمات، ص 23" },
  { lessonId: "lesson-8", title: "الدرس 4 — أداء منزلي (فقرة الرأي الرسمية)", task: "مقال تحليلي 150–180 كلمة: مدرستك تخطط لمشروع واحد لتشجيع النشاط البدني (نوادٍ رياضية مجانية بعد الحصص / جلسات نشاط في الفسح / تحدٍّ للياقة / طرق مشي وركوب دراجات مريحة) — أي مشروع يُختار ومن المسؤول عن نجاحه؟", source: "كتاب التقييمات، ص 24" },
  { lessonId: "story-ch2", title: "القصة — الفصل 2، أداء منزلي", task: "JRE: هل مالون محق في تصديق تشالنجر بنهاية الفصل؟ + هل يمكن اعتبار تشالنجر عالمًا موثوقًا رغم سلوكه الفظ والعنيف؟", source: "كتاب التقييمات، ص 27–28" },
];

export const HOME_ASSESSMENTS_3 = [
  { lessonId: "lesson-9", title: "الدرس 1 — أداء منزلي (فقرة الرأي الرسمية)", task: "فقرة تحليلية 150–180 كلمة: اختر موقعًا تاريخيًا مصريًا، صف مكانه واشرح أهميته التاريخية والذاكرة التي يحفظها ولماذا يهم حتى اليوم، مع ثلاث عبارات ظرفية للمكان والزمن على الأقل.", source: "كتاب التقييمات، ص 37" },
  { lessonId: "lesson-10", title: "الدرس 2 — أداء منزلي", task: "مطابقة مفردات من النص: artifact / curator / dynasty / conservation / accessible / chronological — عن المتحف الكبير ومجموعته.", source: "كتاب التقييمات، ص 38" },
  { lessonId: "lesson-11", title: "الدرس 3 — أداء منزلي", task: "إكمال بالصيغة الصحيحة: verify / literacy / consistently / claims — قبل مشاركة محتوى تاريخي.", source: "كتاب التقييمات، ص 42" },
  { lessonId: "lesson-12", title: "الدرس 4 — أداء منزلي (مقال نقاشي)", task: "مقال نقاشي 150–180 كلمة: كيف تنقل السوشيال ميديا الاكتشافات المصرية إلى العالم؟", source: "كتاب التقييمات، ص 43" },
  { lessonId: "story-ch3", title: "القصة — الفصل 3، أداء منزلي", task: "JRE: هل تكوين فريق بشخصيات مختلفة قرار حكيم؟ + هل شكّ سمرلي قيّم للبعثة؟", source: "كتاب التقييمات، ص 46–47" },
];

export const HOME_ASSESSMENTS_4 = [
  { lessonId: "lesson-13", title: "الدرس 1 — أداء منزلي (تقرير رسمي)", task: "تقرير رسمي 150–180 كلمة عن هدر الطعام في مدرستك أو بيتك أو مجتمعك: سببان رئيسيان + توصيتان واقعيتان + خاتمة واضحة + مثال واحد على fronting.", source: "كتاب التقييمات، ص 51" },
  { lessonId: "lesson-14", title: "الدرس 2 — أداء منزلي (مقال رأي)", task: "مقال رأي 150–180 كلمة: «هل أسماء العلامات تؤثر في المراهقين أكثر من جودة المنتج؟» — عنوان قصير + رأي واضح + سببان بأمثلة + تنازل واحد + خاتمة قوية.", source: "كتاب التقييمات، ص 52" },
  { lessonId: "lesson-15", title: "الدرس 3 — أداء منزلي (مراجعة)", task: "مراجعة 150–180 كلمة عن تطبيق سوشيال ميديا أو منصة رقمية: انطباع عام + فائدتان بأمثلة + عيبان (منها أثر التصميم على الوقت والانتباه) + توصية واضحة ولمن يناسب.", source: "كتاب التقييمات، ص 56" },
  { lessonId: "lesson-16", title: "الدرس 4 — أداء منزلي (قراءة)", task: "اقرأ نص «The Evolution of Retail: From Shopping Streets to the Metaverse» وأجب: ما معنى 24/7 availability؟ وما مرادف curb؟ وكيف يختلف التسوق الاجتماعي في الماضي عن التسوق أونلاين اليوم؟ ولماذا ينصح الخبراء بانتظار 24 ساعة؟", source: "كتاب التقييمات، ص 57–58" },
  { lessonId: "story-ch4", title: "القصة — الفصل 4، أداء منزلي", task: "JRE: هل يستحق زامبو أن يُعد من أبطال البعثة؟ + هل أفعال اللورد جون الماضية تفسّر خيانة جوميز؟", source: "كتاب التقييمات، ص 61–62" },
];

export const HOME_ASSESSMENTS_5 = [
  { lessonId: "lesson-17", title: "الدرس 1 — أداء منزلي (فقرة جدلية)", task: "فقرة جدلية 150–180 كلمة: «الإنسان مسؤول أساسًا عن تغير المناخ» — ادعاء واضح + أسباب/أدلة + الاعتراف بوجهة نظر مخالفة + رابطان للسبب والنتيجة على الأقل.", source: "كتاب التقييمات، ص 70" },
  { lessonId: "lesson-18", title: "الدرس 2 — أداء منزلي (نشرة)", task: "اكتب محتوى نشرة معلوماتية بعنوان «Power Your Future with Renewable Energy»: عنوان جذاب + عنوانان فرعيان + نقاط مختصرة + فعلان ناقصان على الأقل + دعوة واضحة للعمل.", source: "كتاب التقييمات، ص 71" },
  { lessonId: "lesson-19", title: "الدرس 3 — أداء منزلي (فقرة جدلية)", task: "فقرة جدلية 150–180 كلمة: «المشاريع الحكومية أكثر فاعلية من الأفعال الفردية في حماية بيئة مصر» — ادعاء واضح + أدلة من مشاريع مصر الخضراء + تنازل + ظروف درجة وتكرار.", source: "كتاب التقييمات، ص 74" },
  { lessonId: "lesson-20", title: "الدرس 4 — أداء منزلي (مقترح مشروع)", task: "أعدّ مقترحًا قصيرًا لمشروع Eco-Leaders في مدرستك: المشكلة البيئية + الإجراء المقترح + المشاركون + دليل على واقعيته + كيف تقيس نجاحه.", source: "كتاب التقييمات، ص 76" },
  { lessonId: "story-ch5", title: "القصة — الفصل 5، أداء منزلي", task: "JRE: هل أُثبت ادعاء تشالنجر العلمي للمستكشفين الآخرين بهذه المرحلة؟ + هل الفضول العلمي قوة أم خطر في هذا الفصل؟", source: "كتاب التقييمات، ص 79–80" },
];

// ================= قصة The Lost World — الفصول 2–10 (من كتاب القصة) =================
export type StoryChapter = {
  book: string;
  totalChapters: number;
  chapterNumber: number;
  chapterTitle: string;
  source: string;
  summary: string;
  image?: string;
  characters: { name: string; role: string }[];
  summative: string[];
  jre: string[];
  assessmentQuestions?: string[];
  note?: string;
  // محتوى المعاصر للفصل (الفصول 1–5 فقط) — يُملأ من lib/moasser-data.ts:
  moasserVocabulary?: { word: string; meaningAr: string; example?: string; source: string }[];
  moasserNotes?: string[];
  moasserPractice?: { question: string; questionAr?: string; answer?: string | null; answerAr?: string | null; source: string }[];
};

// محتوى المعاصر لكل فصل (1–5) — من lib/moasser-data.ts.
// يُستخدم في صفحة القصة لعرض كلمات الفصل بالمعاني العربية وتدريباته.
export function moasserForChapter(chapterNumber: number) {
  return MOASSER_STORY_CHAPTERS.find((c) => c.chapter === chapterNumber);
}

export { MOASSER_STORY_CHAPTERS, MOASSER_APPENDIX, MOASSER_UNIT_ITEMS, MOASSER_WRITING, MOASSER_REVIEWS } from "./moasser-data";
export type { MoasserWord, MoasserPracticeItem, MoasserChapter, MoasserAppendixSection } from "./moasser-data";

export const STORY_CHAPTERS_2_10: StoryChapter[] = [
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 2,
    chapterTitle: "Professor Challenger's Secret",
    source: "كتاب القصة، PDF صفحات 9–15 (الصفحات المطبوعة 9–15)",
    summary:
      "يكشف تشالنجر أن مالون صحفي فيتشاجر معه ويتدحرجان إلى الشارع، لكن مالون يرفض تقديم شكوى للشرطة فيحترمه تشالنجر ويدعوه للداخل. يعرض عليه دفتر رسم مابل وايت الأمريكي المحتضر: جروف حمراء عالية وبرج صخري بشجرة، ورسم حيوان ضخم بألواح على ظهره يشبه الستيجوصور. ثم صورة تالفة تظهر شكلًا مجنحًا غريبًا على الشجرة، وقطعة جناح بعظم وغشاء جاف — تيروصور (pterodactyl). يشرح تشالنجر نظريته: الهضبة معزولة منذ زمن طويل بجرافها العالية، فبقيت فيها حيوانات ما قبل التاريخ. يرفض كشف المكان الدقيق لأن الناس اتهموه بتزوير الصور. يبدأ مالون يصدقه، ويدعوه تشالنجر لحضور محاضرة في معهد علم الحيوان في المساء التالي.",
    image: "/images/story-ch1-malone-challenger.webp",
    characters: [
      { name: "Edward Malone", role: "الراوي — يعترف بأنه صحفي، ويتحول من الشك إلى التصديق التدريجي" },
      { name: "Professor George Edward Challenger", role: "يعرض أدلة مابل وايت ويشرح نظرية الهضبة المعزولة" },
      { name: "Maple White", role: "أمريكي محتضر وجده تشالنجر في الأمازون — صاحب دفتر الرسم" },
      { name: "Policeman", role: "يصل بعد الشجار ويسأل عما حدث" },
    ],
    summative: [
      "Why does Challenger invite Malone back into the house after their fight?",
      "Explain how Maple White's sketchbook, the damaged photograph, and the wing fragment support Challenger's claim.",
      "Explain Challenger's theory about how prehistoric animals could survive on the isolated plateau.",
      "Analyze how Challenger's difficult personality may make people doubt a story that may actually be true.",
      "Analyze how Malone's attitude changes from skepticism to growing belief during the chapter.",
      "Why are the different pieces of evidence more convincing together than any one piece would be alone?",
      "Evaluate Challenger's decision to keep the exact location of the plateau secret. Was he justified? Give reasons.",
      "Evaluate the effect of Challenger's violent behavior on his scientific credibility. Does it weaken his case? Explain.",
    ],
    jre: [
      "Is Malone justified in believing Challenger by the end of the chapter? — حكم + تبرير + دليل من الأدلة التي عرضها تشالنجر.",
      "Can Challenger be considered a trustworthy scientist despite his rude and aggressive behavior? — افصل بين شخصيته وجودة أدلته، بدليلين على الأقل.",
    ],
    assessmentQuestions: [
      "Why does Challenger invite Malone back into the house after their fight? (كتاب التقييمات، ص 27)",
      "Explain how Maple White’s sketchbook, the damaged photograph, and the wing fragment support Challenger’s claim. (كتاب التقييمات، ص 27)",
      "Explain Challenger’s theory about how prehistoric animals could survive on the isolated plateau. (كتاب التقييمات، ص 27)",
      "Analyze how Challenger’s difficult personality may make people doubt a story that may actually be true. (كتاب التقييمات، ص 27)",
      "Analyze how Malone’s attitude changes from skepticism to growing belief during the chapter. (كتاب التقييمات، ص 28)",
      "Why are the different pieces of evidence more convincing together than any one piece would be alone? (كتاب التقييمات، ص 28)",
      "Evaluate Challenger’s decision to keep the exact location of the plateau secret. Was he justified? (كتاب التقييمات، ص 28)",
      "Evaluate the effect of Challenger’s violent behavior on his scientific credibility. (كتاب التقييمات، ص 28)",
    ],
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 3,
    chapterTitle: "The Expedition Is Chosen",
    source: "كتاب القصة، PDF صفحات 16–22 (الصفحات المطبوعة 16–22)",
    summary:
      "في قاعة محاضرات معهد علم الحيوان يذكر المحاضر قصص حيوانات ما قبل التاريخ الباقية في مناطق نائية فيضحك الحضور، فيقف تشالنجر مدافعًا عن الدليل. يتحداه البروفيسور سمرلي — عالم نحيف مسن حاد الصوت — أن يحدد المكان ويقدم دليلًا قابلًا للاختبار، فيقبل سمرلي الذهاب بنفسه. يتطوع مالون علنًا، ويقف معه اللورد جون روكستون، المستكشف الشهير الذي يعرف الأمازون وله أعداء من جماعة بيدرو لوبيز لتجارة المطاط. يزور مالون جلاديس قبل السفر فيقول إنه يتمنى أن يستغل الفرصة جيدًا — لا ليفوز بإعجابها فقط. في البرازيل يستأجرون زامبو القوي المخلص وجوميز ومانويل وبحارة محليين. في ماناوس يفتحون تعليمات تشالنجر عند الظهر في 15 يوليو فيجدون ورقة بيضاء، ثم يدخل تشالنجر بنفسه: سافر سرًا ليقودهم بنفسه لأن ذاكرته أدق من أي تعليمات مكتوبة.",
    characters: [
      { name: "Professor Summerlee", role: "عالم نحيف مسن متشكك — يقبل اختبار ادعاءات تشالنجر بنفسه" },
      { name: "Lord John Roxton", role: "مستكشف وصياد مشهور يعرف الأمازون — يتطوع للبعثة" },
      { name: "Edward Malone", role: "يتطوع علنًا للرحلة، ويتغير دافعه قبل وداع جلاديس" },
      { name: "Professor George Edward Challenger", role: "يرسل ورقة بيضاء ثم يظهر في ماناوس ليقود البعثة سرًا" },
      { name: "Gladys Hungerton", role: "يودعها مالون قبل السفر — دافعه يتغير من إعجابها إلى الشجاعة الحقيقية" },
      { name: "Zambo", role: "رجل ضخم مرح قوي مخلص وعملي — أهم من استأجروه في بارا" },
      { name: "Gomez", role: "بحار نهري خبير — أخوه بيدرو لوبيز" },
      { name: "Manuel", role: "بحار نهري خبير" },
    ],
    summative: [
      "Explain why Professor Summerlee agrees to test Challenger’s claims in person.",
      "How do Malone and Lord John Roxton become members of the expedition?",
      "Explain why Challenger sends a blank sheet of paper and then appears in Manaos himself.",
      "Analyze the contrast between Challenger and Summerlee. How might their different personalities affect the expedition?",
      "How do the four main members of the expedition bring different strengths to the team?",
      "Analyze how Malone’s final conversation with Gladys before leaving England shows a change in his motivation.",
      "Evaluate Malone’s decision to volunteer publicly for the journey. Was it courageous, impulsive, or both? Explain.",
      "Evaluate Challenger’s decision to hide his plan to join the expedition. Was his secrecy sensible or unnecessary? Give reasons.",
    ],
    jre: [
      "Was forming a team with such different personalities a wise decision? — حكم + تبرير + دليل عن عضوين على الأقل من الفريق.",
      "Is Summerlee’s skepticism valuable to the expedition? — حكم + تبرير + دليل من الاجتماع أو الاستعدادات.",
    ],
    assessmentQuestions: [
      "Explain why Professor Summerlee agrees to test Challenger’s claims in person. (كتاب التقييمات، ص 46)",
      "How do Malone and Lord John Roxton become members of the expedition? (كتاب التقييمات، ص 46)",
      "Explain why Challenger sends a blank sheet of paper and then appears in Manaos himself. (كتاب التقييمات، ص 46)",
      "Analyze the contrast between Challenger and Summerlee. How might their different personalities affect the expedition? (كتاب التقييمات، ص 46)",
      "How do the four main members of the expedition bring different strengths to the team? (كتاب التقييمات، ص 47)",
      "Analyze how Malone’s final conversation with Gladys before leaving England shows a change in his motivation. (كتاب التقييمات، ص 47)",
      "Evaluate Malone’s decision to volunteer publicly for the journey. Was it courageous, impulsive, or both? (كتاب التقييمات، ص 47)",
      "Evaluate Challenger’s decision to hide his plan to join the expedition. Was his secrecy sensible or unnecessary? (كتاب التقييمات، ص 47)",
    ],
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 4,
    chapterTitle: "Into the Unknown",
    source: "كتاب القصة، PDF صفحات 23–29 (الصفحات المطبوعة 23–29)",
    summary:
      "يبحر الفريق في الأمازون على متن الباخرة إزميرالدا، ثم يتركها عند قرية نهرية لضيق النهر ويكمل بالزوارق ثم سيرًا على الأقدام. في اليوم التاسع يرون شكلًا رماديًا ضخمًا يطير — تيروصور في نظر تشالنجر، وطائر كبير في نظر سمرلي، واللورد جون يعترف أنه لم يرَ طائرًا بهذا الشكل. يصلون للجروف الحمراء كما رسمها مابل وايت، ويجدون برجًا صخريًا منفصلًا بشجرة على قمته. يقطعون الشجرة فتسقط جسرًا فوق الهوة، ويعبر الأربعة إلى الهضبة. ثم يسمعون صوت تكسر: جوميز دفع الشجرة من البرج انتقامًا لأخيه بيدرو لوبيز الذي قتله اللورد جون — فأصبحوا محاصرين بلا طريق للنزول. لكن زامبو بقي مخلصًا بالأسفل، وتسلق البرج المقابل ووعد بمساعدتهم بالطعام والذخيرة عبر حبل رفيع.",
    characters: [
      { name: "Edward Malone", role: "الراوي — يعبر الجسر ثالثًا بعد تشالنجر وسمرلي" },
      { name: "Professor George Edward Challenger", role: "يقود الطريق ويصر على العبور أولًا" },
      { name: "Professor Summerlee", role: "متشكك حتى أمام الجروف — «الجروف موجودة، هذا كل ما يثبته»" },
      { name: "Lord John Roxton", role: "يهدئ الخلافات ويعبر الجسر أخيرًا بهدوء — ماضيه مع بيدرو لوبيز سبب الخيانة" },
      { name: "Gomez", role: "يدمر جسر الشجرة انتقامًا لأخيه بيدرو لوبيز" },
      { name: "Zambo", role: "يبقى مخلصًا بالأسفل ويساعد الفريق بالطعام والذخيرة" },
      { name: "Pedro Lopez", role: "أخو جوميز — قتله اللورد جون في صراع سابق (يُذكر ولا يظهر)" },
    ],
    summative: [
      "Explain why the explorers leave the Esmeralda and continue by canoe and later on foot.",
      "Explain how the explorers use the tree on the rock tower to reach the plateau.",
      "Why does Gomez destroy the tree bridge after the explorers cross it?",
      "How are Zambo and Gomez presented as contrasting examples of loyalty and betrayal?",
      "Analyze how the sighting of the strange flying creature develops the conflict between evidence and scepticism.",
      "Evaluate the explorers’ decision to cross the tree bridge. Was the scientific goal worth the physical risk? Give reasons.",
    ],
    jre: [
      "Does Zambo deserve to be considered one of the heroes of the expedition? — حكم + تبرير + دليل من أفعاله بعد الخيانة.",
      "Do Lord John’s past actions help explain Gomez's betrayal? — حكم + تبرير + دليل عن بيدرو لوبيز وجوميز والمحاصرين.",
    ],
    assessmentQuestions: [
      "Explain why the explorers leave the Esmeralda and continue by canoe and later on foot. (كتاب التقييمات، ص 61)",
      "Explain how the explorers use the tree on the rock tower to reach the plateau. (كتاب التقييمات، ص 61)",
      "Why does Gomez destroy the tree bridge after the explorers cross it? (كتاب التقييمات، ص 61)",
      "How are Zambo and Gomez presented as contrasting examples of loyalty and betrayal? (كتاب التقييمات، ص 62)",
      "Analyze how the sighting of the strange flying creature develops the conflict between evidence and scepticism. (كتاب التقييمات، ص 62)",
      "Evaluate the explorers’ decision to cross the tree bridge. Was the scientific goal worth the physical risk? (كتاب التقييمات، ص 62)",
    ],
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 5,
    chapterTitle: "Trapped in the Lost World",
    source: "كتاب القصة، PDF صفحات 30–36 (الصفحات المطبوعة 30–36)",
    summary:
      "يبني الفريق مخيمًا محاطًا بأغصان شائكة سماه اللورد جون «حصن تشالنجر». يرون إيجوانودونات ضخمة تأكل بين الأشجار فينسى سمرلي جداله ويقول لتشالنجر: «كنت محقًا». ثم يجدون أحد آكلي النباتات ممزقًا بمخالب وأسنان حيوان مفترس كبير (ربما ألوصور). في مستنقع التيروصورات يهاجمهم مئات منها فيهربون بعد أن طعن أحدهم مالون في رقبته بمنقاره. يعودون ليجدوا المخيم مقتحمًا: علب طعام مهشمة وصندوق ذخيرة مكسور بلا آثار أقدام واضحة، وبصمة تشبه الإنسان لكنها أعرض وأثقل. يتسلق مالون شجرة عالية فيرى بحيرة واسعة في الوسط وعلى الجانب البعيد جروفًا بفتحات كهوف وخط دخان رفيع — دخان يعني نارًا، والنار تعني عادةً أناسًا.",
    image: "/images/story-ch5-plateau.webp",
    characters: [
      { name: "Edward Malone", role: "الراوي — يتسلق شجرة ويرى البحيرة والدخان قرب الكهوف" },
      { name: "Professor George Edward Challenger", role: "أسعد من أي وقت — الهضبة تثبت قصته في كل اتجاه" },
      { name: "Professor Summerlee", role: "يتحول من الشك إلى الاقتناع بعد رؤية الإيجوانودونات" },
      { name: "Lord John Roxton", role: "يركز على البقاء: يختار الطرق الآمنة ويراقب الآثار" },
      { name: "Zambo", role: "يبقى في مخيمه بالأسفل وفيًا لوعده" },
      { name: "Iguanodons", role: "ديناصورات نباتية ضخمة — الدليل الحي الأقوى على صدق تشالنجر" },
      { name: "Pterodactyls", role: "مئات في المستنقع تهاجم المستكشفين" },
    ],
    summative: [
      "Explain how the iguanodons provide strong evidence that Challenger’s story is true.",
      "What happens at the pterodactyl swamp, and why are the explorers forced to escape quickly?",
      "Explain what the damaged supplies at Fort Challenger suggest about another danger on the plateau.",
      "Analyze how Summerlee’s reaction to the prehistoric animals shows a change in his role as the expedition’s skeptic.",
      "How does the chapter present the lost world as both wonderful and dangerous?",
      "Analyze the contrast between the scientists’ excitement and Lord John’s practical response during the pterodactyl encounter.",
      "Evaluate the explorers’ decision to continue studying the plateau while they are trapped instead of focusing only on escape.",
      "Evaluate their decision to approach the pterodactyl rookery. Were they careful enough for the level of danger? Explain.",
    ],
    jre: [
      "By the end of this chapter, has Challenger’s scientific claim been fully proved to the other explorers? — حكم + تبرير + دليلان على الأقل من الاكتشافات.",
      "Is scientific curiosity shown as a strength or a danger in this chapter? — حكم + تبرير + دليل من الإيجوانودونات أو التيروصورات أو المخيم.",
    ],
    assessmentQuestions: [
      "Explain how the iguanodons provide strong evidence that Challenger’s story is true. (كتاب التقييمات، ص 79)",
      "What happens at the pterodactyl swamp, and why are the explorers forced to escape quickly? (كتاب التقييمات، ص 79)",
      "Explain what the damaged supplies at Fort Challenger suggest about another danger on the plateau. (كتاب التقييمات، ص 79)",
      "Analyze how Summerlee’s reaction to the prehistoric animals shows a change in his role as the expedition’s skeptic. (كتاب التقييمات، ص 80)",
      "How does the chapter present the lost world as both wonderful and dangerous? (كتاب التقييمات، ص 80)",
      "Analyze the contrast between the scientists’ excitement and Lord John’s practical response during the pterodactyl encounter. (كتاب التقييمات، ص 80)",
    ],
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 6,
    chapterTitle: "Malone’s Night Adventure",
    source: "كتاب القصة، PDF صفحات 37–43 (الصفحات المطبوعة 37–43)",
    summary:
      "يسمّي مالون البحيرة «بحيرة جلاديس». في الليل يخرج وحده ببندقية ومصباح ليثبت أنه أكثر من كاتب ملاحظات، فيرى ستيجوصورًا يشرب من البحيرة، ثم يطارده مفترس ضخم فيهرب ويسقط في حفرة عميقة جوانبها مستقيمة وفي قاعها أوتاد حادة مكسورة — فخ صنعه عقلاء، فالناس يعيشون فعلًا على الهضبة. يعود فجرًا ليجد المخيم صامتًا: رجال القردة (ape-men) المغطاة بشعر أحمر، التي تمشي منتصبة وتحمل هراوات وحجارة، أسرت تشالنجر وسمرلي واللورد جون. يعود اللورد جون هاربًا ويخبره أن زعيم القردة يشبه تشالنجر — نفس الكتفين العريضين واللحية والتعبير الغاضب — وأن القردة أسرت أيضًا بشرًا آخرين من الهضبة. يدرك مالون أن الشجاعة الحقيقية ليست إثبات الذات، بل العودة إلى الخطر لأن الآخرين يحتاجونك.",
    characters: [
      { name: "Edward Malone", role: "يخرج وحده ليلًا بدافع الكبرياء، ويتعلم معنى الشجاعة الحقيقية" },
      { name: "Lord John Roxton", role: "يهرب من الأسر ويعود ليجمع الأسلحة ويقود الإنقاذ" },
      { name: "Professor George Edward Challenger", role: "أسير عند رجال القردة — يشبه زعيمهم فيعاملونه باحترام" },
      { name: "Professor Summerlee", role: "أسير عند رجال القردة" },
      { name: "Ape-men chief", role: "زعيم قوي مسن يشبه تشالنجر — كتفان عريضان ولحية وتعبير غاضب" },
      { name: "Stegosaurus", role: "ديناصور بألواح على ظهره يشرب من البحيرة" },
    ],
    summative: [
      "Explain why Malone decides to leave Fort Challenger alone at night.",
      "How does the deep pit give Malone evidence that humans live on the plateau?",
      "Explain what Malone learns from Lord John about the disappearance of Challenger and Summerlee.",
      "How does Malone’s solo adventure develop his character?",
      "Analyze how pride influences Malone’s decision to continue traveling alone even when he begins to feel unsafe.",
      "Analyze the significance of Lord John’s return and the news that Challenger and Summerlee have been captured.",
      "Evaluate Malone’s decision to explore alone. Was it brave, reckless, or a mixture of both? Support your answer.",
      "Evaluate Malone’s decision to name the lake after Gladys. What does it suggest about his motivation at this stage?",
    ],
    jre: [
      "Has Malone become more mature by the end of this chapter? — حكم + تبرير + دليل من أفعاله وأفكاره قبل الرحلة الليلية وبعدها.",
      "Does the chapter support the idea that real courage means helping others rather than proving yourself? — حكم + تبرير + دليل من رحلته المنفردة وقراره العودة مع اللورد جون.",
    ],
    note: "لا يوجد قسم تقييمات لهذا الفصل في كتاب التقييمات (يغطي الفصول 1–5 فقط في الترم الأول) — الأسئلة هنا من كتاب القصة فقط.",
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 7,
    chapterTitle: "Prisoners of the Ape-Men",
    source: "كتاب القصة، PDF صفحات 44–50 (الصفحات المطبوعة 44–50)",
    summary:
      "يتسلل مالون واللورد جون إلى مستوطنة رجال القردة فيراهما يشرفان على طقس قاسٍ: إلقاء الأسرى من حافة جرف فوق قصب خيزران حاد. عندما يُقدَّم سمرلي يطلق اللورد جون النار على الزعيم فيسقط، ويحرران تشالنجر وسمرلي والأسرى البشريين — الأكالا (Accala) — ويتراجعون إلى مخبأ. يشرح زعيم الأكالا الشاب بالإشارات أن شعبه يعيش في كهوف على الجانب البعيد من بحيرة جلاديس، وأن رجال القردة يسيطرون على الغابة ويأسرون صياديهم منذ أجيال. يعبرون البحيرة في زوارق الأكالا إلى قرية الكهوف العالية المحمية من الحيوانات الكبيرة، وفيها رسوم على الجدران للإيجوانودونات والزواحف الطائرة. يعقد الأكالا مجلسًا ويريد زعيمهم الشاب القتال، فيوافق المستكشفون على المشاركة لأن رجال القردة سيطاردونهم على أي حال.",
    characters: [
      { name: "Lord John Roxton", role: "يقود الإنقاذ بإطلاق نار دقيق على زعيم القردة" },
      { name: "Edward Malone", role: "يطلق النار على حراس سمرلي ويدفع بندقية محشوة لتشالنجر" },
      { name: "Professor Summerlee", role: "أسير على حافة الجرف — يُنقذ في اللحظة الأخيرة" },
      { name: "Professor George Edward Challenger", role: "يحاول منع إلقاء سمرلي ويدفعه زعيم القردة جانبًا" },
      { name: "Young Accala chief", role: "زعيم شاب هادئ ذو سلطة — يقود شعبه ويطلب القتال (اسمه ماريتاس كما يظهر في الفصل 8)" },
      { name: "Accala", role: "شعب بشري يعيش في كهوف فوق بحيرة جلاديس — عدو رجال القردة منذ أجيال" },
      { name: "Ape-men chief", role: "يُقتل برصاصة اللورد جون أثناء الطقس" },
    ],
    summative: [
      "Explain how Lord John and Malone rescue Summerlee, Challenger, and the Accala prisoners.",
      "Explain who the Accala are and what conflict has existed between them and the ape-men.",
      "Why do the explorers decide to travel with the Accala and why does the cave settlement interest the scientists?",
      "How does the rescue scene show the value of teamwork and the different strengths of the explorers?",
      "Analyze the disagreement between Summerlee and the others about becoming involved in the Accala conflict.",
      "Analyze the importance of the drawings inside the Accala caves as a record of life on the plateau.",
      "Evaluate the explorers’ decision to take part in the coming battle. Was it justified, or did it take them too far from their original mission?",
      "Evaluate Lord John’s decision to leave the old camp and travel with the Accala. Was it the safest option available? Explain.",
    ],
    jre: [
      "Are the explorers right to support the Accala against the ape-men? — حكم + أقوى سبب + دليل عن الأسرى أو الخطر أو مساعدة الأكالا.",
      "At this point, should the expedition make escape its first priority rather than further scientific exploration? — حكم + تبرير + دليل من حجة سمرلي ووضع المجموعة.",
    ],
    note: "لا يوجد قسم تقييمات لهذا الفصل في كتاب التقييمات (يغطي الفصول 1–5 فقط في الترم الأول) — الأسئلة هنا من كتاب القصة فقط.",
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 8,
    chapterTitle: "The Battle for the Plateau",
    source: "كتاب القصة، PDF صفحات 51–57 (الصفحات المطبوعة 51–57)",
    summary:
      "يتقدم الأكالا في خط طويل نحو الغابة، ويهاجمهم رجال القردة بالهراوات والحجارة، لكن الأكالا أسرع ويحاصرونهم بالسهام والرماح، وبنادق المستكشفين تحسم المعركة وتنكسر مقاومة القردة المنظمة. يقول سمرلي: «رأيت من المعارك ما يكفي لعمر كامل — لنعد إلى العلم، ثم إلى لندن إن أمكن». بعد المعركة يرون في بحيرة جلاديس مخلوقات برقاب طويلة تشبه البليزيوصورات، ويتعلمون أن الأكالا يربّون الإيجوانودونات كقطعان، ويواجهون ديناصورين مفترسين ضخمين وطائرًا مفترسًا بلا طيران (فوروسراكوس) وثدييًا نباتيًا ضخمًا (توكسودون). يسألون الأكالا كيف وصلوا للهضبة فيرسمون لهم ممرًا قديمًا سده زلزال قبل عام. يرفض الأكالا مساعدتهم على المغادرة لأنهم يريدونهم حماة بأسلحتهم — فقط الزعيم الشاب ماريتاس يتعاطف. في الوقت نفسه يعمل تشالنجر على خطة سرية، واللورد جون يزور مستنقع التيروصورات بقفص خفيف من القصب.",
    characters: [
      { name: "Lord John Roxton", role: "يقاتل بهدوء ولا يضيع رصاصة، ويبني قفصًا لدراسة التيروصورات" },
      { name: "Professor Summerlee", role: "يريد العودة للعلم ثم لندن بعد المعركة" },
      { name: "Professor George Edward Challenger", role: "يرى المعركة نقطة تحول في تاريخ الهضبة ويعمل على خطة سرية" },
      { name: "Edward Malone", role: "الراوي — يجد نهاية المعركة قاسية ولا فرح فيها" },
      { name: "Maretas", role: "زعيم الأكالا الشاب — الوحيد المتعاطف مع رغبة المستكشفين في المغادرة" },
      { name: "Zambo", role: "ما زال بالأسفل وفيًا — «المساعدة قادمة، سأبقى هنا!»" },
      { name: "Accala", role: "حلفاء منتصرون يريدون بقاء المستكشفين حماة لهم" },
    ],
    summative: [
      "Explain how the battle changes the explorers’ position on the plateau.",
      "Explain what new scientific discoveries the explorers make after the battle.",
      "Explain why the Accala are unwilling to help the explorers leave the plateau.",
      "What is the difference between Malone’s and Challenger’s reactions to the end of the battle? What does this reveal about their values?",
      "Analyze why Lord John chooses to keep the explorers’ camp separate from the Accala caves.",
      "Analyze why the explorers’ growing collection of scientific evidence makes escape more urgent, not less.",
      "Evaluate Lord John’s decision to keep the group independent from the Accala. Was this a wise precaution? Explain.",
      "Evaluate the decision to continue exploring after the battle even though dangerous predators still live on the plateau.",
    ],
    jre: [
      "Does victory in the battle solve the explorers’ main problem? — حكم (نعم/لا/جزئيًا) + تبرير + دليل عن الأمان والاكتشافات والجروف.",
      "Are the Accala justified in wanting the explorers to remain on the plateau? — حكم + تبرير يوازن حاجة الأكالا للحماية وحق المستكشفين في العودة.",
    ],
    note: "لا يوجد قسم تقييمات لهذا الفصل في كتاب التقييمات (يغطي الفصول 1–5 فقط في الترم الأول) — الأسئلة هنا من كتاب القصة فقط.",
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 9,
    chapterTitle: "The Hidden Way Home",
    source: "كتاب القصة، PDF صفحات 58–64 (الصفحات المطبوعة 58–64)",
    summary:
      "يقود تشالنجر الفريق إلى بركة طين يتصاعد منها غاز ساخن، وقد جهز أنابيب خيزران وأشرطة جلدية وغشاءً مجففًا ضخمًا من حيوان ما قبل التاريخ — بالون يجمع فيه غاز الهيدروجين لينزل شخصًا واحدًا في المرة. تجربة الاختبار بحجر ثقيل تنجح أكثر من اللازم: يطير البالون ويسحب تشالنجر ويكاد يحملهم جميعًا قبل أن ينقطع الحبل ويختفي في السماء. في هذه الأثناء ينتظر ماريتاس مالون سرًا ويقوده إلى ممر خفي خلف أحجار في جدار كهف — ممر ضيق يتسع ثم يصل إلى فتحة دائرية في الجرف يظهر منها القمر. ينزل الأربعة بالحبل ليلًا دون إخبار قادة الأكالا، وتشالنجر يحمي صندوقه الخشبي الثقيل، فيصلون إلى مخيم زامبو حيث وصلت فرقة إنقاذ بعشرين رجلًا وحبال ومعدات. يعودون عبر الأمازون إلى إنجلترا، واللورد جون يحمي صندوقًا صغيرًا يرفض مناقشته.",
    characters: [
      { name: "Professor George Edward Challenger", role: "صاحب خطة البالون — يصر على حمل صندوقه الخشبي الثقيل أثناء الهروب" },
      { name: "Maretas", role: "زعيم الأكالا الشاب — يكشف للمستكشفين سرًا الممر الخفي للخروج" },
      { name: "Lord John Roxton", role: "ينزل أولًا بالحبل من الفتحة، ويحمي صندوقًا صغيرًا" },
      { name: "Professor Summerlee", role: "يجلس على صخرة ويضحك ارتياحًا عند اكتشاف المخرج" },
      { name: "Edward Malone", role: "يلقي نظرة أخيرة على الهضبة قبل دخول الممر — لقد تغيروا جميعًا" },
      { name: "Zambo", role: "يستقبلهم عند مخيمه مع فرقة الإنقاذ — «عدتم! كنت أعلم أنكم ستعودون!»" },
    ],
    summative: [
      "Explain Challenger’s balloon plan and why the first test fails.",
      "How does Maretas help the explorers discover a hidden way out of the plateau?",
      "Analyze what the hidden passage suggests about the limits of Challenger’s scientific plans and the value of local knowledge.",
      "To what extent does the chapter show that the explorers have learned to depend on one another?",
      "Analyze the significance of Malone looking back at the plateau before entering the hidden passage.",
      "Evaluate the explorers’ decision to leave the Accala secretly. Was secrecy necessary, even after the Accala had helped them?",
      "Evaluate Challenger’s insistence on carrying the heavy wooden case during the escape. Was this scientifically responsible or unnecessarily risky?",
    ],
    jre: [
      "Is Maretas the key person in the explorers’ escape? — حكم + مقارنة مساهمته بمساعدة تشالنجر وزامبو وبقية الفريق.",
      "Is Zambo’s loyalty as important to the success of the expedition as the scientists’ knowledge? — حكم + تبرير + دليل من أفعال زامبو والهروب.",
    ],
    note: "لا يوجد قسم تقييمات لهذا الفصل في كتاب التقييمات (يغطي الفصول 1–5 فقط في الترم الأول) — الأسئلة هنا من كتاب القصة فقط.",
  },
  {
    book: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)",
    totalChapters: 10,
    chapterNumber: 10,
    chapterTitle: "Proof Before the World",
    source: "كتاب القصة، PDF صفحات 65–71 (الصفحات المطبوعة 65–71)",
    summary:
      "في اجتماع خاص بمعهد علم الحيوان يقدم سمرلي — المتشكك السابق — التقرير الرئيسي عن الطريق والحيوانات، لكن بعض العلماء ما زالوا غير مقتنعين بأن الصور والعينات قد تكون مزورة. يسأل متشكك: «ما الدليل الذي يرضيكم؟ — الحيوان نفسه». فيفتح تشالنجر الصندوق الخشبي الثقيل فيخرج تيروصور حي يفرد جناحيه ويحلق فوق المنصة ثم يطير من نافذة مفتوحة إلى ليل لندن — فلا يضحك أحد على تشالنجر بعدها. يذهب مالون إلى جلاديس فيجدها متزوجة من ويليام بوتس، رجل هادئ لم يعبر الأمازون أبدًا؛ يفهم أن رحلته أصبحت أكبر من إعجابها، وأن حياته لم تعد تحتاج موافقتها لتكون ذات قيمة. في غرف اللورد جون يكشف الأخير سره: حجارة خشنة من الطين الأزرق في مستنقع التيروصورات هي ألماس بقيمة مئتي ألف جنيه على الأقل — أربعة حصص متساوية. تشالنجر سيبني متحفًا خاصًا، وسمرلي سيتقاعد ويكمل أعماله، واللورد جون سينظم بعثة أخرى، ومالون يختار الذهاب معه بدل الزواج والاستقرار: الشجاعة اختيار يتكرر كل مرة، لا جائزة تُربح.",
    characters: [
      { name: "Edward Malone", role: "الراوي — يفهم في النهاية أن المغامرة ليست عن الظهور بطوليًا بل عن اكتشاف قدراته" },
      { name: "Professor George Edward Challenger", role: "يقدم التيروصور الحي دليلًا قاطعًا أمام العلماء" },
      { name: "Professor Summerlee", role: "من أشد المتشككين إلى الشاهد الرئيسي الذي يقدم التقرير" },
      { name: "Lord John Roxton", role: "يكشف الألماس من الطين الأزرق وينظم بعثة أخرى" },
      { name: "Gladys Hungerton", role: "متزوجة من ويليام بوتس — اختارت حياة هادئة" },
      { name: "William Potts", role: "زوج جلاديس — رجل صغير هادئ لم يعبر الأمازون" },
      { name: "Zambo", role: "يساعد مالون في إحضار الصندوق إلى المنصة" },
    ],
    summative: [
      "Why does the living pterodactyl convince the audience when the other evidence does not?",
      "Explain how Gladys’s marriage changes Malone’s understanding of the purpose of his adventure.",
      "How did Lord John discover the diamonds and what do the four explorers plan to do with their shares?",
      "Analyze the significance of Lord John’s diamonds and Malone’s decision to join another expedition.",
      "Analyze the importance of Summerlee's changing from Challenger’s strongest skeptic to a public witness supporting the discovery.",
      "To what extent does the ending complete the theme of courage that begins in chapter 1?",
      "Evaluate Challenger’s decision to use a living pterodactyl as proof at the public meeting. Was it effective and responsible? Explain.",
    ],
    jre: [
      "By the end of the novel, is Malone a hero according to the lesson he has learned about courage? — حكم نهائي + تبرير + دليل من الفصل الأخير وفصل سابق واحد على الأقل.",
      "Does the ending suggest that personal growth is more valuable than fame, love, or wealth? — حكم + تبرير + دليل من جلاديس والنجاح العام والألماس وقرار مالون الأخير.",
    ],
    note: "لا يوجد قسم تقييمات لهذا الفصل في كتاب التقييمات (يغطي الفصول 1–5 فقط في الترم الأول) — الأسئلة هنا من كتاب القصة فقط.",
  },
];

// التقييم التلخيصي للرواية كاملة — من كتاب القصة (PDF ص 72–75).
export const STORY_NOVEL_SUMMATIVE = {
  source: "كتاب القصة، PDF صفحات 72–75 — Novel Summative Assessment",
  analysis: [
    "Why did Malone first want to take part in a dangerous adventure, and how did this lead him to Professor Challenger?",
    "How does Challenger use Maple White’s evidence to convince Malone that the lost world may really exist?",
    "Explain why the expedition becomes trapped on the plateau and how Zambo helps the explorers survive after the bridge is destroyed.",
    "Why does Professor Summerlee change from Challenger’s strongest skeptic into one of the main witnesses supporting his discovery?",
    "Explain how the explorers finally escape from the plateau and prove their story after returning to London.",
    "Analyze how Malone’s motivation changes from the beginning of the novel to the end. What does this change reveal about his personal growth?",
    "Analyze the relationship between Challenger and Summerlee. How does their disagreement both create conflict and strengthen the search for scientific truth?",
    "To what extent do Lord John Roxton and Zambo contribute to the success of the expedition in different but equally important ways?",
    "Analyze how the contrast between ordinary life in London and life in the lost world develops the novel’s ideas about courage, discovery, and identity.",
    "Analyze the theme of evidence versus belief throughout the story, from Challenger’s first claims to the appearance of the living pterodactyl in London.",
    "Evaluate Malone’s decision to join the expedition. Considering what he knows at the time, was it a wise decision or an unnecessarily dangerous one? Give reasons.",
    "Evaluate Professor Challenger as a leader. Do his intelligence and determination outweigh his pride, secrecy, and difficult behavior? Support your view.",
    "Evaluate the explorers’ decision to become involved in the conflict between the Accala and the ape-men. Was their involvement justified? Explain your judgment.",
    "Evaluate Challenger’s decision to keep the exact location of the plateau secret. Was protecting the lost world more important than openly sharing the discovery with others?",
    "Evaluate the decision to bring a living pterodactyl to the public meeting as proof. Was it the most effective and responsible way to convince the scientific community? Explain.",
  ],
  jre: [
    "By the end of the story, can Malone truly be described as a hero? — دليل من ثلاثة فصول مختلفة على الأقل.",
    "Does the story suggest that curiosity is stronger than fear? — دليل من اكتشافين أو موقفين خطرين على الأقل.",
    "Is teamwork the main reason the expedition succeeds? — دليل يشمل ثلاثة أعضاء على الأقل من البعثة.",
    "Does Malone gain something more valuable than the fame, love, or wealth he originally hoped for? — دليل من البداية والبعثة والنهاية.",
    "Is Summerlee’s skepticism necessary for the scientific credibility of the expedition? — دليل من سلوك سمرلي قبل البعثة وأثناءها وبعدها.",
  ],
};

// ================= أنماط نحوية إضافية ظهرت في أسئلة الكتاب (الوحدات 2–5) =================
export const GRAMMAR_PATTERNS_FROM_BOOK_2_5 = [
  { pattern: "المصدر واسم الفاعل بعد أفعال معينة (gerund / infinitive: enjoy + -ing / decide + to)", where: "كتاب التقييمات، ص 19 — الوحدة 2، الدرس 2", example: "Students enjoy creating art in their free time. / Nour decided to join the school orchestra. / Lina remembered to bring her violin." },
  { pattern: "الماضي التام والماضي المستمر (past perfect / past continuous)", where: "كتاب التقييمات، ص 24 — الوحدة 2، الدرس 4", example: "By the time she reached the river, the sun had risen. / While she was cycling beside the Nile, the heat grew stronger. / After she had finished the trip, she felt a sense of achievement." },
  { pattern: "العبارات الظرفية للزمن (prepositional phrases of time: during)", where: "كتاب التقييمات، ص 36 — الوحدة 3، الدرس 1", example: "Karnak Temple changed during the reigns of several pharaohs." },
  { pattern: "روابط التنازل (concession connectors: Despite / Although / However / But)", where: "كتاب التقييمات، ص 37 — الوحدة 3، الدرس 2", example: "Despite the Grand Egyptian Museum is modern… / Although some visitors may prefer smaller museums… / However, the museum is still developing…" },
  { pattern: "تقديم السبب أولًا (fronting: As a result of…)", where: "كتاب التقييمات، ص 50 — الوحدة 4، الدرس 1", example: "As a result of poor storage, bread goes bad quickly." },
  { pattern: "المضارع التام (present perfect: has/have + التصريف الثالث)", where: "كتاب التقييمات، ص 56–57 و59–60 — الوحدة 4، الدرس 4", example: "He has written a report. / The local library has received many new books. / The science project has been signed by the teacher. / Shops have used countdown clocks for years." },
  { pattern: "روابط السبب والنتيجة (cause-and-effect connectors: because / since / due to / therefore)", where: "كتاب التقييمات، ص 69 — الوحدة 5، الدرس 1", example: "Because the planet is warming, glaciers are melting faster. / Due to changing rainfall patterns, many fertile regions are becoming increasingly arid." },
  { pattern: "الأفعال الناقصة (modal verbs: should / might / must / could)", where: "كتاب التقييمات، ص 70–71 — الوحدة 5، الدرس 2", example: "Governments should invest more in renewable energy. / It might rain later. / Governments must act quickly when environmental damage becomes severe." },
  { pattern: "ظروف الدرجة والتكرار (adverbs of degree / frequency: significantly / regularly / greatly)", where: "كتاب التقييمات، ص 74 — الوحدة 5، الدرس 3", example: "Egypt has significantly expanded several clean-energy projects. / Schools regularly organize environmental awareness activities." },
  { pattern: "Word Formation (تحويل الكلمة: اسم/صفة/ظرف/فعل)", where: "كتاب التقييمات، ص 23 و36 و42 و52 و59 — الوحدات 2–4", example: "significance ← significant / participation ← participate / accumulation ← accumulate / literacy ← literate / loyalty ← loyal / concentration ← concentrate." },
];

// ================= صور الشروح المولدة للوحدات 2–5 والقصة =================
export const UNITS_2_5_IMAGES = [
  { lessonId: "lesson-5", file: "/images/lesson-5-screen-boundaries.webp", alt: "مراهق يضع هاتفه خارج غرفة النوم بينما العائلة تتعشى معًا — حدود وقت الشاشة" },
  { lessonId: "lesson-9", file: "/images/lesson-9-sites-of-memory.webp", alt: "أعمدة معبد الكرنك الضخمة عند الغروب مع زوار — موقع ذاكرة" },
  { lessonId: "lesson-13", file: "/images/lesson-13-food-waste.webp", alt: "عائلة مصرية تعبئ طعامًا متبقيًا في علب قابلة لإعادة الاستخدام لمشاركته مع بنك الطعام" },
  { lessonId: "lesson-17", file: "/images/lesson-17-climate-crisis.webp", alt: "الأرض محاطة بغازات تحبس الحرارة مع نهر جليدي يذوب ونبتة خضراء — تأثير الاحتباس الحراري" },
  { lessonId: "story-ch1", file: "/images/story-ch1-malone-challenger.webp", alt: "مكتب فيكتوري في لندن: صحفي شاب يقف أمام مكتب مغطى بالكتب والخرائط والحفريات، وعالم عريض اللحية يجلس خلفه" },
  { lessonId: "story-ch5", file: "/images/story-ch5-plateau.webp", alt: "هضبة العالم المفقود: جروف حمراء وإيجوانودونات وتيروصورات وأربعة مستكشفين يراقبون من خلف الشجيرات" },
];

// ================= المصطلحات الأساسية للقصة — من كتاب القصة (ص 76، Key Terms) =================
export const STORY_KEY_TERMS = [
  { term: "plateau", meaning: "هضبة — منطقة مرتفعة مستوية غالبًا تحيط بها جوانب شديدة الانحدار" },
  { term: "prehistoric", meaning: "ما قبل التاريخ — ينتمي لزمن قبل التاريخ المكتوب" },
  { term: "fossil", meaning: "أحفورة — بقايا أو آثار محفوظة لنبات أو حيوان من ماضٍ بعيد" },
  { term: "pterodactyl", meaning: "تيروصور — زاحف طائر عاش في عصور ما قبل التاريخ" },
  { term: "iguanodon", meaning: "إيجوانودون — ديناصور نباتي كبير يمشي على قدمين أو أربع" },
  { term: "stegosaurus", meaning: "ستيجوصور — ديناصور نباتي بألواح كبيرة على ظهره" },
  { term: "plesiosaur", meaning: "بليزيوصور — زاحف مائي ما قبل التاريخ برقبة طويلة وزعانف" },
  { term: "carnivorous", meaning: "آكل لحوم" },
  { term: "expedition", meaning: "بعثة — رحلة منظمة لغرض خاص، خاصة للاستكشاف أو البحث" },
  { term: "specimen", meaning: "عيّنة — مثال من نبات أو حيوان أو صخر يُجمع للدراسة" },
];

// ================= كل وحدات الترم الأول المتاحة =================
// تُمدَّد بالوحدات 6–10 (الترم الثاني) لاحقًا — تُستخدم في لوحة المعلم
// (اختيار الوحدة عند إضافة درس أو رفع فيديو) وفي صفحات الوحدات.
// مراجعات كتاب التقييمات (Eng-L1-EB-Assessments-1.pdf) — REVIEW 1 وREVIEW 2 وFINAL REVIEW.
// كل سؤال منقول بأمانة من الكتاب مع مرجعه (رقم الصفحة). الإجابات الصحيحة هي ما يحدده
// معنى الكتاب وسياق الوحدة؛ لا توجد إجابات مخترعة. يُدمج هذا الجزء في lib/data.ts.

export type ReviewQuestion = { id: string; question: string; options: string[]; answer: number; explanation: string; skill: "Vocabulary" | "Grammar" | "Reading" | "Writing" | "Translation" | "JRE"; source: string };
export type ReviewOpenItem = { id: string; text: string; source: string };
export type ReviewSection = { title: string; questions: ReviewQuestion[]; openItems?: ReviewOpenItem[] };
export type Review = { id: string; title: string; titleAr: string; units: string; sections: ReviewSection[] };

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    title: "REVIEW 1",
    titleAr: "مراجعة ١ — الوحدتان ١ و٢",
    units: "Units 1 & 2",
    sections: [
      {
        title: "١. الترجمة — اختر الترجمة الصحيحة",
        questions: [
          {
            id: "r1-t1",
            question: "ترجم الجملة التالية إلى الإنجليزية: «الحدود الواضحة لاستخدام الشاشات قد تساعد المراهقين على حماية نومهم دون أن تمنعهم تمامًا من الاستفادة من التكنولوجيا.»",
            options: [
              "Clear screen-time boundaries may help teenagers protect their sleep without completely preventing them from benefiting from technology.",
              "Clear screens prevent teenagers from sleeping and using technology.",
              "Teenagers must avoid all technology in order to protect their sleep.",
              "Screen-time boundaries are useful only when teenagers stop using devices permanently.",
            ],
            answer: 0,
            explanation: "الخيار (a) وحده ينقل المعنى كاملًا: حدود واضحة «قد تساعد» على حماية النوم «دون أن تمنعهم تمامًا» من الاستفادة من التكنولوجيا.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 31 — REVIEW 1",
          },
          {
            id: "r1-t2",
            question: "ترجم الجملة التالية إلى العربية: «A structural barrier may limit a young person's choices even when that person is highly motivated to live healthily.»",
            options: [
              "قد يساعد الحافز القوي الشباب على التغلب بسهولة على جميع المشكلات الصحية والاجتماعية.",
              "قد يحد عائق هيكلي من اختيارات الشباب، حتى عندما يكون لديهم دافع قوي لاتباع نمط حياة صحي.",
              "قد تمنع قلة الدافع الشباب من اتخاذ أي قرارات تتعلق بمستقبلهم المهني.",
              "قد تمنح العوائق الاجتماعية الشباب مزيدًا من الخيارات لاتباع أسلوب حياة أكثر صحة.",
            ],
            answer: 1,
            explanation: "الخيار (b) وحده ينقل المعنى: عائق هيكلي «قد يحد» من الاختيارات «حتى عندما» يكون الدافع قويًا.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 31 — REVIEW 1",
          },
        ],
      },
      {
        title: "٢. اختر الإجابة الصحيحة",
        questions: [
          {
            id: "r1-mcq1",
            question: "A school places free water stations beside entrances while keeping other drinks available. This is best described as ............",
            options: ["a structural barrier", "a nudge", "social comparison", "withdrawal"],
            answer: 1,
            explanation: "تغيير صغير في البيئة يشجع على خيار أصح دون إزالة الحرية هو تعريف الـ nudge.",
            skill: "Vocabulary",
            source: "كتاب التقييمات، ص 31 — REVIEW 1",
          },
          {
            id: "r1-mcq2",
            question: "Which statement is the most defensible analytical claim?",
            options: [
              "Exercise solves every mental-health problem.",
              "No teenager can manage screen time independently.",
              "Regular physical activity can support well-being, although access and personal circumstances also matter.",
              "Creative hobbies are always better than digital leisure.",
            ],
            answer: 2,
            explanation: "الادعاء القابل للدفاع عنه هو المتوازن: يستخدم «can» و«although» ويعترف بالظروف، بينما الخيارات الأخرى مطلقة (every / no / always).",
            skill: "Reading",
            source: "كتاب التقييمات، ص 31 — REVIEW 1",
          },
          {
            id: "r1-mcq3",
            question: "A student wants to join a sports club, but membership is expensive and there is no safe route from home. The strongest interpretation is that ............",
            options: [
              "the student lacks resilience",
              "the student faces structural barriers to participation",
              "the student should simply become more competitive",
              "the student is experiencing the highlight-reel effect",
            ],
            answer: 1,
            explanation: "التكلفة وغياب الطريق الآمن عوائق هيكلية (cost, distance, unsafe facilities) وليست نقصًا في المرونة.",
            skill: "Vocabulary",
            source: "كتاب التقييمات، ص 31 — REVIEW 1",
          },
          {
            id: "r1-mcq4",
            question: "Which evidence would most weaken the claim “all teenagers benefit equally from one fixed morning routine”?",
            options: [
              "A large survey showing different sleep needs and family schedules",
              "One influencer repeating the routine online",
              "A photograph of a tidy desk",
              "A slogan describing discipline as important",
            ],
            answer: 0,
            explanation: "مسح كبير يُظهر اختلاف احتياجات النوم وجداول الأسر يُضعف التعميم «all teenagers benefit equally».",
            skill: "Reading",
            source: "كتاب التقييمات، ص 32 — REVIEW 1",
          },
          {
            id: "r1-mcq5",
            question: "A teenager loses track of time while painting, feels challenged but capable, and finishes feeling satisfied. This most clearly illustrates ............",
            options: ["flow", "withdrawal", "bias", "sedentary behavior"],
            answer: 0,
            explanation: "فقدان الإحساس بالوقت مع التحدي والرضا هو تعريف حالة التدفق flow في وقت الفراغ.",
            skill: "Vocabulary",
            source: "كتاب التقييمات، ص 32 — REVIEW 1",
          },
        ],
      },
      {
        title: "٣. أوجد الكلمة أو العبارة من النص التي يمكن أن تحل محل الكلمات في الصندوق",
        questions: [],
        openItems: [
          {
            id: "r1-fw1",
            text: "النص: «Teenagers do not make health and leisure choices in a vacuum. A young person may have the confidence to change a habit and the power to make independent decisions, yet still face obstacles created by cost, distance, or unsafe facilities. Small changes in the environment can gently encourage healthier choices without removing freedom. In leisure time, an activity that is deeply rewarding can hold a person's full attention, while clear limits on device use can protect sleep and relationships.» — أوجد من النص ما يحل محل: belief in one's ability to succeed — الإجابة من النص: confidence.",
            source: "كتاب التقييمات، ص 32 — REVIEW 1",
          },
          {
            id: "r1-fw2",
            text: "أوجد من النص السابق ما يحل محل: ability to choose and act independently — الإجابة من النص: the power to make independent decisions.",
            source: "كتاب التقييمات، ص 32 — REVIEW 1",
          },
          {
            id: "r1-fw3",
            text: "أوجد من النص السابق ما يحل محل: barriers created by surrounding conditions — الإجابة من النص: obstacles (created by cost, distance, or unsafe facilities).",
            source: "كتاب التقييمات، ص 32 — REVIEW 1",
          },
          {
            id: "r1-fw4",
            text: "أوجد من النص السابق ما يحل محل: a gentle change that encourages a choice — الإجابة من النص: small changes in the environment (a nudge).",
            source: "كتاب التقييمات، ص 32 — REVIEW 1",
          },
          {
            id: "r1-fw5",
            text: "أوجد من النص السابق ما يحل محل: completely absorbing and rewarding — الإجابة من النص: deeply rewarding — it can hold a person's full attention.",
            source: "كتاب التقييمات، ص 32 — REVIEW 1",
          },
        ],
      },
      {
        title: "٤. أكمل الجمل بالصيغة الصحيحة للكلمة بين القوسين",
        questions: [],
        openItems: [
          {
            id: "r1-wf1",
            text: "Support from family and friends can strengthen a teenager's __________ after setbacks. (resilient) — الإجابة: resilience.",
            source: "كتاب التقييمات، ص 33 — REVIEW 1",
          },
          {
            id: "r1-wf2",
            text: "Affordable facilities improve the __________ of physical activity for young people. (accessible) — الإجابة: accessibility.",
            source: "كتاب التقييمات، ص 33 — REVIEW 1",
          },
          {
            id: "r1-wf3",
            text: "A school art club can be highly __________ when students develop skills and confidence. (fulfil) — الإجابة: fulfilling.",
            source: "كتاب التقييمات، ص 33 — REVIEW 1",
          },
          {
            id: "r1-wf4",
            text: "Clear information can __________ students to make more independent health choices. (power) — الإجابة: empower.",
            source: "كتاب التقييمات، ص 33 — REVIEW 1",
          },
        ],
      },
      {
        title: "٥. اقرأ المعلومات، ثم قرر إن كانت كل عبارة صحيحة (T) أم خطأ (F) — مع التبرير بالدليل",
        questions: [],
        openItems: [
          {
            id: "r1-tf1",
            text: "المعلومة: Social-media posts often show selected moments rather than a complete picture. Repeated exposure may encourage viewers to compare ordinary life with idealized images. — العبارة: A curated account can affect self-image even if every individual post is factually true. — الإجابة: True — لأن المنشورات تعرض لحظات مختارة، فالمقارنة مع صور مثالية قد تؤثر في صورة الذات حتى لو كان كل منشور صحيحًا في حد ذاته.",
            source: "كتاب التقييمات، ص 33 — REVIEW 1",
          },
          {
            id: "r1-tf2",
            text: "المعلومة: Enjoyment is described as an important predictor of long-term participation in physical activity. Access, cost, and safe facilities can also influence whether teenagers remain active. — العبارة: If a teenager stops attending an expensive sports club, the only reasonable explanation is lack of motivation. — الإجابة: False — لأن التكلفة والوصول والمرافق الآمنة قد تكون السبب؛ فقلة الدافع ليست التفسير الوحيد.",
            source: "كتاب التقييمات، ص 33 — REVIEW 1",
          },
        ],
      },
      {
        title: "٦. القواعد — جملة واحدة فقط صحيحة في كل مجموعة",
        questions: [
          {
            id: "r1-g1",
            question: "اختر الجملة الصحيحة نحويًا:",
            options: [
              "Students who set realistic boundaries often manage screen time more effectively.",
              "Students which set realistic boundaries often manages screen time more effectively.",
              "Setting realistic boundaries, screen time is managed the students more effectively.",
              "Students set realistic boundaries often managing screen time more effectively.",
            ],
            answer: 0,
            explanation: "«who» للعاقل مع فعل جمع «manage»؛ الخيارات الأخرى فيها خطأ في الضمير أو تطابق الفعل أو البناء.",
            skill: "Grammar",
            source: "كتاب التقييمات، ص 33 — REVIEW 1",
          },
          {
            id: "r1-g2",
            question: "اختر الجملة الصحيحة نحويًا:",
            options: [
              "Choosing a fulfilling activity, teenagers may develop confidence and resilience.",
              "Chosen a fulfilling activity, teenagers may develop confidence and resilience.",
              "Teenagers choosing a fulfilling activity, they may develops confidence.",
              "Choosing a fulfilling activity, confidence may develop teenagers.",
            ],
            answer: 0,
            explanation: "صيغة المصدر المضارع Choosing... مع الفاعل teenagers صحيحة؛ الخيارات الأخرى فيها خطأ في صيغة الفعل أو الفاعل المعلَّق.",
            skill: "Grammar",
            source: "كتاب التقييمات، ص 34 — REVIEW 1",
          },
          {
            id: "r1-g3",
            question: "اختر الجملة الصحيحة نحويًا:",
            options: [
              "If schools provided more affordable clubs, more students would be able to participate.",
              "If schools would provide more affordable clubs, more students participate.",
              "If schools provided more affordable clubs, more students will able to participate.",
              "If schools provide more affordable clubs, more students would participated.",
            ],
            answer: 0,
            explanation: "الشرط الثاني: If + ماضٍ بسيط، would + مصدر — وهذا ما في الخيار (a) فقط.",
            skill: "Grammar",
            source: "كتاب التقييمات، ص 34 — REVIEW 1",
          },
        ],
      },
      {
        title: "٧. القصة — The Lost World (الفصلان ١ و٢)",
        questions: [],
        openItems: [
          {
            id: "r1-s1",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Analyze how Gladys's definition of courage influences Malone's decision to seek danger. Does her influence encourage genuine growth, reckless behavior, or both?",
            source: "كتاب التقييمات، ص 34 — REVIEW 1",
          },
          {
            id: "r1-s2",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Why is Malone's deception in his letter to Challenger more than a simple lie? Explain how it reveals both resourcefulness and risk-taking.",
            source: "كتاب التقييمات، ص 34 — REVIEW 1",
          },
          {
            id: "r1-s3",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Challenger's personality is aggressive, but his evidence becomes increasingly persuasive. Explain why a reader should separate the scientist's behavior from the quality of his evidence.",
            source: "كتاب التقييمات، ص 35 — REVIEW 1",
          },
          {
            id: "r1-jre",
            text: "JRE — Justify, Reasoning & Evidence: By the end of Chapter 2, is Malone justified in believing Challenger? State your judgment, explain your reasoning, and support it with at least TWO specific pieces of evidence from the story.",
            source: "كتاب التقييمات، ص 35 — REVIEW 1",
          },
        ],
      },
      {
        title: "٨. الكتابة — مقال تحليلي (١٥٠–١٨٠ كلمة)",
        questions: [],
        openItems: [
          {
            id: "r1-essay",
            text: "Write a 150–180-word analytical essay answering the following question: “To what extent should schools and families help teenagers build healthy digital and leisure habits?” Discuss personal responsibility as well as structural support. Use relevant ideas from Units 1 and 2 and include a clear judgment.",
            source: "كتاب التقييمات، ص 35 — REVIEW 1",
          },
        ],
      },
    ],
  },
  {
    id: "review-2",
    title: "REVIEW 2",
    titleAr: "مراجعة ٢ — الوحدتان ٣ و٤",
    units: "Units 3 & 4",
    sections: [
      {
        title: "١. الترجمة — اختر الترجمة الصحيحة",
        questions: [
          {
            id: "r2-t1",
            question: "ترجم الجملة التالية إلى الإنجليزية: «لا ينبغي أن نثق في الادعاء (المشاهدات) لمجرد أنه انتشر على نطاق واسع؛ فالمصدر والتاريخ والأدلة أكثر أهمية من عدد المشاهدات.»",
            options: [
              "We should not trust claims merely because it has gone viral; the source, date, and evidence matter more than the number of views.",
              "We should trust every claim once it receives enough views online.",
              "The number of views is stronger evidence than sources, dates, or expert comments.",
              "Claims become accurate automatically when people share them widely.",
            ],
            answer: 0,
            explanation: "الخيار (a) وحده ينقل المعنى: لا ثقة لمجرد الانتشار، والمصدر والتاريخ والأدلة أهم من عدد المشاهدات.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 65 — REVIEW 2",
          },
          {
            id: "r2-t2",
            question: "ترجم الجملة التالية إلى العربية: «Selective framing can influence public understanding by showing some details while leaving out evidence that might change the interpretation.»",
            options: [
              "يمكن أن يساعد عرض جميع المعلومات بالتساوي الجمهور على الوصول إلى تفسير واحد صحيح.",
              "يمكن أن يؤثر عرض المعلومات بشكل انتقائي على فهم الجمهور، وذلك من خلال إظهار بعض التفاصيل مع إغفال أدلة قد تغيّر تفسير الموضوع.",
              "يمكن أن يؤدي تكرار المعلومات الخاطئة إلى جعل الجمهور يرفض جميع الأدلة المتاحة حول الموضوع.",
              "يمكن أن يساعد حذف التفاصيل غير المهمة على تقديم المعلومات للجمهور بصورة أكثر دقة وموضوعية.",
            ],
            answer: 1,
            explanation: "الخيار (b) وحده ينقل المعنى: عرض انتقائي يؤثر في الفهم بإظهار بعض التفاصيل وإغفال أدلة قد تغيّر التفسير.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 65 — REVIEW 2",
          },
          {
            id: "r2-t3",
            question: "ترجم الجملة التالية إلى الإنجليزية: «قد تدفع مؤشرات الندرة والعد التنازلي بعض المستهلكين إلى الشراء قبل أن يقارنوا الأسعار أو يسألوا أنفسهم إن كانوا يحتاجون المنتج فعلًا.»",
            options: [
              "Scarcity indicators and countdown clocks may push some consumers to buy before comparing prices or asking whether they actually need the product.",
              "Scarcity indicators always help consumers compare prices more carefully.",
              "Countdown clocks remove emotional pressure from purchasing decisions.",
              "Consumers use countdown clocks mainly to store products safely.",
            ],
            answer: 0,
            explanation: "الخيار (a) وحده ينقل المعنى: مؤشرات الندرة والعد التنازلي «قد تدفع» بعض المستهلكين للشراء قبل مقارنة الأسعار أو سؤال أنفسهم عن الحاجة.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 65 — REVIEW 2",
          },
        ],
      },
      {
        title: "٢. اختر الإجابة الصحيحة",
        questions: [
          {
            id: "r2-mcq1",
            question: "A video shows only dramatic close-ups of an archaeological site and omits the wider context. This is an example of ............",
            options: ["chronological order", "selective framing", "conservation", "brand loyalty"],
            answer: 1,
            explanation: "إظهار تفاصيل درامية مختارة وحذف السياق الأوسع هو تعريف الـ selective framing.",
            skill: "Vocabulary",
            source: "كتاب التقييمات، ص 65 — REVIEW 2",
          },
          {
            id: "r2-mcq2",
            question: "Which action best demonstrates media literacy?",
            options: [
              "Sharing a claim because a friend posted it",
              "Checking the source, date, evidence, and other reliable accounts before reposting",
              "Trusting a video because it has dramatic music",
              "Rejecting every online source without examining it",
            ],
            answer: 1,
            explanation: "محوية الإعلام تعني التحقق من المصدر والتاريخ والدليل وحسابات موثوقة أخرى قبل إعادة النشر.",
            skill: "Reading",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-mcq3",
            question: "A customer repeatedly buys the same brand because its logo is connected with identity and belonging. This best illustrates ............",
            options: ["brand loyalty", "excavation", "documentation", "conservation"],
            answer: 0,
            explanation: "شراء العلامة نفسها مرارًا لارتباط شعارها بالهوية والانتماء هو الولاء للعلامة brand loyalty.",
            skill: "Vocabulary",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-mcq4",
            question: "“Only two left — sale ends in three minutes!” mainly attempts to create ............",
            options: ["accuracy and patience", "urgency and loss aversion", "chronological order", "conservation awareness"],
            answer: 1,
            explanation: "«بقي اثنان فقط — ينتهي التخفيض خلال ثلاث دقائق!» يخلق إلحاحًا وتجنبًا للخسارة (الخوف من فوات الفرصة).",
            skill: "Vocabulary",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-mcq5",
            question: "Which evidence would make a historical online claim most credible?",
            options: [
              "Millions of views",
              "An anonymous caption",
              "Dates, expert comments, photographs, and links to a verifiable archive",
              "A dramatic soundtrack",
            ],
            answer: 2,
            explanation: "التواريخ وتعليقات الخبراء والصور وروابط أرشيف قابل للتحقق هي أقوى دليل؛ عدد المشاهدات ليس دليلًا.",
            skill: "Reading",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
        ],
      },
      {
        title: "٣. أكمل الجمل بالصيغة الصحيحة للكلمة بين القوسين",
        questions: [],
        openItems: [
          {
            id: "r2-wf1",
            text: "Historical reports should present evidence with __________ rather than exaggeration. (accurate) — الإجابة: accuracy.",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-wf2",
            text: "Digital archives can support the long-term __________ of fragile objects and records. (conserve) — الإجابة: conservation.",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-wf3",
            text: "Strong media __________ helps users question emotional or misleading claims. (literate) — الإجابة: literacy.",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-wf4",
            text: "Retailers often use psychological pressure to influence consumer __________. (choose) — الإجابة: choices.",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-wf5",
            text: "A careful shopper is less likely to make an __________ purchase under time pressure. (impulse) — الإجابة: impulsive.",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
        ],
      },
      {
        title: "٤. اقرأ المعلومات، ثم قرر إن كانت كل عبارة صحيحة (T) أم خطأ (F) — مع التبرير بالدليل",
        questions: [],
        openItems: [
          {
            id: "r2-tf1",
            text: "المعلومة: A museum report includes photographs, dates, expert comments, and links to a digital archive, while a viral video gives no source or date. — العبارة: The viral video and the museum report provide equally strong evidence because both discuss the same site. — الإجابة: False — لأن قوة الدليل تعتمد على المصدر والتاريخ وتعليقات الخبراء والأرشيف، وليس على تناول الموقع نفسه؛ فتقرير المتحف أقوى دليلًا.",
            source: "كتاب التقييمات، ص 66 — REVIEW 2",
          },
          {
            id: "r2-tf2",
            text: "المعلومة: Loss aversion can make people feel that not buying a discounted item means losing a benefit, even when they did not need the item. — العبارة: Loss aversion can encourage unnecessary spending by changing how a shopper perceives the decision. — الإجابة: True — لأن تجنب الخسارة يغيّر إدراك المتسوق للقرار فيشعر أن عدم الشراء خسارة، فيشتري ما لا يحتاجه.",
            source: "كتاب التقييمات، ص 67 — REVIEW 2",
          },
        ],
      },
      {
        title: "٥. القصة — The Lost World (الفصلان ٣ و٤)",
        questions: [],
        openItems: [
          {
            id: "r2-s1",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Analyze why Summerlee joins the expedition even though he doubts Challenger. What does his decision reveal about scientific skepticism?",
            source: "كتاب التقييمات، ص 67 — REVIEW 2",
          },
          {
            id: "r2-s2",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Explain how the public meeting changes Malone's role from observer to participant. Why is his decision to volunteer both courageous and impulsive?",
            source: "كتاب التقييمات، ص 67 — REVIEW 2",
          },
          {
            id: "r2-s3",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Analyze how the tree bridge turns scientific ambition into immediate physical danger. What does the episode reveal about the explorers' priorities?",
            source: "كتاب التقييمات، ص 67 — REVIEW 2",
          },
          {
            id: "r2-s4",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Compare Zambo and Gomez as contrasting examples of loyalty and betrayal. How does each man's action affect the expedition?",
            source: "كتاب التقييمات، ص 67 — REVIEW 2",
          },
          {
            id: "r2-jre",
            text: "JRE — Justify, Reasoning & Evidence: Was crossing the tree bridge worth the physical risk? State your judgment, explain your reasoning, and use evidence from Chapter 4. Your answer should acknowledge a reasonable opposing view before reaching a conclusion.",
            source: "كتاب التقييمات، ص 67 — REVIEW 2",
          },
        ],
      },
      {
        title: "٦. الكتابة — مقال مناقشة (١٥٠–١٨٠ كلمة)",
        questions: [],
        openItems: [
          {
            id: "r2-essay",
            text: "Write a discursive essay: “People make better decisions when they slow down and verify information rather than respond to emotional pressure.” Discuss the statement using BOTH historical/media examples from Unit 3 and consumer examples from Unit 4. Give a balanced conclusion.",
            source: "كتاب التقييمات، ص 68 — REVIEW 2",
          },
        ],
      },
    ],
  },
  {
    id: "final-review",
    title: "FINAL REVIEW",
    titleAr: "المراجعة النهائية — الوحدات ١–٥",
    units: "Units 1–5",
    sections: [
      {
        title: "١. الترجمة — اختر الترجمة الصحيحة",
        questions: [
          {
            id: "f-t1",
            question: "ترجم الجملة التالية إلى الإنجليزية: «يمكن للمؤسسات أن توسّع نطاق الاختيار الحقيقي من خلال إزالة العوائق، لكن الأفراد ما زالوا مسؤولين عن القرارات التي يتخذونها داخل تلك الفرص.»",
            options: [
              "Institutions can widen genuine choice by removing barriers, but individuals are still responsible for the decisions they make within those opportunities.",
              "Institutions are fully responsible for every personal decision once barriers are removed.",
              "Individuals have no responsibility when schools or governments provide support.",
              "Removing barriers means forcing everyone to make exactly the same choice.",
            ],
            answer: 0,
            explanation: "الخيار (a) وحده ينقل المعنى كاملًا: المؤسسات توسّع الاختيار بإزالة العوائق «لكن» الأفراد «ما زالوا مسؤولين» عن قراراتهم.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 83 — FINAL REVIEW",
          },
          {
            id: "f-t2",
            question: "ترجم الجملة التالية إلى العربية: «Renewable energy can reduce dependence on fossil fuels, although large-scale transition also requires investment, infrastructure, and reliable storage.»",
            options: [
              "يمكن للطاقة المتجددة أن تقلل الاعتماد على الوقود الأحفوري، رغم أن التحول واسع النطاق يتطلب أيضًا الاستثمار والبنية التحتية والتخزين الموثوق.",
              "لا تحتاج الطاقة المتجددة إلى بنية تحتية أو استثمار لأنها تعمل تلقائيًا في كل الظروف.",
              "يزداد الاعتماد على الوقود الأحفوري كلما توسع استخدام الطاقة المتجددة.",
              "التخزين الموثوق يجعل التحول إلى الطاقة المتجددة غير ممكن.",
            ],
            answer: 0,
            explanation: "الخيار (a) وحده ينقل المعنى: تقليل الاعتماد على الوقود الأحفوري «رغم أن» التحول يتطلب استثمارًا وبنية تحتية وتخزينًا موثوقًا.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 83 — FINAL REVIEW",
          },
          {
            id: "f-t3",
            question: "ترجم الجملة التالية إلى العربية: «Scientific curiosity can lead to important discoveries, but evidence from the story also shows that curiosity without practical caution may create serious danger.»",
            options: [
              "قد يقود الفضول العلمي إلى اكتشافات مهمة، لكن أدلة القصة تُظهر أيضًا أن الفضول دون حذر عملي قد يسبب خطرًا جسيمًا.",
              "تثبت القصة أن الفضول العلمي لا يؤدي إلا إلى الخطر ولا ينتج عنه أي معرفة.",
              "يمنع الحذر العملي العلماء من الوصول إلى أي اكتشافات مهمة.",
              "لا توجد علاقة في القصة بين الفضول والمخاطر التي يواجهها المستكشفون.",
            ],
            answer: 0,
            explanation: "الخيار (a) وحده ينقل المعنى كاملًا: الفضول قد يقود لاكتشافات مهمة «لكن» دون حذر عملي قد يسبب خطرًا جسيمًا.",
            skill: "Translation",
            source: "كتاب التقييمات، ص 83 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٢. اختر الإجابة الصحيحة",
        questions: [
          {
            id: "f-mcq1",
            question: "Which statement best captures the idea of shared responsibility?",
            options: [
              "Healthy outcomes depend only on willpower.",
              "Institutions shape opportunities while individuals also make choices within them.",
              "Schools should make every decision for students.",
              "Structural barriers disappear when people are motivated.",
            ],
            answer: 1,
            explanation: "المسؤولية المشتركة: المؤسسات تشكّل الفرص والأفراد يختارون داخلها — لا الإرادة وحدها ولا المؤسسات وحدها.",
            skill: "Reading",
            source: "كتاب التقييمات، ص 83 — FINAL REVIEW",
          },
          {
            id: "f-mcq2",
            question: "A post about climate change gives no source but uses alarming images and absolute claims. The most appropriate first response is to ............",
            options: [
              "share it quickly because the issue is urgent",
              "verify the source, evidence, date, and relevant expert information",
              "reject climate science completely",
              "judge it only by the number of views",
            ],
            answer: 1,
            explanation: "أول رد مناسب على منشور بلا مصدر وادعاءات مطلقة هو التحقق من المصدر والدليل والتاريخ ومعلومات الخبراء.",
            skill: "Reading",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
          {
            id: "f-mcq3",
            question: "A city installs solar panels, improves public transport, and runs recycling campaigns while residents change daily habits. This most strongly supports the claim that ............",
            options: [
              "only individual action matters",
              "environmental change may require both institutional and individual action",
              "technology alone solves environmental problems",
              "awareness campaigns make infrastructure unnecessary",
            ],
            answer: 1,
            explanation: "المدينة (مؤسسات) والسكان (أفراد) يعملان معًا — فالتغيير البيئي قد يتطلب العمل المؤسسي والفردي معًا.",
            skill: "Reading",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
          {
            id: "f-mcq4",
            question: "Which option is the strongest evidence-based conclusion?",
            options: [
              "All digital platforms are harmful.",
              "Renewable energy is perfect and has no limitations.",
              "Different problems require evaluation of evidence, context, benefits, limitations, and responsibility.",
              "Popular choices are usually the most reliable choices.",
            ],
            answer: 2,
            explanation: "الاستنتاج المبني على الدليل هو المتوازن: تقييم الدليل والسياق والفوائد والقيود والمسؤولية — لا التعميمات المطلقة.",
            skill: "Reading",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
          {
            id: "f-mcq5",
            question: "The variety of plant and animal life in an area is called ............",
            options: ["biodiversity", "urgency", "resilience", "chronology"],
            answer: 0,
            explanation: "تنوع الحياة النباتية والحيوانية في منطقة هو تعريف biodiversity.",
            skill: "Vocabulary",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٣. أوجد الكلمة أو العبارة من النص التي يمكن أن تحل محل الكلمات في الصندوق",
        questions: [],
        openItems: [
          {
            id: "f-fw1",
            text: "النص: «Balanced decision-making requires more than a quick reaction. A student may question a perfectly curated post, a museum visitor may check whether a dramatic historical claim is supported by reliable records, and a shopper may resist artificial urgency. Environmental decisions require the same discipline: people need to consider long-term sustainability, the variety of living species that may be affected, and whether proposed projects can realistically be maintained. Across these situations, informed choice depends on evidence, context, and awareness of the pressures that shape behavior.» — أوجد من النص ما يحل محل: carefully selected to present an ideal image — الإجابة من النص: curated (a perfectly curated post).",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
          {
            id: "f-fw2",
            text: "أوجد من النص السابق ما يحل محل: trustworthy documented information — الإجابة من النص: reliable records.",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
          {
            id: "f-fw3",
            text: "أوجد من النص السابق ما يحل محل: false pressure to act immediately — الإجابة من النص: artificial urgency.",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
          {
            id: "f-fw4",
            text: "أوجد من النص السابق ما يحل محل: ability to continue without exhausting resources — الإجابة من النص: sustainability (long-term sustainability).",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
          {
            id: "f-fw5",
            text: "أوجد من النص السابق ما يحل محل: range of plant and animal life — الإجابة من النص: biodiversity (the variety of living species).",
            source: "كتاب التقييمات، ص 84 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٤. أكمل الجمل بالصيغة الصحيحة للكلمة بين القوسين",
        questions: [],
        openItems: [
          {
            id: "f-wf1",
            text: "Community support can increase young people's sense of __________ and participation. (belong) — الإجابة: belonging.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
          {
            id: "f-wf2",
            text: "Historical researchers should value __________ when presenting evidence. (accurate) — الإجابة: accuracy.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
          {
            id: "f-wf3",
            text: "Investment in clean transport may improve environmental __________ over time. (sustain) — الإجابة: sustainability.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
          {
            id: "f-wf4",
            text: "Supportive relationships can strengthen emotional __________ during difficult periods. (resilient) — الإجابة: resilience.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
          {
            id: "f-wf5",
            text: "Public campaigns can raise environmental __________ without removing individual choice. (aware) — الإجابة: awareness.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٥. اقرأ المعلومات، ثم قرر إن كانت كل عبارة صحيحة (T) أم خطأ (F) — مع التبرير بالدليل",
        questions: [],
        openItems: [
          {
            id: "f-tf1",
            text: "المعلومة: Burning fossil fuels releases greenhouse gases that strengthen the greenhouse effect and contribute to rising global temperatures. — العبارة: Reducing fossil-fuel dependence can be relevant to climate action because emissions are connected with warming. — الإجابة: True — لأن حرق الوقود الأحفوري يطلق غازات دفيئة ترفع الحرارة، فتقليل الاعتماد عليه مرتبط بالعمل المناخي.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
          {
            id: "f-tf2",
            text: "المعلومة: A school survey based on a very small, unrepresentative sample may not justify a broad conclusion about all teenagers. — العبارة: A claim becomes reliable automatically if it is expressed confidently, even when the sample is weak. — الإجابة: False — لأن الثقة في التعبير لا تجعل الادعاء موثوقًا؛ فعينة صغيرة غير ممثلة لا تبرر استنتاجًا واسعًا.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
          {
            id: "f-tf3",
            text: "المعلومة: Creative hobbies may support flow and resilience, while clear screen-time boundaries can protect sleep and attention. — العبارة: The book presents healthy leisure as a choice between completely rejecting technology and using screens without limits. — الإجابة: False — لأن الكتاب يعرض التوازن (هوايات ممتعة وحدود واضحة للشاشات)، لا الاختيار بين رفض التكنولوجيا تمامًا والاستخدام بلا حدود.",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٦. القواعد — جملة واحدة فقط صحيحة في كل مجموعة",
        questions: [
          {
            id: "f-g1",
            question: "اختر الجملة الصحيحة نحويًا:",
            options: [
              "If support had been available earlier, some students might have managed the pressure more effectively.",
              "If support had been available earlier, some students might managed the pressure more effectively.",
              "If support was available earlier, some students might have manage the pressure.",
              "If support had available earlier, students might have managed more effective.",
            ],
            answer: 0,
            explanation: "الشرط الثالث: If + had + التصريف الثالث، might have + التصريف الثالث — وهذا ما في الخيار (a) فقط.",
            skill: "Grammar",
            source: "كتاب التقييمات، ص 85 — FINAL REVIEW",
          },
          {
            id: "f-g2",
            question: "اختر الجملة الصحيحة نحويًا:",
            options: [
              "Despite its enormous size, the museum can guide visitors through a clear chronological route.",
              "Although its enormous size, the museum can guide visitors through a clear route.",
              "Despite the museum is enormous, visitors can follow a clear route.",
              "Although of its enormous size, visitors can follow a clear route.",
            ],
            answer: 0,
            explanation: "Despite يتبعها اسم (its enormous size)؛ أما although فيتبعها جملة كاملة — والخيار (a) هو الصحيح الوحيد.",
            skill: "Grammar",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
          {
            id: "f-g3",
            question: "اختر الجملة الصحيحة نحويًا:",
            options: [
              "Only after examining the evidence did the researchers revise their conclusion.",
              "Only after examining the evidence the researchers did revise their conclusion.",
              "Only after did the researchers examine the evidence revise their conclusion.",
              "Only after examining did the evidence researchers revised their conclusion.",
            ],
            answer: 0,
            explanation: "بعد Only after... في بداية الجملة يأتي القلب (inversion): did + الفاعل + الفعل — وهذا ما في الخيار (a) فقط.",
            skill: "Grammar",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٧. أكمل الجمل بالصيغة الصحيحة للمضارع التام للفعل بين القوسين",
        questions: [],
        openItems: [
          {
            id: "f-pp1",
            text: "Schools __________ (introduce) several programs to support student well-being in recent years. — الإجابة: have introduced.",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
          {
            id: "f-pp2",
            text: "Digital platforms __________ (change) the way people receive information and advertising. — الإجابة: have changed.",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
          {
            id: "f-pp3",
            text: "Museums __________ (develop) new ways to preserve and share historical records. — الإجابة: have developed.",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
          {
            id: "f-pp4",
            text: "Many communities __________ (begin) investing in renewable-energy projects. — الإجابة: have begun.",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
          {
            id: "f-pp5",
            text: "Researchers __________ (find) that evidence and context are essential when evaluating broad claims. — الإجابة: have found.",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٨. الكتابة — مقال جدلي (١٥٠–١٨٠ كلمة)",
        questions: [],
        openItems: [
          {
            id: "f-essay",
            text: "Write an argumentative essay: “The most effective solutions to modern problems combine informed individual choices with responsible institutional action.” Discuss this statement using relevant ideas from at least THREE units. Include a clear position, evidence/examples, a concession to an opposing view, and a concluding judgment.",
            source: "كتاب التقييمات، ص 86 — FINAL REVIEW",
          },
        ],
      },
      {
        title: "٩. القصة — The Lost World (الفصول ١–٥)",
        questions: [],
        openItems: [
          {
            id: "f-s1",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Analyze how Malone changes from a young man seeking adventure partly to impress Gladys into a participant who must respond to genuine scientific and physical danger.",
            source: "كتاب التقييمات، ص 87 — FINAL REVIEW",
          },
          {
            id: "f-s2",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Challenger is difficult, secretive, and sometimes violent. Evaluate whether the evidence across Chapters 2–5 nevertheless establishes his scientific credibility.",
            source: "كتاب التقييمات، ص 87 — FINAL REVIEW",
          },
          {
            id: "f-s3",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Compare Summerlee's skepticism before the expedition with his reaction to the prehistoric animals. What does this change suggest about responsible scientific doubt?",
            source: "كتاب التقييمات، ص 87 — FINAL REVIEW",
          },
          {
            id: "f-s4",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Contrast Gomez's betrayal with Zambo's loyalty. How do their actions change the meaning of courage and responsibility in the expedition?",
            source: "كتاب التقييمات، ص 87 — FINAL REVIEW",
          },
          {
            id: "f-s5",
            text: "أجب في جمل كاملة مستخدمًا دليلًا محددًا من القصة: Analyze the pterodactyl-swamp episode as a conflict between scientific curiosity and practical survival. Why is Lord John's response important?",
            source: "كتاب التقييمات، ص 87 — FINAL REVIEW",
          },
          {
            id: "f-jre",
            text: "JRE — Justify, Reasoning & Evidence: By the end of Chapter 5, is scientific curiosity presented mainly as a strength, mainly as a danger, or as a quality that requires practical judgment? State your judgment, explain your reasoning, and support it with at least THREE specific details from the story.",
            source: "كتاب التقييمات، ص 87 — FINAL REVIEW",
          },
        ],
      },
    ],
  },
];
export type LessonFields = {
  vocabulary: { word: string; meaning: string; pronunciation?: string; example?: string }[];
  grammar: { title: string; explanation: string; examples: string[]; source?: string }[];
  translation: { en: string; ar: string; source?: string }[];
  reading: string;
  readingTitle?: string;
  keywords: string[];
};
export const PART1_LESSON_FIELDS: Record<string, LessonFields> = {
  "lesson-1": {
    vocabulary: [
      { word: "highlight-reel effect", meaning: "the tendency to post only the best moments online, creating a false image of reality" },
      { word: "social comparison", meaning: "evaluating yourself by comparing yourself to others" },
      { word: "evaluative adjective", meaning: "an adjective that expresses a judgment or opinion (e.g. amazing, toxic, unrealistic)" },
    ],
    grammar: [
      {
        title: "Neutral Language and Hedging",
        explanation: "Biased language shows a strong opinion and is not fair or neutral. Neutral language is balanced, objective and free from bias; hedging words (may, might, could, suggest, imply, indicate) soften claims instead of stating absolute facts.",
        examples: [
          "Many studies suggest that regular exercise play an important role in maintaining health.",
          "Some research implies that certain types of social media content could influence aggressive behavior.",
        ],
        source: "كتاب المقرر Part 1، ص 17",
      },
      {
        title: "Persuasive Writing Techniques",
        explanation: "Rhetorical questions do not need an answer and are used to make the reader think; intensifiers (very, extremely, significantly) make ideas stronger; hedging words (may, might, could) show uncertainty or caution; absolute words (always, every, never, no excuses) state facts with full confidence.",
        examples: [
          "“Do I really need this?” (rhetorical question)",
          "Social media presents certain risks that may warrant guidelines for teenagers. (hedging)",
        ],
        source: "كتاب المقرر Part 1، ص 19",
      },
    ],
    translation: [],
    reading: "The listening script “The Impossible Standard” and the social media post for analysis show how image-based platforms present highly curated, perfect moments, so teenagers compare their ordinary lives with these highlight reels and may develop low self-esteem. The post about a 5 am run, a green smoothie and a perfect skincare routine claims “Health is a choice, always”, using absolute language and intensifiers that make ordinary routines feel like failure. The lesson teaches students to spot biased, evaluative and persuasive language and to rewrite it in neutral, hedged language.",
    readingTitle: "The Impossible Standard: How Social Media is Reshaping the Way Teenagers See Themselves",
    keywords: ["highlight-reel effect", "social comparison", "self-esteem", "bias", "hedging", "media literacy"],
  },
  "lesson-2": {
    vocabulary: [
      { word: "well-being", meaning: "a state of being comfortable, healthy, and happy" },
      { word: "sedentary", meaning: "involving little physical movement" },
      { word: "mindfulness", meaning: "paying careful attention to the present moment" },
      { word: "nutritionist", meaning: "a health expert who gives advice on what to eat to stay healthy" },
      { word: "underestimated", meaning: "not valued enough" },
      { word: "measurable", meaning: "noticeable or able to be tracked, counted, or seen" },
      { word: "processed food", meaning: "any food that has been changed from its natural state often by adding sugar, salt or chemicals to make it last longer" },
    ],
    grammar: [
      {
        title: "Participial Phrases and Relative Clauses",
        explanation: "A participial phrase begins with a verb in its -ing or -ed form and adds detail to the main clause, packing more information into a single sentence without losing clarity. A relative clause uses who, which, or that to give more information about a noun, defining, clarifying, or adding evidence to key elements of an argument.",
        examples: [
          "Exercising regularly, people reduce the risk of serious diseases.",
          "People who eat healthy food stay fit and active.",
          "Adolescents who sleep fewer than seven hours are significantly more likely to report anxiety.",
        ],
        source: "كتاب المقرر Part 1، ص 24-25",
      },
    ],
    translation: [],
    reading: "The article “Habits for a Healthy Lifestyle” explains that teenagers need at least 60 minutes of moderate-to-hard physical activity every day, because exercise releases endorphins that reduce stress and anxiety and improve mood, sleep and concentration. It then covers balanced nutrition, eight to ten hours of sleep, and mindfulness — paying deliberate attention to the present moment — together with face-to-face social connection and mindful consumption of media and products. Despite these benefits, a WHO-led study found that more than 80% of teenagers worldwide fail to meet the recommended activity levels, largely because of sedentary screen-based habits.",
    readingTitle: "Habits for a Healthy Lifestyle",
    keywords: ["well-being", "mindfulness", "sedentary", "endorphins", "nutrition", "sleep"],
  },
  "lesson-3": {
    vocabulary: [
      { word: "agency", meaning: "the power to make choices and take independent action" },
      { word: "self-efficacy", meaning: "the belief in one's own capacity to succeed" },
      { word: "structural barriers", meaning: "obstacles in the environment that limit genuine choice" },
      { word: "locus of control", meaning: "a person's belief about whether they control their own life" },
      { word: "resilience", meaning: "the ability to recover and adapt in the face of difficulty" },
      { word: "nudge", meaning: "a gentle push towards a certain behavior without force" },
      { word: "disempowering", meaning: "making someone feel less capable or in control" },
    ],
    grammar: [],
    translation: [],
    reading: "The article “Perspectives on Responsibility and Well-being” presents three views on who is responsible for a healthy life. The first argues for personal responsibility: agency and an internal locus of control, supported by research showing that people with high self-efficacy maintain healthy behaviours over time. The second points to social and environmental influences, such as neighbourhoods without safe parks, limited income, and advertising pressure on teenagers, which create structural barriers. The third view says responsibility is shared: governments, schools, families and communities shape the environment, for example through taxes on sugary drinks and Richard Thaler's idea of the “nudge”, so that the healthier choice becomes the easier choice.",
    readingTitle: "Perspectives on Responsibility and Well-being",
    keywords: ["agency", "self-efficacy", "structural barriers", "locus of control", "nudge", "responsibility"],
  },
  "lesson-4": {
    vocabulary: [],
    grammar: [
      {
        title: "Conditional Structures (Hedging)",
        explanation: "Conditionals allow writers to express certainty, possibility, or caution — an essential skill when making claims based on evidence. First conditional (real): If + present simple, ... may/will ...; second conditional (hypothetical): If + past simple, ... would ...; third conditional (unreal past): If + past perfect, ... would have + past participle ...",
        examples: [
          "If schools offer counseling, stress levels may fall.",
          "If more schools offered counseling, students would most likely feel better supported.",
          "If the study had included more schools, the findings would have been more conclusive.",
        ],
        source: "كتاب المقرر Part 1، ص 34",
      },
    ],
    translation: [],
    reading: "The listening script “Under Pressure: Understanding Stress and Mental Health in Egyptian Teenagers”, adapted from a Ministry of Education school health survey (2023) of 450 students aged 14–17, reports high stress during exams and links it to academic demands, social expectations and constant digital media exposure. It examines how physical activity relates to stress levels, how collectivist and individualistic students differ in their coping strategies, and what researchers found about unequal access to school counselling. The lesson uses the findings to practise cautious academic writing with conditional structures for hedging.",
    readingTitle: "Under Pressure: Understanding Stress and Mental Health in Egyptian Teenagers",
    keywords: ["mental health", "stress", "conditionals", "counselling", "coping", "well-being"],
  },
  "lesson-5": {
    vocabulary: [
      { word: "replicate", meaning: "to copy something exactly or produce something similar" },
      { word: "interfere", meaning: "to affect a situation in a negative way or stop something from working properly" },
      { word: "fulfilling", meaning: "making you feel happy, satisfied, and complete" },
      { word: "mindful", meaning: "paying conscious attention to the present moment" },
      { word: "boundaries", meaning: "limits or rules that show what is acceptable or allowed" },
      { word: "withdraw", meaning: "to take or move out or back, or to remove" },
      { word: "addictive", meaning: "causing a very strong need or desire to keep doing or using something" },
      { word: "anxiety", meaning: "an uncomfortable feeling of nervousness or worry about something that is happening" },
    ],
    grammar: [],
    translation: [],
    reading: "The research report “Screen Time and Young People” reports that teenagers spend an average of seven hours a day on screens, excluding school screen time, and links heavy social media use to increased anxiety and loneliness, while the WHO recognised gaming disorder as a mental health condition. It also notes positive effects of gaming and stresses that the goal is not to eliminate screen time but to find balance between online and offline activities. Regular breaks improve mood and sleep, outdoor activities and creative hobbies offer what screens cannot, and experts recommend the “20-20-20 rule”: every 20 minutes, look at something 20 feet away for at least 20 seconds.",
    readingTitle: "Screen Time and Young People (Research Report)",
    keywords: ["screen time", "boundaries", "addictive", "mindful", "balance", "gaming disorder"],
  },
  "lesson-6": {
    vocabulary: [
      { word: "engagement", meaning: "the act of being involved or interested in an activity" },
      { word: "cognitive", meaning: "relating to mental processes such as thinking, understanding, and learning" },
      { word: "flexibility", meaning: "the ability to change or adapt easily to new situations" },
      { word: "authentic", meaning: "real and genuine, not false or copied" },
      { word: "arena", meaning: "a place or situation where a particular activity happens" },
      { word: "rehearsal", meaning: "a practice session for a performance before the real event" },
    ],
    grammar: [
      {
        title: "Gerunds & Infinitives: Form, Use, and Meaning",
        explanation: "A gerund (verb + -ing) acts as a noun. An infinitive (to + base verb) follows many common verbs and adjectives. Some verbs take only a gerund (enjoy, avoid, suggest, consider, practice, finish, imagine), some only an infinitive (want, hope, decide, plan, choose, agree, manage), and some take both with a change of meaning (like, love, hate, prefer, begin, start, remember, stop, try, forget, regret).",
        examples: [
          "Swimming is good for your health.",
          "She enjoys painting.",
          "She wants to learn new skills.",
          "Try to eat more vegetables. (make an effort, or attempt)",
          "Try eating more vegetables. (see if it helps)",
        ],
        source: "كتاب المقرر Part 1، ص 51",
      },
    ],
    translation: [],
    reading: "The article “Creative Arts Are Good for Your Brain and Your Soul” explains that creative activity produces “flow”, a state of complete absorption in a meaningful task, and that even thirty minutes a day can measurably reduce the stress hormone cortisol. Making art activates multiple regions of the brain, strengthens neural connections and improves cognitive flexibility, unlike passive screen entertainment. For teenagers, the arts offer authentic self-expression and cultural identity — in Egypt through calligraphy, arabesque design, music and storytelling — plus collaboration skills and resilience, because in art there is no single correct answer and failure becomes a lesson.",
    readingTitle: "Creative Arts Are Good for Your Brain and Your Soul",
    keywords: ["flow", "creativity", "cognitive", "resilience", "authentic", "gerunds", "infinitives"],
  },
  "lesson-7": {
    vocabulary: [
      { word: "action", meaning: "the noun form of the root “act” (word family: act)" },
      { word: "act / activate", meaning: "the verb forms of the root “act” (word family: act)" },
      { word: "active", meaning: "the adjective form of the root “act” (word family: act)" },
      { word: "actively", meaning: "the adverb form of the root “act” (word family: act)" },
    ],
    grammar: [
      {
        title: "Word Families and Word Formation",
        explanation: "Word families are groups of words that share the same root but belong to different grammatical categories: nouns, verbs, adjectives, and adverbs. Recognizing word families helps you understand new words faster, expand your vocabulary, and use words correctly in writing and speaking. The correct form depends on the word's grammatical function in the sentence.",
        examples: [
          "“act” → action (noun), act / activate (verb), active (adjective), actively (adverb).",
          "Sport has a significant (adjective) impact on teenagers' mental health.",
          "Many students do not participate (verb) in any physical activity.",
          "The game was played competitively (adverb), with both teams trying their best.",
        ],
        source: "كتاب المقرر Part 1، ص 56-57",
      },
    ],
    translation: [],
    reading: "The listening “Moving More: Why Sport Matters for Young People” describes a “movement crisis” among young people caused by screen time and academic pressure, and presents the Benefits of Sports Pyramid: physical fitness at the foundation, mental benefits (reduced anxiety, improved mood, self-esteem, emotional regulation) above it, and social benefits and life skills (teamwork, leadership, belonging, communication) at the peak. Team sports teach life skills such as handling loss, supporting teammates and persevering, but access to sport is not equal for everyone because of cost, location or lack of resources. The recording concludes that enjoyment is the strongest predictor of long-term participation in sport.",
    readingTitle: "Moving More: Why Sport Matters for Young People",
    keywords: ["sport", "movement crisis", "self-esteem", "teamwork", "word families", "enjoyment"],
  },
  "lesson-8": {
    vocabulary: [
      { word: "insisted", meaning: "demanded firmly and repeatedly that someone do something" },
      { word: "wore on", meaning: "passed gradually (used of time)" },
      { word: "struggled to keep up", meaning: "had difficulty moving at the same speed as someone else" },
      { word: "shimmered", meaning: "to shine with a soft, slightly moving light" },
      { word: "pedal stroke", meaning: "a single push of the pedal when cycling" },
      { word: "sense of achievement", meaning: "a strong, proud feeling gained from completing something difficult" },
    ],
    grammar: [
      {
        title: "Narrative Tenses in a Diary Entry",
        explanation: "A diary entry recounts the main events in order using narrative tenses (past simple, past continuous and past perfect). Use Past Continuous to show what was happening around you at a particular moment, and the past perfect to show what had already happened before another past event.",
        examples: [
          "We started early in the morning, before the city had fully woken up.",
          "The sun, which had been gentle and golden at dawn, grew stronger and more direct as the morning wore on.",
        ],
        source: "كتاب المقرر Part 1، ص 62",
      },
    ],
    translation: [],
    reading: "The literary extract “Not Exactly a Relaxing Day” is a personal narrative about a cycling trip along the Nile. The narrator, who believed the best leisure was complete stillness on the sofa, is persuaded by his friend to join a cycling trip that starts calmly in the cool morning air. As the morning wears on, the sun grows stronger, his energy disappears and he struggles to keep up, seriously considering giving up and calling a taxi. Pride and curiosity keep him going, and when they finally stop he feels exhausted yet strangely satisfied, realising that leisure is not always about comfort: the best moments can come from effort and discovering that you were more capable than you thought.",
    readingTitle: "Not Exactly a Relaxing Day",
    keywords: ["narrative", "diary entry", "perseverance", "sense of achievement", "past tenses", "leisure"],
  },
  "lesson-9": {
    vocabulary: [
      { word: "massive", meaning: "extremely large in size" },
      { word: "accumulated", meaning: "built up or collected over time" },
      { word: "representative", meaning: "a person who speaks for others" },
      { word: "inscribed", meaning: "written or carved into a surface" },
      { word: "encoded", meaning: "converted into signs or symbols to carry meaning" },
      { word: "devotion", meaning: "strong love and care for someone or something" },
      { word: "ram-headed sphinx", meaning: "an ancient Egyptian statue with a lion's body and a ram's head" },
    ],
    grammar: [
      {
        title: "Prepositional Phrases of Place and Time",
        explanation: "Prepositional phrases of place tell us where something happened, and prepositional phrases of time tell us when something happened or for how long. They are essential for establishing location, sequence and duration in historical and descriptive writing.",
        examples: [
          "at the entrance / at the top of the hill (at + specific location)",
          "in the Hypostyle Hall / in Luxor (in + enclosed space / area)",
          "on the wall / on the 14th of October (on + surface / date)",
          "during the reign of Ramesses II (during + period)",
          "from the 12th century to the present day (from... to... time or place)",
          "along the avenue of sphinxes (along + linear space)",
        ],
        source: "كتاب المقرر Part 1، ص 80",
      },
    ],
    translation: [],
    reading: "The listening “The Stones That Remember: A Walk Through Karnak” takes the listener through Karnak Temple in the early morning, before the tour groups arrive. Karnak was built and changed over about two thousand years, and its Hypostyle Hall contains 134 massive columns designed to communicate that the pharaoh was the gods' representative on earth. The speaker calls Karnak “a landscape of accumulated memory” and argues that history is not only observed but also experienced and carried forward, so a historical place stays alive when each new generation gives it a new meaning.",
    readingTitle: "The Stones That Remember: A Walk Through Karnak",
    keywords: ["Karnak", "sites of memory", "heritage", "prepositional phrases", "Hypostyle Hall"],
  },
  "lesson-10": {
    vocabulary: [
      { word: "artifact", meaning: "an object made or used by humans in the past, especially one of historical interest" },
      { word: "curators", meaning: "people who look after and organize the contents of a museum or exhibition" },
      { word: "dynasties", meaning: "a series of rulers or kings from the same family who rule a country over a long period of time" },
      { word: "conservation", meaning: "the process of protecting and preserving natural or cultural things from damage" },
      { word: "accessible", meaning: "easy for people of all backgrounds and abilities to reach, use, or understand" },
      { word: "chronological", meaning: "arranged in the order in which events happened over time" },
      { word: "multilingual", meaning: "able to speak, use, or write in more than two languages" },
    ],
    grammar: [
      {
        title: "Concession Clauses",
        explanation: "Good academic and journalistic writing acknowledges counterarguments before addressing them. Concession clauses show the writer is aware of other viewpoints politely before giving their own point of view.",
        examples: [
          "Although the GEM is very large, visitors can find their way easily with the help of guides.",
          "Despite its modern design, the GEM places ancient history at its heart.",
          "While it is true that the museum cannot display every artifact, it offers a remarkable selection.",
          "Even though the GEM is not yet fully complete, it already attracts millions of visitors.",
        ],
        source: "كتاب المقرر Part 1، ص 86",
      },
    ],
    translation: [],
    reading: "The article “A Journey Through Time” describes the Grand Egyptian Museum (GEM), which opened to the public on 4 November 2025 and is the largest archaeological museum in the world, covering 45,000 square meters near the Pyramids of Giza and housing more than 100,000 artifacts, including the complete collection of Tutankhamun displayed together for the first time. Its Grand Staircase features 87 colossal royal statues arranged in chronological order, and curators arrange the journey from prehistory through the great dynasties so visitors understand how the civilization developed step by step. The GEM also plays an important educational role for Egyptian students through school trips, workshops and programmes, and its conservation laboratories use the latest technology to preserve national treasures for future generations.",
    readingTitle: "A Journey Through Time",
    keywords: ["Grand Egyptian Museum", "artifact", "curators", "concession clauses", "chronological", "heritage"],
  },
  "lesson-11": {
    vocabulary: [
      { word: "media literacy", meaning: "the ability to critically read and evaluate media content" },
      { word: "significant", meaning: "important or noticeable" },
      { word: "claims", meaning: "statements that something is true" },
      { word: "verify", meaning: "to check or prove that something is true, correct, or accurate" },
      { word: "priorities", meaning: "things that are considered more important than others" },
      { word: "consistently", meaning: "always happens or behaves in the same way over time" },
    ],
    grammar: [
      {
        title: "Media Analysis: Reliability and Language",
        explanation: "To assess the reliability of a social media post, look for: emotional language (words designed to provoke, excite, or alarm), absolute language (claims with no qualification or evidence), urgency signals (language creating panic or secrecy), selective evidence (using only part of the image or information), and conspiracy framing (suggesting official suppression of truth).",
        examples: [
          "MIND-BLOWING FACT: The ancient Egyptians had electricity! (emotional language)",
          "These Dendera lightbulb carvings PROVE it. (absolute language)",
          "Share before this gets deleted! If you care about REAL history, share this NOW! (urgency signals)",
          "Modern science is hiding the truth. (conspiracy framing)",
        ],
        source: "كتاب المقرر Part 1، ص 92",
      },
    ],
    translation: [],
    reading: "The essay “The Algorithm and the Archive: Why Viral History is Not Always True History” explains that a single post about an Egyptian pharaoh can accumulate millions of views within twenty-four hours, before any historian has had the opportunity to verify its accuracy. Social media platforms are designed to promote engagement, not accuracy, and engagement is driven by emotion, so content that causes surprise, pride or nostalgia spreads more rapidly than measured, detailed content. A viral post may claim the Great Pyramid was built in a single decade by fifty engineers, while in reality construction unfolded over decades and involved tens of thousands of workers. Only deliberate media literacy — questioning sources, checking dates and consulting multiple perspectives — lets citizens distinguish the past that actually happened from the past that merely trends.",
    readingTitle: "The Algorithm and the Archive: Why Viral History is Not Always True History",
    keywords: ["viral history", "media literacy", "verify", "misinformation", "engagement", "algorithms"],
  },
  "lesson-12": {
    vocabulary: [
      { word: "citizen journalism", meaning: "news reporting carried out by members of the public, not trained journalists" },
      { word: "real-time documentation", meaning: "recording and sharing events as they happen, without delay" },
      { word: "hashtag", meaning: "a word or phrase preceded by # used on social media to tag content by topic" },
      { word: "digital archive", meaning: "a collection of historical materials stored and accessible online" },
      { word: "selective framing", meaning: "choosing which details to include or exclude to shape the audience's understanding" },
      { word: "excavation", meaning: "the activity of digging to discover old objects or buildings" },
      { word: "remarkable", meaning: "very unusual or surprising in a positive way" },
      { word: "submerged", meaning: "covered or hidden under water" },
      { word: "documentation", meaning: "the process of recording and keeping information, evidence, or details about something" },
      { word: "fragile", meaning: "easily damaged or broken" },
      { word: "accuracy", meaning: "the state of being correct and free from mistakes" },
    ],
    grammar: [
      {
        title: "The Passive Voice in News Reports",
        explanation: "A news report is a short piece of writing that informs people about a recent event. The passive voice (be + past participle) is used for formal reporting, especially when the focus is on the event or the discovery rather than on who did it.",
        examples: [
          "A royal tomb was discovered in Luxor this week.",
          "In the past, discoveries were reported slowly.",
        ],
        source: "كتاب المقرر Part 1، ص 98",
      },
    ],
    translation: [],
    reading: "Two fictional social media threads analyse how museums tell history: the Louvre thread asks what story the museum tells and what it leaves out, while the British Museum thread asks who wrote “the story of world cultures” and who is left out, noting the Rosetta Stone and the Parthenon sculptures. The lesson defines citizen journalism, real-time documentation, hashtags, digital archives and selective framing, and debates whether historical artifacts should be returned to their countries of origin. A listening report on Egyptian discoveries adds that social media shares discoveries “at the very moment it is found”, but posts can be deleted, misunderstood or shared out of context, so social media cannot replace professional documentation.",
    readingTitle: "Social Media Threads: The Louvre and the British Museum",
    keywords: ["citizen journalism", "digital archive", "selective framing", "passive voice", "Rosetta Stone", "repatriation"],
  },
  "lesson-13": {
    vocabulary: [
      { word: "storage", meaning: "keeping things in a safe place until you need them" },
      { word: "confusion", meaning: "the state of being unable to understand something clearly" },
      { word: "generosity", meaning: "being kind and willing to give a lot to others" },
      { word: "recommendations", meaning: "an idea or suggestion for what someone should do" },
      { word: "reduce", meaning: "to make something smaller or less" },
      { word: "leftover", meaning: "food remains that haven't been eaten after a meal" },
      { word: "significantly", meaning: "in an important or noticeable way" },
    ],
    grammar: [
      {
        title: "Fronting",
        explanation: "Fronting means moving a word or phrase to the beginning of a sentence to give emphasis. It is used in formal writing and reports to add emphasis, and it also makes your sentences more varied and interesting.",
        examples: [
          "In Egypt, food waste is a serious problem. (Normal: Food waste is a serious problem in Egypt.)",
          "As a result of poor storage, bread goes bad quickly. (Normal: Bread goes bad quickly as a result of poor storage.)",
          "Unlike large supermarkets, many small shops have limited storage space.",
          "Rarely do consumers consider the environmental impact of the products they buy.",
        ],
        source: "كتاب المقرر Part 1، ص 108-109",
      },
    ],
    translation: [],
    reading: "The formal report “The Causes of Food Waste in Egyptian Homes” finds three main causes: buying more food than a family can use, especially during Ramadan when generosity leads to preparing more than needed; storing food incorrectly, so bread, fruit and vegetables go bad faster; and confusion about dates, because “best before” only means taste or quality might change, while “use by” means the food is no longer safe to eat. The report recommends teaching food shopping and storage in schools from an early age, requiring shops to give safe leftover food to food banks, and making labels clearer. Its conclusion is that most food waste in Egypt can be reduced through education and better habits, and these changes do not cost a lot of money.",
    readingTitle: "The Causes of Food Waste in Egyptian Homes",
    keywords: ["food waste", "storage", "best before", "use by", "fronting", "generosity"],
  },
  "lesson-14": {
    vocabulary: [
      { word: "preference", meaning: "liking one thing more than another" },
      { word: "belonging", meaning: "the feeling of being part of a group" },
      { word: "logo", meaning: "a picture or symbol used to represent a company" },
      { word: "brand", meaning: "a well-known name associated with a company's products or services" },
      { word: "loyalty", meaning: "always choosing the same brand and not wanting to change" },
      { word: "resist", meaning: "to stop yourself from doing something" },
    ],
    grammar: [],
    translation: [],
    reading: "The article on brand culture explains that brands are not just logos: companies use powerful ideas and emotions to connect products to identity and belonging, and the biggest companies invest more heavily in brand-building than in almost anything else. Brain research shows that when people see the logo of their favourite brand, the part of the brain linked to personal identity becomes more active, so choosing one brand over another is often a deeper choice about who we are or who we most want to be. For many young people in Egypt, wearing the most popular brand feels more important than wearing the most practical one, yet understanding how brands work is a step towards mindful consumption and helps us avoid blind brand loyalty, where we buy based on emotion rather than quality.",
    readingTitle: "Beyond the Brand",
    keywords: ["brand", "identity", "belonging", "loyalty", "mindful consumption", "advertising"],
  },
  "lesson-15": {
    vocabulary: [],
    grammar: [],
    translation: [],
    reading: "The listening on digital consumption explains that although social media platforms seem free, they collect information about users' behaviour and interests, and this data is sold to advertising companies. Apps are carefully designed to keep people online longer through features such as infinite scroll and autoplay, and research shows that simply receiving a notification — even if you do not open it — can make it harder to concentrate. By the age of 17, the average teenager has spent more time on social media than in school. The speaker's message is that apps have benefits, but users should understand how they work: “If you are not paying for the product, you are the product”, and the first step to being in control of your digital habits is knowing that your attention has value.",
    readingTitle: "Digital Consumption (listening: How apps use your time)",
    keywords: ["digital consumption", "infinite scroll", "autoplay", "notifications", "attention", "data"],
  },
  "lesson-16": {
    vocabulary: [
      { word: "purchase", meaning: "to buy something" },
      { word: "fall for", meaning: "to be tricked into believing something" },
      { word: "loss aversion", meaning: "avoiding loss more than gaining" },
      { word: "urgency", meaning: "a feeling that something must be done quickly" },
      { word: "countdown", meaning: "a timer showing how much time is left" },
      { word: "trick", meaning: "something done to deceive people" },
    ],
    grammar: [
      {
        title: "Present Perfect",
        explanation: "We use the present perfect (have / has + past participle) to talk about something that happened in the past and is still important now. It connects the past to the present, because we care about the result, not just the time. It is very common in reports, articles, and academic writing. With “just” for very recent events, “already” for completed actions, “yet” in negatives and questions, “since” + a point in time, “for” + a period of time, and “never” for no experience.",
        examples: [
          "Food waste has become a serious problem.",
          "Supermarkets haven't changed their habits yet.",
          "Scientists have just published new research on food waste.",
          "Some schools have already started teaching food literacy.",
          "Food waste has been a problem since the 1990s.",
          "Egypt has faced this issue for many years.",
        ],
        source: "كتاب المقرر Part 1، ص 126-127",
      },
    ],
    translation: [],
    reading: "The article “The Psychology of the Sale: Why We Buy What We Do Not Need” explains three tricks sale events use: loss aversion, urgency, and social proof. A jacket marked “Was 800 LE, Now 400 LE, Save 50%!” feels attractive because not buying it feels like losing 400 pounds, even though you have lost nothing. Phrases like “Only 3 left in stock!”, countdown clocks, and seeing many other people buy push shoppers to decide quickly without thinking carefully. Research has found something surprising: people who shop during sales actually spend more money overall than people who do not, because the sale is designed to make you spend more and feel happy about it.",
    readingTitle: "The Psychology of the Sale: Why We Buy What We Do Not Need",
    keywords: ["Black Friday", "loss aversion", "urgency", "present perfect", "impulse buying", "sales"],
  },
  "lesson-17": {
    vocabulary: [
      { word: "alarming rate", meaning: "a speed or level that causes worry because it is increasing quickly" },
      { word: "hurricanes", meaning: "very strong storms with powerful winds" },
      { word: "intensity", meaning: "the strength or degree of something" },
      { word: "biodiversity", meaning: "the variety of plant and animal life" },
      { word: "acidification", meaning: "the process of becoming more acidic" },
      { word: "bleaching", meaning: "the process of losing color" },
      { word: "fertile", meaning: "able to produce many plants or crops" },
      { word: "consensus", meaning: "general agreement among a group of people" },
      { word: "fraction", meaning: "a small part or amount of something" },
    ],
    grammar: [
      {
        title: "Cause-and-Effect Structures",
        explanation: "Cause-and-effect structures show the relationship between why something happens (cause) and what happens as a result (effect). Cause connectors: because of / due to / owing to + noun phrase; because / since / as + full clause. Effect connectors: as a result / as a consequence, therefore / consequently + new sentence; lead(s) to / result(s) in / cause(s) + noun phrase.",
        examples: [
          "Due to the heat, crops failed.",
          "Because the ice melts, seas rise.",
          "As a result, sea levels rose.",
          "Therefore, action is urgent.",
          "This leads to rising temperatures.",
        ],
        source: "كتاب المقرر Part 1، ص 146-147",
      },
    ],
    translation: [],
    reading: "The article “The Climate Crisis: Understanding Our Burning Planet” by Dr. Amara Osei explains that since the Industrial Revolution, burning fossil fuels — coal, oil and natural gas — has released billions of tons of carbon dioxide, creating the greenhouse effect that traps heat and raises global temperatures. Its effects are already visible: Arctic ice sheets are melting, sea levels could rise by up to one meter by 2100, extreme weather events such as hurricanes, wildfires, droughts and floods are becoming more frequent and severe, coral reefs like the Great Barrier Reef are dying from ocean warming and acidification, and changing rainfall patterns threaten agriculture and food security. The poorest communities, who contribute the least to climate change, are often the hardest hit, and if temperatures rise more than 1.5°C above pre-industrial levels the results could be disastrous and irreversible: the window for action is narrowing.",
    readingTitle: "The Climate Crisis: Understanding Our Burning Planet",
    keywords: ["climate crisis", "greenhouse effect", "fossil fuels", "biodiversity", "cause and effect", "emissions"],
  },
  "lesson-18": {
    vocabulary: [
      { word: "solar", meaning: "photovoltaic panels convert sunlight into electricity" },
      { word: "wind", meaning: "turbines harness the kinetic energy of wind" },
      { word: "hydro", meaning: "moving water drives turbines" },
      { word: "geothermal", meaning: "Earth's heat powers turbines" },
    ],
    grammar: [
      {
        title: "Modal Verbs to Present Facts Carefully and Evaluate Evidence",
        explanation: "Modals are special helping verbs that change the “flavor” of the main verb. They never change their form — no “-s, -ed, or -ing”. To make them negative, simply add “not” after them; to make them questions, simply move the modal before the subject of the sentence. can / could express possibility or potential; should / ought to give recommendations or obligations; may / might express uncertainty or hedge debatable claims; must expresses strong necessity or urgency.",
        examples: [
          "Solar energy could power entire cities by 2050.",
          "Households should switch to renewable energy sources.",
          "Battery storage technology may solve the problem of intermittency.",
          "Governments must invest in clean energy infrastructure now.",
        ],
        source: "كتاب المقرر Part 1، ص 154",
      },
    ],
    translation: [],
    reading: "The expert podcast “Powering a Sustainable Future” features Dr. Layla Hussain talking to Marcus Green about the global renewable energy transition. She explains that solar energy is the fastest growing renewable source worldwide, its cost has fallen sharply in the last decade, and renewable energy is now cheaper than fossil fuels in many countries. Wind and solar together now provide a significant share of global electricity, and developing nations are increasingly leapfrogging fossil fuels for renewables. The biggest remaining challenge is intermittency, but advances in battery storage are rapidly solving this problem, and with the right investment from governments and businesses a fully renewable energy grid is achievable within our lifetime.",
    readingTitle: "Expert Podcast on the Energy Transition: Powering a Sustainable Future",
    keywords: ["renewable energy", "solar", "wind", "intermittency", "modal verbs", "Benban"],
  },
  "lesson-19": {
    vocabulary: [
      { word: "awareness", meaning: "the state of knowing about and understanding a particular issue" },
      { word: "sustainability", meaning: "the ability to meet present needs without harming future generations" },
      { word: "initiative", meaning: "a plan or program introduced to achieve a specific goal" },
      { word: "recycling", meaning: "the process of converting waste materials into new, reusable products" },
      { word: "emissions", meaning: "gases released into the atmosphere, especially those causing pollution" },
      { word: "efficiency", meaning: "the ability to perform a task with minimum waste of time and resources" },
    ],
    grammar: [
      {
        title: "Adverbials of Degree, Frequency and Certainty / Stance",
        explanation: "Use adverbials of degree and frequency to add precision and emphasis when writing about Egypt's environmental progress and challenges. Degree adverbials (significantly, greatly, largely, considerably, slightly) show how much or to what extent. Frequency adverbials (consistently, regularly, rarely, frequently, increasingly) show how often something happens. Certainty / stance adverbials (clearly, undoubtedly, arguably, currently, generally) express the writer's point of view or attitude.",
        examples: [
          "Egypt has significantly reduced its reliance on fossil fuels.",
          "Egypt is increasingly investing in clean energy solutions.",
          "Clearly, individual action alone is not enough to solve the crisis.",
        ],
        source: "كتاب المقرر Part 1، ص 160-161",
      },
    ],
    translation: [],
    reading: "The listening “Greening Projects in Egypt” presents real national initiatives: the Benban Solar Park produces clean electricity using solar power and reduces pollution; the “Go Green Initiative” aims to raise awareness among citizens about protecting natural resources and encourages people to reduce plastic use and recycle waste; and the Green Cities Program includes projects in Cairo such as waste recycling, clean transport and energy efficiency in buildings. New laws and programs help manage electronic waste safely, and in Sharm El-Sheikh hotels use solar energy. The speaker concludes that success depends not only on governments but also on individuals, who must change their daily habits.",
    readingTitle: "Greening Projects in Egypt",
    keywords: ["Benban Solar Park", "Go Green", "sustainability", "recycling", "adverbials", "emissions"],
  },
  "lesson-20": {
    vocabulary: [
      { word: "determination", meaning: "a strong will to finish a task (the text's word for “persistence”)" },
      { word: "low-cost", meaning: "inexpensive; costing little money" },
      { word: "memorable", meaning: "unforgettable; worth remembering" },
      { word: "specially positioned", meaning: "very well-placed (to lead or succeed)" },
      { word: "delegates", meaning: "representatives (people sent to a conference to represent others)" },
    ],
    grammar: [
      {
        title: "Reported Speech (Reporting Verbs)",
        explanation: "The lesson models reported speech through the conference text: when reporting what people said, use reporting verbs (said, added, explained, replied, warned, encouraged, reminded, told) followed by “that” + a shifted tense (past simple → past perfect, present → past, will → would, can → could).",
        examples: [
          "Ms. Hana Karim opened the event by saying that she had never seen so much determination from young Egyptians.",
          "Omar replied that the total cost of materials was less than three thousand Egyptian pounds.",
          "She warned that the river was changing rapidly and that their generation had a responsibility to protect it.",
          "Omar explained that his team had designed a low-cost solar water heater and that it could reduce electricity bills.",
        ],
        source: "كتاب المقرر Part 1، ص 163-165",
      },
    ],
    translation: [],
    reading: "The text “Young Egyptians Taking Action for Our Planet” reports on the Egyptian Youth Environment Network conference in Cairo, where coordinator Ms. Hana Karim said she had never seen so much determination from young Egyptians. Omar Taha, an engineering student from Cairo University, presented a low-cost solar water heater that could be installed on ordinary rooftops, reduce a family's electricity bill by up to forty percent, and cost less than three thousand Egyptian pounds in materials. Farida Mustafa, a sixteen-year-old from Luxor, said she had started a Nile clean-up campaign with just five friends and that it had grown to over two hundred volunteers within a year. Ms. Karim closed by reminding delegates that Egypt was specially positioned to lead environmental innovation in Africa, and that the decisions their generation made in the coming years would shape the future of the country and the planet.",
    readingTitle: "Young Egyptians Taking Action for Our Planet",
    keywords: ["youth action", "reported speech", "solar water heater", "Nile clean-up", "innovation"],
  },
};
export const PART1_NOTES: string[] = [
  "نطاق صفحات الدروس (رقم الصفحة المطبوعة = رقم صفحة PDF): الوحدة 1 ص 12-38 (lesson-1: ص 15-20، lesson-2: ص 21-27، lesson-3: ص 28-32، lesson-4: ص 33-38)؛ الوحدة 2 ص 39-73 (lesson-5: ص 42-47، lesson-6: ص 48-52، lesson-7: ص 53-57، lesson-8: ص 58-63)؛ الوحدة 3 ص 74-101 (lesson-9: ص 77-81، lesson-10: ص 82-88، lesson-11: ص 89-93، lesson-12: ص 94-98)؛ الوحدة 4 ص 102-139 (lesson-13: ص 105-110، lesson-14: ص 111-116، lesson-15: ص 117-122، lesson-16: ص 123-129)؛ الوحدة 5 ص 140-172 (lesson-17: ص 143-149، lesson-18: ص 150-156، lesson-19: ص 157-161، lesson-20: ص 162-166). صفحات 66-73 و132-139 مراجعات موحدة (Consolidation Review A/B) و37-38 و65 و100-101 و130-131 و167-169 تقييم ذاتي، وليست دروسًا.",
  "اختلاف عنوان واحد عن المنصة الحالية: المنصة تسمي lesson-5 بعنوان “Leisure Time” (وهو عنوان الوحدة 2 نفسها)، بينما الكتاب يسمي الدرس 2.1 “Screen Time and Young People”. باقي عناوين الدروس الـ19 مطابقة للكتاب.",
  "لا يوجد قسم ترجمة (Translation) في أي درس من دروس الجزء الأول، ولا في صفحات المراجعة؛ لذلك كل مصفوفات translation فارغة. تم التأكد ببحث OCR عن “Translation/translate” في كل الصفحات (النتائج الوحيدة أسئلة اختيار من متعدد في المراجعة عن معنى كلمة translate وعن المبني للمجهول) وبتأكيد عدم وجود نص عربي في طبقة نص PDF. إن وُجدت جمل ترجمة في كتاب آخر (مثل كتاب التقييمات) فهي خارج نطاق هذا الملف.",
  "دروس بلا جدول مفردات رسمي (vocabulary فارغة): lesson-4 (الدرس قائم على استماع عن الصحة النفسية بلا جدول مطابقة) وlesson-15 (الدرس قائم على استماع عن الاستهلاك الرقمي وكتابة مراجعة، بلا جدول مفردات). مفردات lesson-7 مأخوذة من صندوق Word Families (عائلة act) لأنه لا يوجد جدول مطابقة في الدرس، ومفردات lesson-18 من جدول مصادر الطاقة المتجددة ص 150 (لا يوجد جدول مطابقة)، ومفردات lesson-20 من تمرين إيجاد مرادفات في النص ص 164.",
  "دروس بلا صندوق قواعد رسمي (grammar فارغة): lesson-3 (لا يوجد Grammar Focus؛ التقييم الذاتي ص 37 يؤكد ذلك) وlesson-5 (لا يوجد صندوق قواعد) وlesson-14 (لا يوجد صندوق قواعد) وlesson-15 (لا يوجد صندوق قواعد). قواعد lesson-8 (الأزمنة السردية) وlesson-12 (المبني للمجهول في التقارير الإخبارية) وlesson-20 (الكلام المنقول) مستخلصة من تعليمات الكتابة/التحدث ونص الدرس وليست صناديق Grammar Focus مستقلة؛ أُدرجت مع الإشارة لمصدرها.",
  "عناوين نصوص القراءة: lesson-14 وlesson-15 بلا عنوان مطبوع مستقل للنص؛ استُخدم عنوان الدرس نفسه (lesson-14) وعنوان الدرس مع وصف الاستماع (lesson-15). ملخصات القراءة مكتوبة بالإنجليزية (لغة المصدر) لتفادي أخطاء الترجمة، وتُترجم عند الدمج إن لزم.",
  "تم التحقق بصريًا بتصيير صفحات PDF كصور من: ص 17 و18 و19 و24 و51 و56 و79 و83 و86 و92 و95 و108 و126 و146 و147 و154 و160 و161 (جداول المفردات والقواعد المشوَّشة في OCR). باقي البيانات من OCR المطابق للنص المطبوع.",
];

// دمج حقول كتاب المقرر Part 1 في دروس الوحدات 1–5 (كلمات/جرامر/ترجمة/قراءة وملخصات).
// تُدمج القيم من PART1_LESSON_FIELDS فوق قيم الدروس الافتراضية؛ الكتاب مرجع عند التعارض.
for (const u of [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5]) {
  for (const l of u.lessons) {
    const f = PART1_LESSON_FIELDS[l.id];
    if (f) Object.assign(l, f);
  }
}
export const UNIT_6: Unit = {
  id: "unit-6",
  titleEn: "The Space We Share",
  titleAr: "المساحة التي نتشاركها",
  concept: "Concept 6: A World for All",
  lessons: [
    {
      id: "lesson-21",
      unitId: "unit-6",
      titleEn: "A World We Borrow",
      titleAr: "عالم نستعيره",
      videoMinutes: "5–10 دقائق",
      keywords: ["migratory birds", "wetland", "conservationists", "staggering", "stopover", "enforcement"],
      reading:
        "نص «A World We Borrow»: كل خريف تغادر مليارات الطيور أماكن تكاثرها في شمال أوروبا وآسيا وتعبر مصر في طريقها جنوبًا، معتمدة على سلسلة من الأراضي الرطبة في بلدان مختلفة. لا تستطيع دولة واحدة حماية نوع مهاجر وحدها، فإذا اختفى رابط واحد من السلسلة تأثرت أنظمة بيئية بعيدة آلاف الكيلومترات. الاتفاقيات الدولية تحاول تنسيق الحماية لكن التنفيذ يختلف والتمويل يُقطع أولًا عند ضيق الميزانيات، بينما تجلب الأراضي الرطبة للمجتمعات المحلية دخلًا من السياحة البيئية وتوترًا مع رغبات التطوير.",
      readingTitle: "A World We Borrow",
      summary:
        "الفكرة الرئيسية: الكوكب مشترك — حماية الطيور المهاجرة تتطلب تعاونًا دوليًا لأن الأراضي الرطبة التي تعتمد عليها موزعة بين بلدان كثيرة، وأي قرار محلي يؤثر في أنظمة بعيدة.",
      explanationImages: [
        { title: "staggering — مذهل", body: "رحلة طائر واحد قد تمتد آلاف الكيلومترات في أسابيع قليلة — حجم مدهش." },
        { title: "stopover — محطة توقف", body: "استراحة قصيرة أثناء رحلة طويلة؛ كل أرض رطبة محطة توقف للطيور المهاجرة." },
        { title: "conservationists — دعاة الحفاظ على الطبيعة", body: "أشخاص يعملون على حماية الطبيعة والحياة البرية." },
        { title: "enforcement — إنفاذ القوانين", body: "التأكد من اتباع الناس للقواعد والقوانين — تنفيذها يختلف كثيرًا بين الدول." },
        { title: "drained — مُجفَّف", body: "أرض رطبة أُزيلت مياهها للزراعة أو البناء ففقدت وظيفتها البيئية." },
      ],
      practice: [
        { id: "l21-q1", question: "According to the text «A World We Borrow», why can no single government protect a migratory species alone?", options: ["Because birds do not need wetlands", "Because a bird depends on a chain of wetlands in different countries", "Because international agreements forbid it", "Because birds never cross borders"], answer: 1, explanation: "الطائر يعتمد على سلسلة أراضٍ رطبة في بلدان مختلفة؛ اختفاء رابط واحد يؤثر في النظم البعيدة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 9–10" },
        { id: "l21-q2", question: "«Migratory birds can travel several thousand kilometers relying on a chain of wetlands.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "النص يقول إن طائرًا واحدًا قد يقطع آلاف الكيلومترات معتمدًا على سلسلة من الأراضي الرطبة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 11" },
        { id: "l21-q3", question: "«Every wetland along a migration route belongs to the same country.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "كل رابط في السلسلة ينتمي إلى بلد مختلف بقوانينه وأولوياته.", skill: "Reading", source: "كتاب المقرر Part 2، ص 11" },
        { id: "l21-q4", question: "«Funding for wetland conservation is described as stable and rarely cut.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "النص يقول إن تمويل الحفاظ على الأراضي الرطبة غالبًا أول ما يُقطع عند ضيق الميزانيات.", skill: "Reading", source: "كتاب المقرر Part 2، ص 11" },
        { id: "l21-q5", question: "What does «staggering» mean in «The journey is staggering by any measure»?", options: ["extremely impressive or surprising in scale", "become more limited because less money is available", "having had the water removed from it", "a large bird with a long, curved beak"], answer: 0, explanation: "staggering = مدهش للغاية في حجمه أو نطاقه.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 11" },
        { id: "l21-q6", question: "What is a «curlew»?", options: ["a large bird with a long, curved beak", "a short rest during a long journey", "a person who protects nature", "making sure people follow rules"], answer: 0, explanation: "curlew = طائر كبير بمنقار طويل منحني.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 11" },
        { id: "l21-q7", question: "Choose the grammatically correct sentence (reported speech).", options: ["The farmer said that fishing were their livelihood.", "The farmer said that fishing was their livelihood.", "The farmer said that fishing is their livelihood.", "The farmer said that fishing being their livelihood."], answer: 1, explanation: "مع فعل الإبلاغ في الماضي نرجع زمن الفعل خطوة: was.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 14" },
        { id: "l21-q8", question: "Choose the grammatically correct sentence (reported question).", options: ["She asked where was I going.", "She asked where I was going.", "She said where I am going.", "She asked where did I go."], answer: 1, explanation: "في السؤال المُبلَّغ عنه نستخدم ترتيب الجملة الخبرية: where I was going.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 14" },
        { id: "l21-q9", question: "The conservationist said that migratory birds ............ on wetlands. (still a general fact — no backshift needed)", options: ["depended", "depend", "had depended", "depending"], answer: 1, explanation: "الحقيقة العامة الثابتة لا تحتاج إرجاع زمن: migratory birds depend on wetlands.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 14" },
        { id: "l21-q10", question: "Why do wetlands create both value and tension for local communities?", options: ["Because they bring ecotourism income but sit on valuable land wanted for development", "Because birds never visit them", "Because they are always protected by law", "Because no one lives near them"], answer: 0, explanation: "السياحة البيئية حول مراقبة الطيور دخل حقيقي، لكن الأراضي نفسها مطلوبة للتطوير.", skill: "Reading", source: "كتاب المقرر Part 2، ص 10" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 9): هل يجب أن تكون كل دولة مسؤولة قانونيًا عن حماية نوع يعيش جزءًا من حياته فقط داخل حدودها؟ اذكر رأيك وبرّره بدليل من النص.",
      extraTask: "اكتب أربع جمل بكلمات من النص تصف موردًا طبيعيًا تتشاركه بلدان أو مجتمعات أو أنواع مختلفة، ثم اختر جملة واشرح لماذا قد تكون مشاركته بعدل تحديًا (كتاب المقرر Part 2، ص 12).",
      checkIn: {
        question: "لماذا لا تستطيع دولة واحدة حماية نوع مهاجر وحدها؟",
        options: ["لأن الطائر يعتمد على سلسلة أراضٍ رطبة في بلدان مختلفة", "لأن الطيور لا تعبر الحدود", "لأن الاتفاقيات تمنع الحماية"],
        answer: 0,
        extra: "شرح زيادة: كل رابط في السلسلة ينتمي لبلد مختلف؛ إذا اختفى رابط تأثرت أنظمة بعيدة لم تشارك في القرار.",
      },
      vocabulary: [
        { word: "staggering", meaning: "extremely impressive or surprising in scale" },
        { word: "stopover", meaning: "a short rest or stop during a long journey" },
        { word: "tighten", meaning: "become more limited, especially because less money is available" },
        { word: "enforcement", meaning: "making sure people follow rules or laws" },
        { word: "curlew", meaning: "a large bird with a long, curved beak" },
        { word: "drained", meaning: "having had the water removed from it" },
        { word: "conservationists", meaning: "people who work to protect nature and wildlife" },
      ],
      grammar: [
        { title: "Reported Speech — الكلام المنقول", explanation: "عند نقل ما قاله شخص آخر لا نكرر كلماته حرفيًا، بل ننقل الفكرة باستخدام فعل إبلاغ مثل said, told, explained, added, replied, claimed متبوعًا بـ (that) وجملة. say لا يتبعها شخص مباشرة (say to somebody)، أما tell فيجب أن يتبعها شخص (tell somebody). وعندما يكون فعل الإبلاغ في الماضي يرجع زمن الفعل في الجملة المنقولة خطوة إلى الماضي (backshift)، مع تغيير الضمائر وكلمات الزمان والمكان عند الحاجة، وفي الأسئلة نستخدم ترتيب الجملة الخبرية، ونستخدم if أو whether لأسئلة نعم/لا.", examples: ["“Fishing is our livelihood,” the fisherman said. → The fisherman said (that) fishing was their livelihood.", "“We will lose our income,” the farmers said. → The farmers said (that) they would lose their income.", "“Are you happy to have a pet?” my friend asked. → My friend asked if I was happy to have a pet.", "“What’s your favorite hobby?” Nada said to Dina. → Nada asked Dina what her favorite hobby was.", "The conservationist said that migratory birds depend on wetlands. (still true — a general fact, so no backshift is required)"], source: "كتاب المقرر Part 2، ص 12–14" },
      ],
    },
    {
      id: "lesson-22",
      unitId: "unit-6",
      titleEn: "When Needs Compete",
      titleAr: "عندما تتنافس الاحتياجات",
      videoMinutes: "5–10 دقائق",
      keywords: ["corridor", "poaching", "legitimate", "vegetation", "livelihood", "trampled"],
      reading:
        "درس استماع «A Farmer’s Uneasy Neighbors»: المزارع وتوسع المزارع وتغير أنماط الطقس زادا الصراع بين الأفيال والمزارعين مثل جريس، فزيارات الأفيال تدمر المحاصيل وهي مصدر الدخل الوحيد للعائلة. التوتر ليس بين من يهتم بالحياة البرية ومن لا يهتم، بل بين احتياجات مشروعة متنافسة على نفس الأرض، ومديرو المحميات يواجهون تحديًا صعبًا، ويقترح الباحثون إدارة المزارع والمحميات كمنظر طبيعي واحد مترابط لا كمنطقتين منفصلتين.",
      readingTitle: "A Farmer’s Uneasy Neighbors (listening)",
      summary:
        "الفكرة الرئيسية: عندما تتنافس احتياجات البشر والحياة البرية على نفس الأرض المحدودة يصعب القول إن طرفًا على صواب وآخر على خطأ — الحل في إدارة الأرض ككل مترابط والاعتراف باحتياجات الطرفين المشروعة.",
      explanationImages: [
        { title: "corridor — ممر", body: "طريق أو شريط أرض يسمح للحيوانات بالتنقل بأمان بين المواطن." },
        { title: "poaching — الصيد غير القانوني", body: "صيد الحيوانات البرية أو أسرها بشكل غير قانوني." },
        { title: "legitimate — مشروع", body: "مسموح به قانونًا — احتياجات مشروعة لا يمكن تجاهلها." },
        { title: "trampled — داس عليه", body: "داس بشدة على شيء أو شخص مسببًا ضررًا — مثلما تدوس الأفيال المحاصيل." },
        { title: "prolonged — مطوَّل", body: "مستمر لفترة طويلة؛ ممتد — صراع مطوَّل على الأرض." },
      ],
      practice: [
        { id: "l22-q1", question: "According to the audio «A Farmer’s Uneasy Neighbors», how have growing farms and changing weather patterns increased conflict between elephants and farmers like Grace?", options: ["They made elephants migrate to other continents", "They narrowed the elephants’ traditional routes and brought farms closer to wildlife", "They made farming impossible everywhere", "They ended all poaching"], answer: 1, explanation: "توسع المزارع وتغير الطقس ضيّقا طرق هجرة الأفيال وزادا الاحتكاك بالمزارع.", skill: "Reading", source: "كتاب المقرر Part 2، ص 17–18" },
        { id: "l22-q2", question: "What does the speaker mean by saying «the tension here is not really between people who care about wildlife and those who do not»?", options: ["Nobody cares about wildlife", "Both sides have legitimate needs competing over the same land", "Farmers hate all animals", "Conservationists do not care about farmers"], answer: 1, explanation: "التوتر بين احتياجات مشروعة متنافسة، لا بين مهتم وغير مهتم.", skill: "Reading", source: "كتاب المقرر Part 2، ص 18" },
        { id: "l22-q3", question: "«Grace blames the elephants entirely for the damage to her crops.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "النص يوضح أن التوتر ليس إلقاء لوم على طرف واحد؛ جريس تواجه صراع احتياجات لا عداوة مع الأفيال.", skill: "Reading", source: "كتاب المقرر Part 2، ص 18" },
        { id: "l22-q4", question: "«Wildlife researchers suggest farms and reserves should be managed as completely separate areas.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الباحثون يقترحون العكس: إدارة المزارع والمحميات كمنظر طبيعي واحد مترابط.", skill: "Reading", source: "كتاب المقرر Part 2، ص 18" },
        { id: "l22-q5", question: "What does «corridor» mean in this lesson?", options: ["a route or strip of land that allows animals to move safely between habitats", "illegal hunting or capturing of wild animals", "plants growing in a particular area", "continuing for a long time; extended"], answer: 0, explanation: "corridor = ممر آمن للحيوانات بين المواطن.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 19" },
        { id: "l22-q6", question: "What does «poaching» mean?", options: ["allowed by law", "illegal hunting or capturing of wild animals", "arriving without being asked or wanted", "stepped heavily on something causing damage"], answer: 1, explanation: "poaching = الصيد غير القانوني للحيوانات البرية.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 19" },
        { id: "l22-q7", question: "What does «legitimate» mean?", options: ["allowed by law", "continuing for a long time", "plants growing in a particular area", "illegal hunting"], answer: 0, explanation: "legitimate = مسموح به قانونًا / مشروع.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 19" },
        { id: "l22-q8", question: "What does «trampled» mean?", options: ["stepped heavily on something or someone causing damage or injury", "a route that allows animals to move safely", "arriving without being asked", "plants growing in a particular area"], answer: 0, explanation: "trampled = داس بشدة مسببًا ضررًا أو إصابة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 19" },
        { id: "l22-q9", question: "In the debate «Farms vs. Wildlife Corridors», what is a fair outcome the two partners should reach together?", options: ["One rule that could apply fairly to both sides", "Banning all farming near reserves", "Removing all wildlife corridors", "Ignoring the other side completely"], answer: 0, explanation: "المناقشة تنتهي بالاتفاق على قاعدة واحدة عادلة للطرفين.", skill: "JRE", source: "كتاب المقرر Part 2، ص 19" },
        { id: "l22-q10", question: "A formal email (as taught in this lesson) should include…", options: ["a clear subject line, a polite request, reasons, and a formal sign-off", "slang and emojis only", "no greeting and no closing", "only a subject line"], answer: 0, explanation: "الإيميل الرسمي: سطر موضوع واضح، تحية رسمية، طلب مهذب، أسباب، وخاتمة وتوقيع رسمي.", skill: "Writing", source: "كتاب المقرر Part 2، ص 20" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 17): هل يجب أن تفوق احتياجات نوع مهدد بالانقراض سبل عيش عائلة واحدة، حتى عندما لم تتسبب العائلة في النقص؟ قارن وجهتي النظر وحدد موقفك بدليل.",
      extraTask: "اكتب إيميلًا رسميًا من 150–180 كلمة إلى مكتب البيئة المحلي تطلب فيه دعم حماية مورد محلي مشترك (أرض رطبة أو مخزون سمك)، مستخدمًا جملة شرطية واحدة على الأقل للطلب (كتاب المقرر Part 2، ص 20).",
      checkIn: {
        question: "ما المقصود بـ wildlife corridor؟",
        options: ["ممر آمن يسمح للحيوانات بالتنقل بين المواطن", "صيد غير قانوني", "نباتات منطقة معينة"],
        answer: 0,
        extra: "شرح زيادة: الممرات تربط المواطن المنفصلة فتتحرك الحيوانات بأمان بدل عزلها.",
      },
      vocabulary: [
        { word: "prolonged", meaning: "continuing for a long time; extended" },
        { word: "trampled", meaning: "stepped heavily on something or someone causing damage or injury" },
        { word: "poaching", meaning: "illegal hunting or capturing of wild animals" },
        { word: "corridor", meaning: "a route or strip of land that allows animals to move safely between habitats" },
        { word: "uninvited", meaning: "arriving without being asked or wanted" },
        { word: "legitimate", meaning: "allowed by law" },
        { word: "vegetation", meaning: "plants growing in a particular area" },
      ],
    },
    {
      id: "lesson-23",
      unitId: "unit-6",
      titleEn: "Voices for the Voiceless",
      titleAr: "أصوات لمن لا صوت لهم",
      videoMinutes: "5–10 دقائق",
      keywords: ["campaign", "lobby", "livelihood", "compromise", "tangled", "discarded", "outlasts"],
      reading:
        "نص «The Girl Who Wouldn’t Forget»: نور، في الخامسة عشرة، وجدت سلحفاة بحرية عالقة في شبكة صيد مهملة قرب الغردقة وقد ماتت، فبدأت بمنشور واحد على إنستجرام ثم حملة تنظيف شواطئ شهرية بدأت بثلاثة أصدقاء. الصيادون لم يرحبوا في البداية لأن الصيد مصدر رزقهم وتكلفة المعدات الآمنة للسلاحف عالية، فقضت نور وقتًا تستمع لاعتراضاتهم بدل تجاهلها، وأنشأت صندوقًا صغيرًا من التبرعات يساعد في تغطية تكلفة ملحقات الشباك الآمنة. بعد ثلاث سنوات تجذب عمليات التنظيف أكثر من ستين متطوعًا بانتظام وبدأ فندقان محليان يمولان المعدات، لكن البلاستيك البحري ما زال يصل إلى الشواطئ.",
      readingTitle: "The Girl Who Wouldn’t Forget",
      summary:
        "الفكرة الرئيسية: الدفاع عن من لا يستطيع الكلام — الحيوانات والأنظمة البيئية — يحتاج من يتحدث نيابة عنهم، والاستماع للمعارضين والتوصل لتسوية عملية أقوى من الغضب الإلكتروني وحده.",
      explanationImages: [
        { title: "campaign — حملة", body: "سلسلة منظمة من الأفعال لهدف اجتماعي أو سياسي محدد." },
        { title: "lobby — الضغط / المناصرة", body: "محاولة إقناع حكومة أو مسؤول بدعم قضية معينة." },
        { title: "livelihood — مصدر الرزق", body: "الطريقة الرئيسية لكسب المال وإعالة النفس — الصيد مصدر رزق الصيادين لا هواية." },
        { title: "compromise — تسوية", body: "اتفاق يتنازل فيه كل طرف عن جزء مما أراد — صندوق نور لتغطية تكلفة الشباك الآمنة." },
        { title: "tangled — متشابكة", body: "عالقة أو ملتفة معًا في فوضى — سلحفاة عالقة في شبكة مهملة." },
      ],
      practice: [
        { id: "l23-q1", question: "According to the text, what specific event motivated Nour to start her campaign?", options: ["She found a dead sea turtle tangled in a discarded fishing net near Hurghada", "She won a photography competition", "She visited a marine museum", "She started a fishing business"], answer: 0, explanation: "وجدت سلحفاة ميتة عالقة في شبكة صيد مهملة على شاطئ قرب الغردقة وهي في الخامسة عشرة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 21–22" },
        { id: "l23-q2", question: "What does the writer mean by describing Nour’s role as filling «the gap» left by turtles’ inability to speak for themselves?", options: ["Turtles cannot lobby a government or file a complaint, so someone must speak for them", "Turtles need more food", "Nour speaks the turtles’ language", "The beach had a physical gap"], answer: 0, explanation: "السلاحف لا تستطيع الضغط على حكومة أو تقديم شكوى — نور تملأ هذا الفراغ.", skill: "Reading", source: "كتاب المقرر Part 2، ص 21" },
        { id: "l23-q3", question: "Why were local fishermen not always welcoming of Nour’s campaign at first?", options: ["Fishing was their livelihood and safer equipment was costly", "They disliked all teenagers", "They wanted more tourists", "They had never seen a turtle"], answer: 0, explanation: "قالوا إن الصيد مصدر رزقهم لا هواية، وإن تكلفة التحول لمعدات صديقة للسلاحف عالية.", skill: "Reading", source: "كتاب المقرر Part 2، ص 21–22" },
        { id: "l23-q4", question: "«Nour’s campaign began with a large, organized group of volunteers.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "بدأت بمنشور واحد ثم عمليات تنظيف مع ثلاثة أصدقاء وبضع أكياس قمامة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 23" },
        { id: "l23-q5", question: "«Nour’s campaign has completely stopped plastic from reaching local beaches.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "النص يقول إن البلاستيك البحري ما زال يصل إلى الشواطئ نفسها رغم عمليات التنظيف.", skill: "Reading", source: "كتاب المقرر Part 2، ص 23" },
        { id: "l23-q6", question: "What does «campaign» mean?", options: ["an organized series of actions with a specific social or political goal", "a person’s main way of earning money", "thrown away because no longer wanted", "to try to persuade a government to support a cause"], answer: 0, explanation: "campaign = سلسلة منظمة من الأفعال لهدف محدد.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 23" },
        { id: "l23-q7", question: "What does «lobby» mean?", options: ["to try to persuade a government or official to support a particular cause", "caught or twisted together in a confused mess", "an agreement reached when each side gives up part of what it wanted", "continues to exist for longer than something else"], answer: 0, explanation: "lobby = محاولة إقناع حكومة أو مسؤول بدعم قضية.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 23" },
        { id: "l23-q8", question: "In the post «SHARK NUMBERS COLLAPSING WORLDWIDE!!», which feature shows «absolute language»?", options: ["«Every fishing boat is destroying the ocean» / «too late for some species»", "«Share this before it gets banned!»", "«Scientists CONFIRM» with no named study", "Blaming every fishing boat equally"], answer: 0, explanation: "اللغة المطلقة: ادعاءات بلا تقييد أو دليل مثل «كل قارب صيد» و«فات الأوان».", skill: "Reading", source: "كتاب المقرر Part 2، ص 24" },
        { id: "l23-q9", question: "According to the fact-check table, why is «Scientists CONFIRM» in the shark post a problem?", options: ["No named source, study, or specific data is given", "Scientists never confirm anything", "The post has too many likes", "The post is too short"], answer: 0, explanation: "معلومات مفقودة: لا مصدر مسمى ولا دراسة ولا بيانات محددة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 24" },
        { id: "l23-q10", question: "What did Nour’s fund help fishermen do?", options: ["Cover the cost of safer net attachments for those willing to try them", "Buy new fishing boats", "Stop fishing completely", "Pay fines to the government"], answer: 0, explanation: "صندوق صغير من التبرعات يساعد في تغطية تكلفة ملحقات الشباك الآمنة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 22" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 21): إلى أي مدى من العدل أن يُطلب من الصيادين تغيير معداتهم لحماية السلاحف البحرية إذا كان ذلك يؤثر على مصدر رزقهم؟ وازن وجهتي النظر وبرّر إجابتك.",
      extraTask: "اكتب منشورًا لصفحة النادي الإعلامي بمدرستك تقيّم فيه مثالًا واحدًا لمنشور فيروسي عن الحياة البرية أو أزمة بيئية باستخدام جدول الموثوقية (ص 24)، مع تنازل: رغم أن بعض الأزمات ملحّة فعلًا، فالمبالغة قد تجعل الناس لا يثقون بالأدلة الحقيقية (كتاب المقرر Part 2، ص 25).",
      checkIn: {
        question: "ما المقصود بـ livelihood؟",
        options: ["الطريقة الرئيسية لكسب المال وإعالة النفس", "حملة منظمة", "اتفاق بين طرفين"],
        answer: 0,
        extra: "شرح زيادة: الصيد مصدر رزق الصيادين لا هواية — لذلك كانت تكلفة المعدات الجديدة اعتراضًا حقيقيًا.",
      },
      vocabulary: [
        { word: "tangled", meaning: "caught or twisted together in a confused mess" },
        { word: "discarded", meaning: "thrown away because no longer wanted" },
        { word: "campaign", meaning: "an organized series of actions with a specific social or political goal" },
        { word: "lobby", meaning: "to try to persuade a government or official to support a particular cause" },
        { word: "livelihood", meaning: "a person’s main way of earning money or supporting themselves" },
        { word: "compromise", meaning: "an agreement reached when each side gives up part of what it wanted" },
        { word: "outlasts", meaning: "continues to exist for longer than something else" },
      ],
    },
    {
      id: "lesson-24",
      unitId: "unit-6",
      titleEn: "Global Citizens, Local Actions",
      titleAr: "مواطنون عالميون، أفعال محلية",
      videoMinutes: "5–10 دقائق",
      keywords: ["biodiversity", "coastal erosion", "stewardship", "citizen science", "paralysis", "measurable"],
      reading:
        "سلسلة منشورات @GreenStepsEG: متطوعون زرعوا 500 شتلة مانجروف على ساحل البحر الأحمر في عطلة نهاية أسبوع، ضمن مشروع يحمي الشاطئ ويوفر موائل حضانة للحياة البحرية. ما بدأ كمشروع جامعي لطالبة أحياء بحرية واحدة نما إلى شراكة مع ثلاث مدارس ساحلية يتبنى طلابها كلٌّ شريطًا من الشاطئ لمراقبته وإعادة زراعته كل فصل دراسي. النتائج المبكرة تشير إلى أن جذور المانجروف تقلل بالفعل تآكل السواحل، ويجري الآن تدريب طلاب مدرسة رابعة.",
      readingTitle: "GreenStepsEG thread — mangrove restoration",
      summary:
        "الفكرة الرئيسية: المواطنة العالمية تبدأ محليًا — مشروع صغير قابل للقياس مثل استعادة شاطئ واحد يمكن أن ينمو إلى شراكة مجتمعية ويحقق نتائج ملموسة، لا نوايا حسنة فقط.",
      explanationImages: [
        { title: "biodiversity — التنوع البيولوجي", body: "تنوع الحياة النباتية والحيوانية داخل نظام بيئي معين." },
        { title: "coastal erosion — تآكل السواحل", body: "التآكل التدريجي للأرض على الساحل بفعل الرياح والمياه — جذور المانجروف تقلله." },
        { title: "stewardship — الإشراف الرشيد", body: "الإدارة المسؤولة والعناية بشيء مؤتمن عليه." },
        { title: "citizen science — علم المواطنين", body: "أشخاص عاديون يجمعون بيانات علمية كمتطوعين، غالبًا لمشاريع محلية." },
        { title: "paralysis — الشلل / العجز عن الفعل", body: "حالة العجز عن التصرف، غالبًا من الخوف أو الشعور بالإرهاق أمام مشكلة عالمية ضخمة." },
      ],
      practice: [
        { id: "l24-q1", question: "According to the GreenStepsEG thread, how many mangrove saplings did volunteers plant along the Red Sea coast?", options: ["50", "500", "5,000", "50,000"], answer: 1, explanation: "زرع المتطوعون 500 شتلة مانجروف على ساحل البحر الأحمر.", skill: "Reading", source: "كتاب المقرر Part 2، ص 26" },
        { id: "l24-q2", question: "How did the mangrove project grow from a single student’s project?", options: ["It became a partnership with three coastal schools whose students adopt stretches of shoreline", "The government took it over completely", "It stopped after one weekend", "It moved to another country"], answer: 0, explanation: "نما إلى شراكة مع ثلاث مدارس ساحلية يتبنى طلابها شريطًا من الشاطئ كل فصل.", skill: "Reading", source: "كتاب المقرر Part 2، ص 27" },
        { id: "l24-q3", question: "What early result does the thread report about mangrove roots?", options: ["They are already reducing coastal erosion in the planted areas", "They made the water saltier", "They stopped all fishing", "They caused more erosion"], answer: 0, explanation: "النتائج المبكرة تشير إلى أن جذور المانجروف تقلل بالفعل تآكل السواحل.", skill: "Reading", source: "كتاب المقرر Part 2، ص 27" },
        { id: "l24-q4", question: "«A single school project can single-handedly restore an entire ocean, according to the audio.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الصوت يقول إن المشكلات العالمية قد تسبب شعورًا بالشلل، وأن المشاريع الناجحة تعطي تغذية راجعة محددة — لا أن مشروعًا واحدًا يعيد محيطًا كاملًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 29" },
        { id: "l24-q5", question: "«The audio argues that global citizenship should be taught as one enormous abstract duty.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الصوت يقول العكس: تُدرَّس المواطنة العالمية عبر أفعال محلية صغيرة قابلة للقياس لا عبر نداءات مجردة ضخمة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 28–29" },
        { id: "l24-q6", question: "What does «paralysis» mean in this lesson?", options: ["a state of being unable to act or move, often from fear or feeling overwhelmed", "existing as an idea rather than a physical, concrete thing", "active involvement or participation in something", "without any help from anyone else"], answer: 0, explanation: "paralysis = حالة العجز عن الفعل غالبًا من الخوف أو الإرهاق.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 29" },
        { id: "l24-q7", question: "What does «measurable» mean?", options: ["able to be judged or evaluated using a clear, specific standard", "without any fixed end point in time", "existing only as an idea", "without any help from anyone else"], answer: 0, explanation: "measurable = قابل للقياس والحكم عليه بمعيار واضح محدد.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 29" },
        { id: "l24-q8", question: "What does «citizen science» mean?", options: ["ordinary people collecting scientific data as volunteers, often for local projects", "scientists working only in laboratories", "students memorizing science facts", "a government science program"], answer: 0, explanation: "علم المواطنين: أشخاص عاديون يجمعون بيانات علمية كمتطوعين.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 27" },
        { id: "l24-q9", question: "A persuasive email (as taught in this lesson) combines…", options: ["evidence, a specific request, and acknowledging the reader’s own priorities or concerns", "only a subject line", "anger and demands", "a list of complaints with no request"], answer: 0, explanation: "الإيميل المقنع يجمع الدليل والطلب المحدد والاعتراف بأولويات القارئ ومخاوفه.", skill: "Writing", source: "كتاب المقرر Part 2، ص 30" },
        { id: "l24-q10", question: "Why might regular, specific feedback matter more than a general appeal to save the planet?", options: ["It shows participants measurable progress and keeps long-term projects going", "It is easier to write", "It replaces all volunteers", "It costs more money"], answer: 0, explanation: "الباحثون وجدوا أن المشاريع الناجحة طويلة المدى تعطي المشاركين تغذية راجعة منتظمة ومحددة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 28–29" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 26–28): كيف يُظهر الخيط أن مشروعًا محليًا صغيرًا يمكن أن يحقق نتائج محددة قابلة للقياس لا نوايا حسنة فقط؟ وهل يمكن للأفعال المحلية الصغيرة أن تُجمع حقًا لحل مشكلة عالمية أم أنها رمزية في الغالب؟ برّر إجابتك بدليل.",
      extraTask: "اكتب إيميلًا مقنعًا من 150–180 كلمة إلى مدير مدرستك تطلب فيه دعم توسيع مبادرة بيئية محلية (مثل زراعة مزيد من المانجروف أو تبني شريط ساحلي)، مع الاعتراف باعتراض محتمل واحد والرد عليه (كتاب المقرر Part 2، ص 30).",
      checkIn: {
        question: "ماذا زرع متطوعو GreenStepsEG على ساحل البحر الأحمر؟",
        options: ["500 شتلة مانجروف", "500 شجرة نخيل", "500 زهرة"],
        answer: 0,
        extra: "شرح زيادة: المشروع بدأ كمشروع جامعي لطالبة واحدة ونما إلى شراكة مع ثلاث مدارس ساحلية.",
      },
      vocabulary: [
        { word: "biodiversity", meaning: "the variety of plant and animal life within a particular ecosystem" },
        { word: "coastal erosion", meaning: "the gradual wearing away of land along a coastline by wind and water" },
        { word: "conservation", meaning: "protection and careful management of the natural environment" },
        { word: "ecosystem", meaning: "a community of living things interacting with their environment" },
        { word: "stewardship", meaning: "the responsible management and care of something entrusted to you" },
        { word: "citizen science", meaning: "ordinary people collecting scientific data as volunteers, often for local projects" },
        { word: "abstract", meaning: "existing as an idea rather than a physical, concrete thing" },
        { word: "engagement", meaning: "active involvement or participation in something" },
        { word: "measurable", meaning: "able to be judged or evaluated using a clear, specific standard" },
        { word: "paralysis", meaning: "a state of being unable to act or move, often from fear or feeling overwhelmed" },
        { word: "single-handedly", meaning: "without any help from anyone else; entirely alone" },
        { word: "indefinitely", meaning: "without any fixed end point in time" },
      ],
    },
  ],
};

// ================= الوحدة السابعة — Discovering Your Passion =================
export const UNIT_7: Unit = {
  id: "unit-7",
  titleEn: "Discovering Your Passion",
  titleAr: "اكتشاف شغفك",
  concept: "Concept 7: Passion & Purpose",
  lessons: [
    {
      id: "lesson-25",
      unitId: "unit-7",
      titleEn: "From Hobby to Opportunity",
      titleAr: "من الهواية إلى الفرصة",
      videoMinutes: "5–10 دقائق",
      keywords: ["accumulation", "wonky", "nozzle", "batches", "drain the joy", "place an order", "resemble"],
      reading:
        "نص «Flour on the Textbooks»: مريم بدأت تزيين الكيك في الثالثة عشرة للمتعة فقط، بكعكات مزخرفة بشكل معوج لعيد ميلاد أخيها الصغير. تغيّر الأمر بتراكم بطيء للحظات صغيرة: طلبت منها معلمة كعكًا لحدث مدرسي، ثم طلبت أم زميلة كعكًا لعيد ميلادها وذكرتها لزميلة، وهكذا. في السادسة عشرة كانت تخبز معظم عطلات نهاية الأسبوع لعملاء يدفعون، مع قائمة انتظار وورقة أسعار، وما زالت تذاكر على طاولة المطبخ بين الدفعات. التحول من هواية إلى فرصة نادرًا ما يعلن عن نفسه بوضوح، والخطر أن تحويل الهواية إلى عمل مدفوع قد يستنزف المتعة، لذلك تحتفظ مريم بكعكة واحدة شهريًا مجانية تمامًا تزيّنها كما تشاء لنفسها.",
      readingTitle: "Flour on the Textbooks",
      summary:
        "الفكرة الرئيسية: الفرص نادرًا ما تبدأ بخطة — تبدأ بقضاء وقت في شيء تحبه، ثم يتراكم صغيرًا فوق صغير حتى يصبح عملًا؛ والمهارة تتراكم بالتكرار حتى دون قصد، مع خطر فقدان المتعة إن صار كل شيء مدفوعًا.",
      explanationImages: [
        { title: "accumulation — تراكم", body: "تجمع أو تراكم تدريجي لشيء عبر الزمن — طلبات صغيرة تراكمت حتى صارت عملًا." },
        { title: "wonky — معوج", body: "ليس مشكلًا أو ثابتًا تمامًا؛ منحرف قليلًا — زهور معوجة على الكعك." },
        { title: "batches — دفعات", body: "مجموعات من الأشياء تُصنع أو تُحضَّر في الوقت نفسه." },
        { title: "drain the joy — يستنزف المتعة", body: "يزيل السعادة أو المتعة من شيء تدريجيًا — خطر تحويل الهواية إلى عمل." },
        { title: "place an order — يطلب", body: "يطلب منتجًا أو خدمة لتُقدَّم له." },
      ],
      practice: [
        { id: "l25-q1", question: "What does the writer mean by «the shift from hobby to opportunity rarely announces itself clearly»?", options: ["Mariam never decided on one day to turn her hobby into a business; it grew through small steps", "Mariam announced her business on television", "No one ever noticed Mariam’s cakes", "Mariam planned everything from the start"], answer: 0, explanation: "لم تقرر في يوم محدد تحويل هوايتها إلى عمل؛ بل واصلت قبول الطلبات الصغيرة التالية.", skill: "Reading", source: "كتاب المقرر Part 2، ص 43–44" },
        { id: "l25-q2", question: "Why does Mariam keep one cake for free each month?", options: ["To protect the joy of baking for herself, decorated however strangely she likes", "Because she cannot sell it", "Because her brother demands it", "Because the recipe failed"], answer: 0, explanation: "تحتفظ بكعكة واحدة شهريًا مجانية تمامًا تزيّنها كما تشاء لنفسها حتى لا يفقد العمل متعته.", skill: "Reading", source: "كتاب المقرر Part 2، ص 44" },
        { id: "l25-q3", question: "«Mariam decided on one specific day to turn her hobby into a business.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "النص يقول صراحة إنها لم تقرر في أي يوم تحويل هوايتها إلى عمل.", skill: "Reading", source: "كتاب المقرر Part 2، ص 45" },
        { id: "l25-q4", question: "«By the time she was sixteen, Mariam was baking most weekends for paying customers.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "في السادسة عشرة كانت تخبز معظم عطلات نهاية الأسبوع لعملاء يدفعون.", skill: "Reading", source: "كتاب المقرر Part 2، ص 45" },
        { id: "l25-q5", question: "«Mariam stopped baking for herself once the business grew.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "ما زالت تحتفظ بكعكة واحدة شهريًا لنفسها.", skill: "Reading", source: "كتاب المقرر Part 2، ص 45" },
        { id: "l25-q6", question: "What does «accumulation» mean?", options: ["a gradual gathering or buildup of something over time", "not perfectly shaped or steady; slightly crooked", "groups of things made at the same time", "to look or be similar to someone or something"], answer: 0, explanation: "accumulation = تجمع أو تراكم تدريجي عبر الزمن.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 45" },
        { id: "l25-q7", question: "What does «wonky» mean?", options: ["not perfectly shaped or steady; slightly crooked", "a narrow part of a pipe through which liquid comes out", "to ask for a product to be provided", "a gradual gathering over time"], answer: 0, explanation: "wonky = معوج قليلًا؛ غير مشكل تمامًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 45" },
        { id: "l25-q8", question: "Every day, Mariam ............ only for her family, but now she ............ orders every weekend. (used to / would / present simple)", options: ["used to bake / takes", "would bake / is taking", "bakes / used to take", "used to baking / took"], answer: 0, explanation: "عادة ماضية منتهية: used to bake؛ وحاضر: takes.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 47" },
        { id: "l25-q9", question: "Find the mistake: «When I was younger, I use to draw comics every single day after school.»", options: ["use to → used to", "younger → youngest", "draw → drew", "every single day → each day"], answer: 0, explanation: "الصيغة الصحيحة للماضي: I used to draw.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 47" },
        { id: "l25-q10", question: "Which sentence correctly uses «would» for a repeated past action?", options: ["She would pipe wonky flowers onto cupcakes every weekend.", "She would be a baker now.", "She would has a shop.", "She would baking every day."], answer: 0, explanation: "would + مصدر للفعل المتكرر في الماضي: would pipe.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 47" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 43–44): إلى أي مدى يجب أن يتوقع الشباب أن تتحول هوايتهم يومًا إلى شيء أكبر؟ وهل تحويل الهواية إلى عمل مدفوع يغيّر دائمًا شعور الشخص تجاهها؟ برّر إجابتك بدليل من النص.",
      extraTask: "حضّر عرضًا تقديميًا من 2–3 دقائق كمتحدث ضيف في «يوم المهنة والشغف» بمدرستك تشرح فيه كيف يمكن لهواية أن تنمو إلى شيء أكبر: صِف الهواية، واشرح متى وكيف بدأت، وحلّل اللحظات الصغيرة التي ساعدتها على النمو، واعترف بخطر فقدان المتعة (كتاب المقرر Part 2، ص 48).",
      checkIn: {
        question: "ماذا كانت تفعل مريم كل يوم جمعة في الثالثة عشرة؟",
        options: ["تزيّن الكعك للمتعة", "تدير مخبزًا كبيرًا", "تدرّس الطبخ"],
        answer: 0,
        extra: "شرح زيادة: بدأت للمتعة فقط، ثم تراكمت الطلبات الصغيرة حتى صارت عملًا بدوام جزئي.",
      },
      vocabulary: [
        { word: "nozzle", meaning: "a narrow part of a pipe or container through which liquid comes out" },
        { word: "batches", meaning: "groups of things made or prepared at the same time" },
        { word: "wonky", meaning: "not perfectly shaped or steady; slightly crooked" },
        { word: "accumulation", meaning: "a gradual gathering or buildup of something over time" },
        { word: "resemble", meaning: "to look or be similar to someone or something" },
        { word: "place an order", meaning: "to ask for a product or service to be provided" },
        { word: "drain the joy", meaning: "to gradually remove the happiness or enjoyment from something" },
      ],
      grammar: [
        { title: "Used to / Would — العادات الماضية", explanation: "نستخدم used to للحديث عن عادات أو حالات ماضية متكررة لم تعد صحيحة. ونستخدم would لوصف أفعال ماضية متكررة، لكن ليس للحالات الماضية عادة. النفي: didn’t use to + فعل. السؤال: Did + فاعل + use to + فعل؟ وهما مفيدان لوصف كيف بدأت هواية قبل أن تتغير إلى شيء آخر.", examples: ["She used to spend Fridays baking alone.", "She would pipe wonky flowers onto cupcakes every weekend.", "He didn’t use to take orders from strangers.", "Did you use to sell your drawings online?", "She used to bake for fun; now she bakes for customers too."], source: "كتاب المقرر Part 2، ص 47" },
      ],
    },
    {
      id: "lesson-26",
      unitId: "unit-7",
      titleEn: "Building a Community Around Your Passion",
      titleAr: "بناء مجتمع حول شغفك",
      videoMinutes: "5–10 دقائق",
      keywords: ["derailleur", "sustains", "generosity", "logbook", "obsessed", "unwritten", "disrepair"],
      reading:
        "درس استماع «The Bicycles in the Square»: يوسف كان يصلّح الدراجات وحده قرابة عام قبل أن يرد أحد على منشوراته. اللقاءات الأسبوعية صارت المكان الوحيد الذي لا يحتاج فيه اهتمام غير عادي قليلًا إلى شرح أو دفاع، ونمت المجموعة حتى جذبت أكثر من ثلاثين شخصًا. الأعضاء لا يتقاضون من بعضهم ثمن قطع الغيار أو الإصلاحات؛ الكرم أكثر مما تملكه الدراجات نفسها هو ما يُبقي المجتمع متماسكًا، فالشغف المشترك وحده نادرًا ما يُبقي مجموعة متماسكة طويلًا.",
      readingTitle: "The Bicycles in the Square (listening)",
      summary:
        "الفكرة الرئيسية: الشغف المشترك وحده لا يكفي لبناء مجتمع — ما يُبقي الناس عائدين هو الكرم والقواعد غير المكتوبة وأفعال العطاء الصغيرة المتكررة التي تجعل المجموعة مستدامة.",
      explanationImages: [
        { title: "sustains — يُبقي مستمرًا", body: "يُبقي شيئًا مستمرًا أو يمكّنه من الاستمرار لفترة طويلة." },
        { title: "generosity — الكرم", body: "صفة الكرم والاستعداد للعطاء بالوقت أو المساعدة أو الموارد بحرية." },
        { title: "unwritten — غير مكتوب", body: "قاعدة أو توقع يفهمه الجميع رغم أنه لم يُكتب رسميًا أبدًا." },
        { title: "derailleur — ناقل السرعات", body: "آلية في الدراجة تنقل السلسلة بين التروس." },
        { title: "logbook — سجل", body: "دفتر يُستخدم لتتبع الأحداث أو الأنشطة أو التبادلات عبر الزمن." },
      ],
      practice: [
        { id: "l26-q1", question: "According to the audio, how did Youssef’s small hobby grow into a community?", options: ["He restored bicycles alone for nearly a year, then replies came and Saturday meetups grew", "He opened a large bicycle shop immediately", "He stopped fixing bicycles", "He charged high fees for repairs"], answer: 0, explanation: "أصلح الدراجات وحده قرابة عام قبل أن يرد أحد على منشوراته، ثم نمت اللقاءات.", skill: "Reading", source: "كتاب المقرر Part 2، ص 49–50" },
        { id: "l26-q2", question: "«Youssef restored bicycles alone for nearly a year before anyone replied to his posts.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "نص الاستماع يذكر أنه عمل وحده قرابة عام قبل أول رد.", skill: "Reading", source: "كتاب المقرر Part 2، ص 50" },
        { id: "l26-q3", question: "«Members of the group charge each other for spare parts and repairs.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الكرم هو ما يبقي المجتمع؛ الأعضاء لا يتقاضون ثمن القطع أو الإصلاحات.", skill: "Reading", source: "كتاب المقرر Part 2، ص 50" },
        { id: "l26-q4", question: "Why does the speaker argue that «shared passion, on its own, rarely sustains a group for long»?", options: ["Because generosity and unwritten rules are what hold a group together over time", "Because bicycles break too often", "Because no one likes bicycles", "Because meetups are too short"], answer: 0, explanation: "الكرم وأفعال العطاء هي ما يُبقي المجموعة، لا الشغف وحده.", skill: "Reading", source: "كتاب المقرر Part 2، ص 49–50" },
        { id: "l26-q5", question: "What does «derailleur» mean?", options: ["a mechanism on a bicycle that moves the chain between gears", "a record book used to track events", "the quality of being kind and willing to give freely", "very damaged because of a lack of care"], answer: 0, explanation: "derailleur = آلية تنقل سلسلة الدراجة بين التروس.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 51" },
        { id: "l26-q6", question: "What does «sustains» mean?", options: ["keeps something going or enables it to continue over a long period", "thinking about something so much it is difficult to think about anything else", "a rule everyone understands though never formally written down", "very damaged or in poor condition"], answer: 0, explanation: "sustains = يُبقي شيئًا مستمرًا لفترة طويلة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 51" },
        { id: "l26-q7", question: "What does «unwritten» mean (as in an unwritten rule)?", options: ["a rule or expectation that everyone understands, even though it has never been formally written down", "a mechanism on a bicycle", "a record book", "the quality of being kind"], answer: 0, explanation: "unwritten = قاعدة مفهومة للجميع رغم عدم كتابتها رسميًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 51" },
        { id: "l26-q8", question: "What does «generosity» mean?", options: ["the quality of being kind and willing to give time, help, or resources freely", "thinking about something so much it is difficult to think about anything else", "a record book used to track events", "very damaged because of a lack of care"], answer: 0, explanation: "generosity = الكرم والاستعداد للعطاء بحرية.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 51" },
        { id: "l26-q9", question: "A good proposal (as taught in this lesson) should include…", options: ["a clear problem, a specific realistic recommendation, supporting reasons, and a call to action", "only a title", "a fictional ending", "no conclusion"], answer: 0, explanation: "المقترح الجيد: مشكلة واضحة، توصية محددة واقعية، أسباب داعمة، وخاتمة بدعوة للعمل.", skill: "Writing", source: "كتاب المقرر Part 2، ص 51–52" },
        { id: "l26-q10", question: "Which is the best title for a proposal recommending a school passion club?", options: ["Proposal for a School Passion Club", "My Favourite Food", "A Story About Bicycles", "The Weather Today"], answer: 0, explanation: "العنوان القصير الواضح يذكر الغرض: Proposal for a School Passion Club.", skill: "Writing", source: "كتاب المقرر Part 2، ص 51" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 49–50): هل الشغف المشترك وحده كافٍ ليُبقي مجتمعًا متماسكًا عبر الزمن، أم أن الكرم والقواعد غير المكتوبة هي ما يُبقيه؟ وكيف يُظهر المتحدث أن الكرم — أكثر من الدراجات نفسها — هو ما يُبقي مجتمع يوسف متماسكًا؟ برّر إجابتك بدليل من الصوت.",
      extraTask: "اكتب مقترحًا من 150–180 كلمة بصفتك عضوًا في مجلس طلاب مدرستك توصي فيه بنادٍ جديد أو لقاء منتظم حول شغف مشترك (مثل نادي إصلاح أو فن أو برمجة)، مستخدمًا مثالًا واحدًا على الأقل من «used to» أو «would» (كتاب المقرر Part 2، ص 52).",
      checkIn: {
        question: "ما الذي يُبقي مجتمع يوسف متماسكًا أكثر من الدراجات نفسها؟",
        options: ["الكرم وأفعال العطاء الصغيرة", "رسوم الإصلاح العالية", "الإعلانات"],
        answer: 0,
        extra: "شرح زيادة: الشغف المشترك وحده نادرًا ما يُبقي مجموعة متماسكة طويلًا — الكرم هو ما يفعل ذلك.",
      },
      vocabulary: [
        { word: "derailleur", meaning: "a mechanism on a bicycle that moves the chain between gears" },
        { word: "sustains", meaning: "keeps something going or enables it to continue over a long period" },
        { word: "unwritten", meaning: "a rule or expectation that everyone understands, even though it has never been formally written down" },
        { word: "generosity", meaning: "the quality of being kind and willing to give time, help, or resources freely" },
        { word: "logbook", meaning: "a record book used to track events, activities, or exchanges over time" },
        { word: "obsessed", meaning: "thinking about something so much that it is difficult to think about anything else" },
        { word: "disrepair", meaning: "very damaged or in poor condition because of a lack of care" },
      ],
    },
    {
      id: "lesson-27",
      unitId: "unit-7",
      titleEn: "Leaving Your Mark",
      titleAr: "ترك بصمتك",
      videoMinutes: "5–10 دقائق",
      keywords: ["legacy", "mentor", "genuinely", "blunt", "awkward", "showing up", "get passed on"],
      reading:
        "نص «Six Mismatched Pieces»: حسن، في التاسعة عشرة، درّس أول درس شطرنج مجاني في ركن مركز شباب بلوحة مستعارة وست قطع غير متطابقة، آملًا فقط أن يملأ فراغ بعض العصور. حضر اثنا عشر طفلًا في الأسبوع الأول، معظمهم بسبب ملصق وعد بوجبات خفيفة مجانية، وبدا أن اثنين فقط مهتمان فعلًا باللعبة. واصل الحضور أسبوعًا بعد أسبوع، وتعلم شرح الافتتاحيات بلغة يفهمها طفل في الثامنة، حتى صار معظم المجموعة يطلب البقاء لمباراة إضافية. لاحظ أن التدريس غيّر شكل شغفه: شرح الاستراتيجية بصوت عالٍ لأسئلة صريحة ولامعة أحيانًا أجبره على فهم اللعبة بعمق أكبر من سنوات اللعب وحده. بعد ثلاث سنوات انتقل حسن لمدينة أخرى للعمل، وطلب المركز من أحد طلابه السابقين — في السادسة عشرة — تولي الدروس، وما زالت جلسات الخميس المجانية مستمرة منذ ذلك اليوم الأول.",
      readingTitle: "Six Mismatched Pieces",
      summary:
        "الفكرة الرئيسية: ترك بصمة لا يحتاج مالًا أو شهرة — تعليم مهارة لشخص آخر يغيّر فهم المعلم نفسه، وما يُترك خلفك قد يكون غرفة ما زالت موجودة وتعلّم نفسها بنفسها.",
      explanationImages: [
        { title: "get passed on — يُنقَل", body: "يُحوَّل إلى شخص آخر دون تغيير أو تلف — الشغف يُعاد تشكيله بكل من يلمسه." },
        { title: "genuinely — بصدق", body: "بصدق وإخلاص دون تظاهر — طفلان فقط مهتمان فعلًا بالشطرنج." },
        { title: "blunt — صريح", body: "مباشر وصادق، أحيانًا دون كثير من اللباقة — أسئلة صريحة من الأطفال." },
        { title: "showing up — الحضور", body: "الوصول أو الظهور في مكان — واصل حسن الحضور أسبوعًا بعد أسبوع." },
        { title: "awkward — محرج", body: "غير مريح أو صعب أو محرج — عصر أول محرج بست قطع غير متطابقة." },
      ],
      practice: [
        { id: "l27-q1", question: "According to the text, how did teaching chess change Hassan’s own understanding of the game?", options: ["Explaining strategy out loud to children’s blunt questions forced him to understand it more deeply than years of playing alone", "It made him forget the rules", "It made him stop playing chess", "It earned him a lot of money"], answer: 0, explanation: "شرح الاستراتيجية بصوت عالٍ لأسئلة صريحة أجبره على فهم أعمق من سنوات اللعب وحده.", skill: "Reading", source: "كتاب المقرر Part 2، ص 53–54" },
        { id: "l27-q2", question: "What does the writer mean by saying passion «was reshaped by everyone who touched it»?", options: ["Passion did not simply get passed on intact; each learner reshaped it", "The chess board was broken", "Hassan changed the rules of chess", "The children invented a new game"], answer: 0, explanation: "الشغف لم يُنقل سليمًا من شخص لآخر؛ بل أعاد تشكيله كل من لمسه.", skill: "Reading", source: "كتاب المقرر Part 2، ص 54" },
        { id: "l27-q3", question: "«Twelve children came to Hassan’s first chess lesson.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "حضر اثنا عشر طفلًا في الأسبوع الأول.", skill: "Reading", source: "كتاب المقرر Part 2، ص 55" },
        { id: "l27-q4", question: "«All twelve children were genuinely interested in chess from the very first lesson.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "بدا أن اثنين فقط مهتمان فعلًا باللعبة؛ الباقون أرادوا مكانًا يكونون فيه.", skill: "Reading", source: "كتاب المقرر Part 2، ص 55" },
        { id: "l27-q5", question: "«Hassan earned a regular income from running the chess club.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "النادي لم يكسبه أي مال قط، واسمه غير مرتبط به رسميًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 55" },
        { id: "l27-q6", question: "What does «blunt» mean?", options: ["direct and honest, sometimes without much politeness", "truly or sincerely, without pretending", "uncomfortable, difficult or embarrassing", "arriving or appearing at a place"], answer: 0, explanation: "blunt = مباشر وصادق أحيانًا دون كثير من اللباقة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 56" },
        { id: "l27-q7", question: "What does «genuinely» mean?", options: ["truly or sincerely, without pretending", "the proportion between two amounts changed", "be transferred to another person without being changed", "in a true or meaningful way"], answer: 0, explanation: "genuinely = بصدق وإخلاص دون تظاهر.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 56" },
        { id: "l27-q8", question: "What does «the ratio shifted» mean?", options: ["the proportion between two amounts changed", "arriving or appearing at a place", "direct and honest, sometimes without much politeness", "uncomfortable, difficult or embarrassing"], answer: 0, explanation: "the ratio shifted = تغيرت النسبة بين مقدارين.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 56" },
        { id: "l27-q9", question: "In the post @OvernightGeniusEG («HOW I BUILT A MILLION-DOLLAR BRAND FROM MY BEDROOM IN 30 DAYS»), what shows a «monetized claim»?", options: ["«Link in bio to learn my EXACT secret method» — the post exists to sell something", "The number of likes", "The hashtag #Hustle", "The laptop in the photo"], answer: 0, explanation: "الادعاء المُدرّ للدخل: المنشور موجود ليبيع شيئًا لا ليعلم فقط — رابط في السيرة الذاتية.", skill: "Reading", source: "كتاب المقرر Part 2، ص 56–57" },
        { id: "l27-q10", question: "Why is the @OvernightGeniusEG post rated MISLEADING?", options: ["Absolute language («literally anyone can»), urgency («before it’s taken down!»), and missing information about time, help, or luck", "Because it has too many followers", "Because it mentions a bedroom", "Because it uses a photo"], answer: 0, explanation: "لغة مطلقة وإشارات إلحاح ومعلومات مفقودة عن الوقت والمساعدة والحظ.", skill: "Reading", source: "كتاب المقرر Part 2، ص 56–57" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 53–54): هل ترك حسن بصمة ذات معنى؟ وهل تعليم شخص آخر يعمّق فهم المعلم نفسه؟ وهل «ترك بصمة ذات معنى على العالم» يتطلب دائمًا مساعدة الآخرين وتعليمهم، أم يمكن أن يتحقق أيضًا عبر النمو الشخصي؟ برّر إجابتك بدليل من النص.",
      extraTask: "اكتب سلسلة منشورات تواصل اجتماعي من 5–6 منشورات قصيرة تحلّل فيها كيف حوّلت مريم هواية الخبز إلى مشروع ناجح: كيف انتشرت هوايتها، ودور موهبتها ومثابرتها ودعم الآخرين، وتحدٍّ واحد قد تواجهه، وكيف توازن بين المتعة ومسؤوليات العمل، مع خاتمة أو نصيحة واضحة (150–180 كلمة) (كتاب المقرر Part 2، ص 57–58).",
      checkIn: {
        question: "كم طفلًا حضر أول درس شطرنج لحسن؟",
        options: ["12 طفلًا", "60 طفلًا", "طفلان فقط"],
        answer: 0,
        extra: "شرح زيادة: حضر 12 طفلًا، لكن اثنين فقط بدا أنهما مهتمان فعلًا باللعبة في البداية.",
      },
      vocabulary: [
        { word: "blunt", meaning: "direct and honest, sometimes without much politeness" },
        { word: "genuinely", meaning: "truly or sincerely, without pretending" },
        { word: "the ratio shifted", meaning: "the proportion between two amounts changed" },
        { word: "showing up", meaning: "arriving or appearing at a place" },
        { word: "get passed on", meaning: "be transferred to another person without being changed or damaged" },
        { word: "in a real sense", meaning: "in a true or meaningful way" },
        { word: "awkward", meaning: "uncomfortable, difficult or embarrassing" },
      ],
    },
    {
      id: "lesson-28",
      unitId: "unit-7",
      titleEn: "Time Well Spent: Balancing Passion and Priorities",
      titleAr: "وقت يُقضى جيدًا: موازنة الشغف والأولويات",
      videoMinutes: "5–10 دقائق",
      keywords: ["consistency", "deliberate practice", "burnout", "work-life balance", "intensity", "sustainable habit"],
      reading:
        "سلسلة منشورات @SideQuestEG: سُئل 200 طالب عن الوقت الأسبوعي الذي يقضونه في هواية خارج المدرسة — متوسط الإجابة 3 ساعات فقط، لكن 90% قالوا إنه الجزء المفضل في أسبوعهم. سلمى تقضي 20 دقيقة معظم الأمسيات في رسم قصة مصورة ترسمها منذ عامين: «كنت أظن أن الكميات الصغيرة من الوقت لا تستحق التخصيص. الآن أعرف أن 20 دقيقة كل يوم تتراكم حتى تصبح كتابًا منتهيًا». التحدي التالي: اختر مشروع شغف واحد واقضِ فيه 15 دقيقة فقط يوميًا دون ضغط لإنهاء أي شيء — الاتساق يهزم الشدة.",
      readingTitle: "SideQuestEG thread — consistency beats intensity",
      summary:
        "الفكرة الرئيسية: الشغف لا يحتاج وقتًا حرًا بلا حدود، بل كمية صغيرة محمية ومتكررة — الاتساق على مدى طويل أهم من الشدة العرضية، والممارسة المتعمدة القصيرة تتراكم حتى تُنجز عملًا.",
      explanationImages: [
        { title: "consistency — الاتساق", body: "فعل شيء بانتظام وموثوقية عبر الزمن — 20 دقيقة كل يوم تتراكم حتى تصبح كتابًا." },
        { title: "deliberate practice — ممارسة متعمدة", body: "جهد مركز ومقصود يهدف إلى تحسين مهارة محددة." },
        { title: "burnout — الاحتراق", body: "حالة إرهاق جسدي أو عقلي بسبب ضغط مطوَّل أو إفراط في العمل." },
        { title: "work-life balance — التوازن بين العمل والحياة", body: "تقسيم صحي للوقت والطاقة بين المسؤوليات والحياة الشخصية." },
        { title: "sustainable habit — عادة مستدامة", body: "روتين يمكن أن يستمر واقعيًا لفترة طويلة دون أن يسبب ضررًا." },
      ],
      practice: [
        { id: "l28-q1", question: "According to the SideQuestEG thread, how much time do 200 students spend weekly on a hobby outside school, on average?", options: ["Just 3 hours", "15 hours", "20 hours", "30 minutes"], answer: 0, explanation: "متوسط الإجابة: 3 ساعات فقط، لكن 90% قالوا إنه الجزء المفضل في أسبوعهم.", skill: "Reading", source: "كتاب المقرر Part 2، ص 59" },
        { id: "l28-q2", question: "How does Salma’s example show that consistent effort is more effective than intensity?", options: ["20 minutes most evenings for two years adds up to a finished comic book", "She draws for ten hours once a month", "She stopped drawing completely", "She only draws on holidays"], answer: 0, explanation: "«الآن أعرف أن 20 دقيقة كل يوم تتراكم حتى تصبح كتابًا منتهيًا».", skill: "Reading", source: "كتاب المقرر Part 2، ص 60" },
        { id: "l28-q3", question: "What is the SideQuestEG challenge starting Monday?", options: ["Pick one passion project and spend just 15 minutes a day on it, no pressure to finish anything", "Spend five hours a day on a hobby", "Quit all hobbies for a month", "Finish a whole book in one day"], answer: 0, explanation: "التحدي: اختر مشروع شغف واحد واقضِ فيه 15 دقيقة فقط يوميًا دون ضغط لإنهاء أي شيء.", skill: "Reading", source: "كتاب المقرر Part 2، ص 60" },
        { id: "l28-q4", question: "«Researchers found that the most naturally talented people kept a hobby going the longest.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الباحثون وجدوا أن من حافظ على هوايته سنوات هم من حموا وقتًا صغيرًا منتظمًا لها، لا الأكثر موهبة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 61–62" },
        { id: "l28-q5", question: "«The audio recommends treating a hobby exactly like a school subject with strict targets.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "المتحدث يحذّر من معاملة الهواية تمامًا كمادة دراسية بأهداف صارمة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 61–62" },
        { id: "l28-q6", question: "What does «burnout» mean?", options: ["a state of physical or mental exhaustion caused by prolonged stress or overwork", "focused, intentional effort aimed at improving a specific skill", "doing something regularly and reliably over time", "the amount of energy put into an activity over a short period"], answer: 0, explanation: "burnout = إرهاق جسدي أو عقلي بسبب ضغط مطوَّل.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 60" },
        { id: "l28-q7", question: "What does «deliberate practice» mean?", options: ["focused, intentional effort aimed at improving a specific skill", "a state of exhaustion caused by overwork", "a healthy division of time between responsibilities and personal life", "the amount of energy put into an activity over a short period"], answer: 0, explanation: "deliberate practice = جهد مركز ومقصود لتحسين مهارة محددة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 60" },
        { id: "l28-q8", question: "What does «myth» mean?", options: ["a widely believed idea that is not actually true", "not able to be changed, argued against, or given up", "someone who does an activity for enjoyment rather than as a profession", "harsh judgment of one’s own actions"], answer: 0, explanation: "myth = فكرة شائعة يُعتقد بها رغم أنها غير صحيحة فعلًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 62" },
        { id: "l28-q9", question: "What does «non-negotiable» mean?", options: ["not able to be changed, argued against, or given up", "someone who does an activity for enjoyment", "harsh judgment of one’s own abilities", "a widely believed idea that is not true"], answer: 0, explanation: "non-negotiable = غير قابل للتغيير أو الجدال أو التنازل عنه.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 62" },
        { id: "l28-q10", question: "According to the audio, what is the researchers’ main piece of advice about a hobby?", options: ["Protect it like an appointment, not left to spare moments", "Treat it exactly like a school subject", "Only do it when you have hours free", "Give it up when you are busy"], answer: 0, explanation: "النصيحة الرئيسية: احمِ الهواية كموعد، لا تتركها للحظات الفراغ.", skill: "Reading", source: "كتاب المقرر Part 2، ص 61" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 59–61): إلى أي مدى يوضح الخيط أن الجهد المتسق أكثر فاعلية من الشدة؟ وهل يجب حماية الهواية «كموعد» لا تركها للحظات الفراغ؟ وهل يساعد التنظيم مشروع الشغف أم يضره؟ برّر إجابتك بدليل.",
      extraTask: "حضّر عرضًا تقديميًا من 2–3 دقائق كمتحدث ضيف في «يوم الشغف والهدف» بمدرستك لطلاب أصغر يظنون أنهم مشغولون جدًا لتطوير هواية: صِف شغفًا، واشرح روتينك الأسبوعي الواقعي، وأظهر كيف تؤدي الجهود الصغيرة المنتظمة إلى تحسن، واعترف بتحدٍّ واحد واقترح حلًا واقعيًا (كتاب المقرر Part 2، ص 63).",
      checkIn: {
        question: "كم دقيقة تقضيها سلمى معظم الأمسيات في رسم قصتها المصورة؟",
        options: ["20 دقيقة", "3 ساعات", "15 دقيقة"],
        answer: 0,
        extra: "شرح زيادة: 20 دقيقة كل يوم لمدة عامين تتراكم حتى تصبح كتابًا منتهيًا — الاتساق يهزم الشدة.",
      },
      vocabulary: [
        { word: "consistency", meaning: "doing something regularly and reliably over time" },
        { word: "deliberate practice", meaning: "focused, intentional effort aimed at improving a specific skill" },
        { word: "burnout", meaning: "a state of physical or mental exhaustion caused by prolonged stress or overwork" },
        { word: "work-life balance", meaning: "a healthy division of time and energy between responsibilities and personal life" },
        { word: "intensity", meaning: "the amount of energy or effort put into an activity over a short period" },
        { word: "sustainable habit", meaning: "a routine that can realistically continue over a long period without causing harm" },
        { word: "self-criticism", meaning: "harsh or critical judgment of one’s own actions or abilities" },
        { word: "amateur", meaning: "someone who does an activity for enjoyment rather than as a profession" },
        { word: "non-negotiable", meaning: "not able to be changed, argued against, or given up" },
        { word: "myth", meaning: "a widely believed idea that is not actually true" },
      ],
    },
  ],
};

// ================= الوحدة الثامنة — Pathways to Progress =================
export const UNIT_8: Unit = {
  id: "unit-8",
  titleEn: "Pathways to Progress",
  titleAr: "مسارات نحو التقدم",
  concept: "Concept 8: Identity Across Time",
  lessons: [
    {
      id: "lesson-29",
      unitId: "unit-8",
      titleEn: "Vocational Education in Egypt",
      titleAr: "التعليم المهني في مصر",
      videoMinutes: "5–10 دقائق",
      keywords: ["vocational education", "workforce", "practical skills", "hands-on experience", "economic development", "equip"],
      reading:
        "درس استماع «Vocational Education in Egypt»: عمر اختار التعليم المهني بدل المسار الأكاديمي التقليدي لأنه يركز على التدريب العملي لا المواد النظرية أساسًا. اتخذت الحكومة المصرية إجراءات لدعم التعليم المهني بإنشاء مدارس ومراكز تدريب جديدة، ويطوّر الطلاب مهارات عملية وحل المشكلات والعمل الجماعي التي يقدّرها أصحاب العمل. التعليم المهني يسهم في التنمية الاقتصادية لمصر بإعداد قوة عاملة ماهرة، لكنه لا يضمن وظيفة لكل خريج.",
      readingTitle: "Vocational Education in Egypt (listening)",
      summary:
        "الفكرة الرئيسية: التعليم المهني مهم لأنه يزوّد الشباب بمهارات عملية تساعدهم على إيجاد وظائف بسرعة أكبر ويدعم النمو الاقتصادي لمصر — المعرفة وحدها لا تكفي، بل المهارة العملية أيضًا.",
      explanationImages: [
        { title: "vocational education — التعليم المهني", body: "تدريب على وظائف ومهن محددة، لا مواد نظرية فقط." },
        { title: "workforce — القوة العاملة", body: "كل الأشخاص المتاحين للعمل في بلد أو قطاع." },
        { title: "practical skills — مهارات عملية", body: "قدرات تُستخدم مباشرة في مهام حقيقية، مثل استخدام أدوات أو إصلاح جهاز." },
        { title: "hands-on experience — خبرة عملية", body: "تعلم بالممارسة لا بالنظرية فقط — في ورش ومراكز تدريب." },
        { title: "economic development — التنمية الاقتصادية", body: "نمو اقتصاد بلد وتحسنه — قوة عاملة ماهرة تدعمه." },
      ],
      practice: [
        { id: "l29-q1", question: "Why did Omar choose vocational education instead of the traditional academic route?", options: ["Because it focuses on practical training rather than mainly theoretical subjects", "Because it guarantees a job for every graduate", "Because it has no workshops", "Because it is shorter in every case"], answer: 0, explanation: "التعليم المهني يركز على التدريب العملي لا المواد النظرية أساسًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 69–70" },
        { id: "l29-q2", question: "«Vocational education focuses mainly on theoretical subjects.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "التعليم المهني يركز على التدريب العملي والمهارات العملية.", skill: "Reading", source: "كتاب المقرر Part 2، ص 70" },
        { id: "l29-q3", question: "«New schools and training centers have been established to support vocational education.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "اتخذت الحكومة إجراءات بإنشاء مدارس ومراكز تدريب جديدة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 70" },
        { id: "l29-q4", question: "«Vocational education guarantees employment for every graduate.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "التعليم المهني يساعد على إيجاد وظائف بسرعة أكبر لكنه لا يضمن وظيفة لكل خريج.", skill: "Reading", source: "كتاب المقرر Part 2، ص 70" },
        { id: "l29-q5", question: "What does «workforce» mean?", options: ["all the people available for work", "training in specific jobs and careers", "abilities used directly in real tasks", "growth of a country’s economy"], answer: 0, explanation: "workforce = كل الأشخاص المتاحين للعمل.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 71" },
        { id: "l29-q6", question: "What does «equip» mean?", options: ["to provide someone with the tools, skills, or knowledge they need", "learning by doing, not just theory", "training in specific jobs", "growth of a country’s economy"], answer: 0, explanation: "equip = يزوّد شخصًا بالأدوات أو المهارات أو المعرفة التي يحتاجها.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 71" },
        { id: "l29-q7", question: "Complete the summary: «.............. helps students prepare for specific careers through practical training.»", options: ["Vocational education", "Economic development", "Hands-on experience", "Practical skills"], answer: 0, explanation: "التعليم المهني يساعد الطلاب على الاستعداد لمهن محددة عبر التدريب العملي.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 71" },
        { id: "l29-q8", question: "Complete the summary: «A skilled .............. is essential for the success of any country’s economy.»", options: ["workforce", "equip", "hands-on experience", "practical skills"], answer: 0, explanation: "قوة عاملة ماهرة ضرورية لنجاح اقتصاد أي بلد.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 71" },
        { id: "l29-q9", question: "In the Career Pitch Panel, what must your team present to the board of investors?", options: ["The gap in the labor market, three practical skills students will master, and how the program helps Egypt’s economic development", "Only the name of the program", "A list of unrelated jobs", "The price of textbooks"], answer: 0, explanation: "العرض: الفجوة في سوق العمل، وثلاث مهارات عملية، وكيف يساعد البرنامج التنمية الاقتصادية.", skill: "JRE", source: "كتاب المقرر Part 2، ص 72" },
        { id: "l29-q10", question: "How does vocational education contribute to Egypt’s future development?", options: ["By preparing a skilled workforce that supports economic growth", "By removing all academic subjects", "By guaranteeing jobs without training", "By closing training centers"], answer: 0, explanation: "قوة عاملة ماهرة تدعم النمو الاقتصادي والتقدم الوطني.", skill: "Reading", source: "كتاب المقرر Part 2، ص 67–70" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 69): إلى أي مدى يمكن للتعليم المهني أن يساعد في تقليل البطالة ودعم التنمية الاقتصادية في مصر؟ وهل التعليم المهني قيّم مثل التعليم الأكاديمي التقليدي للشباب الذين يبنون مسارات مهنية؟ برّر إجابتك بدليل من الصوت.",
      extraTask: "في فريق، حضّر عرضًا تقديميًا (Career Pitch Panel) لبرنامج تدريب مهني جديد في أحد المجالات: الطاقة المتجددة أو الرعاية الصحية أو تكنولوجيا المعلومات — حدد الفجوة في سوق العمل، وثلاث مهارات عملية سيتقنها الطلاب، وكيف يساعد البرنامج التنمية الاقتصادية لمصر، مستخدمًا ثلاث كلمات مفتاحية من الدرس على الأقل (كتاب المقرر Part 2، ص 72).",
      checkIn: {
        question: "ما الذي يركز عليه التعليم المهني أساسًا؟",
        options: ["التدريب العملي والمهارات العملية", "المواد النظرية فقط", "حفظ النصوص"],
        answer: 0,
        extra: "شرح زيادة: التعليم المهني يزوّد الشباب بمهارات عملية عبر ورش ومراكز تدريب.",
      },
      vocabulary: [
        { word: "economic development", meaning: "growth and improvement of a country’s economy" },
        { word: "equip", meaning: "to provide someone with the tools, skills, or knowledge they need" },
        { word: "workforce", meaning: "all the people available for work" },
        { word: "practical skills", meaning: "abilities used directly in real tasks" },
        { word: "hands-on experience", meaning: "learning by doing, not just theory" },
        { word: "vocational education", meaning: "training in specific jobs and careers" },
      ],
    },
    {
      id: "lesson-30",
      unitId: "unit-8",
      titleEn: "International Vocational Voices Online",
      titleAr: "أصوات مهنية عالمية عبر الإنترنت",
      videoMinutes: "5–10 دقائق",
      keywords: ["agricultural vocational school", "culinary arts", "cybersecurity", "hospitality management", "marine engineering"],
      reading:
        "نص «International Vocational Voices Online»: مؤتمر شبابي عبر الإنترنت يشارك فيه أحمد من مصر (مدرسة زراعية مهنية: تقنيات زراعة حديثة وأنظمة ري وإنتاج محاصيل ورعاية مواشٍ)، وجوليا من إيطاليا (فنون طهي: طبخ احترافي وصنع حلويات وتقديم طعام)، ويوسف من الجزائر (تكنولوجيا معلومات وأمن سيبراني: حماية الشبكات والأنظمة الرقمية من الهجمات)، ونادية من مصر (سياحة وإدارة ضيافة: عمليات فنادق وخدمة عملاء وتنظيم فعاليات)، وديمتري من اليونان (هندسة بحرية: أنظمة سفن وتقنية ملاحة وصيانة محركات). كل مدرسة تعكس أولويات اقتصاد بلدها، وهدفها المشترك: مهارات عملية ومهن ذات معنى والمساهمة في تنمية البلد.",
      readingTitle: "International Vocational Voices Online",
      summary:
        "الفكرة الرئيسية: المدارس المهنية في كل بلد تعكس احتياجات اقتصاده — الزراعة في مصر، والطهي في إيطاليا، والأمن السيبراني في الجزائر، والسياحة في مصر، والهندسة البحرية في اليونان — وهدفها واحد: مهارات عملية لمستقبل مهني.",
      explanationImages: [
        { title: "agricultural vocational school — مدرسة زراعية مهنية", body: "تدريب على الزراعة وإنتاج المحاصيل ورعاية المواشي." },
        { title: "culinary arts — فنون الطهي", body: "الطبخ الاحترافي وتحضير الطعام — يجمع الإبداع والمهارة التقنية." },
        { title: "cybersecurity — الأمن السيبراني", body: "حماية الأنظمة والشبكات الرقمية من الهجمات الإلكترونية." },
        { title: "hospitality management — إدارة الضيافة", body: "إدارة خدمات الضيوف في الفنادق والسياحة." },
        { title: "marine engineering — الهندسة البحرية", body: "دراسة السفن والأنظمة البحرية — اليونان لديها من أكبر صناعات الشحن في العالم." },
      ],
      practice: [
        { id: "l30-q1", question: "Why did Ahmed choose to study at an agricultural vocational school?", options: ["Because agriculture is essential for Egypt’s future and large-scale desert development projects need skilled workers", "Because he dislikes all other subjects", "Because his school had no other fields", "Because he wants to work in a restaurant"], answer: 0, explanation: "الزراعة أساسية لمستقبل مصر، ومشاريع التنمية الكبرى في الصحراء تحتاج عمالًا زراعيين مهرة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 73–75" },
        { id: "l30-q2", question: "How does Giulia connect her field of study to Italian culture?", options: ["Italy is famous for its food culture, so culinary schools prepare students for restaurants, hotels, and tourism", "Italy has no food culture", "She studies marine engineering", "She wants to leave Italy"], answer: 0, explanation: "إيطاليا مشهورة بثقافة الطعام، فتلعب المدارس المهنية دورًا مهمًا في إعداد الطلاب للمطاعم والفنادق والسياحة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 74" },
        { id: "l30-q3", question: "Why does Youssef believe cybersecurity is important?", options: ["Technology is becoming essential across industries, so cybersecurity professionals are needed everywhere", "Only technology companies need it", "It is a hobby with no jobs", "It replaces all other careers"], answer: 0, explanation: "التكنولوجيا صارت أساسية في كل الصناعات، فالمتخصصون في الأمن السيبراني مطلوبون في كل مكان.", skill: "Reading", source: "كتاب المقرر Part 2، ص 74–75" },
        { id: "l30-q4", question: "«Youssef thinks cybersecurity is only useful for technology companies.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "يوسف يقول إن التكنولوجيا أساسية في كل الصناعات والمتخصصين مطلوبون في كل مكان.", skill: "Reading", source: "كتاب المقرر Part 2، ص 75" },
        { id: "l30-q5", question: "«Dimitri hopes to work for an international company after graduation.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 2, explanation: "النص لا يذكر أين يأمل ديمتري العمل بعد التخرج.", skill: "Reading", source: "كتاب المقرر Part 2، ص 75" },
        { id: "l30-q6", question: "What does «hospitality management» mean?", options: ["managing services for guests in hotels and tourism", "study of ships and maritime systems", "protecting digital systems and networks", "training in farming and livestock care"], answer: 0, explanation: "إدارة الضيافة = إدارة خدمات الضيوف في الفنادق والسياحة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 76" },
        { id: "l30-q7", question: "What does «marine engineering» mean?", options: ["study of ships and maritime systems", "professional cooking and food preparation", "protecting digital systems and networks", "training in farming and crop production"], answer: 0, explanation: "الهندسة البحرية = دراسة السفن والأنظمة البحرية.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 76" },
        { id: "l30-q8", question: "Choose the grammatically correct sentence (present continuous).", options: ["The students is learning new workplace skills.", "The students are learn new workplace skills.", "The students are learning new workplace skills.", "The students learning new workplace skills."], answer: 2, explanation: "المضارع المستمر: are + learning.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 77" },
        { id: "l30-q9", question: "Choose the grammatically correct sentence (present continuous).", options: ["Ahmed and Ali is attending a training course.", "Ahmed and Ali are attend a training course.", "Ahmed and Ali are attending a training course.", "Ahmed and Ali attending a training course."], answer: 2, explanation: "المضارع المستمر: are + attending.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 78" },
        { id: "l30-q10", question: "This term, our school ............ several new career-based activities. (offer — present continuous)", options: ["is offering", "offers", "offered", "is offer"], answer: 0, explanation: "المضارع المستمر للحدث الجاري هذا الفصل: is offering.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 77" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 73–74): إلى أي مدى يمكن للتعاون الدولي أن يحسّن التعليم المهني والتنمية الاقتصادية؟ وهل تعكس برامج التعليم المهني فعلًا الأولويات الاقتصادية للبلدان المختلفة؟ برّر إجابتك بدليل من النص.",
      extraTask: "اكتب منشور مدونة تأمليًا (150–180 كلمة) بعنوان «My Vocational Dream» عن مهنتك التي تحلم بها: المجال المهني، والمهارات المطلوبة للنجاح، وكيف يسهم المجال في المجتمع أو الاقتصاد، ولماذا تهمك هذه المهنة، مستخدمًا صيغة المضارع المستمر ومفردات المجال (كتاب المقرر Part 2، ص 80).",
      checkIn: {
        question: "ماذا يدرس أحمد في مدرسته المهنية؟",
        options: ["الزراعة: تقنيات زراعة حديثة وري وإنتاج محاصيل ورعاية مواشٍ", "فنون الطهي", "الهندسة البحرية"],
        answer: 0,
        extra: "شرح زيادة: أحمد في مدرسة زراعية مهنية لأن الزراعة أساسية لمستقبل مصر.",
      },
      vocabulary: [
        { word: "agricultural vocational school", meaning: "training in farming, crop production, and livestock care" },
        { word: "culinary arts", meaning: "professional cooking and food preparation" },
        { word: "cybersecurity", meaning: "protecting digital systems and networks" },
        { word: "hospitality management", meaning: "managing services for guests in hotels and tourism" },
        { word: "marine engineering", meaning: "study of ships and maritime systems" },
      ],
      grammar: [
        { title: "The Present Continuous Tense — المضارع المستمر", explanation: "نستخدم المضارع المستمر لوصف أفعال تحدث الآن، ومواقف مؤقتة، واتجاهات جارية في عالم العمل. الصيغة: فاعل + am/is/are + فعل + ing. النفي: am/is/are + not + فعل + ing. السؤال: Am/Is/Are + فاعل + فعل + ing؟ ويُستخدم أيضًا للاتجاهات الحالية (The job market is changing faster than ever before) والأفعال المؤقتة (She is currently completing an internship).", examples: ["Employers are looking for candidates with strong soft skills.", "Are you developing your communication skills this term?", "The job market is changing faster than ever before.", "She is currently completing an internship at a local company."], source: "كتاب المقرر Part 2، ص 77" },
      ],
    },
    {
      id: "lesson-31",
      unitId: "unit-8",
      titleEn: "The Egyptian-Japanese Schools (EJS)",
      titleAr: "المدارس المصرية اليابانية",
      videoMinutes: "5–10 دقائق",
      keywords: ["Tokkatsu", "partnership", "discipline", "collaborate", "appreciation", "relatively"],
      reading:
        "نص «A Different Way to Learn»: المدارس المصرية اليابانية (EJS) ثمرة شراكة بين مصر واليابان تهدف إلى إعداد الطلاب للحياة لا للامتحانات فقط. يتبع الطلاب المنهج المصري الوطني ويشاركون في أنشطة توكاتسو التي تركز على العمل الجماعي والمسؤولية وتنمية الشخصية. من أشهر أنشطة التوكاتسو وقت التنظيف (Soji): يعمل الطلاب معًا على تنظيف الفصول والأماكن المشتركة بدل الاعتماد على الآخرين، فيتعلمون المسؤولية واحترام البيئة وتقدير كل أشكال العمل. يشاركون أيضًا في مناقشات جماعية واجتماعات صفية يتبادلون فيها الأفكار ويحلون المشكلات ويتخذون القرارات معًا. يعتقد مؤيدو النموذج أن المعرفة التقنية يمكن تعليمها بسرعة نسبيًا، بينما القيم الأساسية كالانضباط والعمل الجماعي والتواصل والاحترام تحتاج سنوات لتتطور.",
      readingTitle: "A Different Way to Learn",
      summary:
        "الفكرة الرئيسية: النجاح المهني لا يعتمد على المعرفة فقط بل على كيفية العمل والتفاعل مع الآخرين — نموذج المدارس المصرية اليابانية يوازن بين التعلم الأكاديمي وتنمية الشخصية عبر أنشطة التوكاتسو مثل وقت التنظيف.",
      explanationImages: [
        { title: "Tokkatsu — توكاتسو", body: "أنشطة تركز على العمل الجماعي والمسؤولية وتنمية الشخصية في المدارس المصرية اليابانية." },
        { title: "partnership — شراكة", body: "علاقة يعمل فيها شخصان أو أكثر معًا لتحقيق هدف — شراكة بين مصر واليابان." },
        { title: "discipline — انضباط", body: "القدرة على ضبط السلوك والعمل بمسؤولية — قيمة يقدّرها أصحاب العمل." },
        { title: "collaborate — يتعاون", body: "يعمل معًا لتحقيق هدف — الطلاب يتعاونون في تنظيف المدرسة واتخاذ القرارات." },
        { title: "appreciation — تقدير", body: "امتنان أو شكر — تقدير كل أشكال العمل." },
      ],
      practice: [
        { id: "l31-q1", question: "What is the main goal of the Tokkatsu approach?", options: ["To develop teamwork, responsibility, and character alongside academic learning", "To replace all academic subjects", "To measure success only by test scores", "To clean schools without students"], answer: 0, explanation: "توكاتسو تركز على العمل الجماعي والمسؤولية وتنمية الشخصية إضافة إلى التعلم الأكاديمي.", skill: "Reading", source: "كتاب المقرر Part 2، ص 81–82" },
        { id: "l31-q2", question: "How does Cleaning Time (Soji) help students develop responsibility?", options: ["Students clean classrooms and shared spaces together instead of relying on others", "Teachers clean while students watch", "Students pay cleaners", "Cleaning is done only once a year"], answer: 0, explanation: "يعمل الطلاب معًا على تنظيف الفصول والأماكن المشتركة بدل الاعتماد على الآخرين.", skill: "Reading", source: "كتاب المقرر Part 2، ص 82" },
        { id: "l31-q3", question: "«EJS students only focus on academic achievement.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "يتبع الطلاب المنهج الوطني ويشاركون أيضًا في أنشطة توكاتسو لتنمية الشخصية.", skill: "Reading", source: "كتاب المقرر Part 2، ص 83" },
        { id: "l31-q4", question: "«Egyptian-Japanese schools believe technical knowledge is more difficult to teach than discipline.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "النص يقول العكس: المعرفة التقنية يمكن تعليمها بسرعة نسبيًا، بينما الانضباط يحتاج سنوات.", skill: "Reading", source: "كتاب المقرر Part 2، ص 83" },
        { id: "l31-q5", question: "«Every Egyptian-Japanese school holds cleaning time at the end of each school day.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 2, explanation: "النص لا يحدد توقيت وقت التنظيف في اليوم الدراسي.", skill: "Reading", source: "كتاب المقرر Part 2، ص 83" },
        { id: "l31-q6", question: "What does «partnership» mean?", options: ["a relationship in which two or more people work together to achieve a goal", "gratitude or thanks", "the ability to control one’s behavior", "to a certain degree; not completely"], answer: 0, explanation: "partnership = علاقة يعمل فيها شخصان أو أكثر معًا لتحقيق هدف.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 83" },
        { id: "l31-q7", question: "What does «discipline» mean?", options: ["the ability to control one’s behavior and working responsibly", "work together to achieve a goal", "gratitude or thanks", "to a certain degree; not completely"], answer: 0, explanation: "discipline = القدرة على ضبط السلوك والعمل بمسؤولية.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 83" },
        { id: "l31-q8", question: "Complete the sentence: «The vocational course was ............... short, but useful.»", options: ["relatively", "partnership", "appreciation", "collaborate"], answer: 0, explanation: "relatively = إلى حد ما؛ ليس تمامًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 83" },
        { id: "l31-q9", question: "Complete the sentence: «Vocational schools formed a ............... with local companies to provide students with training.»", options: ["partnership", "appreciation", "relatively", "discipline"], answer: 0, explanation: "شراكة مع شركات محلية لتوفير التدريب للطلاب.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 83–84" },
        { id: "l31-q10", question: "A recommendation report (as taught in this lesson) should end with…", options: ["an action-oriented conclusion encouraging the reader to consider or adopt the recommendation", "a fictional ending with a surprise", "an informal conversation", "a list of unrelated memories"], answer: 0, explanation: "التقرير ينتهي بتشجيع القارئ على تبني التوصية.", skill: "Writing", source: "كتاب المقرر Part 2، ص 84" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 81–82): إلى أي مدى يجب أن تركز المدارس على تنمية الشخصية إضافة إلى التعلم الأكاديمي؟ وهل يمكن لنموذج المدارس المصرية اليابانية أن يساعد في إعداد الطلاب لمكان العمل الحديث؟ برّر إجابتك بأمثلة من النص.",
      extraTask: "اكتب تقرير توصية من 150–180 كلمة لمدير مدرستك تقترح فيه نشاط توكاتسو واحدًا يمكنه تحسين سلوك الطلاب أو العمل الجماعي أو المسؤولية، مع أسباب وفوائد متوقعة وأدلة من نموذج المدارس المصرية اليابانية (كتاب المقرر Part 2، ص 85).",
      checkIn: {
        question: "ما أشهر أنشطة التوكاتسو في المدارس المصرية اليابانية؟",
        options: ["وقت التنظيف (Soji) — تنظيف الفصول والأماكن المشتركة معًا", "الامتحانات فقط", "الرحلات المدرسية فقط"],
        answer: 0,
        extra: "شرح زيادة: وقت التنظيف يعلّم المسؤولية واحترام البيئة وتقدير كل أشكال العمل.",
      },
      vocabulary: [
        { word: "partnership", meaning: "a relationship in which two or more people work together to achieve a goal" },
        { word: "appreciation", meaning: "gratitude or thanks" },
        { word: "relatively", meaning: "to a certain degree; not completely" },
        { word: "collaborate", meaning: "work together to achieve a goal" },
        { word: "discipline", meaning: "the ability to control one’s behavior and working responsibly" },
      ],
    },
    {
      id: "lesson-32",
      unitId: "unit-8",
      titleEn: "The Skills Employers Really Want",
      titleAr: "المهارات التي يريدها أصحاب العمل فعلًا",
      videoMinutes: "5–10 دقائق",
      keywords: ["employability", "adaptable", "academic qualifications", "transition from school to work", "soft skills"],
      reading:
        "درس استماع «From School to Work»: يبحث أصحاب العمل اليوم عن أكثر من المؤهلات الأكاديمية — المهارات التقنية تساعد الناس على الحصول على وظائف، بينما التواصل والعمل الجماعي والقدرة على التكيف والمسؤولية تساعدهم على النجاح وحل المشكلات والعمل بفاعلية. الأنظمة التعليمية تتغير لتلبية احتياجات مكان العمل الحديث، ونموذج المدارس المصرية اليابانية يساعد الطلاب على تطوير مهارات التوظيف عبر أنشطة تعاونية ومسؤوليات صفية. الانتقال من المدرسة إلى العمل تحدٍّ مهم لأن التعليم الحديث يهدف إلى إعداد الطلاب للحياة والعمل معًا.",
      readingTitle: "From School to Work (listening)",
      summary:
        "الفكرة الرئيسية: أصحاب العمل يقدّرون المهارات الناعمة بقدر المهارات التقنية — التواصل والعمل الجماعي والتكيف والمسؤولية هي ما يجعل الموظف ينجح بعد الحصول على الوظيفة.",
      explanationImages: [
        { title: "employability — قابلية التوظيف", body: "المهارات اللازمة للحصول على وظيفة والاحتفاظ بها." },
        { title: "adaptable — قادر على التكيف", body: "يستطيع التكيف مع مواقف جديدة — مهارة أساسية في مكان عمل متغير." },
        { title: "academic qualifications — مؤهلات أكاديمية", body: "شهادات أو درجات تُكتسب بإكمال دورات أو اجتياز امتحانات." },
        { title: "transition from school to work — الانتقال من المدرسة إلى العمل", body: "الانتقال من التعليم إلى التوظيف — مرحلة تحتاج دعمًا." },
        { title: "soft skills — مهارات ناعمة", body: "التواصل والعمل الجماعي وحل المشكلات — تساعد على النجاح في العمل." },
      ],
      practice: [
        { id: "l32-q1", question: "Why are employers looking for more than academic qualifications today?", options: ["Technical skills help people get jobs, while communication, teamwork, adaptability, and responsibility help them succeed", "Academic qualifications are now illegal", "Employers no longer hire anyone", "Technical skills are useless"], answer: 0, explanation: "المهارات التقنية تساعد على الحصول على وظيفة، والمهارات الناعمة تساعد على النجاح فيها.", skill: "Reading", source: "كتاب المقرر Part 2، ص 86–87" },
        { id: "l32-q2", question: "«Employers only care about academic qualifications.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "أصحاب العمل يبحثون عن أكثر من المؤهلات الأكاديمية.", skill: "Reading", source: "كتاب المقرر Part 2، ص 87" },
        { id: "l32-q3", question: "«Technical knowledge is always more difficult to teach than responsibility.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "المعرفة التقنية يمكن تعليمها بسرعة نسبيًا، بينما المسؤولية والقيم تحتاج سنوات.", skill: "Reading", source: "كتاب المقرر Part 2، ص 87" },
        { id: "l32-q4", question: "«Modern education aims to prepare students for both life and work.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "التعليم الحديث يهدف إلى إعداد الطلاب للحياة والعمل معًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 87" },
        { id: "l32-q5", question: "What does «employability» mean?", options: ["the skills needed to gain and keep a job", "to be able to adjust to new situations", "moving from education to employment", "certificates gained by passing examinations"], answer: 0, explanation: "employability = المهارات اللازمة للحصول على وظيفة والاحتفاظ بها.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 88" },
        { id: "l32-q6", question: "What does «adaptable» mean?", options: ["to be able to adjust to new situations", "the skills needed to gain and keep a job", "moving from education to employment", "certificates gained by passing examinations"], answer: 0, explanation: "adaptable = قادر على التكيف مع مواقف جديدة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 88" },
        { id: "l32-q7", question: "Complete the sentence: «Good ............... can help you find a suitable job.»", options: ["employability", "adaptable", "academic qualifications", "transition from school to work"], answer: 0, explanation: "قابلية التوظيف الجيدة تساعدك على إيجاد وظيفة مناسبة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 88" },
        { id: "l32-q8", question: "Complete the sentence: «Employees should be ............... because they often face changing conditions.»", options: ["adaptable", "employability", "academic qualifications", "transition from school to work"], answer: 0, explanation: "يجب أن يكون الموظفون قادرين على التكيف لأنهم يواجهون ظروفًا متغيرة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 88" },
        { id: "l32-q9", question: "In the Career Skills Ranking activity, which skills do students rank for future careers?", options: ["Communication, Teamwork, Problem-solving, Adaptability, Leadership", "Only typing speed", "Only memorization", "Only drawing"], answer: 0, explanation: "المهارات المرتبة: التواصل والعمل الجماعي وحل المشكلات والتكيف والقيادة.", skill: "JRE", source: "كتاب المقرر Part 2، ص 88" },
        { id: "l32-q10", question: "A Personal Development Plan (PDP) should include…", options: ["a clear goal, reasons, an action plan, realistic targets, and a future focus", "only a description of past achievements", "a story with several characters", "instructions for an examination"], answer: 0, explanation: "خطة التطوير الشخصي: هدف واضح، وأسباب، وخطة عمل، وأهداف واقعية، وتركيز على المستقبل.", skill: "Writing", source: "كتاب المقرر Part 2، ص 89" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 86): إلى أي مدى تسهم المهارات الناعمة (التواصل والعمل الجماعي والتكيف) في النجاح المهني في مكان العمل الحديث؟ وهل يجب أن تركز المدارس أكثر على هذه المهارات؟ برّر إجابتك بدليل من الصوت.",
      extraTask: "اكتب خطة تطوير شخصي (150–180 كلمة) تشرح فيها: أي مهارات توظيف تريد تحسينها، ولماذا هي مهمة لمستقبلك المهني، وكيف تخطط لتطويرها، وكيف تساعدك على النجاح في مكان العمل، مستخدمًا رابطين على الأقل (because, since, therefore, furthermore, in addition) (كتاب المقرر Part 2، ص 90).",
      checkIn: {
        question: "ما المقصود بـ employability؟",
        options: ["المهارات اللازمة للحصول على وظيفة والاحتفاظ بها", "شهادات أكاديمية فقط", "الانتقال من المدرسة إلى العمل"],
        answer: 0,
        extra: "شرح زيادة: المهارات التقنية تساعد على الحصول على الوظيفة، والمهارات الناعمة تساعد على النجاح فيها.",
      },
      vocabulary: [
        { word: "employability", meaning: "the skills needed to gain and keep a job" },
        { word: "adaptable", meaning: "to be able to adjust to new situations" },
        { word: "academic qualifications", meaning: "certificates or degrees gained by completing courses or passing examinations" },
        { word: "transition from school to work", meaning: "moving from education to employment" },
      ],
    },
  ],
};

// ================= الوحدة التاسعة — Circles of Belonging =================
export const UNIT_9: Unit = {
  id: "unit-9",
  titleEn: "Circles of Belonging",
  titleAr: "دوائر الانتماء",
  concept: "Concept 9: Belonging & Well-being",
  lessons: [
    {
      id: "lesson-33",
      unitId: "unit-9",
      titleEn: "Finding My Place",
      titleAr: "إيجاد مكاني",
      videoMinutes: "5–10 دقائق",
      keywords: ["belonging", "unseen", "withdraw", "luxury", "afterthought", "assignment"],
      reading:
        "نص «Finding My Place: A New Student’s Story»: عندما انتقلت عائلة الكاتبة من الإسكندرية إلى مدينة جديدة في منتصف الفصل الدراسي الأول، وقفت عند بوابة مدرستها الجديدة تشعر كغريبة في بلدها. في أول أسبوعين أكلت الغداء وحدها تقرأ الصفحة نفسها دون فهم. بدأ الانتماء في حديقة المدرسة، حين لاحظت زميلة أنها تحاول — بصعوبة — تحديد نبات لواجب أحياء، فصححتها وضحكت ثم جلست تساعدها وسألتها عن مدرستها القديمة. تلك المحادثة الواحدة «فتحت بابًا». الانتماء حاجة إنسانية أساسية لا رفاهية، قريبة من الأمان؛ الطلاب الذين يشعرون بالانتماء يجازفون أكثر في الصف ويتعافون أسرع من الانتكاسات، أما من يشعر بأنه غير مرئي فيتوقف عن رفع يده قبل أن يتوقف عن الاهتمام بالمادة. بحلول نهاية الفصل انضمت الكاتبة إلى نادي البيئة بالمدرسة وصارت تصل مبكرًا لتجهيز صواني الزراعة — لم تعد الطالبة الجديدة التي تأكل وحدها، بل صار لها مقعد ودور وأشخاص يلاحظون غيابها.",
      readingTitle: "Finding My Place: A New Student’s Story",
      summary:
        "الفكرة الرئيسية: الانتماء ليس أن تُمنح لك مكانة في اليوم الأول، بل يُبنى ببطء عبر لحظات صغيرة غير مخططة — محادثة واحدة ولفتة لطف واحدة قد تفتح بابًا، والانتماء حاجة أساسية لا رفاهية.",
      explanationImages: [
        { title: "belonging — الانتماء", body: "الشعور بالقبول والتقدير كجزء من مجموعة — حاجة إنسانية أساسية." },
        { title: "unseen — غير مرئي", body: "غير ملاحَظ أو غير معترَف به من الآخرين — طالب يشعر أنه غير مرئي يتوقف عن المشاركة." },
        { title: "withdraw — ينسحب", body: "يتوقف عن المشاركة أو يتراجع عن موقف — الطلاب المنعزلون ينسحبون تدريجيًا." },
        { title: "luxury — رفاهية", body: "شيء مكلف أو خاص ليس ضروريًا لكنه يجعل الحياة أمتع — الانتماء ليس رفاهية بل حاجة." },
        { title: "afterthought — فكرة لاحقة", body: "شيء تفكر فيه وتضيفه لاحقًا — سؤال الزميلة عن المدرسة القديمة جاء كفكرة لاحقة." },
      ],
      practice: [
        { id: "l33-q1", question: "What does the writer mean by «that one conversation... cracked open a door»?", options: ["One small conversation in the garden started her sense of belonging at the new school", "The classroom door was broken", "She left the school", "She changed her biology assignment"], answer: 0, explanation: "محادثة واحدة في الحديقة فتحت باب الانتماء — بداية بطيئة عبر لحظة صغيرة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 104–105" },
        { id: "l33-q2", question: "Why does the writer describe belonging as a «basic human need, not a luxury»?", options: ["Psychologists place it close to safety, among things a person cannot easily do without", "It costs a lot of money", "Only rich students need it", "It is more important than food"], answer: 0, explanation: "علماء النفس يصفون الانتماء كحاجة أساسية قريبة من الأمان لا رفاهية.", skill: "Reading", source: "كتاب المقرر Part 2، ص 105–106" },
        { id: "l33-q3", question: "«The writer moved from Alexandria at the start of the school year.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "انتقلت في منتصف الفصل الدراسي الأول، لا في بدايته.", skill: "Reading", source: "كتاب المقرر Part 2، ص 106" },
        { id: "l33-q4", question: "«The writer ate lunch alone for the first two weeks at the new school.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "في أول أسبوعين أكلت الغداء وحدها.", skill: "Reading", source: "كتاب المقرر Part 2، ص 106" },
        { id: "l33-q5", question: "«The writer believes belonging requires fitting perfectly into a group.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الانتماء نادرًا ما يعني الاندماج الكامل في مجموعة؛ بل إيجاد اتصال واحد يقول «أنت مرئي هنا».", skill: "Reading", source: "كتاب المقرر Part 2، ص 106" },
        { id: "l33-q6", question: "What does «belonging» mean?", options: ["the feeling of being accepted and valued as part of a group", "work that a teacher asks students to do", "to stop taking part or pull back from a situation", "something expensive that is not necessary"], answer: 0, explanation: "belonging = الشعور بالقبول والتقدير كجزء من مجموعة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 107" },
        { id: "l33-q7", question: "What does «withdraw» mean?", options: ["to stop taking part or pull back from a situation", "to make something possible to happen", "not noticed or acknowledged by others", "something you think about and add later"], answer: 0, explanation: "withdraw = يتوقف عن المشاركة أو يتراجع.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 107" },
        { id: "l33-q8", question: "What does «unseen» mean?", options: ["not noticed or acknowledged by others", "the feeling of being accepted as part of a group", "work that a teacher asks students to do", "something expensive that is not necessary"], answer: 0, explanation: "unseen = غير ملاحَظ أو غير معترَف به.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 107" },
        { id: "l33-q9", question: "What does «luxury» mean?", options: ["something expensive or special that is not necessary, but that makes life more enjoyable", "to stop taking part in a situation", "something you think about and add later", "the feeling of being accepted as part of a group"], answer: 0, explanation: "luxury = شيء مكلف أو خاص ليس ضروريًا لكنه يجعل الحياة أمتع.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 107" },
        { id: "l33-q10", question: "In the pair discussion, who has the greatest responsibility for helping new students feel they belong — the school, classmates, or the new students themselves?", options: ["The discussion asks students to argue and decide with reasons and evidence from the text", "Only the school, with no role for anyone else", "Nobody has any responsibility", "Only the new student"], answer: 0, explanation: "المناقشة تطلب من الطالبين تقديم أسباب وأدلة من النص واتخاذ موقف.", skill: "JRE", source: "كتاب المقرر Part 2، ص 107" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 104–105): إلى أي مدى يمكن لفعل لطف صغير واحد أن يغيّر إحساس طالب بالانتماء؟ وما أهمية أن يشعر الطلاب بأنهم ملاحَظون ومقدَّرون في المدرسة؟ برّر إجابتك بدليل من النص.",
      extraTask: "حضّر عرضًا تقديميًا كمتحدث ضيف في «أسبوع الرفاهية» بمدرستك تشرح فيه لماذا تهم الرفاهية: صِف لحظة شعرت فيها — أو شعر فيها شخص تعرفه — بانتماء قوي، واشرح لماذا كانت مهمة وكيف أثرت في مشاعره أو ثقته أو سلوكه، وتأمل كيف قد يفسر شخص شعر بشكل مختلف التجربة نفسها (كتاب المقرر Part 2، ص 108).",
      checkIn: {
        question: "أين بدأ انتماء الكاتبة في مدرستها الجديدة؟",
        options: ["في حديقة المدرسة — محادثة مع زميلة حول واجب أحياء", "في الملعب أثناء مباراة", "في المكتبة وحدها"],
        answer: 0,
        extra: "شرح زيادة: زميلة لاحظتها تحاول تحديد نبات لواجب أحياء، فصححتها وجلست تساعدها — محادثة واحدة فتحت بابًا.",
      },
      vocabulary: [
        { word: "afterthought", meaning: "something you think about and add later" },
        { word: "unseen", meaning: "not noticed or acknowledged by others" },
        { word: "belonging", meaning: "the feeling of being accepted and valued as part of a group" },
        { word: "withdraw", meaning: "to stop taking part or pull back from a situation" },
        { word: "luxury", meaning: "something expensive or special that is not necessary, but that makes life more enjoyable" },
        { word: "assignment", meaning: "work that a teacher asks students to do" },
      ],
    },
    {
      id: "lesson-34",
      unitId: "unit-9",
      titleEn: "Relationships That Help Us Grow",
      titleAr: "علاقات تساعدنا على النمو",
      videoMinutes: "5–10 دقائق",
      keywords: ["growth relationship", "mentor", "transformative", "resilient", "consistency", "encouragement", "peer"],
      reading:
        "درس استماع «The People Who Shape Us»: علاقة النمو لا تكتفي بتوفير الرفقة، بل تساعد الشخص بنشاط على أن يصبح أكثر قدرة وثقة ومرونة. تشترك علاقات النمو في ثلاث سمات (من الصوت)، ويمكن أن تتطور مع المرشدين والمعلمين وأفراد العائلة وحتى الأصدقاء. العلاقات بين الأقران قد تكون محوِّلة مثل إرشاد الكبار تمامًا، والمرشد الجيد «يسمح بالفشل» بدل منع كل خطأ، والمدح الفارغ ليس دعمًا حقيقيًا، والاتساق أقوى من تعليق لطيف واحد. الشباب الذين لديهم علاقة داعمة مع شخص بالغ خارج العائلة يديرون التوتر بفاعلية أكبر.",
      readingTitle: "The People Who Shape Us (listening)",
      summary:
        "الفكرة الرئيسية: علاقة النمو الحقيقية — مع مرشد أو صديق — تساعدك على أن تصبح أكثر قدرة وثقة ومرونة، بالتشجيع الصادق والتغذية الراجعة الأمينة والاتساق والسماح بالتعلم من الأخطاء.",
      explanationImages: [
        { title: "mentor — مرشد", body: "شخص ذو خبرة يرشد ويدعم شخصًا أقل خبرة." },
        { title: "transformative — محوِّل", body: "يسبب تغييرًا كبيرًا وإيجابيًا في شخص أو شيء." },
        { title: "resilient — مرن / قادر على التعافي", body: "يستطيع التعافي بسرعة من الصعوبات." },
        { title: "consistency — اتساق", body: "صفة التصرف بالطريقة نفسها الموثوقة عبر الزمن — أقوى من تعليق لطيف واحد." },
        { title: "peer — نظير", body: "شخص من العمر نفسه أو المكانة الاجتماعية نفسها — علاقات الأقران قد تكون محوِّلة أيضًا." },
      ],
      practice: [
        { id: "l34-q1", question: "What is a «growth relationship»?", options: ["A relationship that actively helps a person become more capable, confident, and resilient", "A relationship that only provides company", "A relationship with no communication", "A formal contract between strangers"], answer: 0, explanation: "علاقة النمو تساعد الشخص بنشاط على أن يصبح أكثر قدرة وثقة ومرونة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 109" },
        { id: "l34-q2", question: "What does the speaker mean by «empty praise»?", options: ["Praise without honest feedback or real support, which does not help a person grow", "Loud applause at a ceremony", "A written certificate", "Encouragement from a teacher"], answer: 0, explanation: "المدح الفارغ: مدح بلا تغذية راجعة أمينة أو دعم حقيقي — لا يساعد على النمو.", skill: "Reading", source: "كتاب المقرر Part 2، ص 109–110" },
        { id: "l34-q3", question: "«Growth relationships only involve adults, never peers.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "علاقات الأقران قد تكون محوِّلة مثل إرشاد الكبار تمامًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 110" },
        { id: "l34-q4", question: "«A good mentor protects a young person from ever making a mistake.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "المرشد الجيد «يسمح بالفشل» بدل منع كل خطأ.", skill: "Reading", source: "كتاب المقرر Part 2، ص 110" },
        { id: "l34-q5", question: "«Consistency is described as more powerful than a single kind comment.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "الاتساق أقوى من تعليق لطيف واحد.", skill: "Reading", source: "كتاب المقرر Part 2، ص 110" },
        { id: "l34-q6", question: "What does «transformative» mean?", options: ["causing a major, positive change in someone or something", "the quality of behaving in the same reliable way over time", "support given to help someone succeed", "suitability or ease, without much effort"], answer: 0, explanation: "transformative = يسبب تغييرًا كبيرًا وإيجابيًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 111" },
        { id: "l34-q7", question: "What does «mentor» mean?", options: ["an experienced person who guides and supports someone less experienced", "a person of the same age or social status", "support or confidence given to help someone succeed", "able to recover quickly from difficulties"], answer: 0, explanation: "mentor = شخص ذو خبرة يرشد ويدعم شخصًا أقل خبرة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 111" },
        { id: "l34-q8", question: "Choose the grammatically correct sentence (causative).", options: ["I had my CV checked before applying for the job.", "I had my CV check before applying for the job.", "I had check my CV before applying for the job.", "I had my CV checking before applying for the job."], answer: 0, explanation: "الصيغة السببية: had + مفعول + التصريف الثالث: had my CV checked.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 112" },
        { id: "l34-q9", question: "Choose the grammatically correct sentence (causative).", options: ["Sara gets her laptop repair every year.", "Sara gets repaired her laptop every year.", "Sara gets her laptop repaired every year.", "Sara gets her laptop repairing every year."], answer: 2, explanation: "الصيغة السببية: gets + مفعول + التصريف الثالث: gets her laptop repaired.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 112" },
        { id: "l34-q10", question: "Choose the grammatically correct sentence (causative).", options: ["Have you had your certificates copied yet?", "Have you have your certificates copied yet?", "Have you had copied your certificates yet?", "Did you had your certificates copied yet?"], answer: 0, explanation: "المضارع التام السببي: Have you had your certificates copied yet؟", skill: "Grammar", source: "كتاب المقرر Part 2، ص 112" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 109–110): أيهما أهم في علاقة النمو: التغذية الراجعة الأمينة أم الدعم العاطفي؟ وهل يحتاج الشباب إلى مرشدين رسميين أم يمكن للأصدقاء الداعمين أن يكونوا فاعلين بالقدر نفسه؟ برّر إجابتك بدليل من الصوت.",
      extraTask: "اكتب سردًا شخصيًا (150–180 كلمة) عن شخص ساعدك على أن تصبح أكثر ثقة أو قدرة: قدّم الشخص وعلاقتك به، وصِف مشكلة أو موقفًا صعبًا واجهته، واشرح كيف دعمك أو شجعك، وصِف ما حدث نتيجة لذلك، واشرح كيف غيّرتك التجربة (كتاب المقرر Part 2، ص 113).",
      checkIn: {
        question: "ما المقصود بـ growth relationship؟",
        options: ["علاقة تساعدك بنشاط على أن تصبح أكثر قدرة وثقة ومرونة", "علاقة توفر الرفقة فقط", "عقد رسمي بين غرباء"],
        answer: 0,
        extra: "شرح زيادة: علاقة النمو أكثر من مجرد وجود أشخاص حولك — إنها تساعدك على النمو فعلًا.",
      },
      vocabulary: [
        { word: "transformative", meaning: "causing a major, positive change in someone or something" },
        { word: "consistency", meaning: "the quality of behaving in the same reliable way over time" },
        { word: "convenience", meaning: "suitability or ease, without much effort" },
        { word: "resilient", meaning: "able to recover quickly from difficulties" },
        { word: "peer", meaning: "a person of the same age or social status as another" },
        { word: "encouragement", meaning: "support or confidence given to someone to help them succeed" },
        { word: "mentor", meaning: "an experienced person who guides and supports someone less experienced" },
      ],
      grammar: [
        { title: "Have / Get Something Done — الصيغة السببية (Causative)", explanation: "نستخدم have/get + مفعول + التصريف الثالث عندما يرتّب شخص لشخص آخر أن يفعل شيئًا له، بدل أن يفعله بنفسه. وهذا شائع عند الحديث عن خدمات أو برامج أو دعم يرتبه المرشدون أو المجتمعات للآخرين. have أكثر رسمية، وget أكثر غير رسمية. الصيغ: المضارع البسيط have/get + مفعول + التصريف الثالث؛ الماضي had/got + مفعول + التصريف الثالث؛ المستقبل will have/get + مفعول + التصريف الثالث؛ مع الأفعال الناقصة: should get + مفعول + التصريف الثالث.", examples: ["The school had the counseling room redesigned to feel more welcoming.", "We got the mentorship handbook printed for all new students.", "The club has its new member packs prepared every September.", "My mentor had my essay reviewed by a university tutor.", "The council will get the buddy scheme launched before October.", "You should get your application checked by a teacher before you submit it."], source: "كتاب المقرر Part 2، ص 111–112" },
      ],
    },
    {
      id: "lesson-35",
      unitId: "unit-9",
      titleEn: "No One Left Out",
      titleAr: "لا أحد يُترك خارجًا",
      videoMinutes: "5–10 دقائق",
      keywords: ["Buddy Bench", "inclusion", "exclusion", "invisible", "low-pressure", "initiative", "structured"],
      reading:
        "نص «The Buddy Bench: A Small Idea with a Big Effect»: مقعد واحد مطلي يجلس في ركن ملعب مدرسة في القاهرة، وفوقه لافتة صغيرة: «إذا كنت تجلس هنا، سيأتي شخص ويلعب معك». صُمم لحل مشكلة يسهل تجاهلها: الوحدة الهادئة لطفل يقف على حافة ملعب مزدحم غير متأكد كيف ينضم للآخرين وخجل من السؤال. الإقصاء نادرًا ما يبدو دراميًا؛ ليس دائمًا تنمرًا أو قسوة، بل غالبًا تجاهل متكرر في طرق صغيرة تتراكم تدريجيًا. يتذكر أحد المعلمين صبيًا في التاسعة جلس على المقعد ثلاثة أيام قبل أن يقترب منه أحد؛ في اليوم الرابع لاحظته فتاة من صف آخر وسألته ببساطة إن كان يريد لعب كرة القدم، وصارا شريكي غداء منتظمين بقية العام. يعمل المقعد لأنه يزيل أصعب خطوة: طلب المساعدة — لا يحتاج الطفل لشرح سبب شعوره بالترك، بل يجلس فقط. الطلاب المتطوعون المدربون على التعرف على إشارة المقعد يقتربون ويدعونهم للانضمام إلى نشاط. المعلمون الذين أدخلوا الفكرة يبلغون عن انخفاض ملحوظ في العزلة في الملعب خلال فصل دراسي واحد. صحيح أن المقعد وحده لا يحل كل حالة إقصاء اجتماعي، وبعض الطلاب يحتاجون دعمًا مهنيًا منظمًا أكثر، لكن الفكرة — أن الاندماج يجب ألا يتطلب شرحًا ولا شجاعة — لها قيمة تتجاوز الملعب بكثير.",
      readingTitle: "The Buddy Bench: A Small Idea with a Big Effect",
      summary:
        "الفكرة الرئيسية: الإقصاء الهادئ — التجاهل المتكرر في طرق صغيرة — أصعب في التعرف عليه من الصراع المفتوح، وفكرة بسيطة منخفضة الضغط مثل مقعد الأصدقاء يمكن أن تقلل الشعور بالوحدة بشكل ملموس.",
      explanationImages: [
        { title: "invisible — غير مرئي", body: "غير مرئي أو غير معترَف به من الآخرين حتى مع الحضور الجسدي — طالب يأكل وحده شهرًا دون أن يلاحظه أحد." },
        { title: "exclusion — إقصاء", body: "حالة الترك خارجًا أو عدم الاندماج — الإقصاء الهادئ يتراكم في طرق صغيرة." },
        { title: "low-pressure — منخفض الضغط", body: "لا يسبب توترًا أو قلقًا أو شعورًا بالإجبار — الجلوس على المقعد إشارة بلا شرح." },
        { title: "initiative — مبادرة", body: "خطة أو عمل جديد يهدف إلى حل مشكلة — مقعد الأصدقاء مبادرة مدرسية." },
        { title: "structured — منظم", body: "منظم بعناية بنظام أو خطة واضحة — بعض الطلاب يحتاجون دعمًا مهنيًا منظمًا." },
      ],
      practice: [
        { id: "l35-q1", question: "According to the text, how does the Buddy Bench work? What problem does it solve?", options: ["A child sits on the bench as a signal, and trained volunteers approach and invite them to join an activity — it solves quiet loneliness", "It punishes students who are alone", "It is a bench for teachers only", "It replaces all school rules"], answer: 0, explanation: "الطفل يجلس فقط، والطلاب المتطوعون المدربون يقتربون ويدعونه للانضمام.", skill: "Reading", source: "كتاب المقرر Part 2، ص 114–115" },
        { id: "l35-q2", question: "Why does the writer say quiet exclusion is «often harder to identify than open conflict»?", options: ["Because nothing appears to be wrong on the surface; it is repeated overlooking in small ways", "Because it is always violent", "Because teachers never notice anything", "Because it happens only at home"], answer: 0, explanation: "الإقصاء الهادئ أصعب في التعرف عليه لأن شيئًا لا يبدو خاطئًا على السطح.", skill: "Reading", source: "كتاب المقرر Part 2، ص 114" },
        { id: "l35-q3", question: "«Exclusion always involves clear bullying or cruelty.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الإقصاء ليس دائمًا تنمرًا أو قسوة؛ بل غالبًا تجاهل متكرر في طرق صغيرة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 116" },
        { id: "l35-q4", question: "«Volunteer students are trained to notice the bench’s signal.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "الطلاب المتطوعون مدربون على التعرف على إشارة المقعد.", skill: "Reading", source: "كتاب المقرر Part 2، ص 116" },
        { id: "l35-q5", question: "«The school introduced its first Buddy Bench more than five years ago.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 2, explanation: "النص لا يذكر متى أُدخل أول مقعد أصدقاء.", skill: "Reading", source: "كتاب المقرر Part 2، ص 116" },
        { id: "l35-q6", question: "What does «invisible» mean in this lesson?", options: ["not seen or acknowledged by others, even when physically present", "the state of being left out or not included", "to fail to notice or consider something", "a new plan intended to solve a problem"], answer: 0, explanation: "invisible = غير مرئي أو غير معترَف به حتى مع الحضور الجسدي.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 116" },
        { id: "l35-q7", question: "What does «overlook» mean?", options: ["to fail to notice or consider something or someone", "not seen or acknowledged by others", "organized carefully with a clear plan", "the ability to do something difficult"], answer: 0, explanation: "overlook = يفشل في ملاحظة شيء أو شخص أو أخذه في الاعتبار.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 116" },
        { id: "l35-q8", question: "Complete with «so» or «such»: «The idea was .............. effective that other schools copied it.»", options: ["so", "such", "too", "very"], answer: 0, explanation: "so + صفة + that: so effective that...", skill: "Grammar", source: "كتاب المقرر Part 2، ص 117" },
        { id: "l35-q9", question: "Complete with «so» or «such»: «It was .............. a small gesture that no one expected it to matter this much.»", options: ["such", "so", "too", "very"], answer: 0, explanation: "such + a/an + صفة + اسم مفرد + that: such a small gesture that...", skill: "Grammar", source: "كتاب المقرر Part 2، ص 117" },
        { id: "l35-q10", question: "Combine using so...that or such...that: «The program is popular. It is run in every school in the governorate.»", options: ["The program is so popular that it is run in every school in the governorate.", "The program is such popular that it is run in every school.", "The program is too popular that it is run everywhere.", "The program is so popularity that it runs everywhere."], answer: 0, explanation: "so + صفة + that: so popular that it is run in every school.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 117" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 114–115): هل يجب أن تحل مبادرات صغيرة غير رسمية مثل مقعد الأصدقاء محل الاستشارة المنظمة، أم أن تكملها؟ وهل فكرة بسيطة مثل مقعد الأصدقاء يمكن أن تقلل الإقصاء الاجتماعي بشكل كبير؟ برّر إجابتك بدليل من النص.",
      extraTask: "حضّر عرضًا تقديميًا من 2–3 دقائق تقدّم فيه منشورًا لوسائل التواصل الاجتماعي عن الرفاهية أو الاندماج جذب كثيرًا من الانتباه: اشرح سمتين أو ثلاثًا تجعل المنشور موثوقًا أو غير موثوق (لغة عاطفية، إشارات إلحاح، أدلة انتقائية، لغة مطلقة)، واشرح لماذا من المهم التحقق من المعلومات قبل مشاركتها (كتاب المقرر Part 2، ص 118).",
      checkIn: {
        question: "ماذا تقول اللافتة فوق مقعد الأصدقاء؟",
        options: ["«إذا كنت تجلس هنا، سيأتي شخص ويلعب معك»", "«ممنوع الجلوس هنا»", "«هذا المقعد للمعلمين فقط»"],
        answer: 0,
        extra: "شرح زيادة: المقعد يزيل أصعب خطوة — طلب المساعدة — فالطفل يجلس فقط.",
      },
      vocabulary: [
        { word: "invisible", meaning: "not seen or acknowledged by others, even when physically present" },
        { word: "courage", meaning: "the ability to do something that feels difficult or frightening" },
        { word: "exclusion", meaning: "the state of being left out or not included" },
        { word: "overlook", meaning: "to fail to notice or consider something or someone" },
        { word: "structured", meaning: "organized carefully with a clear system or plan" },
        { word: "low-pressure", meaning: "not causing stress, worry, or a feeling of being forced" },
        { word: "initiative", meaning: "a new plan or action intended to solve a problem" },
      ],
      grammar: [
        { title: "so...that / such...that — درجة ونتيجة", explanation: "نستخدم so...that وsuch...that لإظهار نتيجة صفة أو كمية أو شعور قوي. so + صفة/ظرف + that؛ وso + many/much + اسم + that؛ وsuch + a/an + صفة + اسم مفرد + that؛ وsuch + صفة + اسم جمع/غير معدود + that.", examples: ["The basic idea was so simple that everyone understood it immediately.", "So many students joined the initiative that a second bench was added.", "It was such a small idea that few people expected it to work.", "They were such caring volunteers that the whole school noticed."], source: "كتاب المقرر Part 2، ص 117" },
      ],
    },
    {
      id: "lesson-36",
      unitId: "unit-9",
      titleEn: "Community That Cares",
      titleAr: "مجتمع يهتم",
      videoMinutes: "5–10 دقائق",
      keywords: ["civic engagement", "grassroots initiative", "mutual aid", "mobilize", "dramatically", "urgent", "respond"],
      reading:
        "سلسلة منشورات @CommunityCaresEG: متطوعون في المنيا قضوا عطلة نهاية الأسبوع يوزعون الطعام والبطانيات على عائلات تضررت من أمطار غزيرة الأسبوع الماضي، ووصلوا إلى أكثر من 40 أسرة حتى الآن. ما بدأ بثلاثة أصدقاء يجمعون تبرعات من الجيران نما إلى شبكة من 200 متطوع في أربع محافظات، دون أي تمويل حكومي؛ كل شيء نُظم عبر نقاط تبرع محلية والكلام الشفهي. الآن ينشئون صندوق دعم محلي دائم ليصل العون للعائلات أسرع في المرة القادمة، قبل الأزمة لا بعدها فقط.",
      readingTitle: "CommunityCaresEG thread — Minya relief",
      summary:
        "الفكرة الرئيسية: وسائل التواصل الاجتماعي غيّرت سرعة تنظيم المجتمعات للدعم — مبادرات شعبية صغيرة من أشخاص عاديين يمكن أن تستجيب أحيانًا أسرع من قنوات العون الرسمية، لكنها لا تحل محل العون الرسمي.",
      explanationImages: [
        { title: "civic engagement — المشاركة المدنية", body: "أفعال يتخذها الأفراد للمشاركة في مجتمعهم وتحسينه." },
        { title: "grassroots initiative — مبادرة شعبية", body: "حركة أو جهد ينظمه أشخاص عاديون لا مؤسسات رسمية." },
        { title: "mutual aid — العون المتبادل", body: "نظام يدعم فيه أعضاء المجتمع بعضهم بعضًا مباشرة دون وسيط." },
        { title: "mobilize — يعبّئ / يحشد", body: "ينظم الناس بسرعة لاتخاذ إجراء لغرض مشترك." },
        { title: "urgent — عاجل", body: "يحتاج إلى انتباه أو إجراء فوري." },
      ],
      practice: [
        { id: "l36-q1", question: "According to the CommunityCaresEG thread, how many households in Minya had been reached so far?", options: ["Over 40 households", "4 households", "400 households", "14 households"], answer: 0, explanation: "وصل المتطوعون إلى أكثر من 40 أسرة حتى الآن.", skill: "Reading", source: "كتاب المقرر Part 2، ص 119" },
        { id: "l36-q2", question: "How did the CommunityCaresEG network grow?", options: ["From three friends collecting donations from neighbors into a network of 200 volunteers across four governorates", "It was created by the government", "It started as a company", "It never grew beyond three people"], answer: 0, explanation: "ما بدأ بثلاثة أصدقاء يجمعون تبرعات نما إلى شبكة من 200 متطوع في أربع محافظات.", skill: "Reading", source: "كتاب المقرر Part 2، ص 120" },
        { id: "l36-q3", question: "What is the network setting up now, and why?", options: ["A permanent local support fund so help can reach families faster next time, before a crisis, not only after one", "A new shopping mall", "A government office", "A private school"], answer: 0, explanation: "ينشئون صندوق دعم محلي دائم ليصل العون أسرع قبل الأزمة لا بعدها فقط.", skill: "Reading", source: "كتاب المقرر Part 2، ص 120" },
        { id: "l36-q4", question: "«According to the audio, social media has completely replaced official government aid.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "المتحدث يقول إن وسائل التواصل لم تحل محل العون الرسمي.", skill: "Reading", source: "كتاب المقرر Part 2، ص 121–122" },
        { id: "l36-q5", question: "«The audio states that grassroots networks receive government funding.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الشبكة في الخيط لم يكن فيها أي تمويل حكومي، والصوت يؤكد أن العون غير الرسمي لا يحل محل الرسمي.", skill: "Reading", source: "كتاب المقرر Part 2، ص 122" },
        { id: "l36-q6", question: "What does «civic engagement» mean?", options: ["actions individuals take to participate in and improve their community", "a movement organized by official institutions", "a system where members support each other without a middleman", "to organize people quickly to take action"], answer: 0, explanation: "المشاركة المدنية: أفعال يتخذها الأفراد للمشاركة في مجتمعهم وتحسينه.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 120" },
        { id: "l36-q7", question: "What does «mutual aid» mean?", options: ["a system where community members support each other directly, without a middleman", "a movement organized by official institutions", "actions to participate in a community", "to organize people quickly for a shared purpose"], answer: 0, explanation: "العون المتبادل: نظام يدعم فيه أعضاء المجتمع بعضهم بعضًا مباشرة دون وسيط.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 120" },
        { id: "l36-q8", question: "What does «mobilize» mean?", options: ["to organize people quickly to take action for a shared purpose", "to fix a mistake or make something accurate again", "in a way that involves a big, noticeable change", "needing immediate attention or action"], answer: 0, explanation: "mobilize = ينظم الناس بسرعة لاتخاذ إجراء لغرض مشترك.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 120" },
        { id: "l36-q9", question: "What does «urgent» mean?", options: ["needing immediate attention or action", "to react or reply to a situation, often with help", "having strong social links with others", "in a way that involves a big, noticeable change"], answer: 0, explanation: "urgent = يحتاج إلى انتباه أو إجراء فوري.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 122" },
        { id: "l36-q10", question: "A discursive essay (as taught in this lesson) should…", options: ["explore an issue from multiple angles before reaching a balanced, well-supported conclusion", "present one opinion without evidence", "use only informal expressions and jokes", "begin with a greeting and end with a signature"], answer: 0, explanation: "المقال النقاشي يستكشف القضية من زوايا متعددة قبل خاتمة متوازنة مدعومة.", skill: "Writing", source: "كتاب المقرر Part 2، ص 123" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 119–121): كيف يُظهر الخيط أن المبادرات المجتمعية يمكن أن تستجيب أحيانًا أسرع من قنوات العون الرسمية؟ وإلى أي مدى حوّلت وسائل التواصل الاجتماعي سرعة استجابة المجتمعات للأزمات؟ وهل الشبكات الشعبية أداة مفيدة لكنها لا تستطيع أن تحل محل العون الرسمي؟ برّر إجابتك بدليل.",
      extraTask: "اكتب مقالًا نقاشيًا من 150–180 كلمة كمساهم في مدونة الرفاهية بمدرستك عن كيف يمكن للمدارس والمجتمعات أن تخلق إحساسًا أقوى بالانتماء للجميع: مقدمة واضحة، وفقرتا جسد لوجهتي نظر، وخاتمة متوازنة (كتاب المقرر Part 2، ص 123).",
      checkIn: {
        question: "كم متطوعًا في شبكة CommunityCaresEG الآن؟",
        options: ["200 متطوع في أربع محافظات", "3 متطوعين فقط", "2000 متطوع"],
        answer: 0,
        extra: "شرح زيادة: بدأت بثلاثة أصدقاء يجمعون تبرعات من الجيران، دون أي تمويل حكومي.",
      },
      vocabulary: [
        { word: "civic engagement", meaning: "actions individuals take to participate in and improve their community" },
        { word: "grassroots initiative", meaning: "a movement or effort organized by ordinary people, not official institutions" },
        { word: "mutual aid", meaning: "a system where community members support each other directly, without a middleman" },
        { word: "mobilize", meaning: "to organize people quickly to take action for a shared purpose" },
        { word: "dramatically", meaning: "in a way that involves a big, noticeable change" },
        { word: "urgent", meaning: "needing immediate attention or action" },
        { word: "respond", meaning: "to react or reply to a situation, often with help or action" },
        { word: "connected", meaning: "having strong social links and relationships with others" },
        { word: "correct (verb)", meaning: "to fix a mistake or make something accurate again" },
      ],
    },
  ],
};

// ================= الوحدة العاشرة — Behind the Buy =================
export const UNIT_10: Unit = {
  id: "unit-10",
  titleEn: "Behind the Buy",
  titleAr: "ما وراء الشراء",
  concept: "Concept 10: Invisible Consumption",
  lessons: [
    {
      id: "lesson-37",
      unitId: "unit-10",
      titleEn: "Hidden Cost of a Click",
      titleAr: "التكلفة الخفية للنقرة",
      videoMinutes: "5–10 دقائق",
      keywords: ["fulfillment center", "emissions", "landfill", "consolidated", "inherently", "informed", "convenience"],
      reading:
        "نص «The Hidden Cost of a Click»: عندما يصل طرد إلى بابك بعد يومين من النقر على «اشترِ الآن» يبدو الأمر كالسحر، لكن خلف هذه الراحة سلسلة طويلة غير مرئية من الموارد والعمالة والانبعاثات لا يعكسها السعر على الشاشة. عامل مستودع يحدد موقع السلعة ماشيًا كيلومترات كثيرة في وردية واحدة، ثم تُحزم في صندوق أكبر بكثير من المنتج، وتُحمَّل على شاحنة قد توصل حفنة سلع فقط إلى شارع واحد مكررة الطريق نفسه نصف الفارغ في اليوم التالي. مضروبًا في ملايين التوصيلات اليومية، تصبح تكلفة الكربون للتوصيل «المجاني» في اليوم التالي كبيرة. والمرتجعات أسوأ: تشير تقديرات الصناعة إلى أن نسبة كبيرة من الملابس المرتجعة — تُلبس أحيانًا مرة واحدة فقط من أجل صورة — لا تُباع أبدًا؛ فمن الأرخص للشركة تدمير السلعة أو إرسالها إلى مكب نفايات من فحصها وإعادة تغليفها وتخزينها. هذا لا يعني أن التسوق عبر الإنترنت خاطئ في جوهره؛ فهو مفيد فعلًا لكثيرين، خاصة محدودي الحركة أو في المناطق النائية. المشكلة هي الخفاء نفسه: عندما تُخفى التكلفة الحقيقية عن الشخص، لا يستطيع اتخاذ قرار مستنير مهما حسنت نواياه. يقول باحثو المستهلك إن تغييرات بسيطة — خيارات توصيل أبطأ وطلبات موحدة وسياسات إرجاع أوضح — يمكن أن تحدث فرقًا قابلًا للقياس، شريطة أن يُعرض على العملاء التكلفة الحقيقية لا السعر فقط.",
      readingTitle: "The Hidden Cost of a Click",
      summary:
        "الفكرة الرئيسية: أرخص خيار نادرًا ما يكون الأرخص فعلًا — خلف كل طلب عبر الإنترنت قرارات عن العمالة والتغليف والنقل والنفايات تؤثر في الناس والبيئة، والمشكلة أن التكلفة الحقيقية مخفية عن المشتري.",
      explanationImages: [
        { title: "fulfillment center — مركز تنفيذ الطلبات", body: "مستودع كبير تُحضَّر فيه الطلبات عبر الإنترنت للتوصيل." },
        { title: "emissions — انبعاثات", body: "إطلاق غازات أو مواد في الهواء، وغالبًا ما يرتبط بالتلوث." },
        { title: "landfill — مكب نفايات", body: "موقع تُدفن فيه النفايات أو تُلقى — وجهة نهائية لكثير من المرتجعات." },
        { title: "consolidated — موحَّد", body: "مُجمَّع أو مُدمج في وحدة واحدة أكثر كفاءة — طلبات موحدة تعني تغليفًا أقل." },
        { title: "informed — مستنير", body: "لديه معرفة دقيقة كافية لاتخاذ قرار معقول — القرار المستنير يحتاج رؤية التكلفة الحقيقية." },
      ],
      practice: [
        { id: "l37-q1", question: "According to the text, why does the writer say the carbon cost of «free» next-day shipping becomes considerable?", options: ["Millions of daily deliveries multiply half-empty van routes and oversized packaging", "Because vans never move", "Because customers pay extra for carbon", "Because warehouses use no energy"], answer: 0, explanation: "ملايين التوصيلات اليومية تضاعف تكلفة الشاحنات نصف الفارغة والتغليف المبالغ فيه.", skill: "Reading", source: "كتاب المقرر Part 2، ص 129–131" },
        { id: "l37-q2", question: "What does the writer mean by «it is simply cheaper for a company to destroy... than to inspect, repackage, and restock it»?", options: ["A significant proportion of returned clothing is never resold; destroying it costs less than processing it", "Companies enjoy destroying clothes", "Customers prefer destroyed clothes", "Restocking is free"], answer: 0, explanation: "من الأرخص للشركة تدمير السلعة أو إرسالها لمكب نفايات من فحصها وإعادة تغليفها.", skill: "Reading", source: "كتاب المقرر Part 2، ص 130–131" },
        { id: "l37-q3", question: "Why does the writer argue that the problem is invisibility itself?", options: ["When the true cost is hidden, a person cannot make an informed choice, however good their intentions", "Because online shopping is always wrong", "Because customers never read prices", "Because delivery is too slow"], answer: 0, explanation: "عندما تُخفى التكلفة الحقيقية لا يستطيع الشخص اتخاذ قرار مستنير.", skill: "Reading", source: "كتاب المقرر Part 2، ص 130" },
        { id: "l37-q4", question: "«A warehouse worker may walk many kilometers during a single shift.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "عامل المستودع يمشي كيلومترات كثيرة في وردية واحدة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 132" },
        { id: "l37-q5", question: "«Delivery vans are always fully loaded with items for a single street.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "الشاحنة قد توصل حفنة سلع فقط إلى شارع واحد وتكرر الطريق نفسه نصف الفارغ.", skill: "Reading", source: "كتاب المقرر Part 2، ص 132" },
        { id: "l37-q6", question: "«A significant proportion of returned clothing is never resold.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "نسبة كبيرة من الملابس المرتجعة لا تُباع أبدًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 132" },
        { id: "l37-q7", question: "What does «fulfillment center» mean?", options: ["a large warehouse where online orders are prepared for delivery", "a site where waste is buried or dumped", "the release of gases into the air", "the quality of being easy or quick to use"], answer: 0, explanation: "مركز تنفيذ الطلبات: مستودع كبير تُحضَّر فيه الطلبات عبر الإنترنت.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 133" },
        { id: "l37-q8", question: "What does «emissions» mean?", options: ["the release of gases or substances into the air, often linked to pollution", "combined into a single, more efficient unit", "by its very nature; as a basic characteristic", "having enough accurate knowledge to decide sensibly"], answer: 0, explanation: "emissions = إطلاق غازات أو مواد في الهواء غالبًا مرتبطة بالتلوث.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 133" },
        { id: "l37-q9", question: "What does «consolidated» mean?", options: ["combined or brought together into a single, more efficient unit", "a site where waste is buried", "by its very nature", "easy, quick, or effortless to use"], answer: 0, explanation: "consolidated = مُجمَّع في وحدة واحدة أكثر كفاءة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 133" },
        { id: "l37-q10", question: "In the debate «Should ‘Free Returns’ Really Be Free?», what should the two partners agree on together?", options: ["ONE fair return policy that could work for both sides", "Banning all online shopping", "Unlimited free returns with no limits", "Ignoring environmental costs"], answer: 0, explanation: "المناقشة تنتهي بالاتفاق على سياسة إرجاع عادلة واحدة تناسب الطرفين.", skill: "JRE", source: "كتاب المقرر Part 2، ص 134" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 129–130): هل تعتقد أن التوصيل «المجاني» في اليوم التالي مجاني فعلًا؟ وإلى أي مدى يجب أن تُلزم الشركات بإخبار العملاء بالتكلفة الحقيقية لخيار التوصيل قبل اختيارهم؟ برّر إجابتك بدليل من النص.",
      extraTask: "اكتب فقرة مشكلة-حل (150–180 كلمة) لنشرة مدرستك عن تكلفة خفية واحدة للتسوق عبر الإنترنت أو ثقافة التوصيل: حدّد مشكلة محددة واحدة بوضوح، واقترح حلًا واحدًا واقعيًا محددًا، وبرّر لماذا ينجح الحل (كتاب المقرر Part 2، ص 135).",
      checkIn: {
        question: "ماذا يحدث لكثير من الملابس المرتجعة؟",
        options: ["لا تُباع أبدًا — من الأرخص تدميرها أو إرسالها لمكب نفايات", "تُباع دائمًا بسعر أعلى", "تُعاد للمصنع مجانًا"],
        answer: 0,
        extra: "شرح زيادة: نسبة كبيرة من المرتجعات لا تُباع أبدًا لأن الفحص وإعادة التغليف أغلى من التدمير.",
      },
      vocabulary: [
        { word: "convenience", meaning: "the quality of being easy, quick, or effortless to use" },
        { word: "fulfillment center", meaning: "a large warehouse where online orders are prepared for delivery" },
        { word: "emissions", meaning: "the release of gases or substances into the air, often linked to pollution" },
        { word: "landfill", meaning: "a site where waste is buried or dumped" },
        { word: "inherently", meaning: "by its very nature; as a basic or essential characteristic" },
        { word: "consolidated", meaning: "combined or brought together into a single, more efficient unit" },
        { word: "informed", meaning: "having enough accurate knowledge to make a sensible decision" },
      ],
    },
    {
      id: "lesson-38",
      unitId: "unit-10",
      titleEn: "Chasing Validation",
      titleAr: "مطاردة التقدير",
      videoMinutes: "5–10 دقائق",
      keywords: ["validation-driven buying", "dopamine", "anticipated", "anxiety", "disguised", "implicit", "persuasive"],
      reading:
        "درس استماع عن الشراء بدافع التقدير (validation-driven buying): بعض المشتريات ترضي حاجة، وغيرها يرضي جمهورًا — إنفاق يتشكل أقل بالفائدة وأكثر برد الفعل المتوقع من الناس الذين يشاهدون عبر الإنترنت. الإعجابات والتعليقات تطلق كمية صغيرة من الدوبامين، ويقال إن المشترى «أدى وظيفته» بمجرد أن يتجاوز المنشور عددًا معينًا من الإعجابات. يصل تسويق المؤثرين «متنكرًا في صورة صداقة لا بيع»، وبعض المشتريات لا تُذكر أبدًا بمجرد استبدال منشورها. الاستمتاع بالأشياء الجميلة ومشاركتها ليس مشكلة دائمًا، لكن ملاحظة متى يصبح الشراء متعلقًا بالجمهور لا بالسلعة هي مفتاح تجنب الشراء بدافع التقدير.",
      readingTitle: "Chasing Validation (listening)",
      summary:
        "الفكرة الرئيسية: الشراء بدافع التقدير إنفاق يتشكل برد فعل الجمهور المتوقع لا بفائدة السلعة — الإعجابات تطلق الدوبامين، وتسويق المؤثرين يصل متنكرًا في صداقة، وإدراك ذلك هو مفتاح تجنبه.",
      explanationImages: [
        { title: "validation-driven buying — الشراء بدافع التقدير", body: "إنفاق يتشكل أقل بالفائدة وأكثر برد الفعل المتوقع من الجمهور عبر الإنترنت." },
        { title: "dopamine — الدوبامين", body: "مادة كيميائية في الدماغ مرتبطة بالمتعة والمكافأة — الإعجابات تطلق كمية صغيرة منها." },
        { title: "anticipated — متوقَّع", body: "متوقَّع قبل حدوثه — رد فعل الجمهور المتوقع يشكّل الشراء." },
        { title: "disguised — متنكر", body: "مخفي أو جُعل يبدو كشيء آخر — تسويق المؤثرين متنكر في صداقة." },
        { title: "anxiety — قلق", body: "شعور بالقلق أو التوتر أو عدم الارتياح — قلق مرتبط بالنشر يزداد بين الشباب." },
      ],
      practice: [
        { id: "l38-q1", question: "According to the audio, what is «validation-driven buying»?", options: ["Spending shaped less by usefulness than by the anticipated reaction of people watching online", "Buying only what you need", "Buying with cash instead of a card", "Buying secondhand clothes"], answer: 0, explanation: "الشراء بدافع التقدير: إنفاق يتشكل برد الفعل المتوقع من المشاهدين عبر الإنترنت.", skill: "Reading", source: "كتاب المقرر Part 2، ص 136–137" },
        { id: "l38-q2", question: "What does the speaker mean by «saying a purchase has done its job once a post crosses a certain number of likes»?", options: ["The purchase’s purpose was the likes and attention, not using the item itself", "The item broke after the post", "The post was deleted", "The seller refunded the money"], answer: 0, explanation: "بمجرد تجاوز المنشور عددًا معينًا من الإعجابات يكون الشراء قد «أدى وظيفته» — الهدف كان التقدير.", skill: "Reading", source: "كتاب المقرر Part 2، ص 136" },
        { id: "l38-q3", question: "Why does the speaker argue that influencer marketing arrives «disguised as friendship rather than as a sale»?", options: ["Because it feels like a personal recommendation from a friend, not a traditional advert", "Because influencers never sell anything", "Because it is always clearly labeled as an advert", "Because friends never recommend products"], answer: 0, explanation: "تسويق المؤثرين يصل متنكرًا في صداقة لا كإعلان تقليدي.", skill: "Reading", source: "كتاب المقرر Part 2، ص 137" },
        { id: "l38-q4", question: "«Likes and comments release a small amount of dopamine, according to the text.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "الإعجابات والتعليقات تطلق كمية صغيرة من الدوبامين.", skill: "Reading", source: "كتاب المقرر Part 2، ص 137" },
        { id: "l38-q5", question: "«Influencer marketing is described as feeling exactly like a traditional advert.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "يُوصف بأنه يصل متنكرًا في صداقة لا كإعلان تقليدي.", skill: "Reading", source: "كتاب المقرر Part 2، ص 137" },
        { id: "l38-q6", question: "What does «dopamine» mean?", options: ["a chemical in the brain linked to pleasure and reward", "expected before it happens", "a feeling of worry or nervousness", "hidden or made to look like something else"], answer: 0, explanation: "الدوبامين: مادة كيميائية في الدماغ مرتبطة بالمتعة والمكافأة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 138" },
        { id: "l38-q7", question: "What does «anticipated» mean?", options: ["expected before it happens", "a chemical in the brain linked to pleasure", "able to convince someone to believe or do something", "suggested without being directly stated"], answer: 0, explanation: "anticipated = متوقَّع قبل حدوثه.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 138" },
        { id: "l38-q8", question: "Choose the correct form (stative verb): «She ............ that likes measure success.»", options: ["believes", "is believing", "believe", "is believe"], answer: 0, explanation: "believe فعل حالة لا يُستخدم في المستمر: She believes.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 139" },
        { id: "l38-q9", question: "Choose the correct form: «They ............ to buy the new phone.»", options: ["want", "are wanting", "wants", "is wanting"], answer: 0, explanation: "want فعل حالة: They want (لا are wanting).", skill: "Grammar", source: "كتاب المقرر Part 2، ص 139" },
        { id: "l38-q10", question: "Find the mistake: «She is loving her new bag, but she is not knowing why she bought it.»", options: ["is loving → loves; is not knowing → does not know", "her → his", "new → old", "bought → buy"], answer: 0, explanation: "love وknow فعلا حالة لا يُستخدمان في المستمر: She loves... she does not know...", skill: "Grammar", source: "كتاب المقرر Part 2، ص 139" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 136–137): هل يهم سبب شراء شخص شيئًا ما ما دام يستطيع تحمل تكلفته؟ وهل ملاحظة متى يصبح الشراء متعلقًا بالجمهور لا بالسلعة هي مفتاح تجنب الشراء بدافع التقدير؟ وكيف يُظهر المتحدث أن تسويق المؤثرين قد يكون أكثر إقناعًا من الإعلان التقليدي؟ برّر إجابتك بدليل من الصوت.",
      extraTask: "في ثنائيات، مثّلا حوارًا قصيرًا «The Convincing Post»: أحدهما مؤثر يحاول إقناع صديق بشراء منتج رائج، والآخر صديق متشكك يسأل عن الدافع الحقيقي وراء التوصية، مستخدمًا فعل حالة واحدًا على الأقل للتعبير عن رأي، ثم تبادلا الأدوار بمنتج مختلف (كتاب المقرر Part 2، ص 139).",
      checkIn: {
        question: "ما المقصود بـ validation-driven buying؟",
        options: ["إنفاق يتشكل برد الفعل المتوقع من الجمهور عبر الإنترنت", "شراء ما تحتاجه فقط", "شراء الأشياء المستعملة"],
        answer: 0,
        extra: "شرح زيادة: بعض المشتريات ترضي حاجة، وغيرها يرضي جمهورًا — الدوبامين من الإعجابات يدفع للمزيد.",
      },
      vocabulary: [
        { word: "anticipated", meaning: "expected before it happens" },
        { word: "anxiety", meaning: "a feeling of worry, nervousness, or unease" },
        { word: "disguised", meaning: "hidden or made to look like something else" },
        { word: "dopamine", meaning: "a chemical in the brain linked to pleasure and reward" },
        { word: "implicit", meaning: "suggested or understood without being directly stated" },
        { word: "persuasive", meaning: "able to convince someone to believe or do something" },
      ],
      grammar: [
        { title: "Stative Verbs vs. Action Verbs — أفعال الحالة وأفعال الحركة", explanation: "أفعال الحالة تصف حالات أو مشاعر أو حواس أو آراء، ولا تُستخدم عادة في صيغ المستمر. أفعال الحركة تصف أفعالًا جسدية أو عقلية ويمكن استخدامها في المستمر. أفعال المشاعر والحواس (love, hate, like, see, hear, smell) عادة حالة. بعض الأفعال لها معنى حالة ومعنى حركة معًا: think (رأي) مقابل am thinking about (عملية تفكير)؛ وخطأ شائع: I am wanting new shoes — والصواب: I want new shoes.", examples: ["She believes that likes measure success. (NOT is believing)", "She is scrolling through her feed right now.", "He hates feeling pressured to buy.", "I think this is a good idea. (opinion) vs. I am thinking about buying it. (process)", "I want new shoes. (NOT I am wanting new shoes.)"], source: "كتاب المقرر Part 2، ص 138–139" },
      ],
    },
    {
      id: "lesson-39",
      unitId: "unit-10",
      titleEn: "True Price of Fast Fashion",
      titleAr: "الثمن الحقيقي للموضة السريعة",
      videoMinutes: "5–10 دقائق",
      keywords: ["greenwashing", "textile", "secondhand", "disposable", "sustainable", "compressed", "incinerated"],
      reading:
        "نص «The True Price of Fast Fashion»: قميص على رف التخفيضات بسعر فنجان قهوة يبدو صفقة حتى تُعرض سلسلة الإنتاج الكاملة خلفه. زراعة القطن لقميص واحد قد تتطلب أكثر من ألفين وخمسمئة لتر من الماء — الكمية التي يشربها شخص واحد لنحو عامين ونصف — وتُسحب غالبًا من مناطق لا تستطيع تحمل فقدانها، محوَّلة من مجتمعات زراعية محلية نحو إنتاج نسيجي واسع للتصدير. تكاليف العمالة مضغوطة أيضًا: في كثير من مصانع الملابس يُدفع للعمال جزء صغير من أجر معيشي مقابل ورديات قد تمتد أبعد بكثير من ثماني ساعات، خاصة في فترات الطلب المرتفع. كشفت التحقيقات مرارًا عن مبانٍ بلا إجراءات سلامة كافية، وهو خطر يصبح مرئيًا بشكل مأساوي فقط عند حدوث خطأ ما، ثم يختفي مجددًا لحظة انتقال العناوين. العمر القصير للملابس يفاقم الضرر: الموضة السريعة مصممة لتُلبس مرات قليلة فقط قبل أن يحل اتجاه جديد محلها؛ وتشير بيانات الصناعة إلى أن القطعة المتوسطة تُتخلص منها بعد سبع إلى عشر مرات ارتداء فقط. ولأن معظم الملابس الحديثة تمزج أليافًا صناعية مع طبيعية فلا يمكن إعادة تدويرها بسهولة، وينتهي حجم هائل منها محروقًا أو مشحونًا إلى مكبات نفايات في بلدان بعيدة عن مكان شرائها. بعض العلامات تعلن الآن مجموعات «مستدامة» أو «واعية»، رغم أن النقاد يشيرون إلى أن هذه الخطوط تمثل غالبًا جزءًا صغيرًا من الإنتاج الكلي، مما يسمح للشركة بأن تبدو مسؤولة بينما نموذج عملها الأساسي لم يتغير — ممارسة تُعرف بالغسل الأخضر (greenwashing). لا يعني هذا أن المستهلك يتحمل وحده مسؤولية ممارسات صناعة كاملة، لكن الاختيار المستنير فعلًا — شراء أقل أو شراء مستعمل أو الاحتفاظ بالملابس فترة أطول — يتطلب رؤية تكاليف لم تُصمم بطاقة السعر لإظهارها.",
      readingTitle: "The True Price of Fast Fashion",
      summary:
        "الفكرة الرئيسية: سعر القميص الرخيص يخفي ثمنًا حقيقيًا — آلاف اللترات من الماء وأجور مضغوطة وظروف غير آمنة وعمر قصير ونفايات لا تُعاد تدويرها — والغسل الأخضر يجعل العلامة تبدو مسؤولة دون تغيير نموذج عملها.",
      explanationImages: [
        { title: "greenwashing — الغسل الأخضر", body: "ممارسة جعل منتج أو شركة تبدو أكثر صداقة للبيئة مما هي عليه فعلًا." },
        { title: "textile — نسيج", body: "نوع من القماش أو النسيج المنسوج." },
        { title: "secondhand — مستعمل", body: "مملوك أو مستخدم سابقًا من شخص آخر — شراء المستعمل خيار مستنير." },
        { title: "sustainable — مستدام", body: "قادر على الاستمرار عبر الزمن دون التسبب في ضرر دائم للبيئة." },
        { title: "disposable — يُتخلص منه", body: "مصمم ليُرمى بعد الاستخدام — الموضة السريعة مصممة لتُلبس مرات قليلة." },
      ],
      practice: [
        { id: "l39-q1", question: "According to the text, how much water can be needed to grow the cotton for a single T-shirt?", options: ["More than two and a half thousand liters", "About 250 liters", "Less than 100 liters", "Exactly 500 liters"], answer: 0, explanation: "زراعة القطن لقميص واحد قد تتطلب أكثر من 2500 لتر من الماء.", skill: "Reading", source: "كتاب المقرر Part 2، ص 140–141" },
        { id: "l39-q2", question: "What is «greenwashing» according to the text?", options: ["The practice of making a product or company appear more environmentally friendly than it really is", "Washing clothes with green soap", "Recycling all clothing", "Growing cotton without water"], answer: 0, explanation: "الغسل الأخضر: جعل منتج أو شركة تبدو أكثر صداقة للبيئة مما هي عليه فعلًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 141–142" },
        { id: "l39-q3", question: "«Growing cotton for one T-shirt can require more than twenty-five hundred liters of water.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "النص يذكر أكثر من ألفين وخمسمئة لتر لقميص واحد.", skill: "Reading", source: "كتاب المقرر Part 2، ص 142" },
        { id: "l39-q4", question: "«The average fast fashion item is discarded after seven to ten wears.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 0, explanation: "القطعة المتوسطة تُتخلص منها بعد سبع إلى عشر مرات ارتداء فقط.", skill: "Reading", source: "كتاب المقرر Part 2، ص 142" },
        { id: "l39-q5", question: "«Most modern clothing can be easily recycled because it is made only from natural fibers.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "معظم الملابس الحديثة تمزج أليافًا صناعية مع طبيعية فلا يمكن إعادة تدويرها بسهولة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 142" },
        { id: "l39-q6", question: "What does «compressed» mean?", options: ["reduced or squeezed into a smaller amount, time, or space", "burned deliberately, often as a way of destroying waste", "previously owned or used by someone else", "designed to be thrown away after use"], answer: 0, explanation: "compressed = مضغوط أو مقلَّص — تكاليف العمالة مضغوطة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 142" },
        { id: "l39-q7", question: "What does «incinerated» mean?", options: ["burned deliberately, often as a way of destroying waste", "reduced into a smaller amount", "previously owned by someone else", "a type of cloth or woven fabric"], answer: 0, explanation: "incinerated = محروق عمدًا غالبًا كطريقة للتخلص من النفايات.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 141–142" },
        { id: "l39-q8", question: "Fill in the gap with the correct quantifier: «Only ............ of donated clothing is ever resold in the country it was donated in.»", options: ["a fraction", "too many", "a large amount", "plenty"], answer: 0, explanation: "Only a fraction of donated clothing is ever resold.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 143" },
        { id: "l39-q9", question: "Find the mistake: «There is too much water used to grow cotton, but too much people don’t think about it.»", options: ["too much people → too many people", "water → waters", "grow → grows", "think → thinks"], answer: 0, explanation: "too much للغير معدود (water)، وtoo many للمعدود (people).", skill: "Grammar", source: "كتاب المقرر Part 2، ص 143" },
        { id: "l39-q10", question: "In the post by @TrendVibe («OUR NEW COLLECTION IS 100% SUSTAINABLE!»), what shows a contradiction?", options: ["«Sustainable» alongside a new drop every week", "The hashtag #EcoFashion", "The number of followers", "The shop link"], answer: 0, explanation: "تناقض: ادعاء الاستدامة مع إسقاط جديد كل أسبوع.", skill: "Reading", source: "كتاب المقرر Part 2، ص 144–145" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 140–141): إلى أي مدى يجب تحميل المستهلكين مسؤولية الآثار البيئية والاجتماعية للموضة السريعة؟ وهل تقع المسؤولية على الشركات وحدها، أم يتحمل المتسوقون جزءًا منها عبر الشراء الأقل واختيار المستعمل؟ برّر إجابتك بدليل من النص.",
      extraTask: "تصرّف كمدقق حقائق شاب لصفحة النادي الإعلامي بمدرستك وساعد الطلاب على كشف الغسل الأخضر وادعاءات الاستدامة غير الموثوقة: قيّم مثالًا واحدًا لمنشور فيروسي عن منتجات «مستدامة» أو «صديقة للبيئة» باستخدام جدول الموثوقية (ص 145)، مع تنازل بأن بعض العلامات تحقق تحسينات حقيقية، ثم اختم بكيفية التحقق من ادعاء استدامة قبل تصديقه (كتاب المقرر Part 2، ص 145).",
      checkIn: {
        question: "كم لترًا من الماء قد تتطلب زراعة القطن لقميص واحد؟",
        options: ["أكثر من 2500 لتر", "250 لترًا", "25 لترًا"],
        answer: 0,
        extra: "شرح زيادة: الكمية التي يشربها شخص واحد لنحو عامين ونصف — ثمن خفي لا يظهر على بطاقة السعر.",
      },
      vocabulary: [
        { word: "greenwashing", meaning: "the practice of making a product or company appear more environmentally friendly than it really is" },
        { word: "textile", meaning: "a type of cloth or woven fabric" },
        { word: "incinerated", meaning: "burned deliberately, often as a way of destroying waste" },
        { word: "secondhand", meaning: "previously owned or used by someone else" },
        { word: "disposable", meaning: "designed to be thrown away after use" },
        { word: "sustainable", meaning: "able to continue over time without causing lasting damage to the environment" },
        { word: "compressed", meaning: "reduced or squeezed into a smaller amount, time, or space" },
      ],
      grammar: [
        { title: "Quantifiers — محددات الكمية", explanation: "نستخدم محددات الكمية لوصف الكميات عندما لا نحتاج إلى رقم دقيق أو لا نملكه، لكنها لا تعطي أرقامًا دقيقة. too much لغير المعدود وtoo many للمعدود للكمية المفرطة؛ وa large amount of / a great deal of لكمية كبيرة مع غير المعدود؛ وfew / a few وlittle / a little لكمية صغيرة؛ وplenty of / enough للكفاية؛ وthe majority of / a fraction of للنسبة.", examples: ["Too many clothes are thrown away every year.", "A large amount of water is used to grow cotton.", "Few garments are ever recycled properly.", "There is more than enough fabric waste to fill landfill sites for decades.", "Only a fraction of donated clothing is resold."], source: "كتاب المقرر Part 2، ص 143" },
      ],
    },
    {
      id: "lesson-40",
      unitId: "unit-10",
      titleEn: "Rethinking What We Buy: A Community Response",
      titleAr: "إعادة التفكير فيما نشتريه: استجابة مجتمعية",
      videoMinutes: "5–10 دقائق",
      keywords: ["circular economy", "repair café", "mindful consumption", "minimalism", "swap event", "informal", "suspicious"],
      reading:
        "سلسلة منشورات @FixItTogetherEG: مقهى الإصلاح في المعادي أصلح 34 سلعة مكسورة في يوم سبت واحد، من محمصات إلى حقائب ظهر كانت ستذهب مباشرة إلى مكب نفايات، وجميع الإصلاحات مجانية من متطوعين. ما بدأ بجارتين تصلحان مصباحًا مكسورًا في مرآب نما إلى حدث شهري بأكثر من 60 متطوعًا في ثلاثة أحياء؛ لا يوجد ضمان لإصلاح أي سلعة، لكن كل محاولة مجانية، ويتعلم الزوار مهارات إصلاح أساسية أثناء الانتظار. الآن يتعاونون مع مدرستين محليتين لتشغيل ورش إصلاح للطلاب، حتى يكبر الجيل القادم مفترضًا أن الأشياء المكسورة تُصلح لا تُستبدل.",
      readingTitle: "FixItTogetherEG thread — Repair Café in Maadi",
      summary:
        "الفكرة الرئيسية: الاقتصاد الدائري يبدأ مجتمعيًا — إصلاح الأشياء وتبادلها ومشاركتها يقلل النفايات من الأساس، ويبني مجتمعًا لا ينقذ الأشياء من المكب فقط بل يعلّم مهارات جديدة.",
      explanationImages: [
        { title: "circular economy — الاقتصاد الدائري", body: "نظام اقتصادي يهدف إلى إعادة استخدام المنتجات وإصلاحها بدل التخلص منها." },
        { title: "repair café — مقهى إصلاح", body: "حدث مجتمعي يساعد فيه متطوعون الناس على إصلاح ممتلكاتهم المكسورة مجانًا." },
        { title: "mindful consumption — استهلاك واعٍ", body: "اتخاذ قرارات شراء بناءً على وعي بأثرها الأوسع." },
        { title: "minimalism — البساطة / التقليلية", body: "أسلوب حياة يركز على امتلاك أشياء أقل وأكثر اختيارًا بعناية." },
        { title: "swap event — حدث تبادل", body: "تجمع يتبادل فيه الناس ممتلكاتهم بدل شراء أشياء جديدة." },
      ],
      practice: [
        { id: "l40-q1", question: "According to the FixItTogetherEG thread, how many broken items did the Repair Café in Maadi fix in one Saturday?", options: ["34 broken items", "14 broken items", "340 broken items", "3 broken items"], answer: 0, explanation: "أصلح مقهى الإصلاح في المعادي 34 سلعة مكسورة في يوم سبت واحد.", skill: "Reading", source: "كتاب المقرر Part 2، ص 146" },
        { id: "l40-q2", question: "How did the Repair Café grow?", options: ["From two neighbors fixing a broken lamp in a garage into a monthly event with over 60 volunteer menders across three neighborhoods", "It was opened by a large company", "It started as a government program", "It never grew beyond one garage"], answer: 0, explanation: "بدأ بجارتين تصلحان مصباحًا مكسورًا في مرآب ونما إلى حدث شهري بأكثر من 60 متطوعًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 147" },
        { id: "l40-q3", question: "What are the repair workshops for students meant to achieve?", options: ["So the next generation grows up assuming broken things get fixed, not replaced", "To sell more new products", "To close all repair cafés", "To charge students for repairs"], answer: 0, explanation: "حتى يكبر الجيل القادم مفترضًا أن الأشياء المكسورة تُصلح لا تُستبدل.", skill: "Reading", source: "كتاب المقرر Part 2، ص 147" },
        { id: "l40-q4", question: "«The swap event happens every Sunday morning.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 2, explanation: "النص لا يحدد يوم الأحد صباحًا لحدث التبادل.", skill: "Reading", source: "كتاب المقرر Part 2، ص 149" },
        { id: "l40-q5", question: "«Critics believe swap groups alone can replace large-scale industrial change.» — True, False, or Not Given?", options: ["True", "False", "Not Given"], answer: 1, explanation: "النقاد يقولون إن مجموعات التبادل وحدها لا تستطيع أن تحل محل التغيير الصناعي واسع النطاق.", skill: "Reading", source: "كتاب المقرر Part 2، ص 148–149" },
        { id: "l40-q6", question: "What does «circular economy» mean?", options: ["an economic system aimed at reusing and repairing products rather than discarding them", "a system where members support each other without a middleman", "buying only brand-new products", "throwing away broken things immediately"], answer: 0, explanation: "الاقتصاد الدائري: نظام يهدف إلى إعادة استخدام المنتجات وإصلاحها بدل التخلص منها.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 147" },
        { id: "l40-q7", question: "What does «repair café» mean?", options: ["a community event where volunteers help people fix broken belongings for free", "a café that sells new electronics", "a shop for buying clothes", "a government office for complaints"], answer: 0, explanation: "مقهى الإصلاح: حدث مجتمعي يساعد فيه متطوعون الناس على إصلاح ممتلكاتهم مجانًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 147" },
        { id: "l40-q8", question: "What does «suspicious» mean?", options: ["feeling doubtful or distrustful, expecting something to be wrong", "not part of an official or formally organized system", "relating to large-scale factory production", "large units of weight used to measure bulk amounts"], answer: 0, explanation: "suspicious = يشعر بالشك أو عدم الثقة متوقعًا خطأ ما.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 149" },
        { id: "l40-q9", question: "What does «estimate» mean (as a verb)?", options: ["to judge the approximate value, number, or amount of something", "to fix a mistake", "to react to a situation with help", "to organize people quickly"], answer: 0, explanation: "estimate = يقدّر القيمة أو العدد أو الكمية التقريبية لشيء.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 149" },
        { id: "l40-q10", question: "What is a diary entry (as taught in this lesson)?", options: ["A personal piece of writing describing an experience, thoughts, and feelings, usually in the first person", "A formal report to a manager", "A list of statistics", "A set of instructions"], answer: 0, explanation: "مدخل اليوميات: كتابة شخصية تصف تجربة وأفكارًا ومشاعر، عادة بضمير المتكلم.", skill: "Writing", source: "كتاب المقرر Part 2، ص 150" },
      ],
      jre: "JRE — من صندوق JRE في الدرس (كتاب المقرر Part 2، ص 146–148): كيف يُظهر الخيط أن إصلاح شيء ما يمكن أن يبني مجتمعًا لا أن ينقذ شيئًا من المكب فقط؟ وهل يمكن للحركات المجتمعية غير الرسمية أن تقلل فعلًا الاستهلاك الخفي؟ برّر إجابتك بدليل من المنشورات والصوت.",
      extraTask: "اكتب مدخل يوميات (150–180 كلمة) تتخيل فيه أنك تبرعت بشيء كان عزيزًا عليك في مقايضة مجتمعية «Buy Nothing»، وبعد أيام رأيت عائلة أخرى تستخدمه وتستمتع به: ما الشيء ولماذا كان خاصًا، ولماذا قررت التبرع به، وكيف جعلك ذلك تشعر، وماذا تعلمت (كتاب المقرر Part 2، ص 151).",
      checkIn: {
        question: "كم سلعة مكسورة أصلح مقهى الإصلاح في المعادي في يوم سبت واحد؟",
        options: ["34 سلعة", "14 سلعة", "340 سلعة"],
        answer: 0,
        extra: "شرح زيادة: جميع الإصلاحات مجانية من متطوعين، والزوار يتعلمون مهارات إصلاح أساسية أثناء الانتظار.",
      },
      vocabulary: [
        { word: "circular economy", meaning: "an economic system aimed at reusing and repairing products rather than discarding them" },
        { word: "repair café", meaning: "a community event where volunteers help people fix broken belongings for free" },
        { word: "mindful consumption", meaning: "making purchasing decisions based on awareness of their wider impact" },
        { word: "minimalism", meaning: "a lifestyle focused on owning fewer, more intentionally chosen possessions" },
        { word: "swap event", meaning: "a gathering where people exchange belongings instead of buying new ones" },
        { word: "tons", meaning: "large units of weight used to measure bulk amounts of material" },
        { word: "informal", meaning: "not part of an official or formally organized system" },
        { word: "catch", meaning: "a hidden disadvantage or problem in something that seems positive" },
        { word: "industrial", meaning: "relating to large-scale factory production" },
        { word: "suspicious", meaning: "feeling doubtful or distrustful, expecting something to be wrong" },
        { word: "estimate", meaning: "to judge the approximate value, number, or amount of something" },
      ],
    },
  ],
};

// ================= اختبارات الوحدات 6–10 — 10 أسئلة لكل وحدة (من تمارين الكتاب ومراجعاته) =================
export const UNIT_TEST_6: MCQ[] = [
  { id: "t6-1", question: "Carbon dioxide and other gases trap heat in the atmosphere. This process is known as the greenhouse effect. What does the “greenhouse effect” mean in this context?", options: ["The process by which gases trap heat in the atmosphere.", "The process of growing plants inside glass buildings.", "The natural cooling of the Earth’s surface.", "The movement of water through the atmosphere."], answer: 0, explanation: "الاحتباس الحراري: الغازات تحبس الحرارة في الغلاف الجوي.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 33" },
  { id: "t6-2", question: "“The number of trees disappearing from the area has risen at an alarming rate.” Which situation best reflects “an alarming rate”?", options: ["Road accidents increased so quickly that local families became deeply concerned.", "Bus use rose gradually after the council improved the main route.", "Shop prices remained almost unchanged throughout the entire summer season.", "Visitor numbers fell slightly when the weather became unusually hot."], answer: 0, explanation: "معدل مقلق: زيادة سريعة تثير قلقًا عميقًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 33" },
  { id: "t6-3", question: "Climate change threatens biodiversity because many plants and animals cannot adapt to rapidly changing habitats. What does “biodiversity” mean in this context?", options: ["The process of producing renewable energy.", "The amount of rainfall in a region.", "The number of people living in a city.", "The variety of plant and animal life in an area."], answer: 3, explanation: "التنوع البيولوجي: تنوع الحياة النباتية والحيوانية في منطقة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 33" },
  { id: "t6-4", question: "The number of birds using the wetland was staggering, far greater than anyone had expected. What does “staggering” mean in this context?", options: ["Difficult to observe without special equipment.", "Carefully organized into small groups.", "Extremely surprising or impressive in scale.", "Limited to one particular season."], answer: 2, explanation: "staggering = مدهش للغاية في حجمه.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 33" },
  { id: "t6-5", question: "Stronger enforcement is needed to make sure that fishing regulations are obeyed. What does “enforcement” mean in this context?", options: ["Changing a rule whenever people disagree with it.", "Making sure that laws or rules are followed.", "Explaining a rule in several different languages.", "Replacing an old law with a voluntary agreement."], answer: 1, explanation: "enforcement = التأكد من اتباع القوانين والقواعد.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 33" },
  { id: "t6-6", question: "Fishing is the main livelihood of many families in the coastal village. What does “livelihood” mean in this context?", options: ["A protected natural habitat.", "A person’s way of earning money to support themselves.", "A short rest during a long journey.", "A public campaign organized by volunteers."], answer: 1, explanation: "livelihood = طريقة كسب المال لإعالة النفس.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 34" },
  { id: "t6-7", question: "After several meetings, the farmers and conservationists reached a compromise. What does “compromise” mean in this context?", options: ["A decision made by one side without discussion.", "A delay caused by a lack of information.", "A law that completely prohibits an activity.", "An agreement in which each side gives up part of what it wanted."], answer: 3, explanation: "compromise = اتفاق يتنازل فيه كل طرف عن جزء مما أراد.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 34" },
  { id: "t6-8", question: "“Solar power sometimes suffers from intermittency.” The underlined word “intermittency” has an antonymous meaning to ............. .", options: ["irregularity", "interruption", "variability", "continuity"], answer: 3, explanation: "عكس التقطع هو الاستمرارية: continuity.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 34" },
  { id: "t6-9", question: "Farida said that she ............ a Nile clean-up campaign with five friends.", options: ["start", "is started", "had started", "will start"], answer: 2, explanation: "كلام منقول في الماضي: had started.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 34" },
  { id: "t6-10", question: "Nour said that the fishermen ............ safer equipment.", options: ["needs", "did need", "needed", "needing"], answer: 2, explanation: "كلام منقول: Nour said that the fishermen needed safer equipment.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 35" },
];

export const UNIT_TEST_7: MCQ[] = [
  { id: "t7-1", question: "The number of small requests gradually accumulated until Mariam needed a clear system for organizing her cake orders. What does “accumulated” mean in this context?", options: ["Were divided equally.", "Disappeared without warning.", "Became less valuable.", "Built up gradually over time."], answer: 3, explanation: "accumulated = تراكم تدريجيًا عبر الزمن.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 93" },
  { id: "t7-2", question: "Career researchers warn that turning a hobby into paid work can sometimes drain the joy from it. What does “drain” mean in this context?", options: ["Measure something accurately.", "Remove or reduce something gradually.", "Increase something quickly.", "Share something with a group."], answer: 1, explanation: "drain = يزيل أو يقلل شيئًا تدريجيًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 93" },
  { id: "t7-3", question: "Salma improved through consistency: she practiced for a short time every day instead of working for many hours only once a month. Which word is closest in meaning to “consistency” in this context?", options: ["difficulty", "regularity", "intensity", "completion"], answer: 1, explanation: "consistency = انتظام — ممارسة قصيرة كل يوم.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 93" },
  { id: "t7-4", question: "Mariam ............ think of baking as paid work; she originally did it only for fun.", options: ["didn’t use to", "wouldn’t used to", "wasn’t use to", "didn’t used to"], answer: 0, explanation: "النفي الصحيح: didn’t use to.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t7-5", question: "When Hassan first ran the chess club, he ............ arrive early every Thursday to prepare the boards.", options: ["is used to", "used", "would", "would to"], answer: 2, explanation: "فعل ماضٍ متكرر: would arrive.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t7-6", question: "Choose the grammatically correct sentence.", options: ["Omar use to repair old radios after school.", "Omar uses to repair old radios after school.", "Omar used to repair old radios after school.", "Omar did used to repair old radios after school."], answer: 2, explanation: "الصيغة الصحيحة: used to + مصدر.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 95" },
  { id: "t7-7", question: "Choose the grammatically correct sentence.", options: ["Every Saturday, Mariam would decorating cakes for her relatives.", "Every Saturday, Mariam would to decorate cakes for her relatives.", "Every Saturday, Mariam would decorated cakes for her relatives.", "Every Saturday, Mariam would decorate cakes for her relatives."], answer: 3, explanation: "would + مصدر: would decorate.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 95" },
  { id: "t7-8", question: "In “From a Hobby to a Future Path”, what is the main idea of the text?", options: ["A hobby becomes valuable only when it produces a large amount of money.", "A hobby can grow into community service and career preparation through training and consistent effort.", "A hobby should remain completely separate from school and future employment.", "A hobby can succeed only when one person manages every part of it alone."], answer: 1, explanation: "هواية عمر نمت إلى خدمة مجتمع وإعداد مهني عبر التدريب والجهد المتسق.", skill: "Reading", source: "كتاب المقرر Part 2، ص 97" },
  { id: "t7-9", question: "According to paragraph 2 of “From a Hobby to a Future Path”, Omar created a small group because ............. .", options: ["the school required every student to establish a business", "he wanted to stop repairing devices and choose a different hobby", "the growing number of requests required organization and shared work", "his friends already had professional qualifications in electronics"], answer: 2, explanation: "الطلبات المتزايدة تطلبت تنظيمًا وعملًا مشتركًا.", skill: "Reading", source: "كتاب المقرر Part 2، ص 97" },
  { id: "t7-10", question: "Choose an appropriate heading for paragraph 5 of “From a Hobby to a Future Path”.", options: ["Why Intensity Always Wins", "The End of Practical Learning", "A Business Without Customers", "Protecting Progress from Burnout"], answer: 3, explanation: "الفقرة عن حماية التقدم من الاحتراق عبر أدوار واضحة وجدول واقعي.", skill: "Reading", source: "كتاب المقرر Part 2، ص 97" },
];

export const UNIT_TEST_8: MCQ[] = [
  { id: "t8-1", question: "Omar is preparing for his future career. He joins a communication course, works successfully on team projects, and learns to adapt when tasks change. These experiences improve his employability. What does “employability” mean in this context?", options: ["The process of leaving school early.", "The amount of money earned in one job.", "The ability to gain and keep suitable employment.", "The study of only technical subjects."], answer: 2, explanation: "employability = القدرة على الحصول على وظيفة مناسبة والاحتفاظ بها.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 93" },
  { id: "t8-2", question: "A list of people waiting for a service or product is called a...", options: ["career pathway", "labor market", "work-life balance", "waiting list"], answer: 3, explanation: "قائمة انتظار: waiting list.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-3", question: "To be able to adjust successfully to new situations means you’re ............ .", options: ["adaptable", "economic", "ambitious", "hospitable"], answer: 0, explanation: "adaptable = قادر على التكيف مع مواقف جديدة.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-4", question: "Students who work together to complete a shared project take part in ............ learning.", options: ["individual", "unpaid", "collaborative", "temporary"], answer: 2, explanation: "تعلم تعاوني: collaborative learning.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-5", question: "Many vocational schools ............ stronger links with employers this year.", options: ["developed now", "develops", "is developed", "are developing"], answer: 3, explanation: "المضارع المستمر للاتجاه الجاري: are developing.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-6", question: "The job market is changing rapidly; ............., students need to develop adaptable skills.", options: ["although", "therefore", "because of", "despite"], answer: 1, explanation: "الرابط المناسب للنتيجة: therefore.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-7", question: "What is the purpose of a catchy title in a blog post?", options: ["To replace the introduction.", "To provide a formal signature.", "To list every source used.", "To attract the reader’s attention."], answer: 3, explanation: "العنوان الجذاب يجذب انتباه القارئ.", skill: "Writing", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-8", question: "Which feature is essential in a recommendation report?", options: ["A fictional ending with a surprise.", "An informal conversation with the reader.", "Clear advice supported by reasons and evidence.", "A list of unrelated personal memories."], answer: 2, explanation: "التقرير يحتاج نصيحة واضحة مدعومة بأسباب وأدلة.", skill: "Writing", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-9", question: "A personal development plan should include ............. .", options: ["a story with several characters", "only a description of past achievements", "realistic targets and practical actions", "instructions for completing an examination"], answer: 2, explanation: "خطة التطوير الشخصي: أهداف واقعية وإجراءات عملية.", skill: "Writing", source: "كتاب المقرر Part 2، ص 94" },
  { id: "t8-10", question: "Which sentence is most appropriate in a formal recommendation report?", options: ["It is recommended that the school introduce a weekly skills workshop.", "You must change the programme immediately.", "I think this idea is really cool and fun.", "Why has nobody fixed this problem yet?"], answer: 0, explanation: "الصيغة الرسمية: It is recommended that the school introduce...", skill: "Writing", source: "كتاب المقرر Part 2، ص 94" },
];

export const UNIT_TEST_9: MCQ[] = [
  { id: "t9-1", question: "A sense of belonging often develops gradually through small, repeated moments of welcome and support. What does “gradually” mean in this context?", options: ["Completely and permanently", "Suddenly and without warning", "Secretly and without permission", "Slowly over a period of time"], answer: 3, explanation: "gradually = ببطء عبر فترة زمنية.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 154" },
  { id: "t9-2", question: "A supportive growth relationship can be transformative because it changes the way a person sees their own abilities. What does “transformative” mean in this context?", options: ["Requiring very little effort", "Causing an important positive change", "Remaining exactly the same", "Being difficult to recognize"], answer: 1, explanation: "transformative = يسبب تغييرًا إيجابيًا مهمًا.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 154" },
  { id: "t9-3", question: "Quiet exclusion can leave a student physically present but socially invisible. Which word is the opposite in meaning to “invisible” in this context?", options: ["isolated", "ignored", "recognized", "excluded"], answer: 2, explanation: "عكس invisible (غير مرئي) هو recognized (مُعترَف به).", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 154" },
  { id: "t9-4", question: "A person of the same age or social status as another is called a ............. .", options: ["consumer", "mentor", "peer", "organizer"], answer: 2, explanation: "peer = نظير — شخص من العمر أو المكانة نفسها.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t9-5", question: "Before submitting her application, Lina ............ by her mentor.", options: ["had it checked", "had checked it", "was checked it", "had it checking"], answer: 0, explanation: "الصيغة السببية: had it checked.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t9-6", question: "The Buddy Bench was ............ simple that several schools copied the idea.", options: ["such", "so", "too", "enough"], answer: 1, explanation: "so + صفة + that: so simple that...", skill: "Grammar", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t9-7", question: "What should a personal narrative mainly include?", options: ["A real experience, the people involved and how it changed the writer.", "Instructions for completing a scientific experiment.", "Several unrelated viewpoints with no conclusion.", "A list of statistics without any personal reflection."], answer: 0, explanation: "السرد الشخصي: تجربة حقيقية والأشخاص المعنيون وكيف غيّرت الكاتب.", skill: "Writing", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t9-8", question: "Choose the grammatically correct sentence (causative).", options: ["The school had the counseling room redesigned last year.", "The school had redesigned the counseling room by someone last year.", "The school had the counseling room redesign last year.", "The school had the counseling room to be redesigned last year."], answer: 0, explanation: "had + مفعول + التصريف الثالث: had the counseling room redesigned.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 156" },
  { id: "t9-9", question: "Choose the grammatically correct sentence (so...that / such...that).", options: ["It was a so simple idea that other schools copied it.", "It was so a simple idea that other schools copied it.", "It was such simple idea that other schools copied it.", "It was such a simple idea that other schools copied it."], answer: 3, explanation: "such + a/an + صفة + اسم مفرد + that.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 156" },
  { id: "t9-10", question: "Which statement about growth relationships is true, according to the review?", options: ["They combine genuine encouragement, consistency, and opportunities to learn from mistakes.", "They rely mainly on empty praise.", "They never allow a young person to make a mistake.", "They involve only adults, never peers."], answer: 0, explanation: "علاقات النمو تجمع التشجيع الصادق والاتساق وفرص التعلم من الأخطاء؛ والمدح الفارغ ليس من سماتها.", skill: "Reading", source: "كتاب المقرر Part 2، ص 159" },
];

export const UNIT_TEST_10: MCQ[] = [
  { id: "t10-1", question: "“When the old minibus climbed the hill, black exhaust came from its engine. The mechanic said its emission level was far too high.” Which situation best reflects the meaning of “emission”?", options: ["A workshop stores its used oil in sealed containers for safe collection.", "A brick factory releases thick smoke and gases throughout the day.", "A busy market produces loud noise as sellers call to passing customers.", "A restaurant sends dirty washing water through a drain behind the building."], answer: 1, explanation: "emission = إطلاق دخان وغازات في الهواء.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 154" },
  { id: "t10-2", question: "Validation-driven buying is shaped by the reaction a person expects from an online audience. What does “validation-driven” mean in this context?", options: ["Based only on the practical usefulness of an item", "Controlled by formal environmental regulations", "Motivated by the desire for approval or recognition", "Caused by a lack of available products"], answer: 2, explanation: "validation-driven = مدفوع بالرغبة في القبول أو الاعتراف.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 154" },
  { id: "t10-3", question: "Direct support exchanged among members of a community is known as ............. .", options: ["mass production", "greenwashing", "loss aversion", "mutual aid"], answer: 3, explanation: "الدعم المباشر المتبادل بين أعضاء المجتمع هو mutual aid.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t10-4", question: "Misleading claims that make a company appear more environmentally responsible are called ............. .", options: ["solidarity", "outreach", "greenwashing", "upcycling"], answer: 2, explanation: "ادعاءات مضللة تجعل الشركة تبدو أكثر مسؤولية بيئيًا هي greenwashing.", skill: "Vocabulary", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t10-5", question: "Nour ............ the advert is misleading, but she ............ whether to report it or not.", options: ["is believing / is considering", "is believing / considers", "believes / considers now", "believes / is considering"], answer: 3, explanation: "believe فعل حالة (believes)؛ وconsider هنا عملية تفكير جارية (is considering).", skill: "Grammar", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t10-6", question: "A large ............ of water may be used to produce a single cotton T-shirt.", options: ["amount", "number", "few", "many"], answer: 0, explanation: "a large amount of + غير معدود (water).", skill: "Grammar", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t10-7", question: "When analyzing a social media post, a reader should look for ............. .", options: ["only the number of likes and comments", "emotional language, missing evidence and misleading claims", "the writer’s handwriting and spelling style", "a formal greeting and closing sentence"], answer: 1, explanation: "تحليل المنشور: لغة عاطفية وأدلة مفقودة وادعاءات مضللة.", skill: "Reading", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t10-8", question: "A problem-solution paragraph should clearly state the problem and ............. .", options: ["propose and justify a realistic solution", "describe several characters in a story", "avoid explaining why the issue matters", "present only the advantages of the problem"], answer: 0, explanation: "فقرة المشكلة-الحل: تذكر المشكلة وتقترح حلًا واقعيًا وتبرره.", skill: "Writing", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t10-9", question: "A discursive essay should ............. .", options: ["use only informal expressions and personal jokes", "present one opinion without evidence or acknowledgement of other views", "consider different perspectives before presenting a balanced conclusion", "begin with a greeting and end with a signature"], answer: 2, explanation: "المقال النقاشي يدرس وجهات نظر مختلفة قبل خاتمة متوازنة.", skill: "Writing", source: "كتاب المقرر Part 2، ص 155" },
  { id: "t10-10", question: "Choose the grammatically correct sentence (quantifiers).", options: ["Only much returned clothes are resold.", "Only a little returned clothes are resold.", "Only a fraction of returned clothes are resold.", "Only an amount of returned clothes are resold."], answer: 2, explanation: "a fraction of + اسم: Only a fraction of returned clothes are resold.", skill: "Grammar", source: "كتاب المقرر Part 2، ص 156" },
];

// ================= التقييمات الأسبوعية للوحدات 6–10 — نماذج A/B/C من الكتاب ومراجعاته =================
export const WEEKLY_MODELS_6 = [
  { id: "A", title: "النموذج A — الدروس 1 و2 + المراجعة (كتاب المقرر Part 2، ص 10 و33 و36–38)", items: ["اختيار من متعدد: The process by which gases trap heat in the atmosphere is the (greenhouse effect / cooling effect / water cycle / plant growth). — ص 33", "اختيار من متعدد: The number of birds using the wetland was (staggering / tiny / organized / seasonal). — ص 33", "قراءة «A Planet with No Borders»: ما الفكرة الرئيسية للنص؟ (موازنة احتياجات البشر مع حماية المواطن الطبيعية) — ص 36", "صح/خطأ مع تبرير: حماية أرض رطبة واحدة تكفي دائمًا لحماية نوع مهاجر. — ص 37", "تكوين كلمات: Effective ............. (conserve) requires countries to coordinate their actions. — ص 38", "JRE: هل الاتفاقيات الدولية وسيلة فعالة لحماية الأنواع التي تعبر حدودًا كثيرة؟ برّر رأيك. — ص 10"] },
  { id: "B", title: "النموذج B — الدروسان 1 و3 + المراجعة (كتاب المقرر Part 2، ص 22–23 و33–34 و36)", items: ["اختيار من متعدد: The variety of plant and animal life in an area is (biodiversity / rainfall / population / energy). — ص 33", "اختيار من متعدد: Making sure that laws or rules are followed is (enforcement / explanation / replacement / change). — ص 33", "قراءة «A Planet with No Borders»: كيف يسبب تجزئة المواطن عزلة الحياة البرية؟ — ص 36", "صح/خطأ/غير مذكور: بدأت حملة نور بمجموعة كبيرة منظمة من المتطوعين. — ص 23", "تكوين كلمات: The project produced ............. (measure) results that the council could evaluate. — ص 38", "JRE: هل الاستماع للمعارضين — كما فعلت نور — أكثر فاعلية من النشاط الإلكتروني وحده؟ برّر رأيك. — ص 22"] },
  { id: "C", title: "النموذج C — الدروسان 2 و4 + المراجعة والقصة (كتاب المقرر Part 2، ص 26 و34 و36 و39)", items: ["اختيار من متعدد: A person’s way of earning money to support themselves is a (livelihood / habitat / stopover / campaign). — ص 34", "اختيار من متعدد: An agreement in which each side gives up part of what it wanted is a (compromise / law / delay / decision). — ص 34", "اختيار من متعدد: «intermittency» عكسها في المعنى (continuity / irregularity / interruption / variability). — ص 34", "قراءة «A Planet with No Borders»: يذكر الكاتب «wildlife corridors» أساسًا لوصف حل عملي لتجزئة المواطن. — ص 36", "تكوين كلمات: Renewable energy is essential for long-term environmental ............. (sustain). — ص 38", "JRE: هل يمكن للأفعال المحلية الصغيرة أن تُجمع حقًا لحل مشكلة عالمية أم أنها رمزية في الغالب؟ — ص 26", "JRE للقصة: قيّم قرار مالون باستخدام الخداع للحصول على مقابلة مع تشالنجر — هل كانت طريقته مقبولة؟ — ص 39"] },
];

export const WEEKLY_MODELS_7 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + المراجعة D (كتاب المقرر Part 2، ص 44–45 و47 و93)", items: ["اختيار من متعدد: Small requests gradually (accumulated / disappeared / divided / lost value) until Mariam needed a system. — ص 93", "اختيار من متعدد: Turning a hobby into paid work can sometimes (drain / measure / increase / share) the joy from it. — ص 93", "قراءة: مريم — لماذا تحتفظ بكعكة مجانية واحدة كل شهر؟ — ص 44", "صح/خطأ/غير مذكور: قررت مريم في يوم محدد تحويل هوايتها إلى عمل. — ص 45", "قواعد: Every day, Mariam (1) ............ (bake) only for her family, but now she (2) ............ (take) orders every weekend. (used to / would / present simple) — ص 47", "JRE: هل تحويل الهواية إلى عمل مدفوع يخاطر دائمًا بـ«استنزاف المتعة» منها؟ برّر رأيك. — ص 44"] },
  { id: "B", title: "النموذج B — الدروسان 3 و4 + المراجعة D (كتاب المقرر Part 2، ص 55 و60 و93 و97)", items: ["اختيار من متعدد: Salma improved through (consistency / difficulty / intensity / completion): short practice every day. — ص 93", "صح/خطأ/غير مذكور: حضر اثنا عشر طفلًا أول درس شطرنج لحسن. — ص 55", "صح/خطأ/غير مذكور: كسب حسن دخلًا منتظمًا من إدارة نادي الشطرنج. — ص 55", "قراءة «From a Hobby to a Future Path»: ما الفكرة الرئيسية؟ (هواية تنمو إلى خدمة مجتمع وإعداد مهني عبر التدريب والجهد المتسق) — ص 97", "قواعد: اختر الجملة الصحيحة: «Every Saturday, Mariam would decorate cakes for her relatives.» — ص 95", "JRE: هل تعليم شخص آخر يعمّق فهم المعلم نفسه؟ بدليل من نص حسن. — ص 54"] },
  { id: "C", title: "النموذج C — الدروسان 1 و4 + المراجعة D (كتاب المقرر Part 2، ص 45 و60–62 و64 و94)", items: ["اختيار من متعدد: A list of people waiting for a service or product is called a (waiting list / career pathway / labor market / work-life balance). — ص 94", "صح/خطأ/غير مذكور: توقفت مريم عن الخبز لنفسها بعد نمو العمل. — ص 45", "صح/خطأ/غير مذكور: يوصي الصوت بمعاملة الهواية تمامًا كمادة دراسية بأهداف صارمة. — ص 62", "قراءة: سلمى — كيف يوضح مثالها أن الجهد المتسق أكثر فاعلية من الشدة؟ — ص 60", "قواعد: Mariam ............ think of baking as paid work; she originally did it only for fun. (didn’t use to) — ص 94", "JRE (تقييم ختامي): الاتساق أهم من الموهبة الطبيعية عند تطوير شغف إلى مهارة دائمة — قيّم هذا الادعاء بأمثلة. — ص 64"] },
];

export const WEEKLY_MODELS_8 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + المراجعة D (كتاب المقرر Part 2، ص 69–71 و77 و93)", items: ["اختيار من متعدد: The ability to gain and keep suitable employment is (employability / early leaving / salary / technical study). — ص 93", "اختيار من متعدد: To adjust successfully to new situations means you’re (adaptable / economic / ambitious / hospitable). — ص 94", "قراءة: لماذا اختار عمر التعليم المهني بدل المسار الأكاديمي التقليدي؟ — ص 69", "إكمال ملخص: A skilled ............ is essential for the success of any country’s economy. (workforce) — ص 71", "قواعد: اختر الجملة الصحيحة: «The students are learning new workplace skills.» (present continuous) — ص 77", "JRE: هل التعليم المهني قيّم مثل التعليم الأكاديمي التقليدي للشباب؟ بدليل من الصوت. — ص 69"] },
  { id: "B", title: "النموذج B — الدروسان 3 و4 + المراجعة D (كتاب المقرر Part 2، ص 82–83 و87–88 و94–95)", items: ["اختيار من متعدد: Students who work together on a shared project take part in (collaborative / individual / unpaid / temporary) learning. — ص 94", "اختيار من متعدد: The job market is changing rapidly; ............., students need adaptable skills. (therefore / although / because of / despite) — ص 94", "صح/خطأ/غير مذكور: تعتقد المدارس المصرية اليابانية أن المعرفة التقنية أصعب في التعليم من الانضباط. — ص 83", "صح/خطأ/غير مذكور: المعرفة التقنية دائمًا أصعب في التعليم من المسؤولية. — ص 87", "قواعد: اختر الجملة الصحيحة: «It is recommended that the school introduce a weekly teamwork activity.» — ص 95", "JRE: إلى أي مدى تسهم المهارات الناعمة في النجاح المهني في مكان العمل الحديث؟ — ص 86"] },
  { id: "C", title: "النموذج C — الدروسان 3 و4 + المراجعة D (كتاب المقرر Part 2، ص 88 و91 و98–100)", items: ["تكوين كلمات: Communication and adaptability can increase a graduate’s ............. (employ). — ص 99", "صح/خطأ مع تبرير: نموذج المدارس المصرية اليابانية يجمع التعلم الأكاديمي مع المسؤولية والعمل الجماعي والتطوير الشخصي. — ص 98", "إكمال بالنموذج الصحيح: Years ago, Kareem (1) ............ (repair) toys only for fun. Every Friday, he (2) ............ (spend) hours testing simple ideas. (used to / would) — ص 100", "قراءة «From a Hobby to a Future Path»: اشرح لماذا جعلت ورشة العمل المهنية مشروع عمر أكثر أمانًا وفاعلية. — ص 98", "JRE (تقييم ختامي): أي المهارات أهم للمهن المستقبلية؟ — ص 91", "مهمة كتابية: خطة تطوير شخصي (150–180 كلمة) عن مهارات توظيف تريد تحسينها. — ص 90"] },
];

export const WEEKLY_MODELS_9 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + المراجعة E (كتاب المقرر Part 2، ص 104–106 و112 و154)", items: ["اختيار من متعدد: Belonging often develops (gradually / completely / suddenly / secretly) through small moments. — ص 154", "اختيار من متعدد: A growth relationship can be (transformative / effortless / unchanged / unrecognizable) because it changes how a person sees their abilities. — ص 154", "قراءة «Finding My Place»: ماذا تعني الكاتبة بقولها إن محادثة واحدة «فتحت بابًا»؟ — ص 105", "صح/خطأ/غير مذكور: انتقلت الكاتبة من الإسكندرية في بداية العام الدراسي. — ص 106", "قواعد: اختر الجملة الصحيحة: «I had my CV checked before applying for the job.» (causative) — ص 112", "JRE: إلى أي مدى يمكن لفعل لطف صغير واحد أن يغيّر إحساس طالب بالانتماء؟ — ص 105"] },
  { id: "B", title: "النموذج B — الدروسان 3 و4 + المراجعة E (كتاب المقرر Part 2، ص 114–116 و122 و155–156)", items: ["اختيار من متعدد: The opposite of “invisible” in this context is (recognized / isolated / ignored / excluded). — ص 154", "صح/خطأ/غير مذكور: الإقصاء يتضمن دائمًا تنمرًا أو قسوة واضحة. — ص 116", "صح/خطأ/غير مذكور: وسائل التواصل الاجتماعي حلّت تمامًا محل العون الحكومي الرسمي. — ص 122", "قراءة «The Buddy Bench»: لماذا يقول الكاتب إن الإقصاء الهادئ أصعب في التعرف عليه من الصراع المفتوح؟ — ص 114", "قواعد: The Buddy Bench was ............ simple that several schools copied the idea. (so) — ص 155", "قواعد: اختر الجملة الصحيحة: «It was such a simple idea that other schools copied it.» — ص 156"] },
  { id: "C", title: "النموذج C — الدروسان 2 و4 + المراجعة E (كتاب المقرر Part 2، ص 110 و120 و124 و159)", items: ["اختيار من متعدد: A person of the same age or social status as another is called a (peer / consumer / mentor / organizer). — ص 155", "صح/خطأ/غير مذكور: علاقات النمو تتضمن الكبار فقط، لا الأقران أبدًا. — ص 110", "صح/خطأ مع تبرير: علاقات النمو تجمع التشجيع الصادق والاتساق وفرص التعلم من الأخطاء. — ص 159", "قراءة: كيف نمت شبكة CommunityCaresEG من ثلاثة أصدقاء إلى 200 متطوع؟ — ص 120", "قواعد: اختر الجملة الصحيحة: «The school had the counseling room redesigned last year.» — ص 156", "JRE (تقييم ختامي): وسائل التواصل الاجتماعي تبني علاقات حقيقية أكثر مما تضعفها — ناقش. — ص 124"] },
];

export const WEEKLY_MODELS_10 = [
  { id: "A", title: "النموذج A — الدروسان 1 و2 + المراجعة E (كتاب المقرر Part 2، ص 130–133 و138 و154–155)", items: ["اختيار من متعدد: Which situation best reflects “emission”? (A brick factory releases thick smoke and gases throughout the day.) — ص 154", "اختيار من متعدد: Validation-driven buying is motivated by (the desire for approval or recognition / usefulness only / regulations / lack of products). — ص 154", "قراءة «The Hidden Cost of a Click»: لماذا يقول الكاتب إن المشكلة هي الخفاء نفسه؟ — ص 130", "صح/خطأ/غير مذكور: نسبة كبيرة من الملابس المرتجعة لا تُباع أبدًا. — ص 132", "قواعد: Nour ............ the advert is misleading, but she ............ whether to report it or not. (believes / is considering) — ص 155", "JRE: هل يجب أن يُعرض على العملاء «التكلفة الحقيقية» للشراء قبل إتمام الدفع؟ برّر رأيك. — ص 131"] },
  { id: "B", title: "النموذج B — الدروسان 3 و4 + المراجعة E (كتاب المقرر Part 2، ص 140–143 و147 و149 و155)", items: ["اختيار من متعدد: Direct support exchanged among community members is (mutual aid / mass production / greenwashing / loss aversion). — ص 155", "اختيار من متعدد: Misleading claims that make a company appear more environmentally responsible are (greenwashing / solidarity / outreach / upcycling). — ص 155", "قراءة «The True Price of Fast Fashion»: كم لترًا من الماء قد تتطلب زراعة القطن لقميص واحد؟ — ص 140", "صح/خطأ/غير مذكور: معظم الملابس الحديثة يمكن إعادة تدويرها بسهولة لأنها من ألياف طبيعية فقط. — ص 142", "قواعد: اختر الجملة الصحيحة: «Only a fraction of returned clothes are resold.» — ص 156", "JRE (تقييم ختامي): الأفراد — لا الشركات — يتحملون المسؤولية الأكبر عن تقليل الاستهلاك الخفي — قيّم هذا الادعاء بأمثلة. — ص 152"] },
  { id: "C", title: "النموذج C — الدروسان 1 و4 + المراجعة E (كتاب المقرر Part 2، ص 146 و152 و156 و158)", items: ["اختيار من متعدد: A large ............ of water may be used to produce a single cotton T-shirt. (amount / number / few / many) — ص 155", "صح/خطأ/غير مذكور: يعتقد النقاد أن مجموعات التبادل وحدها يمكن أن تحل محل التغيير الصناعي واسع النطاق. — ص 149", "قواعد: اختر الجملة الصحيحة: «If companies provide clearer information, consumers will make more informed choices.» — ص 156", "قراءة «The Corner That Changed More Than Clothes»: ما الفكرة الرئيسية؟ (ركن المشاركة قلل النفايات وعزز الانتماء عبر مشروع مجتمعي منظم بعناية) — ص 158", "JRE (تقييم ختامي): التسوق عبر الإنترنت يضر أكثر مما ينفع بمجرد أخذ تكاليفه الخفية في الاعتبار — إلى أي مدى توافق؟ — ص 152", "مهمة كتابية: مدخل يوميات (150–180 كلمة) عن التبرع بشيء عزيز في مقايضة مجتمعية. — ص 151"] },
];

// ================= الواجبات المنزلية للوحدات 6–10 — مهام كتابية وتقديمية من الكتاب =================
export const HOME_ASSESSMENTS_6 = [
  { lessonId: "lesson-21", title: "الدرس 1 — عرض تقديمي", task: "كمتحدث ضيف في «أسبوع البيئة» بمدرستك، حضّر عرضًا من 2–3 دقائق عن مورد مشترك عبر الحدود أو بين الأنواع: سمّه وموقعه، واشرح من يعتمد عليه ولماذا لا يملكه طرف واحد، وما يحدث عند تعطيل جزء من السلسلة، وما الذي يعترف به مثالك عن الاحتياجات الحقيقية للمجتمعات المحلية.", source: "كتاب المقرر Part 2، ص 16" },
  { lessonId: "lesson-22", title: "الدرس 2 — أداء كتابي (إيميل رسمي)", task: "اكتب إيميلًا رسميًا من 150–180 كلمة إلى مكتب البيئة المحلي تطلب فيه دعم حماية مورد محلي مشترك (أرض رطبة أو مخزون سمك)، مستخدمًا جملة شرطية واحدة على الأقل للطلب.", source: "كتاب المقرر Part 2، ص 20" },
  { lessonId: "lesson-23", title: "الدرس 3 — أداء كتابي (منشور تقييمي)", task: "اكتب منشورًا لصفحة النادي الإعلامي بمدرستك تقيّم فيه مثالًا واحدًا لمنشور فيروسي عن الحياة البرية أو أزمة بيئية باستخدام جدول الموثوقية، مع تنازل وشرح كيفية التحقق من ادعاء قبل مشاركته.", source: "كتاب المقرر Part 2، ص 25" },
  { lessonId: "lesson-24", title: "الدرس 4 — أداء كتابي (إيميل مقنع)", task: "اكتب إيميلًا مقنعًا من 150–180 كلمة إلى مدير مدرستك تطلب فيه دعم توسيع مبادرة بيئية محلية (زراعة مزيد من المانجروف أو تبني شريط ساحلي أو حملة توعية بالأراضي الرطبة)، مع الاعتراف باعتراض محتمل واحد والرد عليه.", source: "كتاب المقرر Part 2، ص 30" },
  { lessonId: "story-lost-world", title: "القصة — أسئلة الفصل (من مراجعة الوحدة)", task: "لماذا يدعو تشالنجر مالون للعودة إلى المنزل بعد شجارهما؟ وكيف تدعم أدلة دفتر رسم مابل وايت والصورة التالفة وشظية الجناح ادعاء تشالنجر؟ وJRE: هل يستحق زامبو أن يُعد من أبطال البعثة؟", source: "كتاب المقرر Part 2، ص 39" },
];

export const HOME_ASSESSMENTS_7 = [
  { lessonId: "lesson-25", title: "الدرس 1 — عرض تقديمي", task: "كمتحدث ضيف في «يوم المهنة والشغف» بمدرستك، حضّر عرضًا من 2–3 دقائق تشرح فيه كيف يمكن لهواية أن تنمو إلى شيء أكبر: صِف الهواية ومتى بدأت، وحلّل اللحظات الصغيرة التي ساعدتها على النمو، واعترف بخطر فقدان المتعة.", source: "كتاب المقرر Part 2، ص 48" },
  { lessonId: "lesson-26", title: "الدرس 2 — أداء كتابي (مقترح)", task: "اكتب مقترحًا من 150–180 كلمة بصفتك عضوًا في مجلس طلاب مدرستك توصي فيه بنادٍ جديد أو لقاء منتظم حول شغف مشترك (نادي إصلاح أو فن أو برمجة)، مستخدمًا مثالًا واحدًا على الأقل من «used to» أو «would».", source: "كتاب المقرر Part 2، ص 52" },
  { lessonId: "lesson-27", title: "الدرس 3 — أداء كتابي (سلسلة منشورات)", task: "اكتب سلسلة منشورات تواصل اجتماعي من 5–6 منشورات قصيرة (150–180 كلمة) تحلّل فيها كيف حوّلت مريم هواية الخبز إلى مشروع ناجح: انتشار الهواية، ودور الموهبة والمثابرة ودعم الآخرين، وتحدٍّ واحد، وموازنة المتعة ومسؤوليات العمل، مع خاتمة أو نصيحة.", source: "كتاب المقرر Part 2، ص 57–58" },
  { lessonId: "lesson-28", title: "الدرس 4 — عرض تقديمي", task: "كمتحدث ضيف في «يوم الشغف والهدف» بمدرستك، حضّر عرضًا من 2–3 دقائق لطلاب أصغر يظنون أنهم مشغولون جدًا: صِف شغفًا وروتينك الأسبوعي الواقعي، وأظهر كيف تؤدي الجهود الصغيرة المنتظمة إلى تحسن، واعترف بتحدٍّ واقترح حلًا واقعيًا.", source: "كتاب المقرر Part 2، ص 63" },
];

export const HOME_ASSESSMENTS_8 = [
  { lessonId: "lesson-29", title: "الدرس 1 — عرض تقديمي جماعي", task: "في فريق، حضّر عرضًا (Career Pitch Panel) لبرنامج تدريب مهني جديد في الطاقة المتجددة أو الرعاية الصحية أو تكنولوجيا المعلومات: الفجوة في سوق العمل، وثلاث مهارات عملية سيتقنها الطلاب، وكيف يساعد البرنامج التنمية الاقتصادية لمصر، مستخدمًا ثلاث كلمات مفتاحية من الدرس على الأقل.", source: "كتاب المقرر Part 2، ص 72" },
  { lessonId: "lesson-30", title: "الدرس 2 — أداء كتابي (مدونة تأملية)", task: "اكتب منشور مدونة تأمليًا (150–180 كلمة) بعنوان «My Vocational Dream» عن مهنتك التي تحلم بها: المجال، والمهارات المطلوبة، وكيف يسهم المجال في المجتمع أو الاقتصاد، ولماذا تهمك المهنة، مستخدمًا المضارع المستمر ومفردات المجال.", source: "كتاب المقرر Part 2، ص 80" },
  { lessonId: "lesson-31", title: "الدرس 3 — أداء كتابي (تقرير توصية)", task: "اكتب تقرير توصية من 150–180 كلمة لمدير مدرستك تقترح فيه نشاط توكاتسو واحدًا يمكنه تحسين سلوك الطلاب أو العمل الجماعي أو المسؤولية، مع أسباب وفوائد متوقعة وأدلة من نموذج المدارس المصرية اليابانية.", source: "كتاب المقرر Part 2، ص 85" },
  { lessonId: "lesson-32", title: "الدرس 4 — أداء كتابي (خطة تطوير شخصي)", task: "اكتب خطة تطوير شخصي (150–180 كلمة): أي مهارات توظيف تريد تحسينها، ولماذا هي مهمة لمستقبلك المهني، وكيف تخطط لتطويرها، وكيف تساعدك على النجاح في مكان العمل، مستخدمًا رابطين على الأقل.", source: "كتاب المقرر Part 2، ص 90" },
];

export const HOME_ASSESSMENTS_9 = [
  { lessonId: "lesson-33", title: "الدرس 1 — عرض تقديمي", task: "كمتحدث ضيف في «أسبوع الرفاهية» بمدرستك، حضّر عرضًا تشرح فيه لماذا تهم الرفاهية: صِف لحظة شعرت فيها — أو شعر فيها شخص تعرفه — بانتماء قوي، واشرح لماذا كانت مهمة وكيف أثرت في المشاعر أو الثقة أو السلوك، وتأمل كيف قد يفسر شخص شعر بشكل مختلف التجربة نفسها.", source: "كتاب المقرر Part 2، ص 108" },
  { lessonId: "lesson-34", title: "الدرس 2 — أداء كتابي (سرد شخصي)", task: "اكتب سردًا شخصيًا (150–180 كلمة) عن شخص ساعدك على أن تصبح أكثر ثقة أو قدرة: قدّم الشخص وعلاقتك به، وصِف مشكلة واجهتها، واشرح كيف دعمك، وصِف النتيجة، واشرح كيف غيّرتك التجربة.", source: "كتاب المقرر Part 2، ص 113" },
  { lessonId: "lesson-35", title: "الدرس 3 — عرض تقديمي", task: "حضّر عرضًا من 2–3 دقائق تقدّم فيه منشورًا لوسائل التواصل الاجتماعي عن الرفاهية أو الاندماج جذب كثيرًا من الانتباه: اشرح سمتين أو ثلاثًا تجعله موثوقًا أو غير موثوق، واشرح لماذا من المهم التحقق من المعلومات قبل مشاركتها.", source: "كتاب المقرر Part 2، ص 118" },
  { lessonId: "lesson-36", title: "الدرس 4 — أداء كتابي (مقال نقاشي)", task: "اكتب مقالًا نقاشيًا من 150–180 كلمة كمساهم في مدونة الرفاهية بمدرستك عن كيف يمكن للمدارس والمجتمعات أن تخلق إحساسًا أقوى بالانتماء للجميع: مقدمة واضحة، وفقرتا جسد لوجهتي نظر، وخاتمة متوازنة.", source: "كتاب المقرر Part 2، ص 123" },
];

export const HOME_ASSESSMENTS_10 = [
  { lessonId: "lesson-37", title: "الدرس 1 — أداء كتابي (فقرة مشكلة-حل)", task: "اكتب فقرة مشكلة-حل (150–180 كلمة) لنشرة مدرستك عن تكلفة خفية واحدة للتسوق عبر الإنترنت أو ثقافة التوصيل: حدّد مشكلة محددة واحدة بوضوح، واقترح حلًا واحدًا واقعيًا محددًا، وبرّر لماذا ينجح الحل.", source: "كتاب المقرر Part 2، ص 135" },
  { lessonId: "lesson-38", title: "الدرس 2 — تمثيل أدوار", task: "في ثنائيات، مثّلا حوارًا قصيرًا «The Convincing Post»: أحدهما مؤثر يحاول إقناع صديق بشراء منتج رائج، والآخر صديق متشكك يسأل عن الدافع الحقيقي وراء التوصية، مستخدمًا فعل حالة واحدًا على الأقل للتعبير عن رأي، ثم تبادلا الأدوار بمنتج مختلف.", source: "كتاب المقرر Part 2، ص 139" },
  { lessonId: "lesson-39", title: "الدرس 3 — عرض تقديمي", task: "تصرّف كمدقق حقائق شاب لصفحة النادي الإعلامي بمدرستك وساعد الطلاب على كشف الغسل الأخضر: قيّم مثالًا واحدًا لمنشور فيروسي عن منتجات «مستدامة» باستخدام جدول الموثوقية، مع تنازل بأن بعض العلامات تحقق تحسينات حقيقية، ثم اختم بكيفية التحقق من ادعاء استدامة قبل تصديقه.", source: "كتاب المقرر Part 2، ص 145" },
  { lessonId: "lesson-40", title: "الدرس 4 — أداء كتابي (مدخل يوميات)", task: "اكتب مدخل يوميات (150–180 كلمة) تتخيل فيه أنك تبرعت بشيء كان عزيزًا عليك في مقايضة مجتمعية «Buy Nothing»، وبعد أيام رأيت عائلة أخرى تستخدمه وتستمتع به: ما الشيء ولماذا كان خاصًا، ولماذا قررت التبرع به، وكيف جعلك ذلك تشعر، وماذا تعلمت.", source: "كتاب المقرر Part 2، ص 151" },
];

// ================= ملاحظات التوثيق =================
export const UNITS6_10_NOTES: string[] = [
  "عناوين الدروس كما في الكتاب (فهرس المحتويات، ص 4–5): الوحدة 6: A World We Borrow / When Needs Compete / Voices for the Voiceless / Global Citizens, Local Actions؛ الوحدة 7: From Hobby to Opportunity / Building a Community Around Your Passion / Leaving Your Mark / Time Well Spent: Balancing Passion and Priorities؛ الوحدة 8: Vocational Education in Egypt / International Vocational Voices Online / The Egyptian-Japanese Schools (EJS) / The Skills Employers Really Want؛ الوحدة 9: Finding My Place / Relationships That Help Us Grow / No One Left Out / Community That Cares؛ الوحدة 10: Hidden Cost of a Click / Chasing Validation / True Price of Fast Fashion / Rethinking What We Buy: A Community Response.",
  "نطاق صفحات الدروس: الوحدة 6: الدرس 1 ص 9–16، الدرس 2 ص 17–20، الدرس 3 ص 21–25، الدرس 4 ص 26–30، التقييم الختامي ص 31، التقييم الذاتي ص 32، المراجعة C ص 33–39. الوحدة 7: الدرس 1 ص 43–48، الدرس 2 ص 49–52، الدرس 3 ص 53–58، الدرس 4 ص 59–63، التقييم الختامي ص 64، التقييم الذاتي ص 65. الوحدة 8: الدرس 1 ص 69–72، الدرس 2 ص 73–80، الدرس 3 ص 81–85، الدرس 4 ص 86–90، التقييم الختامي ص 91، التقييم الذاتي ص 92، المراجعة D ص 93–100 (مشتركة مع الوحدة 7). الوحدة 9: الدرس 1 ص 104–108، الدرس 2 ص 109–113، الدرس 3 ص 114–118، الدرس 4 ص 119–123، التقييم الختامي ص 124، التقييم الذاتي ص 125. الوحدة 10: الدرس 1 ص 129–135، الدرس 2 ص 136–139، الدرس 3 ص 140–145، الدرس 4 ص 146–151، التقييم الختامي ص 152، التقييم الذاتي ص 153، المراجعة E ص 154–161 (مشتركة مع الوحدة 9). ص 162 فارغة في ملف PDF.",
  "لا توجد أقسام ترجمة في Part 2 إطلاقًا: لا توجد صفحات عربية في ملف PDF (فُحص بعدم وجود أي حرف عربي)، ولا يوجد عنوان Translation في أي درس؛ لذلك حقل translation محذوف من كل الدروس العشرين.",
  "دروس بلا صندوق Grammar Focus في الكتاب، فحقل grammar محذوف منها: الدرس 22 (إيميل رسمي)، 23 (تحليل وسائط)، 24 (إيميل مقنع)، 26 (كتابة مقترح)، 27 (تحليل منشور)، 28 (استماع وعرض)، 29 (استماع ومناقشة)، 31 (تقرير توصية)، 32 (خطة تطوير شخصي)، 33 (مفردات ومناقشة)، 36 (مقال نقاشي)، 37 (فقرة مشكلة-حل)، 40 (مدخل يوميات). القواعد الموثقة: الدرس 21 Reported Speech، الدرس 25 Used to / Would، الدرس 30 Present Continuous، الدرس 34 Causative (have/get something done)، الدرس 35 so...that / such...that، الدرس 38 Stative vs. Action Verbs، الدرس 39 Quantifiers.",
  "الوحدتان 7 و9 ليس لهما مراجعة Consolidation خاصة بهما في الكتاب: الوحدة 7 لها تقييم ختامي (ص 64) وتقييم ذاتي (ص 65) فقط، والوحدة 9 كذلك (ص 124–125). لذلك اختبارات UNIT_TEST_7 وUNIT_TEST_9 والنماذج الأسبوعية لهما مأخوذة من المراجعتين المشتركتين D (ص 93–100 للوحدتين 7 و8) وE (ص 154–161 للوحدتين 9 و10) ومن تمارين الدروس نفسها، وكل بند موثق بصفحته.",
  "المراجعة C (ص 33–39) خاصة بالوحدة 6 لكنها تتضمن بنودًا معادة من وحدات سابقة (طاقة شمسية ومناخ، ص 33–35)؛ اختبار الوحدة 6 أخذ البنود ذات الصلة بالوحدة (staggering, enforcement, livelihood, compromise, reported speech) إضافة إلى بنود المراجعة العامة. المراجعة D (ص 93–100) مشتركة بين الوحدتين 7 و8، والمراجعة E (ص 154–161) مشتركة بين الوحدتين 9 و10.",
  "أسئلة القصة (The Lost World) تظهر فقط في المراجعة C (ص 39: تشالنجر ومالون وزامبو) دون ذكر رقم الفصل في المراجعة؛ لذلك واجب القصة في HOME_ASSESSMENTS_6 بمعرّف story-lost-world بدل رقم فصل، ولا توجد أسئلة قصة في المراجعتين D وE، فلا واجب قصة للوحدات 7–10.",
  "الدرس 28: الكلمة الرابعة في جدول المطابقة (ص 62) غير مقروءة في OCR («fiercely» محتملة لكن غير مؤكدة بصريًا) فحُذفت من المفردات؛ أُخذت الكلمات الأربع المؤكدة (self-criticism, amateur, non-negotiable, myth) إضافة إلى مفاهيم تحليل الوسائط الستة (ص 60).",
  "الدرس 33: الكلمة الخامسة في جدول المطابقة (ص 107) غير مقروءة في OCR، فحُذفت؛ أُخذت الكلمات الست المؤكدة.",
  "الدرس 39: الكلمة الثالثة في جدول المطابقة (ص 142) أُعيد بناؤها من الجدول نفسه: التعريف المتبقي «burned deliberately, often as a way of destroying waste» ينتمي للكلمة السابعة الوحيدة غير الظاهرة، والكلمة ترد في نص الدرس (ص 141: ends up being incinerated) — وهي «incinerated».",
  "دروس القراءة المبنية على الاستماع (لا يوجد نص مطبوع كامل في الكتاب، والأسئلة مأخوذة من قسم الاستماع): الدرس 22 (A Farmer’s Uneasy Neighbors)، الدرس 26 (The Bicycles in the Square)، الدرس 28 (تقرير عن موازنة الشغف)، الدرس 29 (Vocational Education in Egypt)، الدرس 32 (From School to Work)، الدرس 34 (The People Who Shape Us)، الدرس 36 (تقرير عن مبادرة رفاهية مجتمعية)، الدرس 38 (Chasing Validation)، الدرس 40 (تقرير عن مبادرة استهلاك واعٍ). إجابات أسئلة True/False الخاصة بها مبنية على صياغة أسئلة الكتاب وتأطيره لا على نص صوتي منشور.",
  "تحقق بصري عبر pymupdf من الصفحات الغامضة في OCR: ص 19 (مفردات الدرس 22: legitimate)، ص 27 (مفاهيم الدرس 24: Biodiversity أولًا)، ص 45 (مفردات الدرس 25: batches وresemble)، ص 56 (مفردات الدرس 27: blunt وgenuinely وthe ratio shifted).",
  "كل عنصر في الملف يحمل مصدرًا بصيغة «كتاب المقرر Part 2، ص ...»؛ ولم يُخترع أي سؤال أو كلمة أو قاعدة خارج الكتاب. الأسئلة من نوع True/False/Not Given حُوّلت إلى اختيار من متعدد بخيارات True/False/Not Given دون تغيير مضمونها.",
];

// الوحدات العشر كلها (بعد إعلان الوحدات 6–10 أعلاه).
export const UNITS_TERM2: Unit[] = [UNIT_6, UNIT_7, UNIT_8, UNIT_9, UNIT_10];
export const ALL_UNITS: Unit[] = [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5, UNIT_6, UNIT_7, UNIT_8, UNIT_9, UNIT_10];

// ---------- مساعدات لصفحات المراجعة النهائية ----------
// اختبار كل وحدة (10 أسئلة لكل وحدة — من كتاب التقييمات وكتاب المقرر).
export const UNIT_TESTS_BY_UNIT: Record<string, MCQ[]> = {
  "unit-1": UNIT_TEST,
  "unit-2": UNIT_TEST_2,
  "unit-3": UNIT_TEST_3,
  "unit-4": UNIT_TEST_4,
  "unit-5": UNIT_TEST_5,
  "unit-6": UNIT_TEST_6,
  "unit-7": UNIT_TEST_7,
  "unit-8": UNIT_TEST_8,
  "unit-9": UNIT_TEST_9,
  "unit-10": UNIT_TEST_10,
};

// ابحث عن درس في كل الوحدات العشر — يرجع الدرس ووحدته، أو null.
export function findLesson(lessonId: string): { lesson: Lesson; unit: Unit } | null {
  for (const unit of ALL_UNITS) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { lesson, unit };
  }
  return null;
}

// ابحث عن وحدة برقمها — مثل "unit-1".
export function findUnit(unitId: string): Unit | undefined {
  return ALL_UNITS.find((u) => u.id === unitId);
}

// ---------- المقررات والترمات وتخصيص المعلم ----------
// تقسيم الترمات المعتمد في المنصة (ظاهر حيًا في /courses وفي جدول صفحات README):
// الترم الأول = الوحدات 1–5 (Part 1 من كتاب المقرر)، والترم الثاني = الوحدات 6–10 (Part 2).
export type TermId = 1 | 2;
export type TeacherAssignment = { courseId: string; term: TermId };
export const ENGLISH_COURSE_ID = "english-2nd-baccalaureate";
export const TEACHER_COURSES: { id: string; title: string; terms: TermId[] }[] = [
  { id: ENGLISH_COURSE_ID, title: "اللغة الإنجليزية — ثانية ثانوي بكالوريا", terms: [1, 2] },
  // مقررات أخرى تُضاف هنا لاحقًا بنفس البنية (مع ترميها).
];
export const TERM_UNITS: Record<TermId, Unit[]> = { 1: UNITS, 2: UNITS_TERM2 };
export const TERM_LABEL: Record<TermId, string> = { 1: "الترم الأول", 2: "الترم الثاني" };
export function termOfUnit(unitId: string): TermId | null {
  if (UNITS.some((u) => u.id === unitId)) return 1;
  if (UNITS_TERM2.some((u) => u.id === unitId)) return 2;
  return null;
}
export function courseTitle(courseId: string): string {
  return TEACHER_COURSES.find((c) => c.id === courseId)?.title ?? courseId;
}
export function assignmentLabel(a: TeacherAssignment): string {
  return `${courseTitle(a.courseId)} — ${TERM_LABEL[a.term]}`;
}
export function formatAssignments(list: TeacherAssignment[]): string {
  if (!list.length) return "بلا تخصيص";
  return list.map(assignmentLabel).join(" • ");
}
// وحدة عنصر المراجعة — من معرّفه (lesson-N-… أو unit-N-test أو weekly-unit-N-…).
// null = عنصر على مستوى المقرر كله (القصة والمعاصر) فيظهر لكل الترمات.
export function unitIdOfReviewItem(itemId: string): string | null {
  const lesson = itemId.match(/^lesson-(\d+)-/);
  if (lesson) {
    const n = Number(lesson[1]);
    if (n >= 1 && n <= 40) return `unit-${Math.ceil(n / 4)}`;
    return null;
  }
  const unitTest = itemId.match(/^unit-(\d+)-test$/);
  if (unitTest) return `unit-${unitTest[1]}`;
  const weeklyUnit = itemId.match(/^weekly-unit-(\d+)-/);
  if (weeklyUnit) return `unit-${weeklyUnit[1]}`;
  if (itemId.startsWith("weekly-")) return "unit-1";
  return null;
}
