"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { findLesson } from "../../../../lib/data";
import { BooksNotice, FlashCard, LockCard, Quiz, SectionHead, useHidden, useUser } from "../../../../components/ui";
import { hasAccess, ownsUnitOrTerm } from "../../../../lib/store";

// صفحة المراجعة النهائية الكاملة لدرس واحد — كل محتواها من بيانات الدرس نفسه
// في lib/data.ts، بلا أي محتوى مخترع. الحقول الفارغة تُذكر صراحة ولا تُملأ من عندنا.
// الوصول: نفس قواعد قسم المراجعة في صفحة الدرس — مجانية لمن يملك الوحدة أو الترم،
// أو اشترى مراجعة هذا الدرس؛ و100 جنيه مع الحصة الواحدة.
export default function LessonFinalReviewPage() {
  const params = useParams();
  const id = String(params.id);
  const found = findLesson(id);
  const user = useUser();
  const { lessons: hiddenLessons } = useHidden();

  if (!found) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-brand-900">الدرس غير موجود.</p>
        <Link href="/courses" className="btn-primary">ارجع للمقررات</Link>
      </div>
    );
  }

  if (hiddenLessons.includes(id) && user?.role !== "admin" && user?.role !== "teacher") {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-brand-900">هذا الدرس مخفي مؤقتًا.</p>
        <Link href="/courses" className="btn-primary">ارجع للمقررات</Link>
      </div>
    );
  }

  const { lesson, unit } = found;
  const unitNum = unit.id.replace("unit-", "");
  const revisionAccess = user ? hasAccess(user.email, { kind: "revision", lessonId: lesson.id, unitId: lesson.unitId }) : false;
  const revisionFree = user ? ownsUnitOrTerm(user.email, lesson.unitId) : false;
  const allowed = revisionAccess || revisionFree;

  return (
    <div className="space-y-8">
      {/* ===== رأس الصفحة ===== */}
      <div>
        <Link href={`/course/${unit.id}/lesson/${lesson.id}`} className="text-sm font-bold text-brand-600 hover:text-brand-700">
          ← ارجع لصفحة الدرس
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="badge-gold">📖 المراجعة النهائية</span>
          <span className="badge-brand">الوحدة {unitNum}: {unit.titleEn}</span>
        </div>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">المراجعة النهائية — {lesson.titleEn}</h1>
        <p className="text-xl font-bold text-slate-700">{lesson.titleAr}</p>
        <p className="mt-1 text-sm font-bold text-muted">
          مراجعة كاملة للدرس: الملخص والكلمات والقواعد والقراءة واختبار مراجعة بدرجة فورية وسؤال JRE والمهمة الكتابية — كلها من كتاب المقرر.
        </p>
      </div>

      <BooksNotice />

      {!allowed ? (
        <LockCard
          title="المراجعة النهائية للدرس"
          price={100}
          href={`/pricing?scope=revision&lesson=${lesson.id}`}
        />
      ) : (
        <>
          {/* ===== 01 ملخص الدرس ===== */}
          <section id="summary" className="card scroll-mt-24">
            <SectionHead eyebrow="01 — الملخص" title="ملخص الدرس — صفحة واحدة" />
            <p className="text-base leading-9 text-slate-700">{lesson.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {lesson.keywords.map((k) => (
                <span key={k} className="chip" dir="ltr">{k}</span>
              ))}
            </div>
            {lesson.readingTitle && <p className="mt-4 text-lg font-black text-brand-900">{lesson.readingTitle}</p>}
            <p className="mt-2 text-base leading-8 text-slate-700"><b className="text-brand-900">القراءة:</b> {lesson.reading}</p>
          </section>

          {/* ===== 02 الكلمات — فلاش كارد ===== */}
          <section id="vocabulary" className="scroll-mt-24">
            <SectionHead eyebrow="02 — الكلمات" title={`كلمات الدرس — ${lesson.vocabulary?.length ?? 0} كلمات`} sub="اضغط على أي بطاقة لقلبها وعرض المعنى والنطق والمثال." />
            {lesson.vocabulary && lesson.vocabulary.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {lesson.vocabulary.map((v) => (
                  <FlashCard key={v.word} word={v.word} meaning={v.meaning} pronunciation={v.pronunciation} example={v.example} />
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-amber-50 p-4 text-base font-bold leading-8 text-amber-800">
                لا يوجد جدول مفردات رسمي لهذا الدرس في كتاب المقرر (درس مبني على الاستماع) — راجع الكلمات من خلال أسئلة التدريب والقراءة أعلاه.
              </p>
            )}
          </section>

          {/* ===== 03 القواعد ===== */}
          <section id="grammar" className="scroll-mt-24">
            <SectionHead eyebrow="03 — القواعد" title="قواعد الدرس" />
            {lesson.grammar && lesson.grammar.length > 0 ? (
              <div className="space-y-4">
                {lesson.grammar.map((g) => (
                  <div key={g.title} className="card">
                    <h3 className="text-lg font-black text-brand-900">{g.title}</h3>
                    <p className="mt-2 text-base leading-8 text-slate-700">{g.explanation}</p>
                    <ul className="mt-3 list-disc space-y-1 pr-5 text-base leading-8 text-slate-700">
                      {g.examples.map((ex, i) => (
                        <li key={i} dir="ltr" className="text-right">{ex}</li>
                      ))}
                    </ul>
                    {g.source && <p className="mt-2 text-xs font-bold text-slate-500">({g.source})</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-amber-50 p-4 text-base font-bold leading-8 text-amber-800">
                لا يوجد صندوق قواعد رسمي لهذا الدرس في كتاب المقرر — القواعد المطلوبة في هذا الدرس تُراجع من خلال أسئلة التدريب.
              </p>
            )}
          </section>

          {/* ===== 04 اختبار المراجعة ===== */}
          <section id="quiz" className="scroll-mt-24 space-y-6">
            <SectionHead eyebrow="04 — اختبار المراجعة" title="اختبار المراجعة النهائية" sub="أسئلة بنك تدريب الدرس كاملة — بدرجة فورية." />
            <Quiz quizId={`${lesson.id}-final-review`} questions={lesson.practice} title={`اختبار مراجعة الدرس — ${lesson.practice.length} أسئلة`} />
          </section>

          {/* ===== 05 JRE والمهمة الكتابية ===== */}
          <section id="jre" className="card scroll-mt-24">
            <SectionHead eyebrow="05 — JRE والكتابة" title="سؤال JRE والمهمة الكتابية" />
            <h3 className="text-lg font-black text-brand-900">JRE — رأي + تبرير + دليل</h3>
            <p className="mt-2 text-base leading-8 text-slate-700">{lesson.jre}</p>
            <h3 className="mt-4 text-lg font-black text-brand-900">مهمة كتابية</h3>
            <p className="mt-1 text-base leading-8 text-slate-700">{lesson.extraTask}</p>
          </section>

          {/* ===== تنقّل ===== */}
          <section className="card-navy flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black">أكمل مراجعة الوحدة</h2>
              <p className="mt-1 text-sm font-bold text-brand-100">راجع باقي دروس الوحدة، أو افتح المراجعة النهائية للوحدة كاملة.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/review/unit/${unit.id}`} className="btn-gold">المراجعة النهائية للوحدة {unitNum} ←</Link>
              <Link href={`/course/${unit.id}`} className="btn rounded-xl border-2 border-white/50 px-5 py-3 font-bold text-white hover:bg-white/10">كل دروس الوحدة</Link>
            </div>
          </section>
        </>
      )}

      {!user && (
        <div className="card-navy text-center">
          <p className="text-lg font-black">سجّل الدخول ليُحفظ تقدمك ونتائجك، وليظهر لك ما دفعت لأجله فقط.</p>
          <Link href="/signup" className="btn-gold mt-4">إنشاء حساب مجاني</Link>
        </div>
      )}
    </div>
  );
}
