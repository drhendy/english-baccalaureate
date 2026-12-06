// محتوى مستخرج من كتاب المعاصر Elmoasser — دليل قصة The Lost World + ملحق Pre-Assessment.
// الملف: Moasser-EB-L1.pdf (128 صفحة، الترم الأول 2027، من موقع مذكرات).
// طريقة الاستخراج: قراءة بصرية لكل صفحة (الكتاب ممسوح ضوئيًا بلا طبقة نص؛ OCR مشوّش فلم يُعتمد عليه).
// أرقام الصفحات في المصادر هي أرقام صفحات PDF (تطابق أرقام الصفحات المطبوعة في القصة).
//
// حقائق مهمة عن هذا الكتاب (وليست قصور قراءة):
// - الكتاب دليل قصة للفصول 1–5 فقط + ملحق Pre-Assessment (PDF 65–128)؛ لا يحتوي أي محتوى
//   لوحدات المنهج (Unit 1–5) ولا صناديق قواعد (Grammar) ولا محتوى الترم الثاني.
// - جداول مفردات القصة بلا جمل مثال مطبوعة؛ والإجابات المطبوعة قليلة، وما بلا إجابة مطبوعة
//   يظهر بلا إجابة (answer: null) — يُحل مع المعلم ولا تُخترع له إجابة.
// - الفصول 6–10 من القصة ليست في هذا الكتاب أصلًا.

export type MoasserWord = { word: string; meaningAr: string; example?: string; source: string };

export type MoasserPracticeItem = {
  question: string;
  questionAr?: string;
  info?: string;
  options?: string[];
  answer?: string | null;
  answerAr?: string | null;
  type?: string;
  unit?: number;
  lesson?: number;
  source: string;
};

export type MoasserChapter = {
  chapter: number;
  title: string;
  pdfPages: string;
  points?: string[];
  vocabulary: MoasserWord[];
  practice: MoasserPracticeItem[];
};

export type MoasserAppendixSection = {
  id: string;
  title: string;
  pdfPages: string;
  summary?: string;
  strategies?: { title: string; explanation: string }[];
  vocabulary?: MoasserWord[];
  items: MoasserPracticeItem[];
};

export type MoasserWriting = {
  title: string;
  pdfPages: string;
  introSummaryAr?: string;
  beforeYouWrite?: string[];
  goldenRule?: { en: string; ar: string } | string;
  forms: { en: string; ar: string }[];
  models: { question: string; analysisAr?: string; page?: number }[];
};

export type MoasserReview = {
  id: string;
  title: string;
  pdfPages: string;
  readingPassageSummary?: string;
  items: MoasserPracticeItem[];
};

export const MOASSER_BOOK = {
  title: "Elmoasser — The Lost World Guide + Pre-Assessment (Term 1, 2027)",
  file: "Moasser-EB-L1.pdf",
  pages: 128,
  coverage: "دليل قصة الفصول 1–5 + ملحق Pre-Assessment (مفردات في السياق، فهم مقروء، إجابة إنشائية، صح/خطأ، كتابة، مراجعتا تجميع A وB)",
};

