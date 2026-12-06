import Link from "next/link";
import Image from "next/image";
import { STORY_CHAPTER_1, STORY_CHAPTERS_2_10, STORY_NOVEL_SUMMATIVE, STORY_KEY_TERMS, BOOKS_PENDING } from "../../lib/data";
import { MOASSER_STORY_CHAPTERS } from "../../lib/moasser-data";
import { BooksNotice, FlashCard, MoasserPracticeItemView } from "../../components/ui";

// قسم القصة المستقل — الفصول العشرة من The Lost World (من كتاب القصة).
// الفصول 1–5 لها أسئلة في كتاب التقييمات أيضًا؛ الفصول 6–10 من كتاب القصة فقط.
const ALL_CHAPTERS = [
  {
    chapterNumber: STORY_CHAPTER_1.chapterNumber,
    chapterTitle: STORY_CHAPTER_1.chapterTitle,
    source: STORY_CHAPTER_1.source,
    summary: STORY_CHAPTER_1.summary,
    image: (STORY_CHAPTER_1 as { image?: string }).image,
    characters: STORY_CHAPTER_1.characters,
    summative: STORY_CHAPTER_1.summative,
    jre: STORY_CHAPTER_1.jre,
    assessmentQuestions: STORY_CHAPTER_1.assessmentQuestions,
  },
  ...STORY_CHAPTERS_2_10,
];

