import Link from "next/link";
import { STORY_CHAPTER_1, BOOKS_PENDING } from "../../lib/data";
import { BooksNotice } from "../../components/ui";

// قسم القصة المستقل — الفصل الأول من The Lost World (من كتاب القصة).
// الفصول 2–10 تُبنى عند وحداتها؛ الفصول 2–5 مع وحدات الترم الأول.
export default function StoryPage() {
  const ch = STORY_CHAPTER_1;
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-bold text-brand-600">قسم القصة المستقل — The Lost World</p>
        <h1 className="mt-1 text-3xl font-black text-brand-900">{ch.book}</h1>
        <p className="mt-1 text-sm text-slate-500">{ch.source} • {ch.totalChapters} فصول في الكتاب</p>
      </div>
      <BooksNotice />

      <section className="card">
        <p className="text-sm font-bold text-brand-600">الفصل {ch.chapterNumber}</p>
        <h2 className="text-2xl font-black">{ch.chapterTitle}</h2>
        <p className="mt-3 text-sm leading-8 text-slate-700">{ch.summary}</p>
      </section>

      <section className="card">
        <h2 className="text-xl font-black">الشخصيات</h2>
        <ul className="mt-2 list-disc space-y-1 pr-5 text-sm leading-7 text-slate-700">
          {ch.characters.map((c) => (
            <li key={c.name}><b>{c.name}:</b> {c.role}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="text-xl font-black">الأسئلة التلخيصية — Chapter Summative</h2>
        <ol className="mt-2 list-decimal space-y-2 pr-5 text-sm leading-7 text-slate-700">
          {ch.summative.map((q) => <li key={q}>{q}</li>)}
        </ol>
      </section>

      <section className="card">
        <h2 className="text-xl font-black">JRE — حكم + تبرير + دليل</h2>
        <ul className="mt-2 list-disc space-y-2 pr-5 text-sm leading-7 text-slate-700">
          {ch.jre.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </section>

      <section className="card">
        <h2 className="text-xl font-black">أسئلة من كتاب التقييمات — الفصل الأول</h2>
        <ul className="mt-2 list-disc space-y-2 pr-5 text-sm leading-7 text-slate-700">
          {ch.assessmentQuestions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </section>

      <section className="card bg-brand-50">
        <h2 className="font-black text-brand-900">الفصول القادمة</h2>
        <p className="mt-1 text-sm leading-7">الفصول 2–5 من القصة مقررة في الترم الأول وتُبنى مع وحداتها، والفصول 6–10 مع الترم الثاني — كل فصل بنفس القالب: ملخص + شخصيات + أسئلة تلخيصية + JRE.</p>
        <Link href="/course/unit-1" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">ارجع للوحدة الأولى</Link>
      </section>

      <p className="text-xs text-slate-500">{BOOKS_PENDING}</p>
    </div>
  );
}
