"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { findUnit, UNIT_TESTS_BY_UNIT } from "../../../../lib/data";
import { BooksNotice, FlashCard, LockCard, Quiz, SectionHead, useHidden, useUser } from "../../../../components/ui";
import { hasAccess, ownsUnitOrTerm } from "../../../../lib/store";

// صفحة المراجعة النهائية الكاملة لوحدة واحدة — كل محتواها من بيانات الوحدة نفسها
// في lib/data.ts، بلا أي محتوى مخترع. الحقول الفارغة تُذكر صراحة ولا تُملأ من عندنا.
// الوصول: مجانية لمن يملك الوحدة أو الترم، أو اشترى مراجعة دروس الوحدة الأربعة كلها؛
// وإلا تُعرض بطاقة قفل الوحدة (500 جنيه — والمراجعة مجانية معها)، مع إمكانية شراء
// مراجعة كل درس على حدة (100 جنيه للدرس) من روابط مراجعات الدروس بالأسفل.
export default function UnitFinalReviewPage() {
  const params = useParams();
  const unitId = String(params.unitId);
  const unit = findUnit(unitId);
  const user = useUser();
  const { units: hiddenUnits } = useHidden();

  if (!unit) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-brand-900">الوحدة غير موجودة.</p>
        <Link href="/courses" className="btn-primary">ارجع للمقررات</Link>
      </div>
    );
  }

  if (hiddenUnits.includes(unitId) && user?.role !== "admin" && user?.role !== "teacher") {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-brand-900">هذه الوحدة مخفية مؤقتًا.</p>
        <Link href="/courses" className="btn-primary">ارجع للمقررات</Link>
      </div>
    );
  }

  const unitNum = unit.id.replace("unit-", "");
  const owns = user ? ownsUnitOrTerm(user.email, unit.id) : false;
  const allRevisions = user
    ? unit.lessons.every((l) => hasAccess(user.email, { kind: "revision", lessonId: l.id, unitId: unit.id }))
    : false;
  const allowed = owns || allRevisions;

  const allVocabulary = unit.lessons.flatMap((l) => (l.vocabulary ?? []).map((v) => ({ ...v, lessonId: l.id, lessonTitle: l.titleEn })));
  const unitTest = UNIT_TESTS_BY_UNIT[unit.id] ?? [];
  const fallbackQuestions = unit.lessons.flatMap((l) => l.practice).slice(0, 10);
  const testQuestions = unitTest.length > 0 ? unitTest : fallbackQuestions;

  return (
    <div className="space-y-8">
      {/* ===== رأس الصفحة ===== */}
      <div>
        <Link href={`/course/${unit.id}`} className="text-sm font-bold text-brand-600 hover:text-brand-700">
          ← ارجع لصفحة الوحدة
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="badge-gold">📖 المراجعة النهائية</span>
          <span className="badge-brand">الوحدة {unitNum}</span>
        </div>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">المراجعة النهائية — Unit {unitNum}: {unit.titleEn}</h1>
        <p className="text-xl font-bold text-slate-700">{unit.titleAr} — {unit.concept}</p>
        <p className="mt-1 text-sm font-bold text-muted">
          مراجعة كاملة للوحدة: ملخص الدروس الأربعة وكل كلماتها وقواعدها واختبار مراجعة الوحدة بدرجة فورية — كلها من كتاب المقرر.
        </p>
      </div>

      <BooksNotice />

      {!allowed ? (
        <div className="space-y-4">
          <LockCard
            title={`المراجعة النهائية للوحدة ${unitNum}`}
            price={500}
            href={`/pricing?scope=unit&unit=${unit.id}`}
          />
          <p className="rounded-xl bg-amber-50 p-4 text-center text-sm font-bold leading-7 text-amber-800">
            المراجعة النهائية للوحدة مجانية مع اشتراك الوحدة (500 جنيه) أو الترم الكامل — أو اشترِ مراجعة كل درس على حدة (100 جنيه للدرس) من روابط مراجعات الدروس بالأسفل.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {unit.lessons.map((l, i) => (
              <Link key={l.id} href={`/review/lesson/${l.id}`} className="card-hover">
                <p className="text-sm font-bold text-brand-600">الدرس {i + 1} — المراجعة النهائية</p>
                <p className="mt-1 font-black text-brand-900">{l.titleEn}</p>
                <p className="text-sm text-slate-600">{l.titleAr}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* ===== 01 ملخص الوحدة ===== */}
          <section id="summary" className="scroll-mt-24">
            <SectionHead eyebrow="01 — ملخص الوحدة" title="ملخص الدروس الأربعة" />
            <div className="space-y-4">
              {unit.lessons.map((l, i) => (
                <div key={l.id} className="card">
                  <p className="text-sm font-bold text-brand-600">الدرس {i + 1}</p>
                  <h3 className="mt-1 text-lg font-black text-brand-900">{l.titleEn} — {l.titleAr}</h3>
                  <p className="mt-2 text-base leading-8 text-slate-700">{l.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {l.keywords.map((k) => (
                      <span key={k} className="chip" dir="ltr">{k}</span>
                    ))}
                  </div>
                  <Link href={`/review/lesson/${l.id}`} className="mt-3 inline-block text-sm font-bold text-brand-700 hover:text-brand-900">
                    المراجعة النهائية لهذا الدرس ←
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* ===== 02 كلمات الوحدة ===== */}
          <section id="vocabulary" className="scroll-mt-24">
            <SectionHead eyebrow="02 — الكلمات" title={`كل كلمات الوحدة — ${allVocabulary.length} كلمات`} sub="اضغط على أي بطاقة لقلبها وعرض المعنى والنطق والمثال." />
            {unit.lessons.map((l, i) => (
              <div key={l.id} className="mb-6">
                <h3 className="mb-3 text-lg font-black text-brand-900">الدرس {i + 1}: {l.titleEn}</h3>
                {l.vocabulary && l.vocabulary.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {l.vocabulary.map((v) => (
                      <FlashCard key={`${l.id}-${v.word}`} word={v.word} meaning={v.meaning} pronunciation={v.pronunciation} example={v.example} />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl bg-amber-50 p-4 text-base font-bold leading-8 text-amber-800">
                    لا يوجد جدول مفردات رسمي لهذا الدرس في كتاب المقرر (درس مبني على الاستماع).
                  </p>
                )}
              </div>
            ))}
          </section>

          {/* ===== 03 قواعد الوحدة ===== */}
          <section id="grammar" className="scroll-mt-24">
            <SectionHead eyebrow="03 — القواعد" title="كل قواعد الوحدة" />
            <div className="space-y-4">
              {unit.lessons.map((l, i) => (
                <div key={l.id}>
                  <h3 className="mb-3 text-lg font-black text-brand-900">الدرس {i + 1}: {l.titleEn}</h3>
                  {l.grammar && l.grammar.length > 0 ? (
                    <div className="space-y-3">
                      {l.grammar.map((g) => (
                        <div key={g.title} className="card">
                          <h4 className="text-lg font-black text-brand-900">{g.title}</h4>
                          <p className="mt-2 text-base leading-8 text-slate-700">{g.explanation}</p>
                          <ul className="mt-3 list-disc space-y-1 pr-5 text-base leading-8 text-slate-700">
                            {g.examples.map((ex, ei) => (
                              <li key={ei} dir="ltr" className="text-right">{ex}</li>
                            ))}
                          </ul>
                          {g.source && <p className="mt-2 text-xs font-bold text-slate-500">({g.source})</p>}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl bg-amber-50 p-4 text-base font-bold leading-8 text-amber-800">
                      لا يوجد صندوق قواعد رسمي لهذا الدرس في كتاب المقرر.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ===== 04 اختبار مراجعة الوحدة ===== */}
          <section id="quiz" className="scroll-mt-24 space-y-6">
            <SectionHead eyebrow="04 — اختبار المراجعة" title="اختبار مراجعة الوحدة" sub="أسئلة اختبار الوحدة العشرة — بدرجة فورية." />
            <Quiz quizId={`${unit.id}-final-review`} questions={testQuestions} title={`اختبار مراجعة الوحدة ${unitNum} — ${testQuestions.length} أسئلة`} />
          </section>

          {/* ===== 05 روابط مراجعات الدروس ===== */}
          <section id="lessons" className="scroll-mt-24">
            <SectionHead eyebrow="05 — مراجعات الدروس" title="المراجعة النهائية لكل درس" />
            <div className="grid gap-3 md:grid-cols-2">
              {unit.lessons.map((l, i) => (
                <Link key={l.id} href={`/review/lesson/${l.id}`} className="card-hover">
                  <p className="text-sm font-bold text-brand-600">الدرس {i + 1} — المراجعة النهائية</p>
                  <p className="mt-1 font-black text-brand-900">{l.titleEn}</p>
                  <p className="text-sm text-slate-600">{l.titleAr}</p>
                  <span className="mt-2 inline-block text-sm font-bold text-brand-700">افتح صفحة المراجعة ←</span>
                </Link>
              ))}
            </div>
          </section>

          {/* ===== تنقّل ===== */}
          <section className="card-navy flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black">أكمل رحلتك</h2>
              <p className="mt-1 text-sm font-bold text-brand-100">ارجع لوحدتك أو تصفح باقي وحدات المقرر.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/course/${unit.id}`} className="btn-gold">كل دروس الوحدة {unitNum} ←</Link>
              <Link href="/courses" className="btn rounded-xl border-2 border-white/50 px-5 py-3 font-bold text-white hover:bg-white/10">كل المقررات</Link>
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