function ChapterSection({ ch }: { ch: (typeof ALL_CHAPTERS)[number] }) {
  const moasser = MOASSER_STORY_CHAPTERS.find((c) => c.chapter === ch.chapterNumber);
  return (
    <section className="card" id={`chapter-${ch.chapterNumber}`}>
      <p className="text-sm font-bold text-brand-600">الفصل {ch.chapterNumber}</p>
      <h2 className="text-2xl font-black">{ch.chapterTitle}</h2>
      <p className="mt-1 text-xs text-slate-500">{ch.source}</p>
      {ch.image && (
        <span className="relative mt-3 block h-64 w-full overflow-hidden rounded-2xl md:h-80">
          <Image src={ch.image} alt={`صورة الفصل ${ch.chapterNumber} — ${ch.chapterTitle}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 800px" />
        </span>
      )}
      <p className="mt-3 text-sm leading-8 text-slate-700">{ch.summary}</p>

      {/* ===== إضافة من كتاب المعاصر — كلمات الفصل بالمعاني العربية وتدريباته ===== */}
      {moasser ? (
        <>
          {moasser.points && moasser.points.length > 0 && (
            <>
              <h3 className="mt-5 text-lg font-black">الفصل في نقاط — من كتاب المعاصر</h3>
              <ul className="mt-2 list-disc space-y-1 pr-5 text-sm leading-7 text-slate-700">
                {moasser.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="mt-1 text-xs text-slate-500">المصدر: المعاصر — دليل القصة، ص {moasser.pdfPages}</p>
            </>
          )}
          <h3 className="mt-5 text-lg font-black">كلمات الفصل من كتاب المعاصر — اضغط على البطاقة لقلبها</h3>
          <p className="mt-1 text-sm font-bold text-muted">كلمات الفصل بمعانيها العربية كما في جدول «Words to Learn» في المعاصر.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moasser.vocabulary.map((v) => (
              <FlashCard key={v.word} word={v.word} meaning={v.meaningAr} example={v.example} />
            ))}
          </div>
          <p className="mt-1 text-xs text-slate-500">المصدر: المعاصر — دليل القصة، ص {moasser.pdfPages}</p>

          <h3 className="mt-5 text-lg font-black">تدريبات المعاصر — الفصل {ch.chapterNumber}</h3>
          <p className="mt-1 text-sm font-bold text-muted">أسئلة المعاصر على الفصل؛ الإجابات النموذجية حيث طبعها الكتاب فقط.</p>
          <ol className="mt-3 space-y-3">
            {moasser.practice.map((item, i) => <MoasserPracticeItemView key={`${item.source}-${i}`} item={item} index={i} />)}
          </ol>
        </>
      ) : (
        <p className="mt-5 rounded-2xl bg-slate-50 p-3 text-sm font-bold text-slate-600">كتاب المعاصر (دليل القصة) يغطي الفصول 1–5 فقط — هذا الفصل بلا إضافة من المعاصر.</p>
      )}

      <h3 className="mt-5 text-lg font-black">الشخصيات</h3>
      <ul className="mt-2 list-disc space-y-1 pr-5 text-sm leading-7 text-slate-700">
        {ch.characters.map((c) => (
          <li key={c.name}><b>{c.name}:</b> {c.role}</li>
        ))}
      </ul>

      <h3 className="mt-5 text-lg font-black">الأسئلة التلخيصية — Chapter Summative</h3>
      <ol className="mt-2 list-decimal space-y-2 pr-5 text-sm leading-7 text-slate-700">
        {ch.summative.map((q) => <li key={q}>{q}</li>)}
      </ol>

      <h3 className="mt-5 text-lg font-black">JRE — حكم + تبرير + دليل</h3>
      <ul className="mt-2 list-disc space-y-2 pr-5 text-sm leading-7 text-slate-700">
        {ch.jre.map((q) => <li key={q}>{q}</li>)}
      </ul>

      {ch.assessmentQuestions && ch.assessmentQuestions.length > 0 && (
        <>
          <h3 className="mt-5 text-lg font-black">أسئلة من كتاب التقييمات — الفصل {ch.chapterNumber}</h3>
          <ul className="mt-2 list-disc space-y-2 pr-5 text-sm leading-7 text-slate-700">
            {ch.assessmentQuestions.map((q) => <li key={q}>{q}</li>)}
          </ul>
        </>
      )}

      {"note" in ch && ch.note && (
        <p className="mt-3 text-sm text-amber-700">{ch.note}</p>
      )}
    </section>
  );
}

export default function StoryPage() {
  const ch1 = STORY_CHAPTER_1;
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-bold text-brand-600">قسم القصة المستقل — The Lost World</p>
        <h1 className="mt-1 text-3xl font-black text-brand-900">{ch1.book}</h1>
        <p className="mt-1 text-sm text-slate-500">{ch1.source} • {ch1.totalChapters} فصول في الكتاب</p>
      </div>
      <BooksNotice />

      <section className="card border-2 border-gold-400 bg-amber-50/60">
        <h2 className="text-xl font-black text-brand-900">ملحق المعاصر Pre-Assessment</h2>
        <p className="mt-1 text-sm leading-7 text-slate-700">
          من كتاب المعاصر: مفردات في السياق، وفهم مقروء (6 قطع)، وإجابة إنشائية مبنية على النص، وصح/خطأ بالدليل للوحدات 1–5، ومهارة الكتابة (6 نماذج)، ومراجعتا تجميع A وB — كلها في صفحة مستقلة.
        </p>
        <Link href="/pre-assessment" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">افتح ملحق Pre-Assessment من المعاصر</Link>
      </section>

      <nav className="flex flex-wrap gap-2" aria-label="فصول القصة">
        {ALL_CHAPTERS.map((c) => (
          <a key={c.chapterNumber} href={`#chapter-${c.chapterNumber}`} className="rounded-full border-2 border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">
            الفصل {c.chapterNumber}: {c.chapterTitle}
          </a>
        ))}
      </nav>

      {ALL_CHAPTERS.map((c) => (
        <ChapterSection key={c.chapterNumber} ch={c} />
      ))}

      <section className="card">
        <h2 className="text-xl font-black">التقييم التلخيصي للرواية كاملة — Novel Summative Assessment</h2>
        <p className="mt-1 text-xs text-slate-500">{STORY_NOVEL_SUMMATIVE.source}</p>
        <h3 className="mt-4 text-lg font-black">أسئلة تحليلية وتقييمية (أجب بجمل كاملة مع أدلة من الرواية)</h3>
        <ol className="mt-2 list-decimal space-y-2 pr-5 text-sm leading-7 text-slate-700">
          {STORY_NOVEL_SUMMATIVE.analysis.map((q) => <li key={q}>{q}</li>)}
        </ol>
        <h3 className="mt-4 text-lg font-black">أسئلة JRE ختامية</h3>
        <ul className="mt-2 list-disc space-y-2 pr-5 text-sm leading-7 text-slate-700">
          {STORY_NOVEL_SUMMATIVE.jre.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </section>

      <section className="card">
        <h2 className="text-xl font-black">المصطلحات الأساسية — Key Terms</h2>
        <p className="mt-1 text-xs text-slate-500">من كتاب القصة، ص 76</p>
        <ul className="mt-2 list-disc space-y-1 pr-5 text-sm leading-7 text-slate-700">
          {STORY_KEY_TERMS.map((t) => (
            <li key={t.term}><b dir="ltr">{t.term}:</b> {t.meaning}</li>
          ))}
        </ul>
      </section>

      <section className="card bg-brand-50">
        <h2 className="font-black text-brand-900">أكملت القصة؟</h2>
        <p className="mt-1 text-sm leading-7">الفصول العشرة كاملة: من حلم مالون بالمغامرة في لندن إلى الدليل الحي أمام علماء لندن — وما تعلمه عن الشجاعة الحقيقية.</p>
        <Link href="/course/unit-1" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">ارجع للوحدة الأولى</Link>
      </section>

      <p className="text-xs text-slate-500">{BOOKS_PENDING}</p>
    </div>
  );
}
