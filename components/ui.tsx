"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { currentUser, signOut, listReviews, listHiddenLessons, listHiddenUnits, teacherReviewItems, type Review, type User } from "../lib/store";
import { supabaseConfigured } from "../lib/supabase";
import { ALL_UNITS, type MCQ } from "../lib/data";
import { scoreQuiz, PRICES } from "../lib/logic";
import { saveResult } from "../lib/store";

export function useUser(): User | null {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const refresh = () => setUser(currentUser());
    refresh();
    window.addEventListener("bacaloria-store-change", refresh);
    return () => window.removeEventListener("bacaloria-store-change", refresh);
  }, []);
  return user;
}

/** قوائم الإخفاء التي ضبطها مدير النظام (دروس ووحدات مدمجة مخفية عن الطلاب) — تُقرأ بعد تحميل الصفحة. */
export function useHidden(): { lessons: string[]; units: string[] } {
  const [hidden, setHidden] = useState<{ lessons: string[]; units: string[] }>({ lessons: [], units: [] });
  useEffect(() => {
    const refresh = () => setHidden({ lessons: listHiddenLessons(), units: listHiddenUnits() });
    refresh();
    window.addEventListener("bacaloria-store-change", refresh);
    return () => window.removeEventListener("bacaloria-store-change", refresh);
  }, []);
  return hidden;
}

/* ===== مكوّنات نظام التصميم المشتركة ===== */

export function SectionHead({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

export function ProgressBar({ percent, tone = "brand" }: { percent: number; tone?: "brand" | "gold" | "green" }) {
  const fill =
    tone === "gold" ? "progress-fill-gold" : tone === "green" ? "h-full rounded-full bg-green-600 transition-all" : "progress-fill";
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <div className={fill} style={{ width: `${Math.max(0, Math.min(100, percent))}%` }} />
    </div>
  );
}

export function StatCard({ label, value, sub, href, linkLabel }: {
  label: string; value: string; sub?: string; href?: string; linkLabel?: string;
}) {
  return (
    <div className="stat-card">
      <p className="font-black text-brand-900">{label}</p>
      <p className="stat-value">{value}</p>
      {sub && <p className="stat-label">{sub}</p>}
      {href && linkLabel && (
        <Link href={href} className="mt-3 inline-block text-sm font-bold text-brand-700 hover:text-brand-600">
          {linkLabel} ←
        </Link>
      )}
    </div>
  );
}

export function Header() {
  const user = useUser();
  const router = useRouter();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label="بكالوريا برو — الرئيسية">
          <img src="/icon.svg" alt="شعار بكالوريا برو" className="h-12 w-12 rounded-xl sm:h-14 sm:w-14" />
          <span className="leading-tight">
            <span className="block text-lg font-black text-brand-900">بكالوريا برو</span>
            <span className="block text-xs font-bold text-slate-500">شرح • تدريب • تقييم • مراجعة • تفاعل</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-bold text-slate-700 lg:flex">
          <Link href="/grade/second" className="hover:text-brand-600">الصف الثاني الثانوي</Link>
          <Link href="/grade/third" className="hover:text-brand-600">الصف الثالث الثانوي</Link>
          <Link href="/courses" className="hover:text-brand-600">المقررات</Link>
          <Link href="/pricing" className="hover:text-brand-600">الأسعار والدفع</Link>
          <Link href="/code" className="hover:text-brand-600">تفعيل كود</Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link href="/dashboard" className="rounded-xl bg-brand-50 px-3 py-2 text-sm font-bold text-brand-700 hover:bg-brand-100">
                {user.name} — لوحتي
              </Link>
              {user.role === "teacher" && (
                <Link href="/teacher" className="rounded-xl bg-gold-100 px-3 py-2 text-sm font-bold text-gold-600 hover:bg-gold-300/40">المعلم</Link>
              )}
              {user.role === "admin" && (
                <Link href="/admin" className="rounded-xl bg-brand-900 px-3 py-2 text-sm font-bold text-white">الإدارة</Link>
              )}
              <button
                onClick={() => { signOut(); router.push("/"); router.refresh(); }}
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold hover:border-brand-600 hover:text-brand-700"
              >
                خروج
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost px-4 py-2 text-sm">دخول</Link>
              <Link href="/signup" className="btn-gold px-4 py-2 text-sm">إنشاء حساب</Link>
            </>
          )}
        </div>
      </div>
      <div className="border-t border-gold-300/60 bg-gold-100 px-4 py-1.5 text-center text-xs font-bold text-brand-900">
        {supabaseConfigured()
          ? "Supabase متصل — الحسابات والبيانات تُحفظ في قاعدة البيانات."
          : "وضع تجريبي محلي: الحسابات والتقدم تُحفظ في متصفحك الآن، وتُربط بـ Supabase بعد ضبط مفاتيحه (انظر README)."}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 bg-brand-900 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-lg font-black">
              <img src="/icon.svg" alt="" className="h-9 w-9 rounded-lg" />
              بكالوريا برو
            </p>
            <p className="mt-2 max-w-md text-sm leading-7 text-brand-100">
              منصة تعليم الإنجليزي لطلاب ثانية ثانوي نظام البكالوريا — شرح وتدريب وتقييم ومراجعة وتفاعل، في مكان واحد. المحتوى يلتزم حرفيًا بكتاب الوزارة وكتاب المعاصر.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm font-bold">
            <Link href="/courses" className="text-brand-100 hover:text-gold-300">المقررات</Link>
            <Link href="/course/unit-1" className="text-brand-100 hover:text-gold-300">الوحدة الأولى</Link>
            <Link href="/story" className="text-brand-100 hover:text-gold-300">قسم القصة</Link>
            <Link href="/pricing" className="text-brand-100 hover:text-gold-300">الأسعار والدفع</Link>
            <Link href="/code" className="text-brand-100 hover:text-gold-300">تفعيل كود</Link>
            <Link href="/dashboard" className="text-brand-100 hover:text-gold-300">لوحتي</Link>
          </div>
        </div>
        <div className="mt-8 border-t border-white/15 pt-4 text-center text-sm font-bold text-gold-300">
          الحصة 150 جنيه • الوحدة 500 جنيه • الترم كامل 2000 جنيه — كل حصة 5 دقائق مجانية واختبار واحد مجانًا
        </div>
      </div>
    </footer>
  );
}

