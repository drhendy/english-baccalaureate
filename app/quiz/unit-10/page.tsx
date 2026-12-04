"use client";
import { Quiz } from "../../../components/ui";
import { UNIT_TEST_10 } from "../../../lib/data";
import { BooksNotice } from "../../../components/ui";

export default function UnitTestPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-brand-900">اختبار الوحدة العاشرة — 10 أسئلة</h1>
      <p className="text-slate-600">درجة فورية بعد الإجابة عن كل الأسئلة. سجّل الدخول ليُحفظ مستواك في تقريرك.</p>
      <BooksNotice />
      <Quiz quizId="unit-10-test" questions={UNIT_TEST_10} title="اختبار الوحدة العاشرة" />
    </div>
  );
}
