"use client";
import Link from "next/link";
import { Quiz, SectionHead } from "../../components/ui";
import { REVIEWS } from "../../lib/data";

// صفحة المراجعات — من كتاب التقييمات فقط (REVIEW 1 وREVIEW 2 والمراجعة النهائية).
// كل سؤال منقول من كتاب التقييمات مع مرجعه (رقم الصفحة). أسئلة الاختيار بدرجة فورية.
export default function ReviewPage() {
  return (
    <div className="space-y-10">
      <SectionHead
        eyebrow="كتاب التقييمات — Eng-L1-EB-Assessments-1"
        title="المراجعات"
        sub="مراجعة الوحدتين ١ و٢، ومراجعة الوحدتين ٣ و٤، والمراجعة النهائية للوحدات ١–٥ — كل سؤال منقول من كتاب التقييمات مع مرجعه (رقم الصفحة). أسئلة الاختيار بدرجة فورية، والبنود المفتوحة (كلمة من نص، صح/خطأ، قصة، كتابة) معروضة بنصها الكامل."
      />

      {REVIEWS.map((review) => (
        <section key={review.id} className="space-y-6">
          <div className="card-navy">
            <span className="badge-gold">{review.title}</span>
            <h2 className="mt-2 text-2xl font-black">{review.titleAr}</h2>
            <p className="mt-1 text-sm font-bold text-brand-100">الوحدات: {review.units}</p>
          </div>

          {review.sections.map((section, si) => (
            <div key={`${review.id}-s${si}`} className="space-y-4">
              <h3 className="text-xl font-black text-brand-900">{section.title}</h3>
              {section.questions.length > 0 && (
                <Quiz
                  quizId={`${review.id}-s${si}`}
                  questions={section.questions}
                  title={`${section.title} — ${section.questions.length} أسئلة`}
                />
              )}
              {section.openItems && section.openItems.length > 0 && (
                <div className="card">
                  <h4 className="text-lg font-black text-brand-900">بنود مفتوحة — أجب بنفسك ثم قارن</h4>
                  <ul className="mt-3 space-y-3">
                    {section.openItems.map((item) => (
                      <li key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-base leading-8 text-slate-700">{item.text}</p>
                        <p className="mt-1 text-xs font-bold text-slate-500">({item.source})</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </section>
      ))}

      <div className="card text-center">
        <p className="text-base font-bold text-slate-700">راجع أيضًا وحدات الترم الأول كاملة — كل وحدة فيها بنك أسئلة واختبار 10 أسئلة بدرجة فورية.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link href="/course/unit-1" className="btn-primary">الوحدة الأولى</Link>
          <Link href="/courses" className="btn-outline">كل المقررات</Link>
        </div>
      </div>
    </div>
  );
}
