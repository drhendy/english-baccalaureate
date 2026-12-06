"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { activateWithToken, activateViaSupabase } from "../../lib/store";
import { supabaseConfigured } from "../../lib/supabase";

type State = { status: "loading" | "ok" | "error"; email?: string; message?: string };

// صفحة تفعيل حساب المعلم — تعالج الحالتين:
// 1) بلا Supabase: رمز محلي (?token=...) من الرابط التجريبي.
// 2) مع Supabase: كود PKCE من رابط البريد (?code=...) يُبدَّل بجلسة،
//    أو جلسة موجودة (التدفق الضمني من رابط البريد، أو جلسة التسجيل
//    عند إيقاف «Confirm email»).
// لا تفتح جلسة محلية هنا — تعرض النجاح وزر دخول فقط.
function ActivateInner() {
  const params = useSearchParams();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const token = params.get("token");
      if (token) {
        const res = activateWithToken(token);
        if (!cancelled) setState(res.ok ? { status: "ok", email: res.email } : { status: "error", message: res.error });
        return;
      }
      if (supabaseConfigured()) {
        const res = await activateViaSupabase();
        if (!cancelled) setState(res.ok ? { status: "ok", email: res.email } : { status: "error", message: res.error });
        return;
      }
      if (!cancelled) {
        setState({
          status: "error",
          message: "لا يوجد رمز تفعيل في الرابط — افتح رابط التفعيل من بريدك، أو اطلب من إدارة المنصة إعادة إنشاء حساب المعلم من لوحة الإدارة.",
        });
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state.status === "loading") {
    return (
      <div className="mx-auto max-w-md space-y-6 text-center">
        <p className="text-6xl">⏳</p>
        <h1 className="text-3xl font-black text-brand-900">جارٍ تفعيل حسابك…</h1>
        <p className="font-bold text-muted">لحظات ويتم التأكيد.</p>
      </div>
    );
  }

  if (state.status === "ok") {
    return (
      <div className="mx-auto max-w-md space-y-6 text-center">
        <p className="text-6xl">✅</p>
        <h1 className="text-3xl font-black text-brand-900">تم تفعيل حسابك بنجاح</h1>
        <p className="leading-8 text-slate-700">
          بريد «{state.email}» مؤكد الآن — حساب المعلم مفعّل، وتقدر تدخل من صفحة الدخول وتفتح لوحة المعلم.
        </p>
        <Link href="/login" className="btn-primary inline-block px-6 py-3">سجّل الدخول</Link>
        <p className="text-sm"><Link href="/" className="font-bold text-brand-700">الرجوع للصفحة الرئيسية</Link></p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md space-y-6 text-center">
      <p className="text-6xl">⚠️</p>
      <h1 className="text-3xl font-black text-brand-900">تعذّر التفعيل</h1>
      <p className="leading-8 text-slate-700">{state.message}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/login" className="btn-primary px-5 py-3">صفحة الدخول</Link>
        <Link href="/" className="btn-outline px-5 py-3">الصفحة الرئيسية</Link>
      </div>
    </div>
  );
}

export default function ActivatePage() {
  return (
    <Suspense fallback={<p className="text-center font-bold">جارٍ تفعيل حسابك…</p>}>
      <ActivateInner />
    </Suspense>
  );
}
