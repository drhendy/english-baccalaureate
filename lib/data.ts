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
    status: "متاح — الوحدات 1–5 (الترم الأول كاملًا)",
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
  { id: "assessments", title: "Performance Tasks and Assessments — Egyptian Baccalaureate, 2nd Year, First Term", file: "Eng-L1-EB-Assessments-1.pdf", pages: "88 صفحة — الوحدة الأولى: PDF ص 3–16 • الوحدات 2–5: PDF ص 17–82", usedFor: "كل أسئلة الدروس والتقييمات الأسبوعية والواجبات المنزلية وأسئلة القصة" },
  { id: "story", title: "THE LOST WORLD — By Arthur Conan Doyle (نسخة منهجية مبسطة)", file: "Story-En-EB-L1.pdf", pages: "78 صفحة — الفصل الأول: PDF ص 3–8 • الفصول 2–10: PDF ص 9–71 • التقييم التلخيصي: ص 72–75 • Key Terms: ص 76", usedFor: "ملخص الفصول العشرة والشخصيات والأسئلة التلخيصية وأسئلة JRE" },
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
      titleEn: "Leisure Time",
      titleAr: "وقت الفراغ",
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
};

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
