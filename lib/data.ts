// محتوى المنصة — من خريطة الوحدة الأولى الجاهزة فقط.
// تنبيه ثابت: المحتوى التفصيلي (قواعد الجرامر المحددة وقوائم الكلمات
// الكاملة) بانتظار كتاب وزارة التربية والتعليم وكتاب المعاصر،
 // وهما لسه مش مرفوعين. لا يُثبَّت هنا أي قاعدة أو قائمة كاملة من عندنا.

export type MCQ = {
  id: string;
  question: string;
  options: string[];
  answer: number; // index of correct option
  explanation: string;
  skill: "Vocabulary" | "Grammar" | "Reading" | "Writing" | "JRE";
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
  summary: string;
  explanationImages: { title: string; body: string }[];
  practice: MCQ[];
  jre: string;
  extraTask: string;
  checkIn: { question: string; options: string[]; answer: number; extra: string };
};

export type Unit = {
  id: string;
  titleEn: string;
  titleAr: string;
  concept: string;
  lessons: Lesson[];
};

export const BOOKS_PENDING =
  "وصل كتابا التقييمات والقصة، وأُخذت منهما أسئلة الوحدة الأولى. المحتوى التفصيلي (قوائم الكلمات الكاملة وقواعد الجرامر المحددة ونصوص القراءة الكاملة) بانتظار جزئي المقرر (Part 1 وPart 2) وكتاب المعاصر.";

export const COURSES = [
  {
    id: "english-2nd-baccalaureate",
    title: "اللغة الإنجليزية — ثانية ثانوي بكالوريا",
    grade: "الصف الثاني الثانوي — نظام البكالوريا",
    term: "الترم الأول (Part 1: Units 1–5)",
    description:
      "مقرر اللغة الإنجليزية (اللغة الأجنبية الأولى) لطلاب ثانية ثانوي بكالوريا — مادة أساسية لكل المسارات الأربعة. المنصة مرنة وتستقبل مقررات دراسية أخرى بعد الإنجليزي.",
    status: "متاح — الوحدة الأولى كنموذج",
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
  { id: "assessments", title: "Performance Tasks and Assessments — Egyptian Baccalaureate, 2nd Year, First Term", file: "Eng-L1-EB-Assessments-1.pdf", pages: "88 صفحة — الوحدة الأولى: PDF ص 3–16", usedFor: "كل أسئلة الدروس والتقييمات الأسبوعية والواجبات المنزلية وأسئلة القصة" },
  { id: "story", title: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)", file: "Story-En-EB-L1.pdf", pages: "78 صفحة — الفصل الأول: PDF ص 3–8", usedFor: "ملخص الفصل الأول والشخصيات والأسئلة التلخيصية وأسئلة JRE" },
  { id: "unit1-map", title: "خريطة الوحدة الأولى الجاهزة", file: "unit-1-map-living-well.md", pages: "—", usedFor: "عناوين الدروس والكلمات المفتاحية وبنية الوحدة وتقرير المستوى" },
];

// أنماط نحوية ظهرت في أسئلة كتاب التقييمات — وليست قائمة القواعد الرسمية للدرس.
// القائمة الكاملة بانتظار كتاب المقرر (Part 1) وكتاب المعاصر.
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
