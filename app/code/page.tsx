"use client";
import { useState } from "react";
import Link from "next/link";
import { useUser } from "../../components/ui";
import { activateCode, listCodes, getDevice } from "../../lib/store";

export default function CodePage() {
  const user = useUser();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const myCodes = user ? listCodes().filter((c) => c.ownerEmail === user.email) : [];

  const activate = () => {
    if (!user) { setMsg("سجّل الدخول أولًا."); return; }
    const res = activateCode(code, user.email);
    setOk(res.ok);
    setMsg(res.ok ? "تم تفعيل الكود وربطه بجهازك الحالي — افتح المحتوى الذي دفعت لأجله." : (res.error ?? "تعذّر التفعيل."));
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-3xl font-black text-brand-900">تفعيل كود الدخول</h1>
      <p className="leading-8 text-slate-600">
        بعد الدفع تحصل على كود (مثال: BK-XXXXXX). أدخله هنا لتفعيله. عند أول استخدام يُربط الكود بجهازك الحالي ({getDevice().type}) فقط، ولا يعمل من جهاز آخر.
      </p>
      {!user && <p className="rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-800">سجّل الدخول أولًا: <Link href="/login" className="underline">دخول</Link> أو <Link href="/signup" className="underline">إنشاء حساب</Link></p>}
      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="BK-XXXXXX" dir="ltr" className="flex-1 input text-center text-xl tracking-widest" />
        <button onClick={activate} disabled={!user} className="btn-primary disabled:opacity-50">تفعيل</button>
      </div>
      {msg && <p className={`rounded-lg p-3 text-sm font-bold ${ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg}</p>}
      {user && myCodes.length > 0 && (
        <div className="card">
          <h2 className="font-black">أكوادي</h2>
          <ul className="mt-2 space-y-2 text-sm">
            {myCodes.map((c) => (
              <li key={c.code} className="flex justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span dir="ltr" className="font-black">{c.code}</span>
                <span>{c.scope} — {c.deviceId ? `مربوط بجهاز (${c.deviceType})` : "لم يُربط بجهاز بعد"}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link href="/course/unit-1" className="inline-block btn-primary">فتح الوحدة الأولى</Link>
    </div>
  );
}
