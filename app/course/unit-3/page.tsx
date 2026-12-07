"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { UNIT_3, WEEKLY_MODELS_3, HOME_ASSESSMENTS_3, STORY_CHAPTERS_2_10, BOOKS_PENDING } from "../../../lib/data";
import { listLessons, type CustomLesson } from "../../../lib/store";
import { BooksNotice, UnitReviewSummary, useHidden, useUser } from "../../../components/ui";
import { MOASSER_UNIT_ITEMS } from "../../../lib/moasser-data";
import { MoasserPracticeItemView } from "../../../components/ui";

const CHAPTER = STORY_CHAPTERS_2_10[1];

function TeacherLessons() {
  const [lessons, setLessons] = useState<CustomLesson[]>([]);
  const { lessons: hiddenLessons } = useHidden();
  const tlUser = useUser();
  useEffect(() => { setLessons(listLessons("unit-3")); }, []);
  if (lessons.length === 0) return null;
  return (
    <section>
      <h2 className="text-xl font-black">دروس أضافها المعلم</h2>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {lessons.filter((l) => tlUser?.role === "admin" || tlUser?.role === "teacher" || !hiddenLessons.includes(l.id)).map((l) => (
          <div key={l.id} className="card border-2 border-gold-400">
            <span className="badge-gold">أضافه المعلم</span>
            <p className="mt-2 font-black">{l.titleEn}</p>
            {hiddenLessons.includes(l.id) && <span className="badge bg-amber-100 text-amber-800">مخفي عن الطلاب</span>}
            <p className="text-sm text-slate-600">{l.titleAr}</p>
            <p className="mt-1 text-sm leading-7 text-slate-700">{l.summary}</p>
            <p className="mt-1 text-sm text-slate-500">فيديو {l.videoMinutes}</p>
            {l.videoUrl && (
              <a href={l.videoUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block btn-primary px-4 py-2 text-sm">شاهد فيديو الشرح</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Unit3Page() {
  const user = useUser();
  const { lessons: hiddenLessons, units: hiddenUnits } = useHidden();
  const isStaff = user?.role === "admin" || user?.role === "teacher";
  const unitHidden = hiddenUnits.includes("unit-3");
  const visibleLessons = UNIT_3.lessons.filter((l) => isStaff || !hiddenLessons.includes(l.id));
  if (unitHidden && !isStaff) {
    return (
      <div className="card space-y-4 text-center">
        <h1 className="text-2xl font-black text-brand-900">هذه الوحدة مخفية مؤقتًا</h1>
        <p className="leading-8 text-slate-700">أخفت إدارة المنصة هذه الوحدة مؤقتًا — ستعود قريبًا. تابع باقي الوحدات من صفحة المقررات.</p>
        <Link href="/courses" className="btn-primary inline-block">ارجع للمقررات</Link>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-bold text-brand-600">إنجليزي — ثانية ثانوي بكالوريا • الترم الأول • {UNIT_3.concept}</p>
        <h1 className="mt-1 text-3xl font-black text-brand-900">Unit 3: {UNIT_3.titleEn}</h1>
        <p className="text-xl font-bold text-slate-700">{UNIT_3.titleAr}</p>
        <p className="mt-2 text-sm text-slate-600">من كتاب التقييمات (PDF ص 36–49) — كل سؤال موثق بمرجعه في بنك الأسئلة.</p>
      </div>
      <BooksNotice />

      {/* ===== حالة مراجعة الوحدة — للمعلم فقط ===== */}
      {user?.role === "teacher" && <UnitReviewSummary unitId="unit-3" />}

      <section>
        <h2 className="text-xl font-black">الدروس الأربعة</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {visibleLessons.map((l, i) => (
            <Link key={l.id} href={`/course/unit-3/lesson/${l.id}`} className="card-hover">
              <p className="text-sm font-bold text-brand-600">الدرس {UNIT_3.lessons.findIndex((x) => x.id === l.id) + 1}</p>
              <p className="font-black">{l.titleEn}</p>
              {hiddenLessons.includes(l.id) && <span className="badge bg-amber-100 text-amber-800">مخفي عن الطلاب</span>}
              <p className="text-sm text-slate-600">{l.titleAr}</p>
              <p className="mt-1 text-sm text-slate-500">فيديو {l.videoMinutes} • ملخص صفحة • تدريبات • 5 دقائق مجانية + اختبار مجاني</p>
            </Link>
          ))}
        </div>
      </section>

      <TeacherLessons />

      <section className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h3 className="font-black">مكونات الوحدة كاملة</h3>
          <ul className="mt-2 list-disc space-y-1 pr-5 text-sm leading-7 text-slate-700">
            <li>4 فيديوهات شرح (5–10 دقائق لكل درس)</li>
            <li>4 ملخصات صفحة + ملخص واحد للوحدة</li>
            <li>بنك أسئلة لكل درس: اختيار من متعدد + Word Formation + ترجمة + JRE</li>
            <li>اختبار الوحدة (10 أسئلة) بدرجة فورية</li>
            <li>أداء منزلي: فقرة رأي + سؤال JRE</li>
            <li>تقييم أسبوعي: نماذج A/B/C لنفس المهارة</li>
            <li>تقرير مستوى: قوي/متوسط/يحتاج مراجعة في كل مهارة</li>
          </ul>
          <Link href="/quiz/unit-3" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">ابدأ اختبار الوحدة — 10 أسئلة</Link>
        </div>
        <div className="card">
          <h3 className="font-black">الواجب المنزلي والتقييم الأسبوعي</h3>
          <ul className="mt-2 list-disc space-y-2 pr-5 text-sm leading-7 text-slate-700">
            {HOME_ASSESSMENTS_3.map((h) => (
              <li key={h.lessonId}><b>{h.title}:</b> {h.task} <span className="text-xs text-slate-500">({h.source})</span></li>
            ))}
          </ul>
          <p className="mt-3 text-sm font-bold text-slate-700"><b>التقييم الأسبوعي:</b></p>
          <ul className="mt-1 space-y-1 text-sm text-slate-700">
            {WEEKLY_MODELS_3.map((m) => (
              <li key={m.id}><b>{m.title}:</b> {m.items.join(" • ")}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card">
        <h3 className="font-black">ربط القصة — The Lost World، الفصل {CHAPTER.chapterNumber}: {CHAPTER.chapterTitle}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-700">{CHAPTER.summary}</p>
        <ul className="mt-2 list-disc space-y-1 pr-5 text-sm text-slate-700">
          {CHAPTER.summative.map((q) => <li key={q}>{q}</li>)}
        </ul>
        <p className="mt-2 text-sm text-slate-500">{CHAPTER.source}</p>
        <Link href="/story" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">قسم القصة المستقل — الفصول العشرة كاملة</Link>
      </section>

      {/* ===== إضافة من كتاب المعاصر — تدريبات Pre-Assessment لهذه الوحدة ===== */}
      <section className="card border-2 border-gold-400">
        <h2 className="text-xl font-black">تدريبات المعاصر (Pre-Assessment) — الوحدة 3</h2>
        <p className="mt-1 text-sm leading-7 text-slate-700">
          من ملحق Pre-Assessment في كتاب المعاصر: أسئلة إجابة إنشائية مبنية على النص وصح/خطأ مع تبرير — بلا إجابات مطبوعة في الكتاب، فتُحل مع المعلم.
        </p>
        <ol className="mt-3 space-y-3">
          {MOASSER_UNIT_ITEMS[3].map((item, i) => <MoasserPracticeItemView key={`${item.source}-${i}`} item={item} index={i} />)}
        </ol>
        <Link href="/pre-assessment#by-unit" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">كل تدريبات الملحق حسب الوحدة</Link>
      </section>

      <section className="card bg-brand-50">
        <h3 className="font-black text-brand-900">الأسعار</h3>
        <p className="mt-1 text-sm leading-7">الوحدة كاملة: 500 جنيه (المراجعة النهائية مجانية معها) • الحصة: 150 جنيه • الترم كامل: 2000 جنيه • المراجعة النهائية مع الحصة الواحدة: 100 جنيه.</p>
        <Link href="/pricing?scope=unit&unit=unit-3" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">الاشتراك والدفع</Link>
        <Link href="/review/unit/unit-3" className="mt-3 inline-block btn-gold px-4 py-2 text-sm">المراجعة النهائية للوحدة ←</Link>
      </section>

      <p className="text-xs text-slate-500">{BOOKS_PENDING}</p>
    </div>
  );
}
