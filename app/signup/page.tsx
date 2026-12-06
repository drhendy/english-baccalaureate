"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUp } from "../../lib/store";
import { supabaseConfigured } from "../../lib/supabase";

type RoleChoice = "student" | "teacher";

const ROLE_INFO: Record<RoleChoice, { title: string; tagline: string; perms: string[]; cta: string }> = {
  student: {
    title: "طالب",
    tagline: "أتعلّم وأتدرّب وأختبر",
    perms: [
      "يتعلم ويتدرب ويختبر ويتابع مستواه",
      "يدفع ويحصل على كود دخول يفتح ما دفع لأجله فقط",
    ],
    cta: "إنشاء حساب طالب",
  },
  teacher: {
    title: "معلم",
    tagline: "أرفع الشرح وأراجع المحتوى",
    perms: [
      "يرفع فيديوهات شرح ويضيف دروسًا جديدة",
      "يراجع المحتوى ويدير بنك الأسئلة والاختبارات ويتابع أداء الطلاب",
    ],
    cta: "إنشاء حساب معلم",
  },
};

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<RoleChoice>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [teacherDone, setTeacherDone] = useState<{ email: string; demoUrl?: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await signUp(name, email, phone, pass, role);
    setBusy(false);
    if (!res.ok) { setError(res.error ?? "تعذّر إنشاء الحساب."); return; }
    if (role === "teacher" && res.needsActivation) {
      setTeacherDone({ email: email.trim().toLowerCase(), demoUrl: res.demoActivationUrl });
      return;
    }
    router.push("/pricing?welcome=1");
    router.refresh();
  };

  // ---- بعد تسجيل معلم: صفحة «تحقق من بريدك» ----
  if (teacherDone) {
    return (
      <div className="mx-auto max-w-md space-y-6 text-center">
        <p className="text-6xl">📬</p>
        <h1 className="text-3xl font-black text-brand-900">تحقق من بريدك</h1>
        <p className="leading-8 text-slate-700">
          أنشأنا حساب المعلم «{teacherDone.email}» بحالة «بانتظار التفعيل» — ولن تستطيع الدخول قبل التفعيل.
        </p>
        {supabaseConfigured() ? (
          <div className="card space-y-3 text-right">
            <p className="font-bold leading-8 text-slate-700">
              أرسلنا رابط تفعيل إلى بريدك — افتحه ليتم تفعيل حسابك، ثم سجّل الدخول من صفحة الدخول.
            </p>
            <p className="text-sm font-bold leading-7 text-muted">
              إن لم يصلك بريد (لأن تأكيد البريد غير مفعّل في مشروع Supabase)، افتح صفحة التفعيل من نفس المتصفح وسيُفعَّل حسابك تلقائيًا.
            </p>
            <Link href="/activate" className="btn-primary inline-block">فتح صفحة التفعيل</Link>
          </div>
        ) : (
          <div className="card space-y-3 text-right">
            <p className="font-bold leading-8 text-slate-700">
              المنصة الآن في الوضع التجريبي بلا Supabase، فلا يُرسل بريد حقيقي — فعّل حسابك من الرابط التجريبي:
            </p>
            {teacherDone.demoUrl && (
              <Link href={teacherDone.demoUrl} className="btn-gold inline-block">وضع تجريبي: رابط التفعيل — اضغط هنا لتفعيل الحساب</Link>
            )}
            <p className="text-sm font-bold leading-7 text-muted">
              التفعيل الحقيقي بالبريد يحتاج Supabase مع تفعيل «Confirm email» في المشروع — الخطوات في README.
            </p>
          </div>
        )}
        <p className="text-sm"><Link href="/login" className="font-bold text-brand-700">الذهاب لصفحة الدخول</Link></p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-3xl font-black text-brand-900">إنشاء حساب جديد</h1>
      <p className="text-sm leading-7 text-slate-600">اختار دورك أولًا — لكل دور صلاحيات مختلفة.</p>

      {/* ===== اختيار الدور ===== */}
      <div className="grid grid-cols-2 gap-3" role="group" aria-label="اختيار الدور">
        {(["student", "teacher"] as RoleChoice[]).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            aria-pressed={role === r}
            className={`rounded-3xl border-2 p-4 text-right shadow-card transition ${role === r ? "border-brand-600 bg-brand-50" : "border-slate-200 bg-white hover:border-brand-300"}`}
          >
            <span className={`badge ${r === "teacher" ? "badge-gold" : "badge-brand"}`}>{r === "teacher" ? "👨‍🏫 معلم" : "🎓 طالب"}</span>
            <span className="mt-2 block text-lg font-black text-brand-900">{ROLE_INFO[r].title}</span>
            <span className="block text-xs font-bold text-muted">{ROLE_INFO[r].tagline}</span>
            <ul className="mt-2 list-disc space-y-1 pr-4 text-xs font-bold leading-6 text-slate-600">
              {ROLE_INFO[r].perms.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-3 card">
        <p className="font-black text-brand-900">
          {ROLE_INFO[role].cta} — {role === "teacher" ? "سيُرسل رابط تفعيل إلى بريدك قبل الدخول." : "تدخل فورًا بعد إنشاء الحساب."}
        </p>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم الكامل" required className="input" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" type="email" required dir="ltr" className="input text-right" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="رقم التليفون" required dir="ltr" className="input text-right" />
        <input value={pass} onChange={(e) => setPass(e.target.value)} placeholder="كلمة المرور (6 أحرف على الأقل)" type="password" required className="input" />
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
        <button disabled={busy} className="btn-primary w-full py-3 disabled:opacity-50">{busy ? "جارٍ إنشاء الحساب…" : ROLE_INFO[role].cta}</button>
      </form>
      <p className="text-center text-sm">عندك حساب؟ <Link href="/login" className="font-bold text-brand-700">سجّل الدخول</Link></p>
      {role === "teacher" && (
        <p className="text-center text-xs font-bold leading-6 text-muted">
          حساب المعلم يُفعَّل من بريده قبل أول دخول. والإدارة تنشئ حساب معلم مفعّلًا مباشرة من /admin لأنها تحققت من بريده بنفسها.
        </p>
      )}
    </div>
  );
}