export function BooksNotice() {
  return (
    <div className="rounded-2xl border-2 border-warn-line bg-warn-bg p-4 text-base leading-8 text-amber-900 shadow-card">
      <p className="font-black">📌 مصدر المحتوى</p>
      <p className="mt-1 text-sm leading-7">
        محتوى الدروس (الكلمات والقواعد والقراءة والتدريبات) من كتابي المقرر الرسميين لوزارة التربية والتعليم (Part 1 وPart 2) وكتاب التقييمات وكتاب القصة — كل عنصر موثق بمرجعه. وكتاب المعاصر وصل ومدموج: كلمات فصول القصة 1–5 بمعانيها العربية وتدريباتها، وملحق Pre-Assessment كاملًا في صفحة مستقلة.
      </p>
    </div>
  );
}

// بطاقة كلمات (فلاش كارد) — تُقلب عند الضغط: الوجه الأول الكلمة،
// والوجه الثاني المعنى + النطق التقريبي + مثال.
export function FlashCard({ word, meaning, pronunciation, example }: {
  word: string; meaning: string; pronunciation?: string; example?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      className="card-hover block w-full text-right"
      style={{ perspective: "900px" }}
    >
      <span
        className="relative block min-h-40 w-full"
        style={{ transformStyle: "preserve-3d", transition: "transform 0.5s", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <span className="flex min-h-40 flex-col items-center justify-center gap-1 text-center" style={{ backfaceVisibility: "hidden" }}>
          <span className="text-2xl">🃏</span>
          <span className="text-2xl font-black text-brand-900" dir="ltr">{word}</span>
          <span className="text-xs font-bold text-muted">اضغط لقلب البطاقة وعرض المعنى</span>
        </span>
        <span
          className="absolute inset-0 flex min-h-40 flex-col items-center justify-center gap-1 rounded-2xl bg-brand-50 p-3 text-center"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="text-xl font-black text-brand-900">{meaning}</span>
          {pronunciation && <span className="text-sm font-bold text-slate-600" dir="ltr">{pronunciation}</span>}
          {example && <span className="text-sm leading-7 text-slate-700" dir="ltr">{example}</span>}
          <span className="text-xs font-bold text-muted">اضغط للرجوع للكلمة</span>
        </span>
      </span>
    </button>
  );
}

// ===== عنصر تدريب من كتاب المعاصر — يُستخدم في صفحة القصة وصفحة Pre-Assessment =====
// السؤال + (الترجمة العربية للسؤال حيث وردت) + الاختيارات + الإجابة النموذجية حيث طبعها الكتاب.
// ما بلا إجابة مطبوعة يظهر بلا إجابة صراحةً — لا تُخترع إجابة.
import type { MoasserPracticeItem } from "../lib/moasser-data";

const MOASSER_TYPE_LABEL: Record<string, string> = {
  "suggested-in-text": "مقترح داخل النص",
  "jre": "JRE",
  "jre-suggested": "JRE مقترح",
  "open-ended-model-answer": "مفتوح — بإجابة نموذجية",
  "summative": "تلخيصي",
  "summative-jre": "JRE تلخيصي",
  "open": "مفتوح",
  "mcq": "اختيار من متعدد",
  "trueFalse": "صح / خطأ",
  "grammar": "قواعد",
  "wordForm": "صيغ كلمات",
  "cloze": "إكمال فراغات",
  "synonym": "مطابقة مرادفات",
  "essay": "مقال",
};

export function MoasserPracticeItemView({ item, index }: { item: MoasserPracticeItem; index: number }) {
  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-3">
      <p className="text-sm font-bold leading-7 text-slate-800">
        {index + 1}. {item.question}
        {item.type && <span className="mr-2 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-black text-brand-700">{MOASSER_TYPE_LABEL[item.type] ?? item.type}</span>}
        {item.unit ? <span className="mr-2 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-black text-amber-800">الوحدة {item.unit}{item.lesson ? ` — الدرس ${item.lesson}` : ""}</span> : null}
      </p>
      {item.questionAr && <p className="mt-1 text-sm leading-7 text-slate-600">{item.questionAr}</p>}
      {item.info && <p className="mt-1 text-sm leading-7 text-slate-600">{item.info}</p>}
      {item.options && item.options.length > 0 && (
        <ul className="mt-1 list-disc space-y-1 pr-5 text-sm text-slate-700" dir="ltr">
          {item.options.map((o) => <li key={o}>{o}</li>)}
        </ul>
      )}
      {item.answer ? (
        <p className="mt-2 rounded-xl bg-green-50 p-2 text-sm leading-7 text-green-900"><b>إجابة نموذجية من الكتاب:</b> {item.answer}</p>
      ) : (
        <p className="mt-2 text-xs font-bold text-amber-700">بلا إجابة مطبوعة في الكتاب — يُحل مع المعلم.</p>
      )}
      {item.answerAr && <p className="mt-1 text-sm leading-7 text-slate-600">{item.answerAr}</p>}
      <p className="mt-1 text-xs text-slate-500">المصدر: {item.source}</p>
    </li>
  );
}

// ===== حالة مراجعة المعلم — شارات موحدة =====
export function reviewStatusLabel(status: Review["status"]): string {
  return status === "approved"
    ? "✅ معتمد"
    : status === "changes"
      ? "✏️ يحتاج تعديلات"
      : status === "reviewed"
        ? "✓ تمت المراجعة"
        : "⏳ بانتظار المراجعة";
}

export function reviewBadgeClass(status: Review["status"] | undefined): string {
  if (!status) return "bg-slate-100 text-slate-600";
  return status === "approved"
    ? "bg-green-100 text-green-800"
    : status === "changes"
      ? "bg-amber-100 text-amber-800"
      : status === "reviewed"
        ? "bg-violet-100 text-violet-800"
        : "bg-slate-100 text-slate-600";
}

// شريط «حالة مراجعة هذا الدرس» — للمعلم فقط (لا يُعرض للطالب إطلاقًا).
export function LessonReviewStrip({ lessonId }: { lessonId: string }) {
  const reviews = listReviews();
  const items = teacherReviewItems().filter((i) => i.id.startsWith(`${lessonId}-`));
  if (items.length === 0) return null;
  return (
    <section className="rounded-2xl border-2 border-violet-300 bg-violet-50 p-5 shadow-card">
      <h2 className="text-lg font-black text-brand-900">🔍 حالة مراجعة هذا الدرس</h2>
      <p className="mt-1 text-sm font-bold text-muted">تظهر هذه البطاقة للمعلم فقط — حالة مراجعتك لكل عنصر من عناصر محتوى الدرس (تُحدَّث من لوحة المعلم).</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => {
          const st = reviews.find((r) => r.itemId === item.id);
          return (
            <li key={item.id} className="row-item bg-white">
              <span className="text-sm font-bold text-brand-900">{item.title}</span>
              <span className={`badge ${reviewBadgeClass(st?.status)}`}>{reviewStatusLabel(st?.status ?? "pending")}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// بطاقة «حالة مراجعة الوحدة» — للمعلم فقط، تُلخّص عدد عناصر محتوى الوحدة
// بحالة «تمت المراجعة» و«معتمدة» و«بانتظار المراجعة».
export function UnitReviewSummary({ unitId }: { unitId: string }) {
  const unit = ALL_UNITS.find((u) => u.id === unitId);
  const reviews = listReviews();
  const items = teacherReviewItems().filter(
    (i) => unit?.lessons.some((l) => i.id.startsWith(`${l.id}-`)) || i.id === `${unitId}-test`,
  );
  const count = (status: Review["status"] | "pending") =>
    items.filter((i) => {
      const st = reviews.find((r) => r.itemId === i.id);
      return status === "pending" ? !st : st?.status === status;
    }).length;
  return (
    <section className="rounded-2xl border-2 border-violet-300 bg-violet-50 p-5 shadow-card">
      <h2 className="text-lg font-black text-brand-900">🔍 حالة مراجعة الوحدة — للمعلم فقط</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="badge bg-violet-100 text-violet-800">✓ تمت مراجعتها: {count("reviewed")}</span>
        <span className="badge bg-green-100 text-green-800">✅ معتمدة: {count("approved")}</span>
        <span className="badge bg-amber-100 text-amber-800">✏️ تحتاج تعديلات: {count("changes")}</span>
        <span className="badge bg-slate-100 text-slate-600">⏳ بانتظار المراجعة: {count("pending")}</span>
      </div>
      <p className="mt-2 text-sm font-bold text-muted">
        من أصل {items.length} عنصر محتوى في الوحدة (ملخصات ونصوص قراءة وصور شروح وبنوك أسئلة واختبارات وسؤال JRE وواجبات + اختبار الوحدة).
      </p>
    </section>
  );
}

export function LockCard({ title, price, href }: { title: string; price: number; href: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50 p-6 text-center shadow-card">
      <p className="text-4xl">🔒</p>
      <p className="mt-2 text-lg font-black text-brand-900">{title}</p>
      <p className="mt-1 text-sm font-bold text-slate-600">هذا المحتوى مدفوع — سعره {price} جنيه.</p>
      <Link href={href} className="btn-primary mt-4">
        اشترك الآن — {price} جنيه
      </Link>
      <p className="mt-2 text-xs font-bold text-muted">بعد الدفع تحصل على كود دخول مربوط بتليفونك واللاب فقط.</p>
    </div>
  );
}

// ===== شريط الباقات — يظهر للطالب الذي لا يملك وصولًا =====
// يُستخدم في صفحات الدروس (بعد رأس الدرس) وفي لوحة الطالب بلا اشتراكات.
// الأسعار من PRICES في lib/logic.ts — لا تُكتب أرقامًا هنا.
// lessonId: رابط الحصة يمرّر الدرس (/pricing?scope=lesson&lesson=ID).
// unitId: يُستخدم لعرض رقم الوحدة في بطاقة الوحدة فقط — صفحة /pricing
// نفسها تتعامل مع نطاق الوحدة الأولى (unit-1) حتى الآن.
export function PackagesStrip({ lessonId, unitId }: { lessonId?: string; unitId?: string }) {
  const unitNum = unitId ? unitId.replace("unit-", "") : "";
  const unitName = unitNum ? `الوحدة ${unitNum}` : "الوحدة";
  const plans = [
    {
      id: "lesson",
      name: "الحصة",
      price: PRICES.lesson,
      desc: "حصة واحدة كاملة — الفيديو وبنك الأسئلة والمراجعة",
      href: lessonId ? `/pricing?scope=lesson&lesson=${lessonId}` : "/pricing?scope=lesson",
      featured: false,
    },
    {
      id: "unit",
      name: unitName,
      price: PRICES.unit,
      desc: "كل دروس الوحدة + المراجعة النهائية مجانية",
      href: "/pricing?scope=unit",
      featured: false,
    },
    {
      id: "term",
      name: "الترم كامل",
      price: PRICES.term,
      desc: "كل الوحدات + كل المراجعات مجانية — وفّر 500 جنيه",
      href: "/pricing?scope=term",
      featured: true,
    },
  ];
  return (
    <section className="rounded-3xl border-2 border-gold-400 bg-amber-50/60 p-5 shadow-lift md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-black text-brand-900">💳 باقي الدرس مدفوع — اختر باقتك</h2>
        <span className="badge-free">المعاينة المجانية: 5 دقائق + اختبار واحد مجانًا</span>
      </div>
      <p className="mt-2 text-sm font-bold leading-7 text-slate-700">
        المعاينة المجانية (5 دقائق واختبار واحد) متاحة لك — ولاستكمال الدرس كاملًا (الفيديو وبنك الأسئلة والمراجعة النهائية) اختر باقة تناسبك. بعد الدفع تحصل على كود دخول مربوط بتليفونك واللاب فقط.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <Link key={p.id} href={p.href} className={p.featured ? "plan-featured" : "plan-card"}>
            {p.featured && <span className="badge-gold absolute -top-3 right-1/2 translate-x-1/2">🏆 أفضل قيمة</span>}
            <span className="text-lg font-black text-brand-900">{p.name}</span>
            <span className="plan-price block">{p.price} جنيه</span>
            <span className="mt-1 block text-sm font-bold text-muted">{p.desc}</span>
            <span className="mt-3 inline-block rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white">اشترك الآن ←</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// اختبار تفاعلي بدرجة فورية — يحفظ النتيجة للطالب.
export function Quiz({ quizId, questions, title }: { quizId: string; questions: MCQ[]; title: string }) {
  const user = useUser();
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState(false);
  const result = done ? scoreQuiz(answers, questions.map((q) => q.answer)) : null;
  const letters = ["A", "B", "C", "D"];

  const submit = () => {
    if (answers.some((a) => a === null)) {
      alert("أجب عن كل الأسئلة أولًا.");
      return;
    }
    setDone(true);
    if (user && result && !saved) {
      saveResult({ userEmail: user.email, quizId, correct: result.correctCount, total: result.total, percent: result.percent });
      setSaved(true);
    }
  };

  return (
    <div className="card">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-xl font-black text-brand-900">{title}</h3>
          <p className="text-sm font-bold text-muted">{questions.length} أسئلة — الدرجة فورية.</p>
        </div>
        <span className="badge-brand">درجة فورية</span>
      </div>
      <div className="mt-5 space-y-5">
        {questions.map((q, qi) => (
          <div key={q.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-base font-black text-ink">
              <span className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-900 text-sm font-black text-gold-400">{qi + 1}</span>
              {q.question}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const picked = answers[qi] === oi;
                const show = done;
                const correct = q.answer === oi;
                return (
                  <button
                    key={oi}
                    disabled={done}
                    onClick={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                    className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-right text-sm font-bold transition-all ${
                      show && correct ? "border-green-600 bg-green-50 text-green-800"
                      : show && picked ? "border-red-500 bg-red-50 text-red-800"
                      : picked ? "border-brand-600 bg-brand-50 text-brand-800 shadow-card"
                      : "border-slate-300 bg-white hover:border-brand-500"
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black" dir="ltr">{letters[oi] ?? oi + 1}</span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {done && <p className="mt-2 text-sm font-bold text-slate-600">💡 {q.explanation}</p>}
          </div>
        ))}
      </div>
      {!done ? (
        <button onClick={submit} className="btn-primary mt-5 w-full sm:w-auto">تصحيح الاختبار — عرض النتيجة</button>
      ) : (
        <div className="mt-5 rounded-2xl bg-brand-50 p-5 text-center">
          <p className="text-3xl font-black text-brand-900">نتيجتك: {result!.correctCount} / {result!.total} — {result!.percent}%</p>
          <ProgressBar percent={result!.percent} tone={result!.percent >= 80 ? "green" : result!.percent >= 50 ? "gold" : "brand"} />
          <p className="mt-3 text-sm font-bold text-slate-600">
            {result!.percent >= 80 ? "ممتاز — مستواك قوي." : result!.percent >= 50 ? "جيد — راجع الأسئلة الخاطئة." : "يحتاج مراجعة — أعد الشرح والتدريب."}
          </p>
          {!user && <p className="mt-2 text-sm font-bold text-amber-700">سجّل الدخول ليُحفظ مستواك في تقريرك.</p>}
        </div>
      )}
    </div>
  );
}

// مشغل الدرس — فيديو المعلم بانتظار الرفع + معاينة مجانية 5 دقائق + تفاعل كل 15 دقيقة.
// إن وُجد videoUrl (فيديو رفعه المعلم وربطه بالدرس) يُعرض مشغّل فيديو حقيقي
// بدل المحاكاة، مع بقاء عدّاد التفاعل كل 15 دقيقة وسؤال checkIn كما هو.
export function LessonPlayer({ lessonTitle, videoMinutes, checkIn, onDone, videoUrl }: {
  lessonTitle: string;
  videoMinutes: string;
  checkIn: { question: string; options: string[]; answer: number; extra: string };
  onDone?: () => void;
  videoUrl?: string;
}) {
  const [watching, setWatching] = useState(false);
  const [freeSeconds, setFreeSeconds] = useState(5 * 60);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [checkAnswer, setCheckAnswer] = useState<number | null>(null);
  const [checkCount, setCheckCount] = useState(0);

  useEffect(() => {
    if (!watching) return;
    const t = setInterval(() => setFreeSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [watching]);

  const mm = Math.floor(freeSeconds / 60);
  const ss = String(freeSeconds % 60).padStart(2, "0");
  const freeUsedPercent = Math.round(((5 * 60 - freeSeconds) / (5 * 60)) * 100);

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-900 bg-brand-950 text-white shadow-lift">
      {videoUrl ? (
        <div className="p-4 md:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-gold">🎬 فيديو شرح مسجل — يقدمه المعلم</span>
            <span className="text-sm font-bold text-slate-300">مدة الفيديو {videoMinutes} • تفاعل كل 15 دقيقة أثناء الشرح لقياس فهمك</span>
          </div>
          <p className="mt-2 text-2xl font-black md:text-3xl">{lessonTitle}</p>
          <video
            controls
            src={videoUrl}
            className="mt-4 w-full rounded-xl bg-black"
            onPlay={() => setWatching(true)}
            onPause={() => setWatching(false)}
            onEnded={() => { setWatching(false); onDone?.(); }}
          />
          {watching && (
            <div className="mt-3 text-center">
              <p className="badge-free mb-2">المعاينة المجانية شغالة</p>
              <p className="text-2xl font-black text-gold-300">المتبقي من المعاينة: {mm}:{ss}</p>
              <div className="mx-auto mt-2 h-3 max-w-lg overflow-hidden rounded-full bg-white/20">
                <div className="h-full rounded-full bg-gold-400 transition-all" style={{ width: `${freeUsedPercent}%` }} />
              </div>
              <p className="mt-2 text-sm font-bold text-slate-300">بعد انتهاء الـ 5 دقائق المجانية يلزم الاشتراك لاستكمال الدرس — الحصة 150 جنيه.</p>
            </div>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => { setShowCheckIn(true); setCheckCount((c) => c + 1); }}
              className="btn-gold"
            >
              💬 جرّب التفاعل الآن (يظهر تلقائيًا كل 15 دقيقة)
            </button>
            <button onClick={() => { setWatching(false); onDone?.(); }} className="rounded-xl border-2 border-white/40 px-5 py-3 text-base font-bold hover:bg-white/10">
              ✅ أنهيت الدرس — سجّل تقدمي
            </button>
          </div>
        </div>
      ) : (
      <div className="relative flex min-h-72 flex-col items-center justify-center gap-3 p-6 text-center md:min-h-80">
        <span className="badge-gold">🎬 فيديو شرح مسجل — يقدمه المعلم</span>
        <p className="text-2xl font-black md:text-3xl">{lessonTitle}</p>
        <p className="text-sm font-bold text-slate-300">مدة الفيديو {videoMinutes} • تفاعل كل 15 دقيقة أثناء الشرح لقياس فهمك</p>
        <p className="max-w-xl rounded-xl bg-amber-400/15 px-4 py-2 text-sm font-bold text-amber-200">
          فيديو المعلم بانتظار الرفع من حساب المعلم — المعاينة المجانية 5 دقائق متاحة عند رفع الفيديو.
        </p>
        {!watching ? (
          <button onClick={() => setWatching(true)} className="btn-gold mt-1 text-lg">
            ▶️ بدء المعاينة المجانية — 5 دقائق
          </button>
        ) : (
          <div className="w-full max-w-lg text-center">
            <p className="badge-free mb-2">المعاينة المجانية شغالة</p>
            <p className="text-3xl font-black text-gold-300">المتبقي من المعاينة: {mm}:{ss}</p>
            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-gold-400 transition-all" style={{ width: `${freeUsedPercent}%` }} />
            </div>
            <p className="mt-2 text-sm font-bold text-slate-300">بعد انتهاء الـ 5 دقائق المجانية يلزم الاشتراك لاستكمال الدرس — الحصة 150 جنيه.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => { setShowCheckIn(true); setCheckCount((c) => c + 1); }}
                className="btn-gold"
              >
                💬 جرّب التفاعل الآن (يظهر تلقائيًا كل 15 دقيقة)
              </button>
              <button onClick={() => { setWatching(false); onDone?.(); }} className="rounded-xl border-2 border-white/40 px-5 py-3 text-base font-bold hover:bg-white/10">
                ✅ أنهيت الدرس — سجّل تقدمي
              </button>
            </div>
          </div>
        )}
      </div>
      )}
      {showCheckIn && (
        <div className="border-t-2 border-gold-400 bg-brand-900 p-5">
          <p className="font-black text-gold-300">💬 تفاعل — قياس فهمك لما سبق (كل 15 دقيقة):</p>
          <p className="mt-2 text-lg font-bold">{checkIn.question}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {checkIn.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setCheckAnswer(i)}
                className={`rounded-xl border-2 px-3 py-2.5 text-sm font-bold transition-all ${checkAnswer === i ? (i === checkIn.answer ? "border-green-400 bg-green-900 text-green-200" : "border-red-400 bg-red-900 text-red-200") : "border-slate-500 bg-slate-800 hover:border-gold-400"}`}
              >
                {opt}
              </button>
            ))}
          </div>
          {checkAnswer !== null && (
            <p className="mt-3 rounded-xl bg-white/10 p-3 text-sm leading-7 text-slate-100">
              {checkAnswer === checkIn.answer ? "✅ إجابة صحيحة — أكمل الدرس." : "❌ إجابة غير صحيحة — راجع الشرح."} {checkIn.extra}
              <button onClick={() => { setShowCheckIn(false); setCheckAnswer(null); }} className="mr-3 rounded-lg bg-brand-600 px-3 py-1 text-xs font-bold">متابعة الدرس</button>
            </p>
          )}
          <p className="mt-2 text-xs font-bold text-slate-400">عدد مرات التفاعل في هذه الجلسة: {checkCount}</p>
        </div>
      )}
    </div>
  );
}