export const MOASSER_STORY_CHAPTERS: MoasserChapter[] = [
  {
    "chapter": 1,
    "title": "A Dream of Adventure",
    "pdfPages": "5-16",
    "points": [],
    "vocabulary": [
      {
        "word": "aggressive (adj)",
        "meaningAr": "عدواني",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "appointment (n)",
        "meaningAr": "موعد",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "assignment (n)",
        "meaningAr": "مهمة",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "brave (adj)",
        "meaningAr": "شجاع",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "challenge (n)",
        "meaningAr": "تحدّ",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "claim (ed) (v), (n)",
        "meaningAr": "يدّعي - ادعاء",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "courage (n)",
        "meaningAr": "شجاعة",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "study (n)",
        "meaningAr": "مكتب العمل أو الدراسة",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "demand (ed) (v)",
        "meaningAr": "يطلب بلهجة آمرة",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "editor (n)",
        "meaningAr": "محرر",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "evidence (n)",
        "meaningAr": "دليل / أدلة",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "exact (adj)",
        "meaningAr": "دقيق / محدد",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "extraordinary (adj)",
        "meaningAr": "غير عادي",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "pretend (ed) (v)",
        "meaningAr": "يتظاهر",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "purpose (n)",
        "meaningAr": "هدف",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "reporter (n)",
        "meaningAr": "صحفي",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "reveal (ed) (v)",
        "meaningAr": "يكشف",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "sensible (adj)",
        "meaningAr": "عاقل",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "technical (adj)",
        "meaningAr": "تقني / متخصص",
        "source": "المعاصر — دليل القصة، ص 6"
      },
      {
        "word": "zoologist (n)",
        "meaningAr": "عالم حيوان",
        "source": "المعاصر — دليل القصة، ص 6"
      }
    ],
    "practice": [
      {
        "question": "What qualities did Gladys admire in the kind of man she could love?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 7"
      },
      {
        "question": "What kind of challenge did Malone want?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 7"
      },
      {
        "question": "Who was Mr McArdle?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 7"
      },
      {
        "question": "What did Challenger bring back from South America?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 7"
      },
      {
        "question": "Why did Malone decide not to introduce himself as a journalist to Challenger?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 8"
      },
      {
        "question": "Where was Professor Challenger's house?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 8"
      },
      {
        "question": "Explain how Gladys's idea of courage changes Malone's plans for his future.",
        "questionAr": "اشرح كيف غيّرت فكرة \"Gladys\" عن الشجاعة خطط \"Malone\" لمستقبله.",
        "answer": "Her idea makes him want to leave his safe, ordinary life and seek a challenge that will test him and give his life a clearer purpose.",
        "answerAr": "لقد جعلته فكرتها يريد أن يترك حياته الآمنة المعتادة ويبحث عن تحدٍّ يختبره ويمنح حياته هدفًا أوضح.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 9"
      },
      {
        "question": "Why does Malone ask Mr McArdle to give him a dangerous assignment?",
        "questionAr": "لماذا يطلب \"Malone\" من السيد \"McArdle\" أن يعطيه مهمة خطرة؟",
        "answer": "He wants a real and difficult story because he is looking for adventure, a test of courage, and a clearer purpose.",
        "answerAr": "يريد قصة حقيقية وصعبة لأنه يبحث عن المغامرة واختبار الشجاعة وهدف أوضح في الحياة.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 9"
      },
      {
        "question": "Explain why Malone writes to Professor Challenger as if he understands Challenger's scientific work.",
        "questionAr": "وضّح لماذا يكتب \"Malone\" إلى الأستاذ \"Challenger\" كما لو أنه يفهم عمل \"Challenger\" العلمي.",
        "answer": "He knows that Challenger hates journalists, so he pretends to be an interested student to get into his study and obtain an interview.",
        "answerAr": "يعرف \"Malone\" أن \"Challenger\" يكره الصحفيين، لذلك يتظاهر بأنه طالب مهتم لكي يدخل مكتبه ويحصل على مقابلة.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 10"
      },
      {
        "question": "Why does Mrs Challenger warn Malone before he enters the study?",
        "questionAr": "لماذا تحذّر السيدة \"Challenger\" \"Malone\" قبل أن يدخل المكتب؟",
        "answer": "Because she knows that her husband can become very angry and difficult to argue with.",
        "answerAr": "لأنها تعرف أن زوجها قد يغضب كثيرًا ويصعب الجدال معه.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 10"
      },
      {
        "question": "If you were Malone, how could you prepare honestly for an interview with a difficult scientist?",
        "questionAr": "لو كنت مكان \"Malone\"، كيف يمكنك الاستعداد بصدق لإجراء مقابلة مع عالم يصعُب التعامل معه؟",
        "answer": "I could read reliable information about the scientist's work, prepare clear questions, introduce myself honestly, and listen carefully.",
        "answerAr": "يمكنني قراءة معلومات موثوقة عن عمل العالم، وإعداد أسئلة واضحة، والتعريف بنفسي بصدق، والاستماع بعناية.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 10"
      },
      {
        "question": "Compare Malone's first idea of courage with Gladys's idea of courage.",
        "questionAr": "قارن بين فكرة \"Malone\" الأولى عن الشجاعة وفكرة \"Gladys\" عنها.",
        "answer": "Malone first links courage to winning Gladys's admiration through adventure. Gladys sees courage as an inner quality that guides a person's actions.",
        "answerAr": "يربط \"Malone\" الشجاعة في البداية بكسب إعجاب \"Gladys\" من خلال المغامرة. أما \"Gladys\" فترى الشجاعة صفة داخلية توجّه أفعال الشخص.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 10"
      },
      {
        "question": "Analyze what Mr McArdle's reaction to Malone's request reveals about Malone's attitude to danger.",
        "questionAr": "حلّل ما تكشفه ردة فعل السيد \"McArdle\" تجاه طلب \"Malone\" عن موقف \"Malone\" من الخطر.",
        "answer": "McArdle's surprise shows that Malone actively wants danger while most sensible people avoid it. Malone sees danger as a way to find purpose and prove himself.",
        "answerAr": "يكشف استغراب \"McArdle\" أن \"Malone\" يسعى إلى الخطر بينما يتجنبه معظم الناس العقلاء. ويرى \"Malone\" الخطر وسيلة لتحقيق هدف وإثبات نفسه.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 10"
      },
      {
        "question": "Analyze the role Tarp Henry plays in helping Malone gain access to Professor Challenger.",
        "questionAr": "حلّل دور \"Tarp Henry\" في مساعدة \"Malone\" على الوصول إلى الأستاذ \"Challenger\".",
        "answer": "Henry explains Challenger's personality, warns Malone about the risks, and indirectly helps Malone create the false student letter.",
        "answerAr": "يشرح \"Henry\" شخصية \"Challenger\"، ويحذّر \"Malone\" من المخاطر، ويساعده بصورة غير مباشرة على كتابة رسالة الطالب الغير حقيقي.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 11"
      },
      {
        "question": "How do Mrs Challenger's warning and Challenger's first appearance build suspense at the end of the chapter?",
        "questionAr": "كيف يسهم تحذير السيدة \"Challenger\" وظهور \"Challenger\" في زيارته الأول التشويق في نهاية الفصل؟",
        "answer": "The warning makes the reader expect trouble. Then the deep roar, the closed door, and Challenger's frightening appearance make the meeting feel dangerous.",
        "answerAr": "يجعل التحذير القارئ يتوقع مشكلة. ثم يجعل الصوت العميق والباب المغلق والمظهر المخيف لـ\"Challenger\" اللقاء يبدو خطرًا.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 11"
      },
      {
        "question": "Evaluate Malone's decision to use deception in order to get an interview with Challenger. Was his method acceptable? Give reasons.",
        "questionAr": "قيّم قرار \"Malone\" استخدام الخداع للحصول على مقابلة مع \"Challenger\". هل كانت طريقته مقبولة؟ اذكر أسبابًا.",
        "answer": "His aim was understandable because the story was important, but his method was not fully acceptable. Deception may help him gain access, yet it damages trust.",
        "answerAr": "كان هدفه مفهومًا لأن القصة مهمة، لكن طريقته لم تكن مقبولة تمامًا. فقد يساعده الخداع على الوصول، لكنه يضرّ بالثقة.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 11"
      },
      {
        "question": "Evaluate Malone's desire for adventure at this stage. Does it show maturity, impulsiveness, or both? Explain.",
        "questionAr": "قيّم رغبة \"Malone\" في المغامرة في هذه المرحلة. هل تُظهر نضجًا أم اندفاعًا أم كليهما؟ وضح ذلك.",
        "answer": "It shows both. He wants a meaningful challenge, which suggests maturity, but he also acts quickly and wants to impress Gladys, which suggests impulsiveness.",
        "answerAr": "تُظهر كليهما. فهو يريد تحديًا هادفًا، وهذا يدل على النضج، لكنه يتصرف بتسرّع ويريد جزئيًا إبهار \"Gladys\"، وهذا يدل على الاندفاع.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 11"
      },
      {
        "question": "Is Gladys's definition of courage convincing? Why?",
        "questionAr": "هل تعريف \"Gladys\" للشجاعة مقنع؟ لماذا؟",
        "answer": "Yes. It is convincing because true courage should come from character and responsibility, not from a desire for praise.",
        "answerAr": "نعم. إنه مقنع لأن الشجاعة الحقيقية ينبغي أن تنبع من الشخصية والمسؤولية، وليس من الرغبة في الحصول على المديح.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 11"
      },
      {
        "question": "Was Mr McArdle justified in sending a young reporter to meet Challenger?",
        "questionAr": "هل كان \"McArdle\" محقًا في إرسال صحفي شاب لمقابلة \"Challenger\"؟",
        "answer": "Maybe he was justified because Malone asked for a difficult assignment, but he should also have considered Challenger's hostility towards reporters.",
        "answerAr": "كان محقًا جزئيًا لأن \"Malone\" طلب مهمة صعبة، لكن كان ينبغي أن يراعي أيضًا عداء \"Challenger\" للصحفيين.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 12"
      },
      {
        "question": "Which matters more for a reporter: obtaining a story or behaving honestly?",
        "questionAr": "أيهما أهم للصحفي: الحصول على خبر أم التصرف بنزاهة؟",
        "answer": "Honest behavior matters more because reporting must be trustworthy. A story obtained through deception can harm people and reduce public trust.",
        "answerAr": "السلوك الأمين أهم لأن الصحافة يجب أن تكون موثوقة. فالخبر الذي يُنال بالخداع قد يضرّ بالناس ويقلل ثقة الجمهور.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 12"
      },
      {
        "question": "Is Gladys a positive influence on Malone at the beginning of the story?",
        "questionAr": "هل تُعدّ \"Gladys\" تأثيرًا إيجابيًا على \"Malone\" في بداية القصة؟",
        "answer": "Justify: Yes, overall, although her influence is initially intervened with \"Malone's\" desire to impress her. Reason: Her definition of courage gives him a clearer goal and pushes him to seek a challenge. Evidence: She says bravery means facing danger for reasons of character; afterward, he decides \"London\" is too safe and asks \"Mr. McArdle\" for a dangerous assignment.",
        "answerAr": "Justify: نعم، بشكل عام، رغم أن تأثيرها عليه في البداية كان مرتبطًا أيضًا برغبة \"Malone\" في إثارة إعجابها. Reason: يمنحه تعريفها للشجاعة هدفًا أكثر وضوحًا، ويدفعه إلى البحث عن تحدٍّ حقيقي. Evidence: قالت \"Gladys\" إن الشجاعة تعني مواجهة الخطر بدافع من قوة الشخصية؛ وبعد ذلك يقرر \"Malone\" أن لندن آمنة أكثر من اللازم، ويطلب من Mr. McArdle مهمة خطرة.",
        "type": "jre-suggested",
        "source": "المعاصر — دليل القصة، ص 12"
      },
      {
        "question": "Is Malone truly ready for the kind of adventure he is seeking by the end of this chapter?",
        "questionAr": "هل \"Malone\" مستعد حقًا لنوع المغامرة التي يسعى إليها بحلول نهاية هذا الفصل؟",
        "answer": "Justify: Only partly. Reason: He has energy and initiative, but he is inexperienced and willing to use risky deception. Evidence: He actively seeks a dangerous assignment and consults \"Tarp Henry\", yet he copies scientific information he barely understands and walks into a meeting after several warnings.",
        "answerAr": "Justify: إلى حد ما فقط. Reason: لديه طاقة وروح مبادرة، لكنه يفتقر إلى الخبرة ومستعد لاستخدام الخداع الذي قد يعرّضه للمخاطر. Evidence: يسعى بنفسه إلى الحصول على مهمة خطرة ويستشير \"Tarp Henry\"، لكنه في الوقت نفسه ينسخ معلومات علمية لا يكاد يفهمها، ويذهب إلى مقابلة رغم تلقيه عدة تحذيرات.",
        "type": "jre-suggested",
        "source": "المعاصر — دليل القصة، ص 13"
      },
      {
        "question": "Which explanation best shows why \"Malone\" changes direction after \"Gladys\" explains her idea of courage?",
        "questionAr": "أي تفسير يوضح بصورة أفضل لماذا يغيّر \"Malone\" اتجاه حياته بعد أن توضح \"Gladys\" فكرتها عن الشجاعة؟",
        "answer": "Justify: Her words give \"Malone\" a new purpose, although his first reaction is partly personal. Reason: He connects courage with facing danger and decides that ordinary life in \"London\" is too safe. Evidence: He leaves disappointed but excited, then asks \"Mr. McArdle\" for a dangerous assignment.",
        "answerAr": "Justify: تمنح كلمات \"Gladys\" \"Malone\" هدفًا جديدًا، مع أن رد فعله الأول يكون شخصيًا جزئيًا. Reason: يربط الشجاعة بمواجهة الخطر ويقرر أن الحياة العادية في «لندن» آمنة أكثر مما يريد. Evidence: يغادر وهو محبط لكنه متحمس، ثم يطلب من «السيد McArdle» مهمة خطرة.",
        "type": "jre-suggested",
        "source": "المعاصر — دليل القصة، ص 13"
      },
      {
        "question": "If \"Malone\" had introduced himself openly as a reporter at the door, what would be the most suitable response based on what happens to \"Challenger\"?",
        "questionAr": "إذا قدم \"Malone\" نفسه عند الباب بصراحة على أنه صحفي، فما الاستجابة الأنسب استنادًا إلى ما يحدث مع \"Challenger\"؟",
        "answer": "Justify: He would probably need another respectful method to earn a hearing. Reason: \"Challenger's\" hostility to journalists makes a direct, unprepared approach unlikely to succeed. Evidence: Reporters are often thrown out, and \"Malone\" expects an honest introduction to end the interview before it begins.",
        "answerAr": "Justify: كان سيحتاج على الأرجح إلى وسيلة أخرى محترمة للحصول على فرصة للحديث. Reason: عداء \"Challenger\" للصحفيين يجعل الاقتراب المباشر من دون استعداد صعب النجاح. Evidence: الصحفيون يُطردون كثيرًا وأن \"Malone\" يتوقع أن يؤدي التعارف الصريح إلى انتهاء المقابلة قبل أن تبدأ.",
        "type": "jre-suggested",
        "source": "المعاصر — دليل القصة، ص 14"
      },
      {
        "question": "Describe Malone's life at the beginning of the chapter.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "What does Gladys mean by true courage?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "How does Gladys's response affect Malone?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "Do you think Malone is satisfied with his life at the beginning of the chapter? Why/Why not?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "Do you agree with Gladys's idea of \"true courage\"? Justify your answer.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "Was Malone right to ask Mr. McArdle for a dangerous assignment? Justify your answer.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "Do you think Challenger deserves his reputation for being difficult? Give reasons for your judgment.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "How reliable do you think Henry's description of Challenger is? Give evidence from the chapter.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "Do you think Malone's method of getting an appointment with Challenger was clever or dishonest? Justify your judgment.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "By the end of the chapter, do you think Malone has shown true courage or is he mainly trying to impress Gladys? Justify your judgment with evidence from the chapter.",
        "answer": null,
        "type": "summative-jre",
        "source": "المعاصر — دليل القصة، ص 15"
      },
      {
        "question": "Was Mr McArdle right to give Malone the opportunity to meet Challenger? Justify your answer with evidence from the chapter.",
        "answer": null,
        "type": "summative-jre",
        "source": "المعاصر — دليل القصة، ص 16"
      }
    ]
  },
  {
    "chapter": 2,
    "title": "Professor Challenger's Secret",
    "pdfPages": "17-27",
    "points": [],
    "vocabulary": [
      {
        "word": "admit (v)",
        "meaningAr": "يعترف",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "swell (v)",
        "meaningAr": "يتورم",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "attitude (n)",
        "meaningAr": "موقف / اتجاه",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "cliff (n)",
        "meaningAr": "جرف صخري",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "credibility (n)",
        "meaningAr": "مصداقية",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "dismiss (v)",
        "meaningAr": "يرفض / يستبعد",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "belongings (n)",
        "meaningAr": "مقتنيات",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "illustration (n)",
        "meaningAr": "رسم توضيحي",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "isolated (adj)",
        "meaningAr": "معزول",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "magnifying glass (n)",
        "meaningAr": "عدسة مكبرة",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "membrane (n)",
        "meaningAr": "غشاء",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "plateau (n)",
        "meaningAr": "هضبة",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "prehistoric (adj)",
        "meaningAr": "من عصور ما قبل التاريخ",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "pterodactyl (n)",
        "meaningAr": "تيروداكتيل (ديناصور مُجنح ضخم)",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "respect (n)",
        "meaningAr": "احترام",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "skepticism (n)",
        "meaningAr": "شك",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "sketchbook (n)",
        "meaningAr": "دفتر رسم",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "stegosaurus (n)",
        "meaningAr": "ستيجوصور (ديناصور مُصفَّح آكل للعُشب)",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "theory (n)",
        "meaningAr": "نظرية",
        "source": "المعاصر — دليل القصة، ص 18"
      },
      {
        "word": "zoology (n)",
        "meaningAr": "علم الحيوان",
        "source": "المعاصر — دليل القصة، ص 18"
      }
    ],
    "practice": [
      {
        "question": "Who was Malone really?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 19"
      },
      {
        "question": "What did Challenger ask Malone to promise?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 20"
      },
      {
        "question": "What did one picture in the sketchbook show?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 20"
      },
      {
        "question": "Why were most of Challenger's photographs damaged?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 20"
      },
      {
        "question": "Why does Challenger become angry when Malone reveals that he is a journalist?",
        "questionAr": "لماذا يغضب \"Challenger\" عندما يكشف \"Malone\" أنه صحفي؟",
        "answer": "Because he believes that journalists and the public laugh at his claims before listening to the evidence.",
        "answerAr": "لأنه يعتقد أن الصحفيين والجمهور يسخرون من أقواله قبل الاستماع إلى الأدلة.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 22"
      },
      {
        "question": "Why does Challenger invite Malone back into the house after their fight?",
        "questionAr": "لماذا قام \"Challenger\" بدعوة \"Malone\" للعودة إلى المنزل بعد شجارهما؟",
        "answer": "Because Malone admits that the fight was partly his fault and refuses to press charges. This changes Challenger's anger into respect.",
        "answerAr": "لأن \"Malone\" اعترف بأن الشجار كان خطأه جزئيًا ورفض رفع دعوى. وهذا حوّل غضب \"Challenger\" منه إلى احترام.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 22"
      },
      {
        "question": "Explain Challenger's theory about how prehistoric animals could have survived on the isolated plateau.",
        "questionAr": "اشرح نظرية \"Challenger\" حول كيفية نجاة حيوانات من عصور ما قبل التاريخ على الهضبة المعزولة.",
        "answer": "He believes that the high cliffs cut the plateau off from the surrounding world, allowing plants and animals that disappeared elsewhere to survive in isolation.",
        "answerAr": "إنه يعتقد أن المنحدرات العالية عزلت الهضبة عن العالم المحيط، مما سمح للنباتات والحيوانات التي اختفت في أماكن أخرى بالنجاة في عزلة.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 22"
      },
      {
        "question": "Why does Challenger refuse to reveal the exact location of the plateau?",
        "questionAr": "لماذا يرفض \"Challenger\" كشف الموقع المحدد للهضبة؟",
        "answer": "Because people laughed at him, accused him of faking evidence, and demanded exact directions after his return to London.",
        "answerAr": "يرفض لأن الناس سخروا منه واتهموه بتزوير الأدلة وطالبوه بإرشادات دقيقة بعد عودته إلى \"London\".",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 22"
      },
      {
        "question": "Why does Malone begin to believe in Challenger's story?",
        "questionAr": "لماذا يبدأ \"Malone\" في تصديق قصة \"Challenger\"؟",
        "answer": "He sees several connected pieces of evidence and becomes convinced that Challenger is certain and sincere about what he saw.",
        "answerAr": "لقد رأى عدة أدلة مترابطة واقتنع بأن \"Challenger\" متيقن وصادق بشأن ما رآه.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 22"
      },
      {
        "question": "If you were Malone, what would you do after realizing that your false identity had been discovered?",
        "questionAr": "لو كنت مكان \"Malone\" ماذا ستفعل بعد أن تدرك أن هويتك الزائفة قد اكتُشفت؟",
        "answer": "I would admit the truth, apologize for the deception, explain my purpose respectfully, and accept responsibility for my actions.",
        "answerAr": "سأعترف بالحقيقة، وأعتذر عن الخداع، وأشرح هدفي باحترام، وأتحمل مسؤولية أفعالي.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 22"
      },
      {
        "question": "Explain how Maple White's sketchbook, the damaged photograph, and the wing fragment support Challenger's claim.",
        "questionAr": "اشرح كيف يدعم دفتر رسم \"Maple White\" والصورة التالفة وقطعة الجناح فرضية \"Challenger\".",
        "answer": "The sketchbook shows the cliffs and a prehistoric-looking animal, the photograph shows the same location and a dark winged shape, and the fragment provides physical evidence of an unusual creature.",
        "answerAr": "يُظهر دفتر الرسم المنحدرات وحيوانات تبدو من عصور ما قبل التاريخ، وتُظهر الصورة المكان نفسه وشكلًا داكنًا ذا أجنحة، وتقدّم القطعة دليلًا ماديًا على مخلوق غير عادي.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 23"
      },
      {
        "question": "Analyze how Challenger's difficult personality can make people doubt a story that may actually be true.",
        "questionAr": "حلّل كيف يمكن لشخصية \"Challenger\" الصعبة أن تجعل الناس يشكّون في قصة قد تكون صحيحة بالفعل.",
        "answer": "His anger and pride make him seem unreliable or defensive. As a result, people may judge his personality instead of examining his evidence fairly.",
        "answerAr": "إن غضبه وكبرياءه تجعل الناس يرونه غير موثوق أو دفاعيًا. ونتيجة لذلك، قد يحكمون على شخصيته بدلًا من فحص أدلته بشفافية.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 23"
      },
      {
        "question": "Analyze how Malone's attitude changes from skepticism to growing belief.",
        "questionAr": "حلّل كيف يتغير موقف \"Malone\" من الشك إلى التصديق المتزايد.",
        "answer": "At first, Malone says that a man can draw anything and suggests that the creature is a bird or a bat. After seeing the connected evidence and Challenger's certainty, he begins to believe the story.",
        "answerAr": "في البداية، يقول \"Malone\" إن الرجل يمكن أن يرسم أي شيء، ويقترح أن المخلوق طائر أو خفاش. وبعد رؤية الأدلة المترابطة ويقين \"Challenger\"، يبدأ في تصديق القصة.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 23"
      },
      {
        "question": "Why are the different pieces of evidence more convincing together than any one piece would be alone?",
        "questionAr": "لماذا تكون الأدلة المختلفة مجتمعةً أكثر إقناعًا مما تكون عليه أي قطعة منفردة؟",
        "answer": "Each item alone could be explained in a way, but the drawing, photograph, and wing fragment support the same idea from different directions.",
        "answerAr": "يمكن تفسير كل عنصر منفرد بتفسير آخر، لكن الرسم والصورة وقطعة الجناح تدعم الفكرة نفسها من جوانب مختلفة.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 23"
      },
      {
        "question": "Compare Challenger's reaction in front of the policeman with his reaction after Malone refuses to press charges.",
        "questionAr": "قارن بين رد فعل \"Challenger\" أمام الشرطي وردّه بعد أن يرفض \"Malone\" رفع دعوى.",
        "answer": "At first, Challenger is angry and violent. After Malone accepts part of the blame, Challenger becomes respectful, serious, and willing to share his secret.",
        "answerAr": "في البداية، يكون \"Challenger\" غاضبًا وعنيفًا. وبعد أن قبل \"Malone\" أن يتحمل جزءًا من اللوم، أصبح \"Challenger\" محترمًا وجادًا ومستعدًا لمشاركة سره.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 23"
      },
      {
        "question": "Was Malone's decision not to press charges a wise one?",
        "questionAr": "هل كان قرار \"Malone\" بعدم رفع دعوى قرارًا حكيمًا؟",
        "answer": "Yes. He recognized that he had deceived Challenger and accepted responsibility. His decision also helped calm the situation and led to a more honest conversation.",
        "answerAr": "نعم. فقد أدرك أنه خدع \"Challenger\" وتحمل المسؤولية. كما ساعد قراره على تهدئة الموقف وأدى إلى حديث أكثر صدقًا.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 23"
      },
      {
        "question": "Evaluate Challenger's decision to keep the exact location of the plateau secret. Was he justified? Give reasons.",
        "questionAr": "قيّم قرار \"Challenger\" إبقاء الموقع المحدد للهضبة سرًا. هل كان مبررًا؟ قدّم أسبابًا.",
        "answer": "He was partly justified because people had laughed at him and might misuse the location. However, keeping it secret also makes scientific testing difficult and increases doubt.",
        "answerAr": "كان مبررًا جزئيًا لأن الناس سخروا منه وقد يسيئون استخدام الموقع. لكن إبقاءه سرًا يجعل الاختبار العلمي صعبًا أيضًا ويزيد الشك.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 24"
      },
      {
        "question": "Evaluate the effect of Challenger's violent behavior on his scientific credibility. Does it weaken his case? Explain.",
        "questionAr": "قيّم أثر سلوك \"Challenger\" العنيف في مصداقيته العلمية. هل يضعف أطروحاته؟ وضح ذلك.",
        "answer": "Yes, it weakens his credibility because it makes him appear uncontrolled and hostile. However, his behavior does not automatically make his evidence false.",
        "answerAr": "نعم، يضعف سلوكه مصداقيته لأنه يجعله يبدو غير مسيطر على نفسه وعدائيًا. لكن سلوكه لا يجعل أدلته كاذبة تلقائيًا.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 24"
      },
      {
        "question": "Is Malone justified in starting to believe Challenger? Why / Why not?",
        "questionAr": "هل كان \"Malone\" مُحقًا في البدء بتصديق \"Challenger\"؟ لما / لما لا؟",
        "answer": "Yes, cautiously. The evidence isn't perfect, but several items support one another, and Challenger seems genuinely certain about what he saw.",
        "answerAr": "نعم، ولكن بحذر. الأدلة ليست كاملة، لكن عدة عناصر تدعم بعضها بعضًا، ويبدو \"Challenger\" متيقنًا بصدقٍ مما رآه.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 24"
      },
      {
        "question": "Should Challenger have spoken more calmly to critics in London? Why / Why not?",
        "questionAr": "هل كان ينبغي على \"Challenger\" أن يتحدث بهدوء أكبر مع منتقديه في \"London\"؟ لما / لما لا؟",
        "answer": "Yes. A calm explanation and openness to questions would have helped people focus on the evidence instead of his temper.",
        "answerAr": "نعم. كان الشرح الهادئ والانفتاح على الأسئلة سيساعدان الناس على التركيز في الأدلة بدلًا من مزاجه الحاد.",
        "type": "open-ended-model-answer",
        "source": "المعاصر — دليل القصة، ص 24"
      },
      {
        "question": "Is Malone justified in believing Challenger by the end of the chapter?",
        "questionAr": "هل كان \"Malone\" مُحقًا في تصديق Challenger بحلول نهاية الفصل؟",
        "answer": "Justify: Yes, Malone is justified in believing Challenger's claims. Reason: Although Malone is initially skeptical of the aggressive professor, the physical and visual evidence Challenger presents logically supports the existence of the lost world. Evidence: Challenger shows Malone Maple White's sketchbook, which contains a drawing of a stegosaurus, a damaged photograph of the plateau with a strange creature, and a physical wing bone of a pterodactyl.",
        "answerAr": "Justify: نعم، كان Malone مُحقًا في تصديق ادعاءات Challenger. Reason: على الرغم من أن Malone كان متشككًا في البداية تجاه الأستاذ العدواني، فإن الأدلة المادية والمرئية التي قدّمها Challenger تدعم منطقيًا وجود العالم المفقود. Evidence: يعرض Challenger على Malone دفتر رسومات Maple White الذي يحتوي على رسم لـ stegosaurus، وصورة تالفة للهضبة يظهر فيها مخلوق غريب، وعظمة جناح مادية لبتيروداكتيل.",
        "type": "jre-suggested",
        "source": "المعاصر — دليل القصة، ص 24"
      },
      {
        "question": "Can Challenger be considered a trustworthy scientist despite his rude and aggressive behavior?",
        "questionAr": "هل يمكن اعتبار Challenger عالمًا جديرًا بالثقة رغم سلوكه الفظ والعدواني؟",
        "answer": "Justify: Yes, Challenger can still be considered a trustworthy scientist despite his bad temper. Reason: A person's personality does not determine the validity of their scientific discoveries. Scientific claims should be judged by facts and evidence, not by whether the scientist is polite or friendly. Evidence: Challenger has physical evidence such as the pterodactyl wing bone and the photograph. He also offers a logical explanation: the plateau's isolation may have preserved prehistoric life.",
        "answerAr": "Justify: نعم، لا يزال من الممكن اعتبار Challenger عالمًا جديرًا بالثقة رغم سوء طباعه. Reason: لا تحدد شخصية الإنسان صحة اكتشافاته العلمية. فالحكم على الادعاءات العلمية يعتمد على الحقائق والأدلة، وليس على ما إذا كان العالم مهذبًا أو ودودًا. Evidence: يمتلك Challenger أدلة مادية مثل عظمة جناح التيروداكتيل والصورة. كما يقدم تفسيرًا منطقيًا مفاده أن عزلة الهضبة ربما حافظت على حياة من عصور ما قبل التاريخ.",
        "type": "jre-suggested",
        "source": "المعاصر — دليل القصة، ص 25"
      },
      {
        "question": "Explain: Why does Malone refuse to press charges against Challenger? What does this reveal about Malone's character?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Analyze: How does Challenger's attitude towards Malone change after Malone refuses to press charges? What causes this change?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Evaluate: How important is Maple White to the development of Challenger's discovery? Explain your answer.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Analyze: How does the contrast between the early pages and the later drawings in Maple White's sketchbook create mystery?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Explain: What does the unusual animal in Maple White's drawing suggest about what he may have discovered?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Analyze: How does Challenger's journey along Maple White's route strengthen his belief that the sketchbook is truthful?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Explain: Why does Challenger use a magnifying glass to examine the photograph? How does it help him support his argument?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Evaluate: How convincing is Challenger's theory about the plateau? Support your evaluation with evidence from the chapter.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "Analyze: How and why does Malone's opinion of Challenger change by the end of the chapter?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "How do \"Challenger's\" field journey and \"Maple White's\" sketchbook work together to produce the case for a lost plateau?",
        "answer": null,
        "type": "summative-jre",
        "source": "المعاصر — دليل القصة، ص 26"
      },
      {
        "question": "What is the strongest cause of \"Malone's\" change of mind: \"Challenger's\" personality or the combined evidence?",
        "answer": null,
        "type": "summative-jre",
        "source": "المعاصر — دليل القصة، ص 27"
      }
    ]
  },
  {
    "chapter": 3,
    "title": "The Expedition Is Chosen",
    "pdfPages": "28-32 (partial — chapter continues beyond page 32)",
    "points": [],
    "vocabulary": [
      {
        "word": "accept (ed) (v)",
        "meaningAr": "يقبل",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "accompany (ied) (v)",
        "meaningAr": "يرافق",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "assignment (n)",
        "meaningAr": "مهمة",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "committee (n)",
        "meaningAr": "لجنة",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "companion (n)",
        "meaningAr": "رفيق",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "compensate (d) (v)",
        "meaningAr": "يعوض",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "determination (n)",
        "meaningAr": "إصرار",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "dispute (n)",
        "meaningAr": "خلاف / نزاع",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "doubt (ed) (v)",
        "meaningAr": "يشك",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "envelope (n)",
        "meaningAr": "ظرف",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "expedition (n)",
        "meaningAr": "بعثة / رحلة استكشافية",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "explorer (n)",
        "meaningAr": "مستكشف",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "guide (n)",
        "meaningAr": "مرشد",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "indigenous",
        "meaningAr": "من السكان الأصليين",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "investigate (d) (v)",
        "meaningAr": "يحقق / يفحص",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "loyal (adj)",
        "meaningAr": "مخلص",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "motion (n)",
        "meaningAr": "اقتراح",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "pressure (n)",
        "meaningAr": "ضغط",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "skeptical (adj)",
        "meaningAr": "متشكك",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "sealed (adj)",
        "meaningAr": "مغلق بإحكام",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "steam launch (n)",
        "meaningAr": "قارب بخاري",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "volunteer (v)",
        "meaningAr": "يتطوع",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "waterways (n)",
        "meaningAr": "ممرات مائية",
        "source": "المعاصر — دليل القصة، ص 29"
      },
      {
        "word": "willing (adj)",
        "meaningAr": "مستعد / لديه الرغبة",
        "source": "المعاصر — دليل القصة، ص 29"
      }
    ],
    "practice": [
      {
        "question": "What was Lord John famous as?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 31"
      },
      {
        "question": "What did Lord John want to know about Malone?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 31"
      },
      {
        "question": "Who led the powerful rubber-trading group?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 31"
      },
      {
        "question": "What was inside the envelope?",
        "answer": null,
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 32"
      },
      {
        "question": "(SB) What does Challenger tell the reporters about his decision to form an expedition with people who have different personalities?",
        "answer": "Because an expedition needs different strengths. Challenger wants people who can think, people who can act, and people who can record what happens. Each person brings a skill that the others do not have, so the team can face different kinds of danger.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 33"
      },
      {
        "question": "(SB) How does the writer show that Malone is both a journalist and a member of the expedition team?",
        "answer": "Malone joins the journey, shares its dangers, and helps the team, while he also observes carefully, asks questions, and records what happens so that he can write about it later.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 33"
      },
      {
        "question": "What part does Lord John play in choosing the members of the expedition?",
        "answer": "Lord John helps to choose the members because he knows what a dangerous journey needs. He looks for courage, practical skill, and experience, not only for scientific knowledge.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 33"
      },
      {
        "question": "How does the writer show that Lord John is both brave and careful?",
        "answer": "Lord John faces danger without fear, but he also plans, watches, and prepares. He is ready to act quickly, yet he does not take foolish risks.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 33"
      },
      {
        "question": "Why does Summerlee decide to join the expedition even though he doubts Challenger's claims?",
        "answer": "Summerlee joins because he wants to test Challenger's claims for himself. He believes that the only way to prove or disprove the story is to see the evidence with his own eyes.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 33"
      },
      {
        "question": "(SB) How does the writer show that the journey across the Atlantic is both ordinary and important?",
        "answer": "The crossing is described as a normal sea journey, with ordinary days on the ship, but it is also the first step of a great adventure. It gives the team time to prepare and to know each other before the real danger begins.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 34"
      },
      {
        "question": "How does the writer show that the different personalities in the team will affect the journey?",
        "answer": "The writer shows that Challenger's confidence, Summerlee's doubt, Lord John's calm courage, and Malone's curiosity create both strength and tension. Their differences help them solve problems, but they also cause arguments.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 34"
      },
      {
        "question": "What advice would you give the team about working together during a long and dangerous journey?",
        "answer": "I would advise them to listen to each other, share decisions, respect different skills, and settle disagreements calmly. They should agree on clear roles and keep their main goal in mind.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 34"
      },
      {
        "question": "Analyze how the writer creates a feeling of tension when the team arrives in South America.",
        "answer": "The writer creates tension through the strange heat, the thick forest, the unknown sounds, and the feeling that danger is near. The team moves from the familiar world of the ship into a place they cannot control.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 34"
      },
      {
        "question": "(SB) Analyze how the writer uses the character of Malone to connect the reader to the expedition.",
        "answer": "Malone is an ordinary young man who asks the questions the reader would ask. Through his eyes, the reader sees the strange world for the first time and shares his surprise, fear, and excitement.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 34"
      },
      {
        "question": "Analyze how the writer uses the description of the Atlantic crossing to prepare the reader for the journey into the jungle.",
        "answer": "The calm crossing is a contrast to the jungle that follows. It shows the team at ease before the danger, so the change to heat, forest, and wild animals feels stronger and more frightening.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 35"
      },
      {
        "question": "Analyze the role of scientific argument in shaping the relationships between the explorers.",
        "answer": "Scientific argument brings Challenger and Summerlee into conflict, but it also drives the expedition forward. Their disagreement forces the team to look for proof, and it shapes how each man is seen by the others.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 35"
      },
      {
        "question": "Evaluate how effectively the writer introduces the expedition team before the journey into the jungle.",
        "answer": "The introduction is effective because each member is shown through action and speech, not only through description. The reader understands their strengths and weaknesses before the danger begins.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 35"
      },
      {
        "question": "Evaluate whether Challenger's way of leading the expedition helps or harms the team's chances of success.",
        "answer": "His strong leadership gives the team direction and confidence, which helps them. However, his pride and refusal to listen can cause danger, so his leadership is both a strength and a weakness.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 35"
      },
      {
        "question": "Evaluate the idea that a successful expedition depends more on teamwork than on scientific knowledge.",
        "answer": "Teamwork is more important in danger, because knowledge alone cannot carry supplies, cross rivers, or face wild animals. Scientific knowledge gives the journey its purpose, but only teamwork keeps the explorers alive.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 35"
      },
      {
        "question": "Evaluate how the writer balances adventure and scientific discussion in this chapter.",
        "answer": "The writer balances them well. The adventure moves the story forward, while the scientific discussion gives it meaning. Neither part is too long, so the reader stays interested in both.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 36"
      },
      {
        "question": "Evaluate whether Malone is a reliable narrator of the expedition's story.",
        "answer": "Malone is mostly reliable because he records what he sees honestly and admits when he does not understand something. However, he is young and inexperienced, so his judgments are sometimes shaped by excitement or fear.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 36"
      },
      {
        "question": "Evaluate how the writer uses the relationship between Challenger and Summerlee to create interest in the story.",
        "answer": "Their opposite characters create constant tension: Challenger is confident and forceful, while Summerlee is cautious and doubtful. The reader wants to know who is right, and this question keeps the story moving.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 36"
      },
      {
        "question": "Evaluate whether sharing information about an expedition before it begins helps or harms its chances of success.",
        "answer": "Sharing information can help by gaining support and useful advice, but it can also harm the expedition by inviting doubt, ridicule, or rivals. The team must choose carefully what to share and with whom.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 36"
      },
      {
        "question": "JRE 1. Does 'Challenger's' decision to include people with different personalities help the expedition?",
        "answer": "Justify: Yes. | Reason: It brings different strengths to the team. | Evidence: Challenger wants people who can think, people who can act, and people who can record what happens, so that each member can help in a different way.",
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 36"
      },
      {
        "question": "JRE 2. Does the writer show 'Malone' as both a journalist and a member of the expedition team?",
        "answer": "Justify: Yes. | Reason: He records the expedition while he takes part in it. | Evidence: Malone travels with the team, shares its dangers, and at the same time observes, asks questions, and writes down what he sees for his newspaper.",
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 37"
      },
      {
        "question": "Summative 1. Explain why Challenger chooses an expedition team with different personalities.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 2. Analyze the part played by Lord John in preparing the expedition.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 3. Explain how the writer uses Malone to help the reader understand the expedition.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 4. Analyze how the Atlantic crossing helps the reader to understand the characters.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 5. Evaluate the importance of scientific argument in this chapter.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 6. Analyze how the writer creates tension as the team reaches South America.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 7. Explain the importance of teamwork in a dangerous expedition.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 8. Evaluate whether Malone's role as a journalist helps or harms the expedition.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 9. Analyze how the characters' differences affect their relationships during the journey.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 10. Evaluate Challenger's leadership at this stage of the story.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 11. Explain how the writer prepares the reader for the journey into the jungle.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative 12. Evaluate the writer's use of the relationship between Challenger and Summerlee.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative JRE 1. How does Challenger's choice of team members affect the expedition's chances of success?",
        "answer": null,
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 38"
      },
      {
        "question": "Summative JRE 2. Is Malone presented as a reliable narrator of the expedition?",
        "answer": null,
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 39"
      },
      {
        "question": "Summative JRE 3. Does the writer balance adventure and scientific discussion successfully in this chapter?",
        "answer": null,
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 39"
      }
    ]
  },
  {
    "chapter": 4,
    "title": "Into the Unknown",
    "pdfPages": "40-50",
    "points": [
      "The Esmeralda could not continue because of the rapids, so the explorers continued by canoe.",
      "Later, they had to leave the canoes because the water was too shallow, so they continued on foot.",
      "Their path became harder: dense bamboo, rising land, and the strange sounds of the forest.",
      "Lord John used his field glasses and studied the way ahead carefully.",
      "A strange flying creature appeared. Challenger believed it was a pterodactyl, but Summerlee thought it was only a large bird.",
      "They saw red cliffs which matched Maple White's drawing, and this proved that they were on the right track.",
      "The explorers had to cross a wide chasm to reach the plateau.",
      "Lord John discovered a way across: they climbed the rock tower, cut a tree, and made it fall across the chasm to form a bridge.",
      "All four explorers crossed the bridge and stood on the plateau for the first time.",
      "Gomez pushed the tree away, so the explorers were trapped on the plateau.",
      "Zambo remained loyal. He climbed the opposite tower and promised to help the explorers from below."
    ],
    "vocabulary": [
      {
        "word": "ammunition (n)",
        "meaningAr": "ذخيرة",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "barely (adv)",
        "meaningAr": "بالكاد - بصعوبة شديدة",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "betrayal (n)",
        "meaningAr": "خيانة",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "canoe (n)",
        "meaningAr": "قارب صغير",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "chasm (n)",
        "meaningAr": "هوة / شق عميق",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "compass (n)",
        "meaningAr": "بوصلة",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "cracks (n)",
        "meaningAr": "شقوق / تصدعات",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "deliberately (adv)",
        "meaningAr": "عمدًا",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "dense (adj)",
        "meaningAr": "كثيف",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "orchids (n)",
        "meaningAr": "زهور الأوركيدا",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "flap (ped) (v)",
        "meaningAr": "يرفرف",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "exhausted (adj)",
        "meaningAr": "منهك",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "field glasses (n)",
        "meaningAr": "منظار ميداني",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "loyalty (n)",
        "meaningAr": "إخلاص",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "puma (n)",
        "meaningAr": "أسد الجبال",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "steam launch (n)",
        "meaningAr": "قارب نجاة صغير",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "shallow (adj)",
        "meaningAr": "ضحل",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "slopes (n)",
        "meaningAr": "منحدرات",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "tree-ferns (n)",
        "meaningAr": "السراخس الشجرية",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "rapid (n)",
        "meaningAr": "منحدر مائي سريع",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "rifle (n)",
        "meaningAr": "بندقية",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "tributary (n)",
        "meaningAr": "رافد نهري",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "triumph (n)",
        "meaningAr": "انتصار",
        "source": "المعاصر — دليل القصة، ص 41"
      },
      {
        "word": "vegetation (n)",
        "meaningAr": "غطاء نباتي",
        "source": "المعاصر — دليل القصة، ص 41"
      }
    ],
    "practice": [
      {
        "question": "Suggested 1. What kind of man was Lord John?",
        "answer": "He was a sportsman.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 42"
      },
      {
        "question": "Suggested 2. What seemed to be the only dangerous animal in the forest?",
        "answer": "The puma seemed to be the only dangerous animal in the forest.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 42"
      },
      {
        "question": "Suggested 3. What did the explorers do when they reached the cliffs and the river?",
        "answer": "They reached the cliffs and crossed the river.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 43"
      },
      {
        "question": "Suggested 4. What did the explorers use to get food and ammunition across the gap?",
        "answer": "We used a thin rope to pull food and ammunition across the gap.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 45"
      },
      {
        "question": "(SB) Explain why the explorers leave the Esmeralda and continue by canoe and later on foot.",
        "questionAr": "١. اشرح لماذا يترك المستكشفون “Esmeralda” ويواصلون بالقوارب الصغيرة ثم سيرًا على الأقدام.",
        "answer": "They leave the Esmeralda because rapids prevent the steam launch from continuing. Later, the water becomes too shallow for canoes, so they must continue on foot.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 45"
      },
      {
        "question": "(SB) Explain how the explorers use the tree on the rock tower to reach the plateau.",
        "questionAr": "٢. كيف يستخدم المستكشفون الشجرة التي على البرج الصخري للوصول إلى الهضبة.",
        "answer": "They climb the tower, cut the tree in the correct direction, and make it fall across the chasm so that its trunk becomes a bridge.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 45"
      },
      {
        "question": "Why does Challenger want the location of the plateau to remain secret?",
        "questionAr": "٣. لماذا يريد “Challenger” أن يبقى موقع الهضبة سرًا؟",
        "answer": "Because he fears that careless visitors could destroy a place that science has barely discovered.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 45"
      },
      {
        "question": "Why does Summerlee refuse to accept that the flying creature is a pterodactyl?",
        "questionAr": "٤. لماذا يرفض “Summerlee” قبول أن المخلوق الطائر “pterodactyl”؟",
        "answer": "Because he remains skeptical and believes that the creature may simply be a large bird.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 45"
      },
      {
        "question": "Why is the sight of the red cliffs important to the explorers?",
        "questionAr": "٥. لماذا تُعد رؤية الجروف الصخرية الحمراء مهمة للمستكشفين؟",
        "answer": "Because the cliffs match Maple White's drawing and confirm that Challenger has led them to the right place.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 46"
      },
      {
        "question": "If you were part of the expedition, what safety rule would you suggest before crossing the tree bridge?",
        "questionAr": "٦. لو كنت جزءًا من البعثة، فما قاعدة السلامة التي تقترحها قبل عبور جسر الشجرة؟",
        "answer": "I would suggest crossing one person at a time, carrying loads carefully, and using a safety rope if possible.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 46"
      },
      {
        "question": "How should a group respond when its planned route becomes impossible?",
        "questionAr": "٧. كيف ينبغي لمجموعة أن تتصرف عندما يصبح طريقها المخطط له مستحيلًا؟",
        "answer": "The group should assess the danger, consult people with experience, choose a safer alternative, and keep essential supplies.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 46"
      },
      {
        "question": "Why does the journey become more difficult at each stage?",
        "questionAr": "٨. لماذا تصبح الرحلة أكثر صعوبة في كل مرحلة؟",
        "answer": "The expedition first faces rapids, then shallow water, then dense bamboo and rising land, and finally the almost vertical cliffs around the plateau.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 46"
      },
      {
        "question": "(SB) Analyze how the sighting of the strange flying creature develops the conflict between evidence and skepticism.",
        "questionAr": "٩. حلّل كيف تطوّر رؤية المخلوق الطائر الغريب الصراع بين الدليل والشك.",
        "answer": "Challenger treats the sighting as proof of a pterodactyl, while Summerlee calls it a large bird. Lord John gives a careful middle view: he cannot identify it, but he knows it does not look like any bird he has seen.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 46"
      },
      {
        "question": "(SB) How are Zambo and Gomez presented as contrasting examples of loyalty and betrayal?",
        "questionAr": "١٠. كيف يُقدَّم “Zambo” و“Gomez” مثالين متضادين للإخلاص والخيانة؟",
        "answer": "Gomez secretly destroys the bridge and traps the explorers because he wants revenge. In contrast, Zambo remains below, offers help, and promises to support them in every possible way.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 47"
      },
      {
        "question": "Compare Challenger's and Summerlee's responses after reaching the plateau.",
        "questionAr": "١١. قارن بين رد فعل كلٍّ من “Challenger” و“Summerlee” بعد الوصول إلى الهضبة.",
        "answer": "Challenger feels triumphant because the place supports his claim. Summerlee agrees to begin the investigation but still refuses to predict its conclusion.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 47"
      },
      {
        "question": "(SB) Evaluate the explorers' decision to cross the tree bridge. Was the scientific goal worth the physical risk? Give reasons.",
        "questionAr": "١٢. قيّم قرار المستكشفين عبور جسر الشجرة. هل كان الهدف العلمي يستحق المخاطرة الجسدية؟ اذكر أسبابًا.",
        "answer": "The decision is understandable because the plateau may contain important scientific evidence. However, the risk is extremely high, so they should cross only with careful planning and safety measures.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 47"
      },
      {
        "question": "Was Challenger right to keep the route secret from outsiders?",
        "questionAr": "١٣. هل كان “Challenger” محقًّا في إبقاء الطريق سرًّا عن الغرباء؟",
        "answer": "Yes, partly. Protecting a fragile scientific site is important, but trusted team members still need enough information to travel safely.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 47"
      },
      {
        "question": "Was Summerlee reasonable to remain skeptical after seeing the flying creature?",
        "questionAr": "١٤. هل كان “Summerlee” منطقيًّا في البقاء متشككًا بعد رؤية المخلوق الطائر؟",
        "answer": "Yes. A brief sighting is not complete proof, and his caution is scientifically responsible. However, he should also consider Lord John's careful observation.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 47"
      },
      {
        "question": "Should Lord John have trusted Gomez on the journey?",
        "questionAr": "١٥. هل كان ينبغي للورد “John” أن يثق بـ“Gomez” في الرحلة؟",
        "answer": "He should have been more cautious because Gomez's connection to Pedro Lopez created a possible danger. However, Lord John did not know Gomez's plan before the betrayal.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 48"
      },
      {
        "question": "JRE 1. (SB) Does 'Zambo' deserve to be considered one of the heroes of the expedition?",
        "questionAr": "١. هل يستحق “Zambo” أن يعتبر أحد أبطال الرحلة الاستكشافية؟",
        "answer": "Justify: Yes. | Reason: He remains loyal when loyalty becomes essential to the trapped group's survival. | Evidence: After 'Gomez' destroys the bridge, 'Zambo' stays below, climbs the opposite tower, helps send food and ammunition across, and promises to continue helping.",
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 48"
      },
      {
        "question": "JRE 2. (SB) Do 'Lord John's' past actions help explain 'Gomez's' betrayal?",
        "questionAr": "٢. هل تساعد أفعال اللورد “John” الماضية في تفسير خيانة “Gomez”؟",
        "answer": "Justify: Yes, they explain the motive, but they do not justify the betrayal. | Reason: 'Gomez' treats 'Lord John's' role in ending 'Pedro Lopez's' power as a personal family injury and seeks revenge years later. | Evidence: 'Gomez' says 'Pedro Lopez' was his brother and that he has waited years before deliberately pushing away the tree bridge and trapping the explorers.",
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 48"
      },
      {
        "question": "Summative 1. Explain why Challenger believes keeping the route secret is necessary.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 2. Analyze why the Esmeralda is no longer suitable for the explorers' journey.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 3. Explain how the equipment the explorers carry helps them continue their journey on foot.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 4. Analyze the difficulties the explorers face while traveling through the bamboo.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 5. Analyze the disagreement between Challenger and Summerlee about the direction they should take.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 6. Analyze how the description of the flying creature makes it seem unusual or frightening.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 7. Evaluate Lord John's reaction to the flying creature compared with Summerlee's. Which reaction seems more reasonable? Why?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 8. Explain how the cliffs provide evidence that Maple White's drawing was accurate.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 9. Analyze why the main cliff creates a serious obstacle for the explorers.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 10. Explain how the explorers use the tree to solve the problem of reaching the plateau.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 11. Evaluate Gomez's revelation about Pedro Lopez. How does it change your understanding of Gomez's actions?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative 12. Evaluate Zambo's role in helping the trapped explorers. Why is his support important to their survival?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 49"
      },
      {
        "question": "Summative JRE 1. How to Lord John's past conflict and Gomez's family loyalty work together to produce the betrayal at the bridge.",
        "answer": null,
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 50"
      },
      {
        "question": "Summative JRE 2. What is the strongest cause of the group becoming trapped: the physical risk of the tree bridge or 'Gomez's' deliberate action?",
        "answer": null,
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 50"
      }
    ]
  },
  {
    "chapter": 5,
    "title": "Trapped in the Lost World",
    "pdfPages": "51-61",
    "points": [
      "Our first task was to find water and a safe place to camp.",
      "We built a rough shelter in an open area surrounded by thorny branches.",
      "One morning we saw several enormous animals feeding among the trees.",
      "Challenger identified the enormous animals as iguanodons, and even Summerlee forgot to argue.",
      "The next time we returned, one of the great plant-eaters had been torn apart.",
      "We heard a constant harsh crying from a rocky hollow and found a swampy basin filled with pterodactyls.",
      "Lord John fired his rifle, and the attack weakened enough for us to escape beneath thicker branches.",
      "When we returned to Fort Challenger, we found that food tins had been crushed. Their ammunition had been broken and their supplies were scattered across the ground.",
      "In the following days we explored carefully and saw strange birds and tracks we could not identify.",
      "From a high tree I saw a thin line of smoke near the caves, and fire usually [meant people]."
    ],
    "vocabulary": [
      {
        "word": "allosaurus (n)",
        "meaningAr": "أللوصورس (ديناصور مفترس شرس)",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "attack (n)",
        "meaningAr": "هجوم",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "carnivorous (adj)",
        "meaningAr": "آكل للحوم",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "classify (v)",
        "meaningAr": "يصنّف",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "creature (n)",
        "meaningAr": "مخلوق",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "dismiss (v)",
        "meaningAr": "يستبعد",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "dusk (n)",
        "meaningAr": "الغسق (وقت الغروب)",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "fort (n)",
        "meaningAr": "حصن",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "glade (n)",
        "meaningAr": "فسحة في الغابة",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "iguanodon (n)",
        "meaningAr": "ديناصور الأجواندون (آكل للعشب)",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "instinct (n)",
        "meaningAr": "غريزة",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "leathery (adj)",
        "meaningAr": "سميك",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "rookery (n)",
        "meaningAr": "مستعمرة تعشيش",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "stab (bed) (v)",
        "meaningAr": "يطعن",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "shelter (n)",
        "meaningAr": "مأوى",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "steam (n)",
        "meaningAr": "نهر صغير",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "survival (n)",
        "meaningAr": "بقاء",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "scatter (ed) (v)",
        "meaningAr": "يبعثر",
        "source": "المعاصر — دليل القصة، ص 52"
      },
      {
        "word": "thorny (adj)",
        "meaningAr": "شائك",
        "source": "المعاصر — دليل القصة، ص 52"
      }
    ],
    "practice": [
      {
        "question": "Suggested 1. What was the explorers' first task?",
        "answer": "Find water and a safe place to camp.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 53"
      },
      {
        "question": "Suggested 2. How did Summerlee react when he saw the iguanodons?",
        "answer": "Even Summerlee forgot to argue. His face changed from doubt to amazement. 'You were right,' Summerlee said at last.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 53"
      },
      {
        "question": "Suggested 3. Where did a pterodactyl stab Malone?",
        "answer": "One pterodactyl stabbed me in the neck with its beak.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 54"
      },
      {
        "question": "Suggested 4. What did the explorers find when they returned to Fort Challenger?",
        "answer": "Food tins had been crushed. A wooden ammunition box had been broken. Supplies were scattered across the ground.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 54"
      },
      {
        "question": "Suggested 5. What did Malone notice near the caves?",
        "answer": "A thin line of smoke rose near those caves. Smoke meant fire. And fire usually meant people.",
        "type": "suggested-in-text",
        "source": "المعاصر — دليل القصة، ص 56"
      },
      {
        "question": "(SB) Explain how the iguanodons provide strong evidence that Challenger's story is true.",
        "questionAr": "١. اشرح كيف قدّم الـ“iguanodons” دليلًا قويًّا على أن قصة “Challenger” صحيحة.",
        "answer": "The explorers see several enormous animals that match the prehistoric iguanodons described by Challenger. Summerlee sees them himself and admits that Challenger was right.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 56"
      },
      {
        "question": "(SB) What happens at the pterodactyl swamp, and why are the explorers forced to escape quickly?",
        "questionAr": "٢. ماذا يحدث في مستنقع الـ“pterodactyls”، ولماذا يُجبر المستكشفون على الهرب بسرعة؟",
        "answer": "They observe hundreds of pterodactyls, but one creature sees them and alerts the others. The group is attacked by snapping beaks and wings, so they must run to safety.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 56"
      },
      {
        "question": "(SB) Explain what the damaged supplies at Fort Challenger suggest about another danger on the plateau.",
        "questionAr": "٣. اشرح ما الذي تشير إليه المؤن المتضررة في حصن “Fort Challenger” بشأن وجود خطر آخر على الهضبة.",
        "answer": "The crushed food tins, broken ammunition box, and scattered supplies suggest that a strong and clever creature entered the camp, possibly by climbing through the tree.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 56"
      },
      {
        "question": "Why does Lord John focus on survival?",
        "questionAr": "٤. لماذا يركز اللورد “John” على النجاة؟",
        "answer": "The plateau is dangerous, and the explorers are trapped. He chooses safe paths and watches for danger to keep the group safe.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 56"
      },
      {
        "question": "Why does Summerlee advise the group not to create a theory before finding evidence?",
        "questionAr": "٥. لماذا ينصح “Summerlee” المجموعة بألا تبتكر نظرية قبل العثور على دليل؟",
        "answer": "He wants the group to avoid making conclusions based only on fear or guesses.",
        "type": "Understand",
        "source": "المعاصر — دليل القصة، ص 57"
      },
      {
        "question": "What safety measures should the explorers take after discovering that an unknown creature entered their camp?",
        "questionAr": "٦. ما إجراءات السلامة التي ينبغي أن يتخذها المستكشفون بعد اكتشاف أن مخلوقًا مجهولًا دخل مخيمهم؟",
        "answer": "They should strengthen the shelter, keep watch, secure food and supplies, maintain fires, and avoid moving alone at night.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 57"
      },
      {
        "question": "How can a group balance scientific curiosity with personal safety?",
        "questionAr": "٧. كيف يمكن لمجموعة أن توازن بين الفضول العلمي والسلامة الشخصية؟",
        "answer": "It can observe from a safe distance, plan before approaching danger, use protective equipment, and stop when the risk becomes too high.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 57"
      },
      {
        "question": "What should Malone record for a future report about the plateau?",
        "questionAr": "٨. ماذا ينبغي لـ“Malone” أن يسجل لتقرير مستقبلي عن الهضبة؟",
        "answer": "He should record observations, locations, animal behavior, evidence, injuries, dangers, and the group's attempts to find help.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 57"
      },
      {
        "question": "If you saw smoke in an unknown forest, what possibilities should you consider before approaching it?",
        "questionAr": "٩. إذا رأيت دخانًا في غابة مجهولة، فما الاحتمالات التي ينبغي أن تفكر فيها قبل الاقتراب منه؟",
        "answer": "It may come from people, a natural fire, or another dangerous source. I would observe carefully and approach only with a safe plan.",
        "type": "Apply",
        "source": "المعاصر — دليل القصة، ص 57"
      },
      {
        "question": "(SB) Analyze how Summerlee's reaction to prehistoric animals shows a change in his role as the expedition's skeptic.",
        "questionAr": "١٠. حلّل كيف يُظهر رد فعل “Summerlee” تجاه الحيوانات من عصور ما قبل التاريخ تغيّرًا في دوره كمتشكك في البعثة.",
        "answer": "Summerlee begins as a skeptic who doubts Challenger's claim. After seeing iguanodons and pterodactyls, he accepts that prehistoric life survived and becomes an eager scientist who debates classification instead.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 57"
      },
      {
        "question": "(SB) How does the novel present the lost world as both wonderful and dangerous?",
        "questionAr": "١١. كيف تقدّم الرواية العالم المفقود بوصفه رائعًا وخطِرًا في الوقت نفسه؟",
        "answer": "It is wonderful because it contains colorful insects, unusual plants, living dinosaurs, and scientific discoveries. It is dangerous because of predators, attacking pterodactyls, damaged supplies, and the mystery of being watched.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 58"
      },
      {
        "question": "(SB) Analyze the contrast between the scientists' excitement and Lord John's practical response during the pterodactyl encounter.",
        "questionAr": "١٢. حلّل التباين بين حماس العالِمَين ورد اللورد “John” العملي أثناء مواجهة الـ“pterodactyls”.",
        "answer": "Challenger and Summerlee focus on wings, teeth, nesting, and species because they see a scientific treasure. Lord John focuses on sharp beaks, danger, escape, and using his rifle to save the group.",
        "type": "Analyze",
        "source": "المعاصر — دليل القصة، ص 58"
      },
      {
        "question": "(SB) Evaluate the explorers' decision to continue studying the plateau while they are trapped instead of focusing only on escape.",
        "questionAr": "١٣. قيّم قرار المستكشفين مواصلة دراسة الهضبة وهم محاصرون بدلًا من التركيز على الهروب فقط.",
        "answer": "The decision is partly reasonable because the discoveries are important and careful observation can help them understand dangers. However, survival and escape should remain their first priorities.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 58"
      },
      {
        "question": "(SB) Evaluate their decision to approach the pterodactyl rookery. Were they careful enough given the level of danger? Explain.",
        "questionAr": "١٤. قيّم قرارهم الاقتراب من مستعمرة تعشيش الـ“pterodactyls”، وهل كانوا حذرين بما يكفي لمستوى الخطر؟ اشرح.",
        "answer": "They try to withdraw quietly, which shows some care. However, approaching hundreds of dangerous animals without a clear escape plan is very risky, so they may not have been careful enough.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 58"
      },
      {
        "question": "Is Summerlee right to remain interested in the pterodactyls after the attack? Why / Why not?",
        "questionAr": "١٥. هل “Summerlee” محق في البقاء مهتمًّا بالـ“pterodactyls” بعد الهجوم؟ لماذا / لماذا لا؟",
        "answer": "His scientific interest is understandable because the creatures are remarkable. However, he should also give serious attention to the danger they caused.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 58"
      },
      {
        "question": "Should the explorers spend time searching for an escape route instead of exploring? Why / Why not?",
        "questionAr": "١٦. هل ينبغي للمستكشفين قضاء وقت في البحث عن طريق هروب بدلًا من الاستكشاف؟ لماذا / لماذا لا؟",
        "answer": "Yes. They need evidence, but they are trapped and have limited supplies, so finding a safe escape route is essential.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 59"
      },
      {
        "question": "Is Lord John's survival-focused approach valuable to the group? Why / Why not?",
        "questionAr": "١٧. هل نهج اللورد “John” الذي يركز على النجاة ذو قيمة للمجموعة؟ لماذا / لماذا لا؟",
        "answer": "Yes. His caution, knowledge of tracks, attention to the wind, and choice of safe paths protect the group while the scientists investigate.",
        "type": "Evaluate",
        "source": "المعاصر — دليل القصة، ص 59"
      },
      {
        "question": "JRE 1. (SB) By the end of this chapter, has 'Challenger's' scientific claim been fully proved to the other explorers?",
        "answer": "Justify: Yes, to the explorers themselves, the central claim has been convincingly proved. | Reason: They now observe prehistoric species living directly rather than relying on damaged or indirect evidence. | Evidence: They watch living 'iguanodons', enter a swamp filled with hundreds of 'pterodactyls', and find signs of a large carnivorous dinosaur.",
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 59"
      },
      {
        "question": "JRE 2. (SB) Is scientific curiosity shown as a strength or a danger in this chapter?",
        "answer": "Justify: It shows both, thought it is a strength only when controlled by caution. | Reason: Curiosity produces the expedition's greatest discoveries, but it can lead the explorers into avoidable danger. | Evidence: Watching 'iguanodons' proves 'Challenger's' claim, while approaching the 'pterodactyl' rookery causes a mass attack and injuries.",
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 1. Explain why the explorers have decided to build Fort Challenger.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 2. Analyze how the descriptions of the plants and insects show that the plateau is unusual.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 3. Analyze how the iguanodons' physical features help the explorers identify them.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 4. Evaluate Summerlee's reaction when he sees the iguanodons. What does it reveal about his attitude towards Challenger's claims?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 5. Analyze the clues that suggest a carnivorous dinosaur may be living nearby.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 6. Explain what the scientists learn from observing the pterodactyls at the swamp.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 7. Analyze why approaching the pterodactyl swamp leads to a dangerous attack.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 8. Explain how the group manages to escape from the pterodactyl attack.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 9. Analyze what the condition of the damaged camp suggests about what may have happened there.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 60"
      },
      {
        "question": "Summative 10. Evaluate how the arguments between Challenger and Summerlee change after their discoveries on the plateau.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 61"
      },
      {
        "question": "Summative 11. Evaluate Lord John's actions to protect the group. How effective are they?",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 61"
      },
      {
        "question": "Summative 12. Analyze the clues that suggest people may be living on the plateau.",
        "answer": null,
        "type": "summative",
        "source": "المعاصر — دليل القصة، ص 61"
      },
      {
        "question": "Summative JRE 1. How do scientific discovery and survival danger work together to produce the picture of the lost world?",
        "answer": null,
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 61"
      },
      {
        "question": "Summative JRE 2. Who acts more responsibly in relation to responding to the 'pterodactyl' attack: the two professors or 'Lord John'?",
        "answer": null,
        "type": "jre",
        "source": "المعاصر — دليل القصة، ص 61"
      }
    ]
  }
];

