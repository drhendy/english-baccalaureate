"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUp } from "../../lib/store";

// إنشاء حساب طالب فقط — حساب المعلم لا يُنشأ من هنا إطلاقًا؛
// تنشئه إدارة المنصة فقط من لوحة الإدارة (/admin) وتصله بيانات الدخول على بريده.
export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await signUp(name, email, phone, pass);
    setBusy(false);
    if (!res.ok) { setError(res.error ?? "تعذّر إنشاء الحساب."); return; }
    router.push("/pricing?welcome=1");
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-3xl font-black text-brand-900">إنشاء حساب طالب</h1>
      <p className="text-sm leading-7 text-slate-600">
        حساب الطالب: تتعلّم وتتدرّب وتختبر وتتابع مستواك، وتدفع وتأخذ كود دخول يفتح ما دفعت لأجله فقط — وتدخل فورًا بعد إنشاء الحساب.
      </p>

      <form onSubmit={submit} className="space-y-3 card">
        <p className="font-black text-brand-900">إنشاء حساب طالب — تدخل فورًا بعد إنشاء الحساب.</p>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم الكامل" required className="input" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" type="email" required dir="ltr" className="input text-right" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="رقم التليفون" required dir="ltr" className="input text-right" />
        <input value={pass} onChange={(e) => setPass(e.target.value)} placeholder="كلمة المرور (6 أحرف على الأقل)" type="password" required className="input" />
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
        <button disabled={busy} className="btn-primary w-full py-3 disabled:opacity-50">{busy ? "جارٍ إنشاء الحساب…" : "إنشاء حساب طالب"}</button>
      </form>
      <p className="text-center text-sm">عندك حساب؟ <Link href="/login" className="font-bold text-brand-700">سجّل الدخول</Link></p>
      <p className="rounded-2xl border-2 border-gold-400 bg-amber-50/60 p-4 text-center text-xs font-bold leading-6 text-slate-700">
        👨‍🏫 حساب المعلم لا يُنشأ من هنا — تنشئه إدارة المنصة فقط من لوحة الإدارة،
        وتصلك بيانات الدخول على بريدك، ثم تدخل من «دخول معلم» في صفحة الدخول.
      </p>
    </div>
  );
}
