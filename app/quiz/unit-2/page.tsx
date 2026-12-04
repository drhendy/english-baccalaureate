"use client";
import { Quiz } from "../../../components/ui";
import { UNIT_TEST_2 } from "../../../lib/data";
import { BooksNotice } from "../../../components/ui";

export default function UnitTestPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-brand-900">اختبار الوحدة الثانية — 10 أسئلة</h1>
      <p className="text-slate-600">درجة فورية بعد الإجابة عن كل الأسئلة. سجّل الدخول ليُحفظ مستواك في تقريرك.</p>
      <BooksNotice />
      <Quiz quizId="unit-2-test" questions={UNIT_TEST_2} title="اختبار الوحدة الثانية" />
    </div>
  );
}
