"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ALL_UNITS, findLesson, findUnit } from "../../lib/data";
import { SectionHead, useUser } from "../../components/ui";
import { addEnrollment, addPayment, getDevice, ownsUnitOrTerm } from "../../lib/store";
import { generateCode, priceOf, type Scope } from "../../lib/logic";

const METHODS = [
  { id: "card", name: "بطاقة بنكية (فيزا / ماستركارد)" },
  { id: "wallet", name: "محفظة إلكترونية" },
  { id: "fawry", name: "فوري" },
  { id: "instapay", name: "إنستاباي" },
];

const PLANS = [
  { id: "lesson", name: "الحصة", price: 150, desc: "حصة واحدة", perks: "5 دقائق مجانية + اختبار واحد مجانًا", featured: false },
  { id: "unit", name: "الوحدة", price: 500, desc: "4 دروس + المراجعة النهائية مجانية", perks: "كل دروس الوحدة + بنوك الأسئلة", featured: false },
  { id: "term", name: "الترم كامل", price: 2000, desc: "كل الوحدات + كل المراجعات مجانية", perks: "وفّر 500 جنيه مقارنة بشراء الوحدات منفصلة", featured: true },
] as const;

function PricingInner() {
  const params = useSearchParams();
  const user = useUser();
  const scopeParam = params.get("scope") ?? "unit";
  // الوحدة المطلوبة: من ?unit= صراحةً، أو من وحدة الدرس المطلوب (?lesson=)، أو الأولى افتراضيًا.
  // قبل الإصلاح كانت الصفحة مربوطة بالوحدة الأولى دائمًا، فطالب الوحدة 5 كان يدفع على الوحدة 1.
  const lessonParamRaw = params.get("lesson");
  const lessonUnit = lessonParamRaw ? findLesson(lessonParamRaw)?.unit : undefined;
  const initialUnit = findUnit(params.get("unit") ?? lessonUnit?.id ?? "unit-1") ?? ALL_UNITS[0];
  const lessonParam = lessonParamRaw && lessonUnit?.id === initialUnit.id ? lessonParamRaw : initialUnit.lessons[0].id;
  const [plan, setPlan] = useState<string>(scopeParam);
  const [lessonId, setLessonId] = useState(lessonParam);
  const [unitId, setUnitId] = useState(initialUnit.id);
  const [method, setMethod] = useState(METHODS[0].id);
  const [done, setDone] = useState<{ code: string; amount: number; label: string } | null>(null);
  const [error, setError] = useState("");

  const unit = findUnit(unitId) ?? ALL_UNITS[0];
  const lesson = findLesson(lessonId)?.lesson ?? unit.lessons[0];
  const owns = user ? ownsUnitOrTerm(user.email, unit.id) : false;

  const scope: Scope =
    plan === "lesson" ? { type: "lesson", lessonId: lesson.id } :
    plan === "unit" ? { type: "unit", unitId: unit.id } :
    plan === "term" ? { type: "term" } :
    { type: "revision", lessonId: lesson.id };
  const amount = priceOf(scope, owns);
  const label =
    plan === "lesson" ? `حصة: ${lesson.titleEn}` :
    plan === "unit" ? `الوحدة ${unit.id.replace("unit-", "")} كاملة — ${unit.titleEn}` :
    plan === "term" ? "الترم كامل — كل الوحدات" :
    `المراجعة النهائية لدرس ${lesson.titleEn}`;

  const pay = () => {
    setError("");
    if (!user) { setError("سجّل الدخول أو أنشئ حسابًا أولًا قبل الدفع."); return; }
    const code = generateCode();
    const methodName = METHODS.find((m) => m.id === method)?.name ?? method;
    addPayment({ userEmail: user.email, scope: plan, amount, method: methodName, status: "demo", code });
    addEnrollment({
      userEmail: user.email,
      scope: plan as "lesson" | "unit" | "term" | "revision",
      lessonId: plan === "lesson" || plan === "revision" ? lesson.id : undefined,
      unitId: plan === "unit" ? unit.id : undefined,
      price: amount,
      code,
    });
    setDone({ code, amount, label });
  };

  if (done) {
    const device = getDevice();
    return (
      <div className="space-y-6 text-center">
        <p className="text-6xl">🎉</p>
        <h1 className="text-3xl font-black text-brand-900 md:text-4xl">تم الدفع (وضع تجريبي) — كودك جاهز</h1>
        <div className="mx-auto max-w-md rounded-3xl border-2 border-brand-600 bg-brand-50 p-6 shadow-lift">
          <p className="text-sm font-bold text-slate-600">{done.label} — {done.amount} جنيه</p>
          <p className="mt-3 rounded-xl bg-white py-3 text-4xl font-black tracking-widest text-brand-800" dir="ltr">{done.code}</p>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            هذا كود دخولك. عند أول استخدام يُربط بجهازك الحالي ({device.type}) فقط، ولا يعمل من جهاز آخر — عشان مفيش طالب يدي الكود لطالب آخر.
          </p>
        </div>
        <p className="mx-auto max-w-xl rounded-2xl bg-amber-50 p-4 text-sm font-bold leading-7 text-amber-800">
          تنبيه: هذا دفع تجريبي للتجربة — بوابات الدفع الحقيقية (البطاقة والمحفظة وفوري وإنستاباي) قيد التفعيل وتحتاج مفاتيح من الدكتور قبل تحصيل أموال حقيقية.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/code" className="btn-primary">فعّل الكود الآن</Link>
          <Link href={`/course/${unit.id}`} className="btn-outline">فتح الوحدة {unit.id.replace("unit-", "")}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {params.get("welcome") === "1" && (
        <div className="rounded-2xl border-2 border-green-300 bg-green-50 p-5 text-center shadow-card">
          <p className="text-xl font-black text-green-800">🎉 حسابك اتعمل بنجاح — اختار باقتك</p>
          <p className="mt-1 text-sm font-bold leading-7 text-slate-600">أهلًا بيك في بكالوريا برو! اختر باقة وادفع لتحصل على كود دخولك، وابدأ التعلم فورًا.</p>
        </div>
      )}
      <SectionHead
        eyebrow="اشترك وابدأ"
        title="الأسعار والدفع الإلكتروني"
        sub="بعد الدفع تحصل على كود دخول، وترى فقط ما دفعت لأجله. الكود مربوط بالتليفون واللاب فقط. كل حصة متاح منها 5 دقائق مجانية واختبار واحد مجانًا — والباقي مدفوع."
      />

      <section>
        <h2 className="text-xl font-black text-brand-900">1) اختر الباقة</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {PLANS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlan(p.id)}
              className={`${p.featured ? "plan-featured" : "plan-card"} text-right ${plan === p.id ? "ring-2 ring-brand-600" : ""}`}
            >
              {p.featured && <span className="badge-gold absolute -top-3 right-1/2 translate-x-1/2">🏆 الأكثر توفيرًا</span>}
              <span className="text-lg font-black text-brand-900">{p.name}</span>
              <span className="plan-price block">{p.price} جنيه</span>
              <span className="mt-1 block text-sm font-bold text-muted">{p.desc}</span>
              <span className="mt-2 block text-sm leading-7 text-slate-600">{p.perks}</span>
              <span className={`mt-3 inline-block rounded-xl px-4 py-2 text-sm font-bold ${plan === p.id ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700"}`}>
                {plan === p.id ? "✓ الباقة المختارة" : "اختيار هذه الباقة"}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={() => setPlan("revision")}
          className={`mt-4 flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-5 text-right shadow-card transition-all ${plan === "revision" ? "border-brand-600 bg-brand-50" : "border-slate-200 bg-white hover:border-brand-500"}`}
        >
          <span>
            <span className="block text-lg font-black text-brand-900">المراجعة النهائية لدرس واحد</span>
            <span className="block text-sm font-bold text-muted">{owns ? "مجانية مع اشتراكك في الوحدة أو الترم" : "مع الحصة الواحدة — 100 جنيه • مجانية مع الوحدة الكاملة أو الترم الكامل"}</span>
          </span>
          <span className="text-3xl font-black text-brand-700">{owns ? 0 : 100} جنيه</span>
        </button>

        {(plan === "lesson" || plan === "revision") && (
          <div className="mt-4">
            <label className="text-sm font-bold text-brand-900">اختر الدرس:</label>
            <select value={lesson.id} onChange={(e) => setLessonId(e.target.value)} className="input mt-1 max-w-xl">
              {unit.lessons.map((l) => <option key={l.id} value={l.id}>{l.titleEn} — {l.titleAr}</option>)}
            </select>
          </div>
        )}
        {plan === "unit" && (
          <div className="mt-4">
            <label className="text-sm font-bold text-brand-900">اختر الوحدة:</label>
            <select
              value={unit.id}
              onChange={(e) => { const u = findUnit(e.target.value) ?? ALL_UNITS[0]; setUnitId(u.id); setLessonId(u.lessons[0].id); }}
              className="input mt-1 max-w-xl"
            >
              {ALL_UNITS.map((u) => <option key={u.id} value={u.id}>الوحدة {u.id.replace("unit-", "")} — {u.titleEn}</option>)}
            </select>
          </div>
        )}
        <p className="mt-4 rounded-2xl bg-brand-50 p-4 text-base font-black text-brand-900">اختيارك: {label} — {amount} جنيه</p>
      </section>

      <section>
        <h2 className="text-xl font-black text-brand-900">2) اختر نظام الدفع</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {METHODS.map((m) => (
            <button key={m.id} onClick={() => setMethod(m.id)} className={`rounded-2xl border-2 p-5 text-right shadow-card transition-all ${method === m.id ? "border-brand-600 bg-brand-50 ring-2 ring-brand-100" : "border-slate-200 bg-white hover:border-brand-500"}`}>
              <p className="text-lg font-black text-brand-900">{m.name}</p>
              <p className="mt-1 text-sm font-bold text-amber-700">بوابة الدفع الحقيقية قيد التفعيل — تحتاج مفاتيح من الدكتور.</p>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="text-xl font-black text-brand-900">3) تأكيد الدفع</h2>
        {!user && (
          <p className="mt-3 rounded-xl bg-amber-50 p-4 text-sm font-bold leading-7 text-amber-800">
            سجّل الدخول أولًا: <Link href="/login" className="text-brand-700 underline">دخول</Link> أو <Link href="/signup" className="text-brand-700 underline">إنشاء حساب</Link>
          </p>
        )}
        {error && <p className="mt-3 rounded-xl bg-red-50 p-4 text-sm font-bold text-red-700">{error}</p>}
        <button onClick={pay} disabled={!user} className="btn-primary mt-4 w-full text-lg disabled:opacity-50 sm:w-auto">
          تأكيد الدفع (وضع تجريبي) — {amount} جنيه
        </button>
        <p className="mt-3 text-sm font-bold text-muted">في الوضع التجريبي لا تُخصم أموال حقيقية، ويُصدر النظام كود دخول فورًا للتجربة. التحصيل الحقيقي يبدأ بعد تفعيل بوابة الدفع بمفاتيح الدكتور.</p>
      </section>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense fallback={<p>جارٍ التحميل…</p>}>
      <PricingInner />
    </Suspense>
  );
}
