"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "../../lib/store";

export default function LoginPage() {
  const router = useRouter();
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
    // إعادة توجيه حسب الدور: المعلم إلى لوحته، والإدارة إلى لوحتها، والطالب إلى لوحته.
    const dest = res.role === "teacher" ? "/teacher" : res.role === "admin" ? "/admin" : "/dashboard";
    router.push(dest);
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-3xl font-black text-brand-900">تسجيل الدخول</h1>
      <p className="text-sm leading-7 text-slate-600">ادخل ببريدك وكلمة مرورك. المعلم ينشئ حسابه بنفسه من صفحة إنشاء الحساب (يختار دور «معلم») ثم يفعّله من بريده قبل أول دخول — وحساب الإدارة (drhendy1@gmail.com) له كل الصلاحيات.</p>
      <form onSubmit={submit} className="space-y-3 card">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" type="email" required dir="ltr" className="input text-right" />
        <input value={pass} onChange={(e) => setPass(e.target.value)} placeholder="كلمة المرور" type="password" required className="input" />
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
        <button disabled={busy} className="btn-primary w-full py-3 disabled:opacity-50">{busy ? "جارٍ الدخول…" : "دخول"}</button>
      </form>
      <p className="text-center text-sm">ما عندك حساب؟ <Link href="/signup" className="font-bold text-brand-700">أنشئ حسابًا</Link></p>
    </div>
  );
}