export const MOASSER_APPENDIX: MoasserAppendixSection[] = [
  {
    "id": "app-1",
    "title": "Vocabulary in Context: Scenario-Based Questions",
    "pdfPages": "68-69",
    "summary": "Part 1 of the Pre-Assessment appendix (appendix pages 4-5). It teaches scenario-based vocabulary questions: the word is understood through a realistic situation and its meaning is then applied to a new context, instead of only memorising the translation. The core formula is: Situation -> Context clues -> Core meaning -> Correct choice. A direct question asks for the meaning directly (e.g. What does 'compromise' mean?), while a scenario-based question puts the student in a situation (two groups disagree; each side gives up part of what it wants so they can reach an agreement - answer: compromise).",
    "strategies": [
      {
        "title": "The Core Formula for scenario-based vocabulary questions",
        "explanation": "Situation (الموقف) -> Context clues (قرائن السياق) -> Core meaning (المعنى الأساسي) -> Correct choice (الاختيار الصحيح). Scenario-based questions measure the ability to understand a word through a realistic situation and then apply its meaning to a new context; solving them does not depend on memorising the translation only, but on understanding the word from the context and using it in a new context. A direct question asks the meaning directly and often depends on memorisation; a scenario-based question places the student in a situation so that the meaning is understood from it."
      }
    ],
    "vocabulary": [
      {
        "word": "compromise",
        "meaningAr": "حل وسط / تسوية",
        "example": "Each side gives up part of what it wants to reach an agreement.",
        "source": "المعاصر — ملحق Pre-Assessment، ص 68"
      },
      {
        "word": "consistency",
        "meaningAr": "المواظبة / الاستمرارية",
        "example": "Mariam practises English every day and rarely misses a day.",
        "source": "المعاصر — ملحق Pre-Assessment، ص 68"
      }
    ],
    "items": [
      {
        "question": "Two groups disagree about how to use a school space. After discussion, each side gives up part of what it wanted so they can reach an agreement. This is called a ............",
        "options": [
          "a. conflict",
          "b. compromise",
          "c. tradition",
          "d. warning"
        ],
        "answer": "b. compromise",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 68"
      },
      {
        "question": "Mariam keeps practicing English for 20 minutes every day and rarely misses a day. This shows ............",
        "options": [
          "a. consistency",
          "b. anxiety",
          "c. loss aversion",
          "d. withdrawal"
        ],
        "answer": "a. consistency",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 68"
      },
      {
        "question": "[Master] 'Over many years, my family had accumulated hundreds of old photographs, letters, and documents.' Which situation best reflects the meaning of 'accumulated'?",
        "options": [
          "a. Noha sorted her old clothes and gave most of them away.",
          "b. Mahmoud saved tickets, postcards, and coins from every trip until his collection filled two cupboards.",
          "c. Aya borrowed several books from the library and returned them the following week.",
          "d. Hady moved his belongings from one room to another before painting the house."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 69"
      },
      {
        "question": "[Master] 'After the family celebration, there were some leftovers, so Fatma offered them to the neighbors the next morning.' Which situation best demonstrates the meaning of 'leftovers'?",
        "options": [
          "a. A baker prepares a fresh tray of bread before opening his shop.",
          "b. A family orders another meal because everyone is still hungry.",
          "c. A cook serves all the soup and finds the pot completely empty.",
          "d. After a picnic, several sandwiches remain uneaten and are taken home."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 69"
      },
      {
        "question": "[Master] 'Because the kitchen was small, Mohammed added shelves above the tap to create more storage for pots and dishes.' Which situation best illustrates 'storage'?",
        "options": [
          "a. A museum places its most attractive statue near the main entrance.",
          "b. A phone user moves thousands of photos to an online space so they can be kept for later.",
          "c. A traveler packs only the clothes he needs for a two-day trip.",
          "d. A café arranges its cakes where customers can see them easily."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 69"
      },
      {
        "question": "[Master] 'For years, Zeinab cared for her elderly grandmother every day. Her devotion was clear in the time and care she willingly gave.' Which person's behaviour best illustrates 'devotion'?",
        "options": [
          "a. Moaz visited his uncle only when his parents reminded him to go.",
          "b. Moaz helped his neighbor once because he happened to have some free time.",
          "c. Moaz agreed to help at home but often left his tasks unfinished.",
          "d. Moaz regularly cared for an injured cat for months until it became healthy again."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 69"
      },
      {
        "question": "[Master] 'Zeinab found helping her younger brother learn to ride a bike fulfilling. Seeing him finally ride on his own made her feel that all her time and effort had been worthwhile.' Which situation illustrates 'fulfilling' as used here?",
        "options": [
          "a. Making someone feel relieved because a difficult task has ended",
          "b. Giving someone a strong sense of satisfaction and personal value",
          "c. Making someone feel excited about trying an unfamiliar activity",
          "d. Giving someone an easier way to complete a demanding task"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 69"
      },
      {
        "question": "[Master] 'A desert clinic uses battery storage to keep essential equipment running after its solar panels stop producing electricity at sunset.' Which situation best reflects 'battery storage'?",
        "options": [
          "a. A shop closes early whenever the salesman sells their goods.",
          "b. A farm operates its pump only while the sun is shining.",
          "c. A home keeps unused daytime power for evening lighting.",
          "d. A bakery uses electricity during daytime to make bread."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 69"
      }
    ]
  },
  {
    "id": "app-2",
    "title": "Reading Comprehension",
    "pdfPages": "70-85",
    "summary": "Part 2 of the Pre-Assessment appendix (appendix pages 6-21). It teaches how to deal with a reading passage and the five types of reading questions (Direct Understanding, Inference, Analysis, Evaluation, Creation), applied to a model passage about Egypt and the Nile, then six Master practice passages: (1) the old olive tree and the sparrow, (2) unknown worlds and careful exploration, (3) the Valley of the Nobles in Luxor, (4) Zaki and the school robotics club, (5) Mazen, Huda and the missing shoe, (6) signal dogs for deaf people. Each Master passage has A. Choose the correct answer (MCQ), B. Find evidence from the text, C. Answer the following questions. No answer key is printed in the book for the Master passages.",
    "strategies": [
      {
        "title": "How to Deal with a Reading Passage",
        "explanation": "Before answering a question: 1. Read the title, if there is one, and predict the topic. 2. Read the whole passage quickly to understand the general message. Do not stop at every difficult word. 3. Read again more carefully. Underline names, dates, repeated words, examples, causes, results, and contrast words such as but, however, because, and therefore. 4. Identify the job of each paragraph: introduction, details, example, change over time, problem, solution, or conclusion. 5. Answer according to the passage, not only from your general knowledge. 6. Read -> Locate -> Think -> Answer -> Check."
      },
      {
        "title": "TYPE 1 - Direct Understanding Questions",
        "explanation": "Understanding questions ask for information stated clearly in the passage. The answer is usually 'on the lines.' Main idea questions ask for the main idea of the whole passage or of one paragraph: ask yourself 'What does the writer want me to understand after reading the entire passage?' and combine the main points of all paragraphs. Meaning/synonym/antonym questions: always read the whole sentence and, when needed, the sentence before and after it."
      },
      {
        "title": "TYPE 2 - Inference Questions",
        "explanation": "Inference questions ask for an answer that is not stated directly but can be understood from clues in the text. The answer is 'between the lines.' How to deal with them: find the clue in the passage; make a prediction supported by evidence from the passage; identify the lesson learned from the text and apply it to similar situations. Answer frames: 'We can infer that ... because the passage says/shows that ...' / 'Based on the passage, I would/could ... because ...'"
      },
      {
        "title": "TYPE 3 - Analysis Questions",
        "explanation": "Analysis means breaking the passage into parts and explaining relationships: cause and effect, comparison, sequence, purpose, problem and solution, or evidence. How to deal with it: look for connectors such as because, so, therefore to find the relationship between ideas. Answer frames: 'This caused ...', 'As a result, ...', 'The writer uses this example to show ...', 'Both paragraphs show ..., but ...'"
      },
      {
        "title": "TYPE 4 - Evaluation Questions",
        "explanation": "Evaluation questions ask students to make a judgment and support it with reasons and evidence. There may be more than one acceptable answer if it is well supported. How to deal with it: read the passage carefully, form an opinion about the information presented, and support it with evidence from the passage. Answer frames: 'In my opinion, ... because ... . Furthermore, ...' / 'Although ..., I believe that ...'"
      },
      {
        "title": "TYPE 5 - Creation Questions",
        "explanation": "Creation questions ask students to produce something new using the passage's ideas: a new ending, a plan, a speech, a poster, a diary entry, or a paragraph. How to deal with them: use the passage as a source of ideas, but do not copy it completely."
      }
    ],
    "items": [
      {
        "question": "[Model Passage: Egypt and the Nile - the ancient Egyptians settled along the Nile, built pyramids, temples and tombs, created hieroglyphics and papyrus, advanced in medicine, mathematics, astronomy and architecture; today Egypt protects its monuments and looks to the future] Why could ancient Egyptians build stable communities?",
        "options": [
          "a. They had many visitors due to tourist attractions.",
          "b. The Nile provided water and fertile soil.",
          "c. They learned how to run a community from the Romans.",
          "d. They built museums, temples and tombs."
        ],
        "answer": "b. The Nile provided water and fertile soil.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 71"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Mention two fields in which ancient Egyptians made advances.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 71"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] What is the main idea of the passage?",
        "options": [
          "a. Egypt has only ancient monuments.",
          "b. The Nile is the only reason Egypt is important.",
          "c. Egypt has a rich history and continues to move forward.",
          "d. Ancient Egyptians were interested in farming and fishing."
        ],
        "answer": "c. Egypt has a rich history and continues to move forward.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 72"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] State the main idea of the passage.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 72"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] The word 'fertile' in paragraph 1 means ...",
        "options": [
          "a. poor for farming",
          "b. good for growing crops",
          "c. full of buildings",
          "d. difficult to reach"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 72"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Which word is closest in meaning to 'ancient'?",
        "options": [
          "a. old",
          "b. modern",
          "c. expensive",
          "d. famous"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 72"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] The opposite of 'modern' is ...",
        "options": [
          "a. recent",
          "b. ancient",
          "c. current",
          "d. new"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 72"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] What does 'preserves' mean in paragraph 4?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 73"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Write a synonym for 'important' in paragraph 3.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 73"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Write an antonym for 'stable' in paragraph 1.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 73"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] What can we infer from the fact that Egypt protects its monuments?",
        "options": [
          "a. Egypt does not care about its past.",
          "b. Egypt considers its heritage valuable.",
          "c. Egypt wants to build new museums.",
          "d. Egypt has no modern plans for museums."
        ],
        "answer": "b. Egypt considers its heritage valuable.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 73"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] What can we infer about the importance of the Nile to ancient Egyptians?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 74"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] How does the writer develop the ideas of the passage?",
        "options": [
          "a. It describes Egypt from ancient times to the present.",
          "b. It compares Egypt with many other ancient countries.",
          "c. It gives basic instructions to follow when visiting Egypt.",
          "d. It presents just one problem and one solution only."
        ],
        "answer": "a. It describes Egypt from ancient times to the present.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 74"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Explain the relationship between the Nile and the growth of ancient Egyptian civilization.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 74"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Which opinion is best supported by the passage?",
        "options": [
          "a. Historical monuments have no clear value in our modern life.",
          "b. A country can preserve its past and work for future progress.",
          "c. Only ancient civilizations can attract visitors to visit a country.",
          "d. Egypt should focus on the past and ignore the future."
        ],
        "answer": "b. A country can preserve its past and work for future progress.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 75"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Do you think it is important for Egypt to exert effort on protecting its ancient monuments? Why/Why not? Give reasons.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 75"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Create an attractive title for a campaign about protecting Egypt's heritage.",
        "answer": "Protect the Past, Build the Future",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 76"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Write a slogan encouraging people to protect Egyptian monuments.",
        "answer": "Our monuments are our memory - protect them for tomorrow",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 76"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Suggest a three-step plan to help young people appreciate Egyptian history.",
        "answer": "1. Organize educational visits to museums and historical sites. 2. Hold school activities about famous Egyptian achievements. 3. Share short videos and posters about protecting heritage.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 76"
      },
      {
        "question": "[Model Passage: Egypt and the Nile] Write a different final sentence for the passage.",
        "answer": "By learning from its remarkable past, Egypt can inspire future generations to create an even stronger nation.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 76"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow - in a dry summer the narrator finds a dying sparrow under a barren old olive tree, gives it water and breadcrumbs every day; the sparrow returns, doves and squirrels gather, and the following spring the tree bears a new crop of olives] 1. Which event happened first?",
        "options": [
          "a. The water was gone the next day.",
          "b. The narrator found a sparrow.",
          "c. The sparrow returned after a week.",
          "d. The tree produced a new crop of olives."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 77"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow] 2. Which sentence best paraphrases 'a tiny victory in a dry, silent world'?",
        "options": [
          "a. The narrator had solved the problem of drought",
          "b. The narrator had won an important competition for farming",
          "c. The narrator felt hopeful as a small action had helped",
          "d. The narrator decided to leave the lane forever"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 77"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow] 3. Which new situation best illustrates the lesson learned in the passage?",
        "options": [
          "a. A boy leaves water for a stray cat every day during summer",
          "b. A girl buys a new phone to watch videos and chat with friends.",
          "c. A family throws away food after a large meal, which is wasteful.",
          "d. A child ignores an injured bird in the street and it dies later."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 77"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow] 4. Which statement best expresses the main idea of the passage?",
        "options": [
          "a. Wild animals should never live near people.",
          "b. Old trees cannot grow fruit after a dry summer.",
          "c. Small acts of kindness can create meaningful change.",
          "d. Birds and squirrels are more important than olive trees."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 78"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow] 5. Find evidence showing that the narrator's feelings towards the old olive tree changed during the experience.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 78"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow] 6. Why does the writer compare the tree's roots to 'the fingers of a tired giant'?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 78"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow] 7. To what extent do you agree with the lesson that simple, consistent kindness can make a difference? Give reasons.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 78"
      },
      {
        "question": "[Master Passage (1): the old olive tree and the sparrow] 8. Imagine that you are the narrator after finding the ripe olive. Write a two-sentence diary entry explaining what you learned.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 78"
      },
      {
        "question": "[Master Passage (2): unknown worlds - curiosity must become our compass when familiar knowledge ends; careful observation (listening before speaking, watching before acting, measuring before concluding) comes first; exploration is a moral as well as a technical venture, asking who already lives here and how to leave it better] 1. According to the passage, what should explorers do before reaching a conclusion?",
        "options": [
          "a. Speak immediately",
          "b. Measure carefully",
          "c. Act quickly",
          "d. Intervene without questions"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 79"
      },
      {
        "question": "[Master Passage (2): unknown worlds] 2. What does the phrase 'curiosity must become our compass' mean?",
        "options": [
          "a. People should stop exploring unfamiliar places",
          "b. Explorers need a real compass in every situation",
          "c. Curiosity should guide us when familiar knowledge is limited",
          "d. Unknown places should remain hidden forever"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 79"
      },
      {
        "question": "[Master Passage (2): unknown worlds] 3. Why does the writer mention submersibles, telescopes, sensors, and models?",
        "options": [
          "a. To show that exploration needs tools as well as responsibility",
          "b. To explain how to build scientific equipment",
          "c. To prove that technology can solve every problem",
          "d. To compare old tools with modern inventions"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 79"
      },
      {
        "question": "[Master Passage (2): unknown worlds] 4. Which title best suits the first paragraph?",
        "options": [
          "a. The Dangers of City Life",
          "b. Why Exploration Should End",
          "c. From Curiosity to Careful Observation",
          "d. How to Build a Telescope"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 79"
      },
      {
        "question": "[Master Passage (2): unknown worlds] 5. Find one detail showing that careful observation is important before making a conclusion.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 79"
      },
      {
        "question": "[Master Passage (2): unknown worlds] 6. How does the second paragraph develop the idea of careful exploration introduced in the first paragraph?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 79"
      },
      {
        "question": "[Master Passage (2): unknown worlds] 7. How successfully does the writer support the claim that discovery requires responsibility? Give reasons from the passage.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 80"
      },
      {
        "question": "[Master Passage (2): unknown worlds] 8. Design a simple plan for observing birds in a garden or park. Explain what you would watch or measure before reaching a conclusion.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 80"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles in Luxor - about 500 rock-cut tombs of New Kingdom nobles (1550 BC-1069 BC) near Hatshepsut's Temple, with paintings of daily life; simpler and more humane than the Valley of the Kings] 1. Which attraction is mentioned in the passage?",
        "options": [
          "a. A modern hotel beside the Nile in Luxor",
          "b. Rock-cut tombs of ancient Egyptian nobles",
          "c. A Roman theatre by the Mediterranean",
          "d. A large shopping centre in Luxor near templs"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 80"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles] 2. What does the phrase 'a hidden gem' mean in the first paragraph?",
        "options": [
          "a. A place that must be searched for with machines",
          "b. An object made of gold",
          "c. A valuable and beautiful place that is not widely known",
          "d. A place that is unsuitable for visitors because of its danger"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 80"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles] 3. What benefit would a family or student group gain from visiting the Valley of the Nobles?",
        "options": [
          "a. They could learn about the culture of ancient Egyptians",
          "b. They could swim in the River Nile in warm water",
          "c. They could watch modern sports events and cultural events",
          "d. They could buy new electronic devices imported from Africa"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 81"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles] 4. What is the main idea of the passage?",
        "options": [
          "a. The Valley of the Nobles is exactly like the Valley of the Kings.",
          "b. Ancient Egyptians built tombs only for kings and queens of the New Kingdom.",
          "c. Luxor is important because it has modern buildings as well as great ancient tourist attractions.",
          "d. The Valley of the Nobles preserves important details about ancient Egyptian life and heritage."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 81"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles] 5. Find one detail showing that the Valley of the Nobles has cultural importance beyond its physical appearance.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 81"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles] 6. How does the writer move from describing the tombs' physical features to explaining their cultural significance?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 81"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles] 7. To what extent is the Valley of the Nobles important to Egypt's national identity? Support your answer with details from the passage.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 81"
      },
      {
        "question": "[Master Passage (3): the Valley of the Nobles] 8. Invent a new event that the Valley of the Nobles could host for teenagers. Explain how it would help them learn about ancient Egyptian life.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 81"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club - gifted in engineering, Zaki prides himself on solitary work and dismisses teamwork; his mentor Mrs Leila teaches him that modesty is recognising that growth happens when we share ideas; after his robot crashes at the regional competition he shares his code, the team fixes a design fault together, and their unified entry wins first place at the state competition] 1. According to the passage, what did Zaki do immediately after his robot malfunctioned?",
        "options": [
          "a. He watched in horror as it crashed",
          "b. He asked his mentor to repair it",
          "c. He left the competition",
          "d. He blamed his teammates"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 82"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club] 2. What does 'modesty' mean in Mrs Leila's view?",
        "options": [
          "a. Hiding one's talents to avoid work and cooperation",
          "b. Recognising that growth comes from sharing ideas",
          "c. Refusing to enter competitions to find ease of mind",
          "d. Working alone without help from others out of pride"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 82"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club] 3. Which conclusion about Zaki's attitude is best supported by the passage?",
        "options": [
          "a. He continued to believe that teamwork was a distraction",
          "b. He became less interested in robotics",
          "c. He learned to value other people's strengths",
          "d. He decided that success was impossible"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 82"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club] 4. Which title best expresses the central idea of the whole passage?",
        "options": [
          "a. The Power of a Perfect Robot",
          "b. A Competition Without Rules",
          "c. The Mentor's Difficult Lesson and Zaki's Reaction",
          "d. From Solitary Success to Shared Achievement"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 82"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club] 5. Find one detail showing that Zaki changed after the turning point.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 82"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club] 6. How did the turning point change the direction of the story?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 82"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club] 7. Do you think Zaki made the right decision when he shared his code with his teammates? Give two reasons.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 82"
      },
      {
        "question": "[Master Passage (4): Zaki and the robotics club] 8. Imagine that you are Zaki after winning the state competition. Write a two-sentence message explaining what you learned.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 83"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe - naughty Mazen hides one of his older sister Huda's shoes and forgets where; with his friend Maher he searches every nook and cranny; the dog Roy finds the shoe but has chewed a huge hole in the toe; Mazen feels ashamed, then jokes that Huda will need two mismatched shoes now] 1. According to paragraph 2, what did Mazen do after his parents threatened to ground him?",
        "options": [
          "a. He asked Maher to help.",
          "b. He returned Huda's lost shoe.",
          "c. He sent Roy outside alone.",
          "d. He blamed his worried parents."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 83"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe] 2. What does the phrase 'every nook and cranny' in paragraph 2 most nearly mean?",
        "options": [
          "a. every small place at home",
          "b. every person living at home",
          "c. every object kept at home",
          "d. every visitor arriving at home"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 83"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe] 3. Which conclusion about Mazen's reaction in the final paragraph is best supported by the passage?",
        "options": [
          "a. He felt guilty but still joked.",
          "b. He felt annoyed by his friend.",
          "c. He felt proud of the damage.",
          "d. He felt worried about schoolwork later."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 83"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe] 4. Which is the best title for the passage?",
        "options": [
          "a. Roy and the Chewed Shoe Mystery",
          "b. The Case of the Missing Shoe",
          "c. Huda's Journey to a New School",
          "d. A Family Picnic in the Park"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 83"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe] 5. Write a sentence showing that Mazen felt ashamed when he saw the damaged shoe.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 84"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe] 6. How did Roy's arrival change the direction of the story?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 84"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe] 7. Do you think Mazen behaved responsibly at the end of the story? Give two reasons for your answer.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 84"
      },
      {
        "question": "[Master Passage (5): Mazen, Huda and the missing shoe] 8. Imagine that Mazen sends Huda a message after the incident. Write two sentences in which he apologises and explains what he has learnt.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 84"
      },
      {
        "question": "[Master Passage (6): signal dogs - also called hearing ear dogs, they act as their deaf owners' 'ears': they learn up to eight sounds (sirens, doorbells, crying babies) and alert the owner by nudging, pulling clothes, or running back and forth; there is no official breed; large dogs suit public places and small dogs can jump in the owner's lap] 1. Which example of the problem is mentioned in paragraph 1?",
        "options": [
          "a. Missing a fire alarm at home.",
          "b. Losing a dog while walking.",
          "c. Forgetting a baby's feeding time.",
          "d. Choosing a breed for training."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 84"
      },
      {
        "question": "[Master Passage (6): signal dogs] 2. Which statement best paraphrases the role of a signal dog?",
        "options": [
          "a. It hears important sounds and alerts its owner.",
          "b. It makes household sounds quieter for its owner.",
          "c. It keeps other people away from its owner.",
          "d. It guides its owner on every journey."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 85"
      },
      {
        "question": "[Master Passage (6): signal dogs] 3. Which action would best apply the same solution to a ringing telephone?",
        "options": [
          "a. Train a dog to alert its owner.",
          "b. Teach a dog to carry schoolbooks.",
          "c. Ask a dog to guard the house.",
          "d. Leave a dog beside the phone."
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 85"
      },
      {
        "question": "[Master Passage (6): signal dogs] 4. Which title best suits the final paragraph?",
        "options": [
          "a. Different Dogs, One Important Role",
          "b. Training Dogs for Medical Work",
          "c. How Dogs Learn Eight Sounds",
          "d. Why Babies Cry at Night"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 85"
      },
      {
        "question": "[Master Passage (6): signal dogs] 5. Write a sentence showing that a signal dog can provide continuing help in everyday life.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 85"
      },
      {
        "question": "[Master Passage (6): signal dogs] 6. Why is a loud alarm alone insufficient for a deaf person?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 85"
      },
      {
        "question": "[Master Passage (6): signal dogs] 7. Would you add a visual alarm, such as a flashing light, alongside a signal dog? Why?",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 85"
      },
      {
        "question": "[Master Passage (6): signal dogs] 8. Suggest a stronger long-term solution to help deaf people notice danger and important household sounds.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 85"
      }
    ]
  },
  {
    "id": "app-3",
    "title": "Text-Based Constructed-Response Questions",
    "pdfPages": "86-92",
    "summary": "Still within Part 2 of the appendix (appendix pages 22-28). Learn section: constructed-response questions are based on a short text (personal profile, article, message, or dialogue), usually followed by two open-ended questions; the student writes the answer in his own words, supported by details from the text. They measure: understanding direct information, explaining causes and results, inferring from clues, evaluating claims and evidence, and writing a supported answer. Master section: practice items organised by curriculum Unit 1 to Unit 5 (short articles, conversations, messages, profiles, narratives), each with two questions (Question One: Identify + Explain; Question Two: higher-order thinking). No answer key is printed in the book for the Master items.",
    "strategies": [
      {
        "title": "Question One: Identify + Explain",
        "explanation": "Identify two features/habits/results. Explain how one of them helps. The question usually asks the student to identify two features, habits, or results, then explain the benefit of one of them. Skills measured: extracting direct information; understanding the relationship between behaviour and its effect; answering more than one part. How to answer: Point 1 + Point 2 + Explanation of one point."
      },
      {
        "title": "Question Two - Higher-Order Thinking: Infer",
        "explanation": "Question Two usually comes in one of these patterns: Infer (استنتج), Evaluate (قيّم), Justify (برّر), Compare (قارن), Support your answer (ادعم إجابتك), Give reasons from the text (اذكر أسبابًا من النص). It asks the student to reach a conclusion or a judgment, then support it with evidence. Infer: reaching an unstated meaning using the clues in the text. How to answer: Inference + Evidence 1 + Evidence 2."
      },
      {
        "title": "Question Two - Higher-Order Thinking: Evaluate",
        "explanation": "Evaluate: making a judgment on the correctness or strength of support, discussing the evidence that supports it and its limits. How to answer: Judgment + Evidence + Limitation + Conclusion."
      },
      {
        "title": "Important notes for answers and Common Mistakes (constructed-response)",
        "explanation": "Important notes for answers: 1. Read the questions before the text. 2. Underline the command words. 3. Count the required parts (two features + explain one). 4. Read the text and identify the details related to the question. 5. Write a direct answer without copying the whole text. 6. Add evidence, then explain its relation to your answer. 7. Review that you answered all parts of the question. Common mistakes: mentioning one point when the question asks for two; giving evidence without explanation; writing an unsupported personal opinion; treating inference as guessing without clues; copying a full paragraph without specifying the answer; using words like 'proves' when the evidence is limited; ignoring one of the question's commands. Golden Rule: Answer every command, use specific evidence, and explain the connection."
      }
    ],
    "vocabulary": [
      {
        "word": "Identify",
        "meaningAr": "حدّد",
        "example": "المطلوب: استخراج معلومة مباشرة",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      },
      {
        "word": "Mention / State",
        "meaningAr": "اذكر",
        "example": "المطلوب: كتابة المعلومة باختصار",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      },
      {
        "word": "Explain",
        "meaningAr": "اشرح",
        "example": "المطلوب: توضيح كيف أو لماذا",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      },
      {
        "word": "Infer",
        "meaningAr": "استنتج",
        "example": "المطلوب: الوصول إلى نتيجة من القرائن",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      },
      {
        "word": "Evaluate",
        "meaningAr": "قيّم",
        "example": "المطلوب: إصدار حكم على قوة الفكرة",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      },
      {
        "word": "Support",
        "meaningAr": "ادعم",
        "example": "المطلوب: تقديم دليل من النص",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      },
      {
        "word": "Justify",
        "meaningAr": "برّر",
        "example": "المطلوب: إعطاء سبب ودليل",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      },
      {
        "word": "Compare",
        "meaningAr": "قارن",
        "example": "المطلوب: بيان التشابه أو الاختلاف",
        "source": "المعاصر — ملحق Pre-Assessment، ص 87"
      }
    ],
    "items": [
      {
        "question": "[Unit 1, item 1 - short article: Last term, Greenfield Factory opened a lunchtime quiet room beside the Gate; workers can read, draw, or speak privately with a trained peer supporter; it welcomed more than eighty visitors; it does not replace professional care, but it can make asking for help feel less difficult] 1. Identify two features or results of the quiet room. Explain how one feature could support workers' well-being.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 88"
      },
      {
        "question": "[Unit 1, item 1 - Greenfield Factory quiet room article] 2. Evaluate the claim that the room is useful. Does the article provide enough evidence? Give reasons from the text.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 88"
      },
      {
        "question": "[Unit 1, item 2 - conversation: Yara has started using the youth centre, where her cousin volunteers, and can revise before her evening class; Nada went there last Saturday, learned to plan screen-free breaks, and now sleeps earlier; they agree to meet there on Friday and compare routines] 1. Identify two details about how the youth centre affects Yara's or Nada's routine. Explain one of these effects.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 88"
      },
      {
        "question": "[Unit 1, item 2 - Yara and Nada conversation] 2. Which activity mentioned in the conversation is most likely to improve sleep habits? Give evidence from the text and explain your choice.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 88"
      },
      {
        "question": "[Unit 1, item 3 - message from the neighborhood youth center: during the summer heat the well-being room will stay open in the afternoon; respect other visitors' privacy and keep your phone silent; bring water in case the weather is very hot; unless a situation is urgent, speak first to a trained volunteer; for immediate danger, contact an adult at once] 1. Identify two rules or pieces of advice in the message. Explain why one of them helps create a safe space.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 89"
      },
      {
        "question": "[Unit 1, item 3 - youth center message] 2. What should a visitor do if they are worried about someone at the youth center? Give a responsible response based on whether the situation is urgent.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 89"
      },
      {
        "question": "[Unit 2, item 1 - personal profile: the writer enjoys restoring old bicycles with his cousin at weekends, fixing brakes and repainting frames, then cycling along the canal to test them; he avoids checking his phone while he works because constant alerts break his concentration; last month he suggested visiting a recycling workshop, where volunteers showed them how to reuse parts instead of throwing them away] 1. Identify two leisure activities or habits in the profile. Explain how one of them may improve the writer's experience.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 89"
      },
      {
        "question": "[Unit 2, item 1 - bicycles profile] 2. Why was visiting the recycling workshop a useful choice? Use evidence from the profile to explain your answer.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 89"
      },
      {
        "question": "[Unit 2, item 2 - short narrative: on a train journey the writer stopped watching short videos when his battery reached five percent; he asked another passenger about the mountain path outside; her story made the trip more interesting than his feed; he remembered to say goodbye before leaving the train, and remembered a similar journey with his grandfather years ago] 1. Identify two actions the writer took after the phone battery became low. Explain one of them.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 90"
      },
      {
        "question": "[Unit 2, item 2 - train journey narrative] 2. What does the narrative suggest about the effect of reducing screen time during travel? Support your answer with details from the text.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 90"
      },
      {
        "question": "[Unit 3 - short narrative: last winter the writer traveled from his grandmother's village to a former railway station; for the first hour she described how workers once lived near the station; they stayed until sunset listening to an audio recording made in 1998; since the journey he has begun collecting family stories before they disappear; the trip showed him that ordinary places can hold important memories] 1. Identify two details that show how the writer learned about the railway station. Explain one of them.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 90"
      },
      {
        "question": "[Unit 3 - railway station narrative] 2. What does the writer mean by 'ordinary places can hold important memories'? Use evidence from the narrative.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 90"
      },
      {
        "question": "[Unit 4 - message from a youth initiative in Port Said: before the weekend sales, volunteers will run a swap table for clothes, books, and small electronics that still work; visitors can bring one useful item and take another without paying; only after checking that an item is safe and complete should a volunteer place it on the table; the aim is to make careful choices feel practical, social, and affordable] 1. Identify two features of the swap table. Explain how one feature may reduce unnecessary consumption.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 91"
      },
      {
        "question": "[Unit 4 - Port Said swap table message] 2. A visitor brings a damaged phone with a missing charger. What responsible response should a volunteer give? Support your answer with the message.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 91"
      },
      {
        "question": "[Unit 5, item 1 - personal profile: the writer's family joined a rooftop-gardening group in Cairo; they grow herbs in reused containers and water them early in the morning; the group leader says they should collect suitable household water for plants, but should not leave containers where mosquitoes can breed; small gardens can make balconies cooler and give neighbours useful ideas about saving water] 1. Identify two actions the family takes as part of the gardening project. Explain how one action may support environmental responsibility.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 91"
      },
      {
        "question": "[Unit 5, item 1 - rooftop gardening profile] 2. Why does the group leader give advice about both water reuse and containers? Use details from the profile.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 91"
      },
      {
        "question": "[Unit 5, item 2 - message from a volunteer group at Ras Mohammed: visitors must stay on marked paths to protect fragile habitats; they mustn't leave plastic or food near the shore, and they have to follow the guide's safety instructions; refillable bottles are welcome, and volunteers can show visitors where to refill them; these rules protect wildlife while allowing people to enjoy the Red Sea responsibly] 1. Identify two rules visitors must follow. Explain how one rule protects the natural environment.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 92"
      },
      {
        "question": "[Unit 5, item 2 - Ras Mohammed message] 2. Why are refillable bottles encouraged at the site? Support your answer with the message.",
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 92"
      }
    ]
  },
  {
    "id": "app-4",
    "title": "Evidence-Based True/False Questions",
    "pdfPages": "93-96",
    "summary": "Still within Part 2 of the appendix (appendix pages 29-32). Learn section: a comprehension pattern in which the student reads information in a short text, compares it with a given statement, and decides whether it is True (T) or False (F), then writes a justification from the text; choosing True or False alone is not enough, because this pattern measures accuracy of understanding and the ability to use evidence. Master section: True/False items for Unit 1, Lessons 1-4. No answer key is printed in the book for the Master items.",
    "strategies": [
      {
        "title": "C-H-E-C-K strategy for True/False questions",
        "explanation": "1. C - Circle the keywords (حدّد الكلمات المهمة في العبارة). 2. H - Hunt for the matching idea (ابحث عن الفكرة المقابلة في النص). 3. E - Examine the exact meaning (قارن المعنى الكامل، وليس الكلمات المتشابهة فقط). 4. C - Choose True or False (اختر صح أو خطأ). 5. K - Keep evidence in your justification (استخدم دليلًا أو تصحيحًا من النص). One incorrect part makes the whole statement false (إذا احتوت العبارة على جزء واحد خاطئ، تصبح العبارة كلها خطأ)."
      },
      {
        "title": "How to write your justification",
        "explanation": "If the statement is True: 'The statement is true because the text states that ............' If the statement is False: 'The statement is false because the text states that ............, not ............' In a false statement it is preferable to correct the information instead of writing the word 'false' only."
      },
      {
        "title": "Common Traps and Golden Rule (True/False)",
        "explanation": "Common traps: relying on similar words without comparing the meaning; ignoring a small word such as only or may; considering one correct part as proof that the whole statement is true; confusing possibility with certainty; reversing cause and result; writing True or False without justification; copying the whole text instead of mentioning the specific evidence. Golden Rule: Compare the complete meaning, choose (T) or (F), then prove or correct."
      }
    ],
    "vocabulary": [
      {
        "word": "only / sole",
        "meaningAr": "الوحيد",
        "example": "التأثير: قد تجعل العبارة خطأً",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "all / every",
        "meaningAr": "جميع / كل",
        "example": "التأثير: تعميم مطلق",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "always",
        "meaningAr": "دائمًا",
        "example": "التأثير: لا يسمح بالاستثناء",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "never",
        "meaningAr": "أبدًا",
        "example": "التأثير: نفي مطلق",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "must",
        "meaningAr": "يجب",
        "example": "التأثير: معنى إلزامي",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "may / might",
        "meaningAr": "قد",
        "example": "التأثير: احتمال",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "can / could",
        "meaningAr": "يمكن",
        "example": "التأثير: إمكانية",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "instead of",
        "meaningAr": "بدلًا من",
        "example": "التأثير: استبدال",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "because",
        "meaningAr": "لأنّ",
        "example": "التأثير: سبب",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      },
      {
        "word": "however / yet",
        "meaningAr": "مع ذلك",
        "example": "التأثير: تضاد ولكن",
        "source": "المعاصر — ملحق Pre-Assessment، ص 93"
      }
    ],
    "items": [
      {
        "question": "[Apply Model (1): A school discussion asked students to identify sponsored beauty content. Learning that influencers may be paid helped some students judge product claims more carefully before buying.] Statement: Once students knew influencers may be paid, they were advised to stop using social media. True (T) or False (F)? Justify your answer.",
        "options": [
          "True",
          "False"
        ],
        "answer": "False - The text says that this knowledge helped students judge product claims more carefully before buying; it did not advise them to stop using social media.",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 94"
      },
      {
        "question": "[Unit 1, Lesson (1): Social-media feeds can also support self-image when users follow accounts that promote diverse appearances, skills, sports, or art. Curating a feed means choosing content that encourages rather than pressures them.] Statement: A carefully chosen feed can include content beyond appearance-focused posts. True (T) or False (F)? Justify your answer.",
        "options": [
          "True",
          "False"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 95"
      },
      {
        "question": "[Unit 1, Lesson (2), item 1: Some Egyptian families use digital wallets or bank applications for payments. However, cash remains useful in many small shops and markets where electronic payment options may not be available.] Statement: Small shops and markets in Egypt generally accept electronic payments instead of cash. True (T) or False (F)? Justify your answer.",
        "options": [
          "True",
          "False"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 95"
      },
      {
        "question": "[Unit 1, Lesson (2), item 2: Remote work has enabled some employees to complete tasks from home or shared workspaces. It may reduce commuting time, although workers need reliable internet and clear communication with colleagues.] Statement: Working remotely can reduce the time some employees spend traveling to work. True (T) or False (F)? Justify your answer.",
        "options": [
          "True",
          "False"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 95"
      },
      {
        "question": "[Unit 1, Lesson (3), item 1: In several Egyptian neighborhoods, citizens and local authorities cooperate during clean-up campaigns. Citizens collect litter and report damaged bins, while authorities arrange collection and provide equipment.] Statement: Clean-up campaigns can work best when citizens and local authorities each contribute to the effort. True (T) or False (F)? Justify your answer.",
        "options": [
          "True",
          "False"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 96"
      },
      {
        "question": "[Unit 1, Lesson (3), item 2: Water-saving habits at home, such as repairing leaking taps and taking shorter showers, can reduce waste. These actions are most effective when family members agree to practise them regularly.] Statement: Repairing a leaking tap is less effective when other family members also save water. True (T) or False (F)? Justify your answer.",
        "options": [
          "True",
          "False"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 96"
      },
      {
        "question": "[Unit 1, Lesson (4), item 1: At a secondary school in Giza, students discussed exam pressure with a school counsellor. They learned that speaking about stress can help friends offer support without judging one another.] Statement: The discussion encouraged students to respond to a stressed friend with support rather than judgment. True (T) or False (F)? Justify your answer.",
        "options": [
          "True",
          "False"
        ],
        "answer": "",
        "type": "open",
        "source": "المعاصر — ملحق Pre-Assessment، ص 96"
      }
    ]
  },
  {
    "id": "app-tf-units",
    "title": "أسئلة صح / خطأ مع تبرير — الوحدات 1–5 (Pre-Assessment)",
    "pdfPages": "97–106",
    "summary": "من ملحق Pre-Assessment: عبارات مبنية على معلومات قصيرة، يحدد الطالب صحتها مع تبرير بالدليل من النص. بلا إجابات مطبوعة في الكتاب.",
    "items": [
      {
        "question": "The paragraph suggests that late-night phone use improves students' ability to rest.",
        "info": "During revision periods, some students stay awake late using their phones. A regular sleep routine may improve concentration, while frequent late-night screen use can make resting more difficult.",
        "answer": null,
        "type": "trueFalse",
        "unit": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 97"
      },
      {
        "question": "Karim kept using his phone late at night because it helped him concentrate in class.",
        "info": "During exam preparation, Karim checked social-media messages late at night. The next day, he found it harder to follow lessons, so he decided to put his phone away before bedtime.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 97"
      },
      {
        "question": "The families' arrangements ban young people from using technology for study.",
        "info": "Some families agree on device-free times during meals or visits. These arrangements are intended to allow conversation, while young people can still use technology for study and communication.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 97"
      },
      {
        "question": "The art club bought expensive new materials to avoid planning its designs.",
        "info": "A school art club reused cardboard, newspapers, and fabric to make exhibition displays. Using available materials reduced costs and encouraged students to plan their designs carefully.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 97"
      },
      {
        "question": "Students used peer feedback to improve their calligraphy designs.",
        "info": "At a cultural centre in Luxor, students learned basic calligraphy techniques. They practised writing short Arabic phrases and exchanged feedback to improve the balance and clarity of their designs.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 98"
      },
      {
        "question": "The football matches are presented as an activity that develops social skills as well as fitness.",
        "info": "In a Cairo neighborhood, young people meet twice a week for football after school. Besides exercise, the matches help players cooperate, communicate, and welcome new participants.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 98"
      },
      {
        "question": "The group chose the hottest part of the day to make walking more comfortable.",
        "info": "A group in Alexandria chose early morning walks along the Corniche during summer. Starting before the strongest heat made their activity more comfortable and allowed them to exercise regularly.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 98"
      },
      {
        "question": "An unexpected delay gave the group an opportunity to learn from one another.",
        "info": "During a guided walk near Wadi El Rayan, a sudden change in weather delayed a Grade 11 group. While sheltering, students shared observations about the landscape and practised cooperation.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 99"
      },
      {
        "question": "The volunteers stopped the clean-up as soon as the waves brought more litter.",
        "info": "At an Alexandria beach clean-up, stronger waves brought more litter ashore than volunteers expected. Instead of ending the activity, they divided the area into smaller sections and continued their work.",
        "answer": null,
        "type": "trueFalse",
        "unit": 2,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 99"
      },
      {
        "question": "The collection focused entirely on ancient Egyptian history and excluded more recent memories.",
        "info": "In a historic district of Aswan, residents collected old photographs and oral memories from families. The collection showed changes in local streets, shops, and daily routines over several decades.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 99"
      },
      {
        "question": "The visit encouraged students to think about the purpose of public remembrance.",
        "info": "A school group visited a memorial and read the names written there. Their teacher asked them to consider why communities create such places to remember people and important events.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 99"
      },
      {
        "question": "The display used different kinds of evidence to tell a story about local work.",
        "info": "A museum display in Port Said included fishing tools, photographs, and recorded memories from local families. Together, these items explained how people worked near the Mediterranean coast.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 100"
      },
      {
        "question": "Students were allowed to handle the original artefact so they could study it closely.",
        "info": "At a museum workshop in Luxor, students examined a replica before viewing the original object. Handling the replica helped them observe its shape safely without touching the fragile artefact.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 100"
      },
      {
        "question": "The students tried to provide reliable context before sharing the historical photograph.",
        "info": "A historical page shared an old photograph of Cairo's tram system. Before reposting it, students checked its date and source, then added a caption explaining its historical context.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 100"
      },
      {
        "question": "The video's popularity proved that its historical date was accurate.",
        "info": "A short video about an ancient Egyptian object became popular online. Museum staff later explained that its caption contained an incorrect date, so viewers were asked to consult the museum's information.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 101"
      },
      {
        "question": "The repeated photograph was confirmed as evidence of the 1919 Revolution.",
        "info": "For a project about the 1919 Revolution, students found several posts using the same old photograph. They checked a digital archive and discovered that the image showed a different event.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 101"
      },
      {
        "question": "Including sources helped followers evaluate the historical information in the posts.",
        "info": "A history club in Cairo created short posts about the opening of the Suez Canal. Each post included its sources so followers could distinguish historical evidence from personal opinions.",
        "answer": null,
        "type": "trueFalse",
        "unit": 3,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 101"
      },
      {
        "question": "Estimating the number of guests can help a family reduce avoidable leftovers.",
        "info": "During Ramadan, a family planned iftar meals after checking how many guests would attend. Preparing suitable portions reduced leftovers while ensuring everyone had enough food.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 101"
      },
      {
        "question": "The canteen ignored students' eating patterns when planning its menu.",
        "info": "A university canteen recorded which meals students finished most often. It then prepared smaller amounts of less popular dishes and adjusted its weekly menu.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 102"
      },
      {
        "question": "The advertisements gave more attention to technical details than to celebrity images.",
        "info": "Some research analyzed advertisements for mobile phones. Researchers noticed that some adverts focused on celebrities, while product information about battery life appeared in smaller print.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 102"
      },
      {
        "question": "The family's choice was influenced by usefulness and support for a local producer.",
        "info": "At a local market in Aswan, a family bought hand-made baskets from a nearby craftsperson. They valued the baskets' usefulness and the support this purchase gave to local work.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 102"
      },
      {
        "question": "Comparing extra costs can change which online product seems most affordable.",
        "info": "Before ordering headphones online, Ahmed compared the final price, delivery fee, and return policy. This helped him avoid choosing an item that appeared cheaper at first.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 102"
      },
      {
        "question": "Customers relied on the advertisement alone when deciding whether to order.",
        "info": "An Egyptian clothing page advertised a sale through social media. Its prices were lower than those on its website. A careful customer searched for reviews and compared prices before ordering.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 103"
      },
      {
        "question": "Making a shopping list can help a buyer resist unplanned purchases during sales.",
        "info": "During November sales, Dina made a list of items she needed before browsing online offers. She bought only what was on the list and saved money for other priorities.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 103"
      },
      {
        "question": "The customer judged the discount by looking only at the percentage shown in the advertisement.",
        "info": "An electronics shop advertised a large percentage discount on a tablet. The sale price remained high because the original price was also high, so a customer compared the final price with other shops.",
        "answer": null,
        "type": "trueFalse",
        "unit": 4,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 103"
      },
      {
        "question": "The farmers increased water loss by repairing irrigation channels.",
        "info": "Farmers in a Nile Delta village repaired irrigation channels to reduce water loss. They also coordinated watering schedules so that each field received enough water without waste.",
        "answer": null,
        "type": "trueFalse",
        "unit": 5,
        "lesson": 1,
        "source": "المعاصر — ملحق Pre-Assessment، ص 104"
      },
      {
        "question": "Wind farms can generate electricity without burning fuel during operation.",
        "info": "Wind farms near the Gulf of Suez use turbines to produce electricity from natural wind movement. This method can supply power without releasing smoke from burning fuel.",
        "answer": null,
        "type": "trueFalse",
        "unit": 5,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 104"
      },
      {
        "question": "After installing solar water heaters, the school no longer needed to manage its energy use.",
        "info": "A University in Beni Suef installed solar water heaters for its science laboratory. The project reduced the electricity used to heat water, but students still monitored the system and used energy carefully.",
        "answer": null,
        "type": "trueFalse",
        "unit": 5,
        "lesson": 2,
        "source": "المعاصر — ملحق Pre-Assessment، ص 104"
      },
      {
        "question": "The project depended on continued care after the trees were planted.",
        "info": "In a Cairo neighbourhood, residents planted trees beside a pedestrian path. Volunteers watered young trees regularly because planting alone would not ensure that they survived the dry season.",
        "answer": null,
        "type": "trueFalse",
        "unit": 5,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 105"
      },
      {
        "question": "The project mixed paper, plastic, and metal to make recycling easier.",
        "info": "A recycling project in Mansoura placed separate containers for paper, plastic, and metal near a school. Students learned that separating materials can make later recycling more practical.",
        "answer": null,
        "type": "trueFalse",
        "unit": 5,
        "lesson": 3,
        "source": "المعاصر — ملحق Pre-Assessment، ص 105"
      },
      {
        "question": "A shared result can develop when many individuals practise the same small habit.",
        "info": "In an apartment building, families placed reusable bags near their doors before shopping. When many residents adopted the habit, the building used fewer single-use plastic bags each week.",
        "answer": null,
        "type": "trueFalse",
        "unit": 5,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 105"
      },
      {
        "question": "The students believed that collecting litter once would solve the issue without further support.",
        "info": "Students at a school noticed litter near the entrance. They collected it, then asked the school administration to provide more bins and arrange regular waste collection.",
        "answer": null,
        "type": "trueFalse",
        "unit": 5,
        "lesson": 4,
        "source": "المعاصر — ملحق Pre-Assessment، ص 106"
      }
    ]
  }
];

export const MOASSER_WRITING: MoasserWriting = {
  "title": "How to Deal with Writing",
  "pdfPages": "107-112",
  "introSummaryAr": "مهارة الكتابة من أهم المهارات الرئيسة لطالب اللغة، وهي الوسيلة المباشرة للحصول على أعلى الدرجات في الامتحان. سبق شرح جميع أشكال الكتابة المقررة بشكل كافٍ في كتاب الشرح في نهاية كل درس، مع تدريبات موضوعية (اختيار من متعدد) وتدريبات مقالية متنوعة، وفي هذا الجزء نماذج مبسطة لأنواع مختلفة من الأسئلة المقالية الخاصة بمهارة الكتابة.",
  "beforeYouWrite": [
    "اقرأ السؤال جيدًا، وحدّد الموضوع المطلوب الكتابة عنه بدقّة.",
    "حدّد نوع الكتابة المطلوب: فقرة إنشائية، مقال، تقرير إخباري، منشور، ...إلخ.",
    "التزم بخصائص وفنون النوع الذي تكتبه كما ورد شرحه في كتاب الشرح.",
    "اكتب النسخة الأولية في المسودّة.",
    "راجع كتابتك أكثر من مرة، وخصّص كلّ مراجعة لجانب محدّد: القواعد اللغوية، الأخطاء الإملائية، علامات الترقيم، الشكل الفني وتنظيم الأفكار.",
    "انقل الموضوع في المكان المخصص بوضوح ونظام."
  ],
  "goldenRule": {
    "en": "Be creative. Do not memorize templates for introductions and conclusions.",
    "ar": "كُن مُبدعًا، لا تحفظ نماذج لمقدمات وخواتيم."
  },
  "forms": [
    {
      "en": "Analytical paragraph",
      "ar": "الفقرة التحليلية"
    },
    {
      "en": "Argumentative paragraph",
      "ar": "الفقرة الجدلية"
    },
    {
      "en": "Diary entry",
      "ar": "تدوينة يوميات"
    },
    {
      "en": "Discursive paragraph",
      "ar": "فقرة نقاشية"
    },
    {
      "en": "Formal report",
      "ar": "التقرير الرسمي"
    },
    {
      "en": "Individual presentation",
      "ar": "عرض تقديمي فردي"
    },
    {
      "en": "Informational leaflet",
      "ar": "نشرة معلوماتية"
    },
    {
      "en": "News report",
      "ar": "التقرير الإخباري"
    },
    {
      "en": "Opinion article",
      "ar": "مقال الرأي"
    },
    {
      "en": "Opinion paragraph",
      "ar": "فقرة الرأي"
    },
    {
      "en": "Review",
      "ar": "المراجعة النقدية"
    },
    {
      "en": "Social media post",
      "ar": "منشور وسائل التواصل الاجتماعي"
    }
  ],
  "models": [
    {
      "question": "Write a 150-180-word essay about: 'How Does Social Media Shape Teenagers' Ideas of a Successful Life?'",
      "analysisAr": "المطلوب: نص من حوالي (150-180) كلمة. الموضوع: رأس الموضوع واحد على هيئة سؤال (موضوع واحد إجباري). الشكل الفني: مقال (فقرة مقدمة + فقرات الموضوع + فقرة ختامية).",
      "page": 108
    },
    {
      "question": "Your local community plans to introduce one project that will make healthy choices easier for young people. Possible projects include opening school playgrounds after classes, providing affordable healthy meals, or creating safe walking and cycling areas. Write an analytical essay of about (150-180) words explaining which project should be chosen and who should be responsible for making it successful.",
      "analysisAr": "المطلوب: نص من حوالي (150-180) كلمة. الموضوع: موقف مشروع يمثل خلفية للموضوع المطلوب كتابته. الشكل الفني: مقال تحليلي (فقرة مقدمة + فقرات الموضوع + فقرة ختامية).",
      "page": 109
    },
    {
      "question": "Write an essay of about (150-180) words on one of the following topics. 1. How can teenagers use social media without letting it define their self-worth? 2. Should communities invest more in making healthy choices accessible? 3. What is the most effective way for schools to reduce student stress?",
      "analysisAr": "المطلوب: نص من حوالي (150-180) كلمة. الموضوع: ثلاث موضوعات يختار الطالب أحدها للكتابة عنه. الشكل الفني: مقال (فقرة مقدمة + فقرات الموضوع + فقرة ختامية).",
      "page": 109
    },
    {
      "question": "Use an appropriate text type from the options below the task. Write 150 to 180 words. You read an article which is discussing whether personal well-being is an individual responsibility or whether school, families, and communities should help. Write a text in which you express your point of view. Options: Argumentative paragraph; Persuasive paragraph; Analytical paragraph.",
      "analysisAr": "المطلوب: كتابة (150-180) كلمة. الموضوع: موقف مشروع يمثل خلفية للموضوع المطلوب كتابته. الشكل الفني: يختار الطالب الشكل الأنسب من بين: الفقرة الجدلية - الفقرة الإقناعية - الفقرة التحليلية، وتتكون الفقرة الإنشائية من (جملة الموضوع + جُمل داعمة تناقش الفكرة الرئيسية + جملة ختامية).",
      "page": 110
    },
    {
      "question": "Write on one of the following topics (argumentative paragraph, 150-180 words): A. Human Activities and Climate Change — whether human activities are the main cause of climate change (state opinion; explain how human activities may cause climate change; give reasons and evidence; mention examples such as factories, cars, deforestation, or pollution; conclude with advice). B. Renewable Energy vs. Fossil Fuels — whether renewable energy offers more advantages than fossil fuels (state opinion; explain benefits; compare; give examples and evidence; conclude with advice). C. The Transition to Renewable Energy — whether the transition is worth the challenges it creates (state opinion; explain why countries are moving to renewable energy; describe challenges; mention advantages and disadvantages; conclude with advice).",
      "analysisAr": "المطلوب: كتابة نص حوالي (150-180) كلمة. الموضوع: ثلاث مواقف مشروحة تُمثل خلفية للموضوعات المطلوب اختيار أحدها للكتابة عنه، كل موضوع له أفكار متسلسلة تساعد الطالب علي تغطية الموضوع بشكل مُنظّم. الشكل الفني: فقرة إنشائية جدلية (جملة الموضوع + جُمل داعمة تناقش الفكرة الرئيسية + جملة ختامية).",
      "page": 110
    },
    {
      "question": "Use an appropriate text type from the options below the task you choose. Write 150-180 words. 1. You belong to an online group interested in languages. One member has said that they feel different when speaking English to speakers in their home language. You wish to express your opinions to the group. Write a text to summarize the member's ideas, compare them to your own experiences, and express your own ideas about the relationship between language and identity. Options: A social media post; Opinion paragraph; Argumentative paragraph. 2. You read an article which claims that cities are responsible for most of the world's carbon emissions. You feel your city could be doing more. Write a text for your fellow citizens in which you describe one source of carbon emissions within your city, present measures to reduce the pollution it causes, and explain why the measures would benefit the population. Options: Review; Formal report; Analytical paragraph.",
      "analysisAr": "المطلوب: كتابة نص من حوالي (150-180) كلمة. الموضوع: اختر موضوع من بين ثلاث موضوعات. الشكل الفني: اختر الشكل المناسب من بين الأشكال الثلاثة الموجودة تحت الموضوع الذي تختاره. [ملاحظة: المطبوع موضوعان فقط (1 و2) رغم أن التحليل يذكر ثلاث موضوعات — انظر unreadable.]",
      "page": 112
    }
  ]
};

export const MOASSER_REVIEWS: MoasserReview[] = [
  {
    "id": "review-a",
    "title": "Consolidation Review A",
    "pdfPages": "113-119",
    "readingPassageSummary": "Nadia: Nadia used to enjoy taking photos, but posting them on social media became stressful as she compared her ordinary life with the perfect-looking posts of popular teenagers. At a café with her best friend Jana, she spent nearly twenty minutes editing a photo before posting it as 'Perfect afternoon!', but Jana laughed that it was not perfect at all (thirty-minute wait, almost dropped cake). Nadia realized she was showing only the best part of an experience, exactly like other people online. She later unfollowed accounts that made her feel less confident, reduced the time she spent checking her phone, joined a school art club, and stopped measuring a good day by the number of likes — while still using social media.",
    "items": [
      {
        "question": "After improving her sleep, diet, and relationships, Hind noticed a clear improvement in her well-being. What does well-being mean in this context?",
        "options": [
          "a. The state of being healthy, comfortable and happy.",
          "b. The ability to become famous online.",
          "c. The habit of avoiding all responsibilities.",
          "d. The process of comparing yourself with others."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 113"
      },
      {
        "question": "A podcast host invited only guests who agreed with his views and dismissed opposing opinions without discussing them fairly. Listeners described the program as biased. Which situation is the clearest example of being 'biased'?",
        "options": [
          "a. A judge scores every performance according to the same published rules.",
          "b. A judge gives a friend a higher score even though another performer clearly did better.",
          "c. A judge asks another official to review a result that is extremely close.",
          "d. A judge changes a score after noticing a genuine mistake in the first calculation."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 113"
      },
      {
        "question": "Constant social comparison made Ahmed feel that his life was less successful than the lives he saw online. What does social comparison mean in this context?",
        "options": [
          "a. Judging yourself by comparing your life with other people's lives.",
          "b. Discussing social problems with friends.",
          "c. Studying the traditions of different societies.",
          "d. Sharing personal information online."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 113"
      },
      {
        "question": "'A mindful student thinks before sharing photos online.' The underlined adjective mindful has an antonymous meaning to ............",
        "options": [
          "a. attentive",
          "b. aware",
          "c. thoughtful",
          "d. careless"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 113"
      },
      {
        "question": "The musicians attended several rehearsals before performing in front of the audience. What does rehearsal mean in this context?",
        "options": [
          "a. A practice session held before a performance.",
          "b. A competition between different musicians.",
          "c. A public performance for a large audience.",
          "d. A written review of a musical event."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "Many students enjoy ............ music or painting in their free time.",
        "options": [
          "a. create",
          "b. creating",
          "c. to creating",
          "d. created"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "Nour decided ............ the school orchestra to develop her musical skills.",
        "options": [
          "a. joining",
          "b. joined",
          "c. to join",
          "d. join"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "When someone becomes completely absorbed in a creative activity and loses track of time, they experience a state of ............",
        "options": [
          "a. flow",
          "b. anxiety",
          "c. withdrawal",
          "d. competition"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "After completing the difficult cycling trip, the narrator felt proud and experienced a strong ............",
        "options": [
          "a. structural barrier",
          "b. screen boundary",
          "c. sense of achievement",
          "d. social comparison"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "Setting clear screen-time ............ can help young people balance online and offline activities.",
        "options": [
          "a. boundaries",
          "b. rehearsals",
          "c. achievements",
          "d. comparisons"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "Completing a difficult physical activity can give a person a strong sense of ............",
        "options": [
          "a. failure",
          "b. boredom",
          "c. achievement",
          "d. addiction"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "Which persuasive technique is used in the sentence, 'Do we really want to live in a world full of pollution?'",
        "options": [
          "a. Hedging words",
          "b. Intensifiers",
          "c. Rhetorical questions",
          "d. Absolute words"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "What is the main effect of a rhetorical question?",
        "options": [
          "a. To make the reader think",
          "b. To show uncertainty",
          "c. To weaken an argument",
          "d. To give detailed evidence"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "Which of the following is an intensifier?",
        "options": [
          "a. might",
          "b. never",
          "c. extremely",
          "d. could"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "What is usually included in the closing of a diary entry?",
        "options": [
          "a. A final thought, feeling, or hope",
          "b. A formal signature",
          "c. A bibliography",
          "d. A list of instructions"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 114"
      },
      {
        "question": "Only one sentence in each group is grammatically correct. Choose the correct answer. 1.",
        "options": [
          "a. Teenagers who practice mindfulness often manage stress more effectively.",
          "b. Teenagers which practice mindfulness often manage stress more effectively.",
          "c. Teenagers practicing mindfulness, they often manage stress more effectively.",
          "d. Practicing mindfulness, stress manages teenagers more effectively."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 115"
      },
      {
        "question": "2.",
        "options": [
          "a. If schools offer counseling, students may feel better supported.",
          "b. If schools offered counseling, students may felt better supported.",
          "c. If schools had offer counseling, students would have felt better supported.",
          "d. If schools offer counseling, students would have felt better supported yesterday."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 115"
      },
      {
        "question": "3.",
        "options": [
          "a. She suggested to take a short break from the screen.",
          "b. She suggested taking a short break from the screen.",
          "c. She suggested take a short break from the screen.",
          "d. She suggested took a short break from the screen."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 115"
      },
      {
        "question": "4.",
        "options": [
          "a. By the time we reached the river, the sun had already risen.",
          "b. By the time we reached the river, the sun has already risen.",
          "c. By the time we reached the river, the sun was already rise.",
          "d. By the time we reached the river, the sun had already rose."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 115"
      },
      {
        "question": "A.1. Nadia initially felt dissatisfied with her life because she ............ a. compared her everyday life with perfect-looking online posts; b. spent most weekends studying instead of meeting her friends; c. believed her friends had stopped enjoying time with her; d. wanted to become a popular photographer on social media.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 116"
      },
      {
        "question": "A.2. Nadia's edited café photo shows that social media users sometimes ............ a. avoid changing photographs before showing them to other people; b. share every difficult detail of their daily experiences online; c. present experiences as better than they really are; d. describe ordinary moments exactly as they happened in real life.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 116"
      },
      {
        "question": "A.3. The phrase 'viewed them differently' in paragraph 4 suggests that Nadia ............ a. wanted to improve the quality of the photos on her account; b. decided that all social media accounts were completely dishonest; c. became more interested in copying the lifestyles she followed; d. developed a more realistic understanding of online content.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 116"
      },
      {
        "question": "A.4. Choose an appropriate heading for paragraph 5. a. Creating the Perfect Photograph; b. Making Healthier Online Choices; c. Becoming Popular on Social Media; d. Returning to an Old Lifestyle.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 116"
      },
      {
        "question": "B.5. Find a sentence from paragraph 3 shows that Nadia understood she was presenting only the positive side of her experience.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 116"
      },
      {
        "question": "C.6. To what extent did Nadia's changes to social media habits improve her well-being? Justify your position with reasons and evidence from the text.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 117"
      },
      {
        "question": "C.7. Explain how Jana's comment helped Nadia recognize the highlight-reel effect in her own behavior. Use evidence from the text to support your answer.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 117"
      },
      {
        "question": "C.8. What can you infer about Jana's influence on Nadia's changes in attitude? Justify your answer to support your analysis.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 117"
      },
      {
        "question": "1. Identify two ways the fair aims to be inclusive. Explain how one of them could help a wider range of students.",
        "answer": null,
        "type": "4",
        "source": "المعاصر — ملحق Pre-Assessment، ص 117"
      },
      {
        "question": "2. A student notices that a classmate seems overwhelmed during the fair. What responsible response should the student choose? Use evidence from the message and explain why it is respectful.",
        "answer": null,
        "type": "4",
        "source": "المعاصر — ملحق Pre-Assessment، ص 117"
      },
      {
        "question": "The highlight-reel effect happens when people share every detail of their lives honestly.",
        "info": "People usually post their happiest photos and most successful moments online. They often hide their ordinary days, problems and failures. As a result, their online lives may appear more perfect than they really are.",
        "answer": null,
        "type": "5",
        "source": "المعاصر — ملحق Pre-Assessment، ص 117"
      },
      {
        "question": "A person with strong self-efficacy believes that they can achieve goals and make positive changes.",
        "info": "Omar wants to improve his speaking skills. He believes that regular practice will help him become a confident speaker. He continues working even when the activities are challenging.",
        "answer": null,
        "type": "5",
        "source": "المعاصر — ملحق Pre-Assessment، ص 118"
      },
      {
        "question": "1. Creative activities improve cognitive ............ (flexible) and help people adapt to new situations.",
        "answer": null,
        "type": "6",
        "source": "المعاصر — ملحق Pre-Assessment، ص 118"
      },
      {
        "question": "2. The two teams played ............ (competitive) until the final whistle.",
        "answer": null,
        "type": "6",
        "source": "المعاصر — ملحق Pre-Assessment، ص 118"
      },
      {
        "question": "3. The students participated ............ (active) in the school sports competition.",
        "answer": null,
        "type": "6",
        "source": "المعاصر — ملحق Pre-Assessment، ص 118"
      },
      {
        "question": "Last term, our school introduced a well-being program. If students (1) ............ (attended) the sessions regularly, they may find it easier to manage stress. The teachers explained that students (2) ............ (follow) healthy routines often perform better at school. If the program (3) ............ (start) earlier, fewer students would have experienced severe exam stress. Some students said that they (4) ............ (feel) more confident if counseling were available every day. If the program continues next term, the school (5) ............ (organize) additional mindfulness activities.",
        "answer": null,
        "type": "7",
        "source": "المعاصر — ملحق Pre-Assessment، ص 118"
      },
      {
        "question": "Find the word or phrase in the text that could meaningfully replace the words below. Text: Art lessons can give teenagers a special space to express themselves. In this setting, students are encouraged to give genuine responses, not copied ones. Drawing and drama also support mental growth because learners think, imagine, and solve problems. When students work on a shared project, their participation usually increases. They also learn adaptability when their first plan does not succeed. Before presenting their work, a short practice can help them feel more confident and ready. Words: 1. arena 2. authentic 3. cognitive 4. engagement 5. flexibility 6. rehearsal",
        "answer": null,
        "type": "8",
        "source": "المعاصر — ملحق Pre-Assessment، ص 118"
      },
      {
        "question": "Write an essay of about 150-180 words on the following topic. 'To what extent does social media affect teenagers' self-image?'",
        "answer": null,
        "type": "9",
        "source": "المعاصر — ملحق Pre-Assessment، ص 119"
      }
    ]
  },
  {
    "id": "review-b",
    "title": "Consolidation Review B",
    "pdfPages": "120-126",
    "readingPassageSummary": "When Places Remember: A historical landscape is more than a collection of old buildings — a battlefield, an ancient street, a former factory, or even an ordinary house becomes a site of memory when people connect it with important events, experiences, or individuals. A place's meaning depends on how it is preserved and presented: signs, photographs, recorded memories, and personal objects give context, so interpretation is as important as preservation. Museums act as storytellers with a responsibility to choose whose experiences to include — traditional exhibitions focused on powerful leaders and major political events, while many museums now also include workers, women, children, minority communities, and ordinary families, offering a more complex understanding of history. Technology (interactive screens, digital reconstructions, audio recordings, virtual reality) can help visitors imagine places that no longer exist, but it should support the historical story rather than distract from it. Ultimately, historical landscapes and museums connect memory with the present and help future generations understand where they came from.",
    "items": [
      {
        "question": "The Grand Egyptian Museum protects valuable artifacts so that future generations can learn from them. This process helps preserve Egypt's heritage. What does preserve mean in this context?",
        "options": [
          "a. To protect something from damage or loss.",
          "b. To hide something from the public.",
          "c. To replace something with a modern copy.",
          "d. To move something to another country."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 120"
      },
      {
        "question": "'A website presented the town's history in chronological order. Visitors first read about events from the nineteenth century before moving through each later period.' Which situation best reflects the idea of 'chronological'?",
        "options": [
          "a. A music app groups songs according to whether they are calm, fast, or energetic.",
          "b. A shop displays clothes according to colour rather than when they were made.",
          "c. A photo album places family pictures into separate sections for holidays and birthdays.",
          "d. A documentary tells what happened on the first day of a journey before showing the events of the following days."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 120"
      },
      {
        "question": "A misleading viral post can distort people's understanding of a historical event. What does distort mean in this context?",
        "options": [
          "a. To explain something in greater detail.",
          "b. To record something for the first time.",
          "c. To change something so that it is no longer accurate.",
          "d. To translate something into another language."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 120"
      },
      {
        "question": "'At the tourist centre, visitors from several countries spoke directly with Yasmeen without needing an interpreter because she is multilingual.' What does 'multilingual' mean in this context?",
        "options": [
          "a. able to communicate in more than one language",
          "b. able to understand every language without studying it",
          "c. able to speak one language with complete accuracy",
          "d. able to translate written texts as a professional job"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 120"
      },
      {
        "question": "Before sharing the old photograph, Salma verified its date and source. What does verified mean in this context?",
        "options": [
          "a. Shared it with a large audience.",
          "b. Checked that it was correct and reliable.",
          "c. Changed its colour and size.",
          "d. Added an emotional caption to it."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 120"
      },
      {
        "question": "'The papyrus is fragile and must be handled carefully.' The underlined adjective is closest in meaning to ............",
        "options": [
          "a. strong",
          "b. official",
          "c. public",
          "d. delicate"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "The tendency to fear losing an opportunity more than gaining something is called ............",
        "options": [
          "a. belonging",
          "b. loss aversion",
          "c. awareness",
          "d. efficiency"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "To stop yourself from buying something unnecessary is to ............ the temptation.",
        "options": [
          "a. promote",
          "b. resist",
          "c. consume",
          "d. waste"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "Food waste ............ a serious global problem in recent years.",
        "options": [
          "a. has become",
          "b. became",
          "c. have become",
          "d. is becoming"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "Many supermarkets have not changed their wasteful practices ............",
        "options": [
          "a. already",
          "b. since",
          "c. yet",
          "d. ever"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "............, the lower sale price seems attractive; however, it may encourage unnecessary spending.",
        "options": [
          "a. At first glance",
          "b. Because of",
          "c. Although",
          "d. As a result of"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "Consumers have become more aware of food waste; ............, many families still buy more than they need.",
        "options": [
          "a. therefore",
          "b. however",
          "c. because of",
          "d. owing to"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "What is the purpose of the topic sentence in a discursive paragraph?",
        "options": [
          "a. To introduce the main issue.",
          "b. To give a final opinion.",
          "c. To list references.",
          "d. To tell a story."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "What should usually come after the topic sentence?",
        "options": [
          "a. A greeting",
          "b. The first viewpoint",
          "c. A signature",
          "d. A title"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "Which sentence uses fronting?",
        "options": [
          "a. I will never forget that day.",
          "b. That day, I will never forget.",
          "c. I forgot that day completely.",
          "d. I will forget that day soon."
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "Which section of a formal report explains why the problem happened?",
        "options": [
          "a. Causes",
          "b. Title",
          "c. Greeting",
          "d. Closing"
        ],
        "answer": null,
        "type": "1",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "Only one sentence in each group is grammatically correct. Choose the correct answer. 1.",
        "options": [
          "a. The statue stands at the entrance to the museum.",
          "b. The statue stands in the entrance of the museum.",
          "c. The statue stands on the entrance to the museum.",
          "d. The statue stands from the entrance of the museum."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 121"
      },
      {
        "question": "2.",
        "options": [
          "a. Despite the museum is modern, it preserves ancient history.",
          "b. Although the museum is modern, it preserves ancient history.",
          "c. Although its modern design, it preserves ancient history.",
          "d. In spite the museum is modern, it preserves ancient history."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 122"
      },
      {
        "question": "3.",
        "options": [
          "a. The inscriptions were translated by experts.",
          "b. The inscriptions was translated by experts.",
          "c. The inscriptions were translate by experts.",
          "d. The inscriptions have translating by experts."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 122"
      },
      {
        "question": "4.",
        "options": [
          "a. At first glance, appears attractive the offer.",
          "b. At first glance appears the offer attractive.",
          "c. At the first glance, the offer appear attractive.",
          "d. At first glance, the offer appears attractive."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 122"
      },
      {
        "question": "5.",
        "options": [
          "a. The app sends frequent notifications; therefore, users check it more often.",
          "b. The app sends frequent notifications because of users check it more often.",
          "c. The app sends frequent notifications; therefore users checks it more often.",
          "d. The app sends frequent notifications owing to users check it more often."
        ],
        "answer": null,
        "type": "2",
        "source": "المعاصر — ملحق Pre-Assessment، ص 122"
      },
      {
        "question": "A.1. A place may become a site of memory when people ............ a. protect it mainly because of its unusual architectural and artistic qualities; b. rebuild it completely so that it appears exactly as it once did; c. transform it into a modern museum containing valuable historical objects; d. associate it with meaningful events, experiences, or individuals from the past.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 123"
      },
      {
        "question": "A.2. According to the text, preserving a historical site may not be enough because ............ a. visitors may need information and context to understand its significance; b. old buildings usually lose their historical value after many years; c. most visitors prefer interactive technology to original historical locations; d. historical sites can only communicate meaning when objects are displayed there.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 123"
      },
      {
        "question": "A.3. The word 'interpretation' in paragraph 2 is closest in meaning to ............ a. protecting an old place from physical damage; b. explaining and understanding the meaning of something; c. rebuilding a place exactly as it was; d. collecting objects from different historical periods.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 123"
      },
      {
        "question": "A.4. The writer mainly aims to ............ a. explain how historical places and museums preserve and interpret collective memory; b. argue that digital technology should replace traditional museum exhibitions entirely; c. persuade governments to turn every important historical building into a museum; d. demonstrate that personal stories are more reliable than official historical records.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 123"
      },
      {
        "question": "B.5. Find a sentence from paragraph 3 that shows museums can present history from different perspectives importance because of its personal story. [wording as printed in the book — see 'unreadable']",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 123"
      },
      {
        "question": "C.6. To what extent do museums successfully balance the need to present multiple perspectives with the responsibility of telling an accurate historical story? Justify your position with evidence from the text.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 124"
      },
      {
        "question": "C.7. Why does the writer believe that museums have a responsibility when telling historical stories? Use evidence to support your analysis.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 124"
      },
      {
        "question": "C.8. How does the writer connect the role of museums to the idea of preserving historical memory? Use evidence from the text.",
        "answer": null,
        "type": "3",
        "source": "المعاصر — ملحق Pre-Assessment، ص 124"
      },
      {
        "question": "Sites of memory can help communities understand their identity and heritage.",
        "info": "Historical sites can preserve shared memories and connect people with the achievements and values of earlier generations.",
        "answer": null,
        "type": "4",
        "source": "المعاصر — ملحق Pre-Assessment، ص 124"
      },
      {
        "question": "Museums present every surviving artifact without making any choices.",
        "info": "Museums cannot display every object from the past. Curators choose, organize and explain particular artifacts to create a clear historical narrative.",
        "answer": null,
        "type": "4",
        "source": "المعاصر — ملحق Pre-Assessment، ص 124"
      },
      {
        "question": "A chronological display presents objects in a random order.",
        "info": "A chronological display arranges objects according to the order in which historical events or periods occurred.",
        "answer": null,
        "type": "4",
        "source": "المعاصر — ملحق Pre-Assessment، ص 124"
      },
      {
        "question": "Poor planning and storage can increase food waste.",
        "info": "Food is often wasted because people buy more than they need, store it badly or misunderstand date labels.",
        "answer": null,
        "type": "4",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "1. Identify two objects that made an impression on the writer.",
        "answer": null,
        "type": "5",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "2. How did the guide help the writer gain a better understanding of the objects despite the crowded gallery? Use evidence from the profile.",
        "answer": null,
        "type": "5",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "1. Museums play an important role in the ............ (preserve) of national heritage.",
        "answer": null,
        "type": "6",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "2. Visitors should examine the ............ (accurate) of online historical claims before sharing them.",
        "answer": null,
        "type": "6",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "3. The new signs have made the exhibition more ............ (access) to international visitors.",
        "answer": null,
        "type": "6",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "Recently, food waste (1) ............ (become) a major concern in many countries. Researchers (2) ............ (already/show) that families often buy more food than they use. Some schools (3) ............ (start) food-awareness campaigns, and several supermarkets (4) ............ (introduce) donation programs. However, many businesses (5) ............ (not/change) their practices yet.",
        "answer": null,
        "type": "7",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "Find the word or phrase in the text that could meaningfully replace the words below. Text: Every year, thousands of visitors arrive at the museum eager to explore its remarkable collection of ancient relics and treasures. The keeper of the collection makes careful decisions about which objects to display and how to arrange them. Time-ordered displays help visitors trace the rise and fall of successive ruling families. Captions appear in many languages so the experience is welcoming and easy to use for everyone. Thanks to years of careful safeguarding, these national treasures will survive for future generations. Words: 1. artifacts 2. curator 3. dynasties 4. conservation 5. accessible 6. chronological",
        "answer": null,
        "type": "8",
        "source": "المعاصر — ملحق Pre-Assessment، ص 125"
      },
      {
        "question": "Write an essay of about 150-180 words on ONE of the following topics. 1. Can viral history be trusted? 2. Protecting a site of memory 3. Reducing food waste at school",
        "answer": null,
        "type": "9",
        "source": "المعاصر — ملحق Pre-Assessment، ص 126"
      }
    ]
  }
];

export const MOASSER_UNIT_ITEMS: Record<number, MoasserPracticeItem[]> = {
  "1": [
    {
      "question": "[Unit 1, item 1 - short article: Last term, Greenfield Factory opened a lunchtime quiet room beside the Gate; workers can read, draw, or speak privately with a trained peer supporter; it welcomed more than eighty visitors; it does not replace professional care, but it can make asking for help feel less difficult] 1. Identify two features or results of the quiet room. Explain how one feature could support workers' well-being.",
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 88"
    },
    {
      "question": "[Unit 1, item 1 - Greenfield Factory quiet room article] 2. Evaluate the claim that the room is useful. Does the article provide enough evidence? Give reasons from the text.",
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 88"
    },
    {
      "question": "[Unit 1, item 2 - conversation: Yara has started using the youth centre, where her cousin volunteers, and can revise before her evening class; Nada went there last Saturday, learned to plan screen-free breaks, and now sleeps earlier; they agree to meet there on Friday and compare routines] 1. Identify two details about how the youth centre affects Yara's or Nada's routine. Explain one of these effects.",
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 88"
    },
    {
      "question": "[Unit 1, item 2 - Yara and Nada conversation] 2. Which activity mentioned in the conversation is most likely to improve sleep habits? Give evidence from the text and explain your choice.",
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 88"
    },
    {
      "question": "[Unit 1, item 3 - message from the neighborhood youth center: during the summer heat the well-being room will stay open in the afternoon; respect other visitors' privacy and keep your phone silent; bring water in case the weather is very hot; unless a situation is urgent, speak first to a trained volunteer; for immediate danger, contact an adult at once] 1. Identify two rules or pieces of advice in the message. Explain why one of them helps create a safe space.",
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 89"
    },
    {
      "question": "[Unit 1, item 3 - youth center message] 2. What should a visitor do if they are worried about someone at the youth center? Give a responsible response based on whether the situation is urgent.",
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 89"
    },
    {
      "question": "[Unit 1, Lesson (1): Social-media feeds can also support self-image when users follow accounts that promote diverse appearances, skills, sports, or art. Curating a feed means choosing content that encourages rather than pressures them.] Statement: A carefully chosen feed can include content beyond appearance-focused posts. True (T) or False (F)? Justify your answer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 95"
    },
    {
      "question": "[Unit 1, Lesson (2), item 1: Some Egyptian families use digital wallets or bank applications for payments. However, cash remains useful in many small shops and markets where electronic payment options may not be available.] Statement: Small shops and markets in Egypt generally accept electronic payments instead of cash. True (T) or False (F)? Justify your answer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 95"
    },
    {
      "question": "[Unit 1, Lesson (2), item 2: Remote work has enabled some employees to complete tasks from home or shared workspaces. It may reduce commuting time, although workers need reliable internet and clear communication with colleagues.] Statement: Working remotely can reduce the time some employees spend traveling to work. True (T) or False (F)? Justify your answer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 95"
    },
    {
      "question": "[Unit 1, Lesson (3), item 1: In several Egyptian neighborhoods, citizens and local authorities cooperate during clean-up campaigns. Citizens collect litter and report damaged bins, while authorities arrange collection and provide equipment.] Statement: Clean-up campaigns can work best when citizens and local authorities each contribute to the effort. True (T) or False (F)? Justify your answer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 96"
    },
    {
      "question": "[Unit 1, Lesson (3), item 2: Water-saving habits at home, such as repairing leaking taps and taking shorter showers, can reduce waste. These actions are most effective when family members agree to practise them regularly.] Statement: Repairing a leaking tap is less effective when other family members also save water. True (T) or False (F)? Justify your answer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 96"
    },
    {
      "question": "[Unit 1, Lesson (4), item 1: At a secondary school in Giza, students discussed exam pressure with a school counsellor. They learned that speaking about stress can help friends offer support without judging one another.] Statement: The discussion encouraged students to respond to a stressed friend with support rather than judgment. True (T) or False (F)? Justify your answer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "",
      "type": "open",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 96"
    },
    {
      "question": "The paragraph suggests that late-night phone use improves students' ability to rest.",
      "info": "During revision periods, some students stay awake late using their phones. A regular sleep routine may improve concentration, while frequent late-night screen use can make resting more difficult.",
      "answer": null,
      "type": "trueFalse",
      "unit": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 97"
    }
  ],
  "2": [
    {
      "question": "[Unit 2, item 1 - personal profile: the writer enjoys restoring old bicycles with his cousin at weekends, fixing brakes and repainting frames, then cycling along the canal to test them; he avoids checking his phone while he works because constant alerts break his concentration; last month he suggested visiting a recycling workshop, where volunteers showed them how to reuse parts instead of throwing them away] 1. Identify two leisure activities or habits in the profile. Explain how one of them may improve the writer's experience.",
      "answer": "",
      "type": "open",
      "unit": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 89"
    },
    {
      "question": "[Unit 2, item 1 - bicycles profile] 2. Why was visiting the recycling workshop a useful choice? Use evidence from the profile to explain your answer.",
      "answer": "",
      "type": "open",
      "unit": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 89"
    },
    {
      "question": "[Unit 2, item 2 - short narrative: on a train journey the writer stopped watching short videos when his battery reached five percent; he asked another passenger about the mountain path outside; her story made the trip more interesting than his feed; he remembered to say goodbye before leaving the train, and remembered a similar journey with his grandfather years ago] 1. Identify two actions the writer took after the phone battery became low. Explain one of them.",
      "answer": "",
      "type": "open",
      "unit": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 90"
    },
    {
      "question": "[Unit 2, item 2 - train journey narrative] 2. What does the narrative suggest about the effect of reducing screen time during travel? Support your answer with details from the text.",
      "answer": "",
      "type": "open",
      "unit": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 90"
    },
    {
      "question": "Karim kept using his phone late at night because it helped him concentrate in class.",
      "info": "During exam preparation, Karim checked social-media messages late at night. The next day, he found it harder to follow lessons, so he decided to put his phone away before bedtime.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 97"
    },
    {
      "question": "The families' arrangements ban young people from using technology for study.",
      "info": "Some families agree on device-free times during meals or visits. These arrangements are intended to allow conversation, while young people can still use technology for study and communication.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 97"
    },
    {
      "question": "The art club bought expensive new materials to avoid planning its designs.",
      "info": "A school art club reused cardboard, newspapers, and fabric to make exhibition displays. Using available materials reduced costs and encouraged students to plan their designs carefully.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 97"
    },
    {
      "question": "Students used peer feedback to improve their calligraphy designs.",
      "info": "At a cultural centre in Luxor, students learned basic calligraphy techniques. They practised writing short Arabic phrases and exchanged feedback to improve the balance and clarity of their designs.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 98"
    },
    {
      "question": "The football matches are presented as an activity that develops social skills as well as fitness.",
      "info": "In a Cairo neighborhood, young people meet twice a week for football after school. Besides exercise, the matches help players cooperate, communicate, and welcome new participants.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 98"
    },
    {
      "question": "The group chose the hottest part of the day to make walking more comfortable.",
      "info": "A group in Alexandria chose early morning walks along the Corniche during summer. Starting before the strongest heat made their activity more comfortable and allowed them to exercise regularly.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 98"
    },
    {
      "question": "An unexpected delay gave the group an opportunity to learn from one another.",
      "info": "During a guided walk near Wadi El Rayan, a sudden change in weather delayed a Grade 11 group. While sheltering, students shared observations about the landscape and practised cooperation.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 99"
    },
    {
      "question": "The volunteers stopped the clean-up as soon as the waves brought more litter.",
      "info": "At an Alexandria beach clean-up, stronger waves brought more litter ashore than volunteers expected. Instead of ending the activity, they divided the area into smaller sections and continued their work.",
      "answer": null,
      "type": "trueFalse",
      "unit": 2,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 99"
    }
  ],
  "3": [
    {
      "question": "[Unit 3 - short narrative: last winter the writer traveled from his grandmother's village to a former railway station; for the first hour she described how workers once lived near the station; they stayed until sunset listening to an audio recording made in 1998; since the journey he has begun collecting family stories before they disappear; the trip showed him that ordinary places can hold important memories] 1. Identify two details that show how the writer learned about the railway station. Explain one of them.",
      "answer": "",
      "type": "open",
      "unit": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 90"
    },
    {
      "question": "[Unit 3 - railway station narrative] 2. What does the writer mean by 'ordinary places can hold important memories'? Use evidence from the narrative.",
      "answer": "",
      "type": "open",
      "unit": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 90"
    },
    {
      "question": "The collection focused entirely on ancient Egyptian history and excluded more recent memories.",
      "info": "In a historic district of Aswan, residents collected old photographs and oral memories from families. The collection showed changes in local streets, shops, and daily routines over several decades.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 99"
    },
    {
      "question": "The visit encouraged students to think about the purpose of public remembrance.",
      "info": "A school group visited a memorial and read the names written there. Their teacher asked them to consider why communities create such places to remember people and important events.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 99"
    },
    {
      "question": "The display used different kinds of evidence to tell a story about local work.",
      "info": "A museum display in Port Said included fishing tools, photographs, and recorded memories from local families. Together, these items explained how people worked near the Mediterranean coast.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 100"
    },
    {
      "question": "Students were allowed to handle the original artefact so they could study it closely.",
      "info": "At a museum workshop in Luxor, students examined a replica before viewing the original object. Handling the replica helped them observe its shape safely without touching the fragile artefact.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 100"
    },
    {
      "question": "The students tried to provide reliable context before sharing the historical photograph.",
      "info": "A historical page shared an old photograph of Cairo's tram system. Before reposting it, students checked its date and source, then added a caption explaining its historical context.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 100"
    },
    {
      "question": "The video's popularity proved that its historical date was accurate.",
      "info": "A short video about an ancient Egyptian object became popular online. Museum staff later explained that its caption contained an incorrect date, so viewers were asked to consult the museum's information.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 101"
    },
    {
      "question": "The repeated photograph was confirmed as evidence of the 1919 Revolution.",
      "info": "For a project about the 1919 Revolution, students found several posts using the same old photograph. They checked a digital archive and discovered that the image showed a different event.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 101"
    },
    {
      "question": "Including sources helped followers evaluate the historical information in the posts.",
      "info": "A history club in Cairo created short posts about the opening of the Suez Canal. Each post included its sources so followers could distinguish historical evidence from personal opinions.",
      "answer": null,
      "type": "trueFalse",
      "unit": 3,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 101"
    }
  ],
  "4": [
    {
      "question": "[Unit 4 - message from a youth initiative in Port Said: before the weekend sales, volunteers will run a swap table for clothes, books, and small electronics that still work; visitors can bring one useful item and take another without paying; only after checking that an item is safe and complete should a volunteer place it on the table; the aim is to make careful choices feel practical, social, and affordable] 1. Identify two features of the swap table. Explain how one feature may reduce unnecessary consumption.",
      "answer": "",
      "type": "open",
      "unit": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 91"
    },
    {
      "question": "[Unit 4 - Port Said swap table message] 2. A visitor brings a damaged phone with a missing charger. What responsible response should a volunteer give? Support your answer with the message.",
      "answer": "",
      "type": "open",
      "unit": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 91"
    },
    {
      "question": "Estimating the number of guests can help a family reduce avoidable leftovers.",
      "info": "During Ramadan, a family planned iftar meals after checking how many guests would attend. Preparing suitable portions reduced leftovers while ensuring everyone had enough food.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 101"
    },
    {
      "question": "The canteen ignored students' eating patterns when planning its menu.",
      "info": "A university canteen recorded which meals students finished most often. It then prepared smaller amounts of less popular dishes and adjusted its weekly menu.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 102"
    },
    {
      "question": "The advertisements gave more attention to technical details than to celebrity images.",
      "info": "Some research analyzed advertisements for mobile phones. Researchers noticed that some adverts focused on celebrities, while product information about battery life appeared in smaller print.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 102"
    },
    {
      "question": "The family's choice was influenced by usefulness and support for a local producer.",
      "info": "At a local market in Aswan, a family bought hand-made baskets from a nearby craftsperson. They valued the baskets' usefulness and the support this purchase gave to local work.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 102"
    },
    {
      "question": "Comparing extra costs can change which online product seems most affordable.",
      "info": "Before ordering headphones online, Ahmed compared the final price, delivery fee, and return policy. This helped him avoid choosing an item that appeared cheaper at first.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 102"
    },
    {
      "question": "Customers relied on the advertisement alone when deciding whether to order.",
      "info": "An Egyptian clothing page advertised a sale through social media. Its prices were lower than those on its website. A careful customer searched for reviews and compared prices before ordering.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 103"
    },
    {
      "question": "Making a shopping list can help a buyer resist unplanned purchases during sales.",
      "info": "During November sales, Dina made a list of items she needed before browsing online offers. She bought only what was on the list and saved money for other priorities.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 103"
    },
    {
      "question": "The customer judged the discount by looking only at the percentage shown in the advertisement.",
      "info": "An electronics shop advertised a large percentage discount on a tablet. The sale price remained high because the original price was also high, so a customer compared the final price with other shops.",
      "answer": null,
      "type": "trueFalse",
      "unit": 4,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 103"
    }
  ],
  "5": [
    {
      "question": "[Unit 5, item 1 - personal profile: the writer's family joined a rooftop-gardening group in Cairo; they grow herbs in reused containers and water them early in the morning; the group leader says they should collect suitable household water for plants, but should not leave containers where mosquitoes can breed; small gardens can make balconies cooler and give neighbours useful ideas about saving water] 1. Identify two actions the family takes as part of the gardening project. Explain how one action may support environmental responsibility.",
      "answer": "",
      "type": "open",
      "unit": 5,
      "source": "المعاصر — ملحق Pre-Assessment، ص 91"
    },
    {
      "question": "[Unit 5, item 1 - rooftop gardening profile] 2. Why does the group leader give advice about both water reuse and containers? Use details from the profile.",
      "answer": "",
      "type": "open",
      "unit": 5,
      "source": "المعاصر — ملحق Pre-Assessment، ص 91"
    },
    {
      "question": "[Unit 5, item 2 - message from a volunteer group at Ras Mohammed: visitors must stay on marked paths to protect fragile habitats; they mustn't leave plastic or food near the shore, and they have to follow the guide's safety instructions; refillable bottles are welcome, and volunteers can show visitors where to refill them; these rules protect wildlife while allowing people to enjoy the Red Sea responsibly] 1. Identify two rules visitors must follow. Explain how one rule protects the natural environment.",
      "answer": "",
      "type": "open",
      "unit": 5,
      "source": "المعاصر — ملحق Pre-Assessment، ص 92"
    },
    {
      "question": "[Unit 5, item 2 - Ras Mohammed message] 2. Why are refillable bottles encouraged at the site? Support your answer with the message.",
      "answer": "",
      "type": "open",
      "unit": 5,
      "source": "المعاصر — ملحق Pre-Assessment، ص 92"
    },
    {
      "question": "The farmers increased water loss by repairing irrigation channels.",
      "info": "Farmers in a Nile Delta village repaired irrigation channels to reduce water loss. They also coordinated watering schedules so that each field received enough water without waste.",
      "answer": null,
      "type": "trueFalse",
      "unit": 5,
      "lesson": 1,
      "source": "المعاصر — ملحق Pre-Assessment، ص 104"
    },
    {
      "question": "Wind farms can generate electricity without burning fuel during operation.",
      "info": "Wind farms near the Gulf of Suez use turbines to produce electricity from natural wind movement. This method can supply power without releasing smoke from burning fuel.",
      "answer": null,
      "type": "trueFalse",
      "unit": 5,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 104"
    },
    {
      "question": "After installing solar water heaters, the school no longer needed to manage its energy use.",
      "info": "A University in Beni Suef installed solar water heaters for its science laboratory. The project reduced the electricity used to heat water, but students still monitored the system and used energy carefully.",
      "answer": null,
      "type": "trueFalse",
      "unit": 5,
      "lesson": 2,
      "source": "المعاصر — ملحق Pre-Assessment، ص 104"
    },
    {
      "question": "The project depended on continued care after the trees were planted.",
      "info": "In a Cairo neighbourhood, residents planted trees beside a pedestrian path. Volunteers watered young trees regularly because planting alone would not ensure that they survived the dry season.",
      "answer": null,
      "type": "trueFalse",
      "unit": 5,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 105"
    },
    {
      "question": "The project mixed paper, plastic, and metal to make recycling easier.",
      "info": "A recycling project in Mansoura placed separate containers for paper, plastic, and metal near a school. Students learned that separating materials can make later recycling more practical.",
      "answer": null,
      "type": "trueFalse",
      "unit": 5,
      "lesson": 3,
      "source": "المعاصر — ملحق Pre-Assessment، ص 105"
    },
    {
      "question": "A shared result can develop when many individuals practise the same small habit.",
      "info": "In an apartment building, families placed reusable bags near their doors before shopping. When many residents adopted the habit, the building used fewer single-use plastic bags each week.",
      "answer": null,
      "type": "trueFalse",
      "unit": 5,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 105"
    },
    {
      "question": "The students believed that collecting litter once would solve the issue without further support.",
      "info": "Students at a school noticed litter near the entrance. They collected it, then asked the school administration to provide more bins and arrange regular waste collection.",
      "answer": null,
      "type": "trueFalse",
      "unit": 5,
      "lesson": 4,
      "source": "المعاصر — ملحق Pre-Assessment، ص 106"
    }
  ]
};

export const MOASSER_READING_NOTES: string[] = [
  "ص 1: Tiny red footer stamp at the bottom of every page (publisher/distribution stamp, not book content) — illegible at 150 DPI; not part of the book's content.",
  "ص 0: The diagonal distribution watermark (t.me link) printed across pages is not book content and was ignored.",
  "ص 33: بعض الكلمات في الترجمة العربية لأسئلة الفصل 3 تحت العلامة المائية باهتة جزئيًا لكن النص الإنجليزي والإجابات واضحة؛ لم تُنسخ الترجمات العربية لأسئلة الفصل 3 حرفيًا لهذا السبب",
  "ص 36: السطر العربي تحت السؤال 19 في الفصل 3 غير واضح بالكامل بسبب العلامة المائية (الكلمة الأخيرة غير مقروءة)",
  "ص 41: كلمة 'flap (ped) (v)' مطبوعة هكذا في الكتاب؛ صيغة (ped) غير واضحة المقصود (ربما اختصار لصيغة الماضي flapped) فسُجلت كما هي مطبوعة",
  "ص 52: جدول كلمات الفصل 5 يطبع 'steam (n)' بمعنى 'نهر صغير'؛ نص الفصل نفسه ص53 يستخدم 'stream' (We followed a small stream)، فيحتمل أن 'steam' خطأ مطبعي في الجدول — سُجلت كما هي مطبوعة",
  "ص 52: النقطة 10 في 'Chapter Five in Points' تبدو مبتورة في الكتاب ('and fire usually.') وتكملتها في نص الفصل ص56 ('And fire usually meant people')",
  "ص 59: الترجمة العربية تحت سؤال JRE 1 في الفصل 5 لا تطابق السؤال الإنجليزي (تتحدث عن تشكيل فريق بشخصيات مختلفة — يبدو خطأ نسخ/لصق في طباعة الكتاب)؛ سُجل السؤال الإنجليزي فقط",
  "ص 60: الترجمة العربية تحت سؤال JRE 2 في الفصل 5 لا تطابق السؤال الإنجليزي (تتحدث عن شك Summerlee — يبدو خطأ نسخ/لصق في طباعة الكتاب)؛ سُجل السؤال الإنجليزي فقط",
  "ص 104: Unit 5, Lesson (1): only item 1 is printed. After item 1's True/False/Justification table a second 'Read the information, then decide whether the statement is True (T) or False (F). Justify your answer.' instruction line appears, but no second item follows — Lesson (2) starts immediately. The missing item 2 is a layout omission in the printed book.",
  "ص 112: Model 6 (Writing Skill): its 'تحليل السؤال' says 'اختر موضوع من بين ثلاث موضوعات' (choose a topic from three topics), but only two tasks (numbered 1 and 2) are printed on the page.",
  "ص 123: Consolidation Review B, section 3, question B.5 is printed with garbled wording: 'Find a sentence from paragraph 3 that shows museums can present history from different perspectives importance because of its personal story.' Transcribed exactly as printed; the intended meaning is unclear.",
  "ص 97: Unit 1: only the tail of the unit is visible in this range (item 2 of a lesson whose heading and item 1 are on PDF page 96, outside this range). The lesson number for that item could not be determined from page 97 alone.",
  "ص 97: Small red stamp at the bottom centre of every page (a few lines of tiny Arabic print) is illegible at 150 DPI and was not transcribed."
];
