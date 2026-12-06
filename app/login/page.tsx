"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "../../lib/store";

type LoginChoice = "student" | "teacher" | "admin";

// دخول بثلاث بوابات: طالب ومعلم ومدير نظام — نموذج واحد (البريد وكلمة المرور).
// - اختيار «دخول معلم» مع حساب طالب يُرفض، واختيار «دخول طالب» مع حساب معلم يُرفض.
// - اختيار «مدير النظام» يقبل حساب الإدارة فقط (drhendy1@gmail.com) ويوجّهه إلى /admin.
// - حساب الإدارة يدخل من أي خيار من الثلاثة ويُوجَّه إلى /admin.
export default function LoginPage() {
  const router = useRouter();
  const [choice, setChoice] = useState<LoginChoice>("student");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await signIn(email, pass);
    setBusy(false);
    if (!res.ok) { setError(res.error ?? "تعذّر الدخول."); return; }
    if (choice === "teacher" && res.role === "student") {
      setError("هذا حساب طالب — ادخل من «دخول الطالب».");
      return;
    }
    if (choice === "student" && res.role === "teacher") {
      setError("هذا حساب معلم — ادخل من «دخول المعلم».");
      return;
    }
    if (choice === "admin" && res.role !== "admin") {
      setError("هذا الحساب ليس حساب مدير نظام — مدير النظام هو الدكتور ببريده drhendy1@gmail.com، وادخل من دخول الطالب أو دخول المعلم حسب حسابك.");
      return;
    }
    // إعادة توجيه حسب الدور: المعلم إلى لوحته، والإدارة إلى لوحتها، والطالب إلى لوحته.
    const dest = res.role === "teacher" ? "/teacher" : res.role === "admin" ? "/admin" : "/dashboard";
    router.push(dest);
    router.refresh();
  };

  const choiceMeta: Record<LoginChoice, { badge: string; title: string; sub: string; btn: string }> = {
    student: { badge: "🎓 طالب", title: "دخول طالب", sub: "لوحتي: التعلّم والتدريب والاختبارات", btn: "دخول الطالب" },
    teacher: { badge: "👨‍🏫 معلم", title: "دخول معلم", sub: "لوحة المعلم: رفع الشرح ومراجعة المحتوى", btn: "دخول المعلم" },
    admin: { badge: "👨‍💼 مدير النظام", title: "مدير النظام", sub: "كل الصلاحيات: المقررات والمراجعة والأكواد", btn: "دخول مدير النظام" },
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-3xl font-black text-brand-900">تسجيل الدخول</h1>
      <p className="text-sm leading-7 text-slate-600">
        اختار نوع الدخول أولًا ثم ادخل ببريدك وكلمة مرورك. حساب المعلم تنشئه إدارة المنصة فقط
        وتصله بيانات الدخول على بريده — وحساب مدير النظام (الدكتور، drhendy1@gmail.com) له كل الصلاحيات
        ويدخل من أي خيار من الثلاثة.
      </p>

      {/* ===== اختيار نوع الدخول ===== */}
      <div className="grid grid-cols-3 gap-3" role="group" aria-label="اختيار نوع الدخول">
        {(["student", "teacher", "admin"] as LoginChoice[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => { setChoice(c); setError(""); }}
            aria-pressed={choice === c}
            className={`rounded-3xl border-2 p-4 text-center shadow-card transition ${choice === c ? "border-brand-600 bg-brand-50" : "border-slate-200 bg-white hover:border-brand-300"}`}
          >
            <span className={`badge ${c === "teacher" ? "badge-gold" : c === "admin" ? "bg-brand-900 text-white" : "badge-brand"}`}>{choiceMeta[c].badge}</span>
            <span className="mt-2 block text-lg font-black text-brand-900">{choiceMeta[c].title}</span>
            <span className="block text-xs font-bold text-muted">
              {choiceMeta[c].sub}
            </span>
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-3 card">
        <p className="font-black text-brand-900">{choiceMeta[choice].title}</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" type="email" required dir="ltr" className="input text-right" />
        <input value={pass} onChange={(e) => setPass(e.target.value)} placeholder="كلمة المرور" type="password" required className="input" />
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
        <button disabled={busy} className="btn-primary w-full py-3 disabled:opacity-50">{busy ? "جارٍ الدخول…" : choiceMeta[choice].btn}</button>
      </form>
      <p className="text-center text-sm">ما عندك حساب طالب؟ <Link href="/signup" className="font-bold text-brand-700">أنشئ حساب طالب</Link></p>
    </div>
  );
}
