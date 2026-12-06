"use client";
import { useState } from "react";
import { SectionHead, StatCard, useUser } from "../../components/ui";
import { listUsers, listPayments, listEnrollments, listCodes, stats, setRole, createTeacherAccount, type Role } from "../../lib/store";

export default function AdminPage() {
  const user = useUser();
  const [refresh, setRefresh] = useState(0);
  const [tName, setTName] = useState("");
  const [tEmail, setTEmail] = useState("");
  const [tPhone, setTPhone] = useState("");
  const [tPass, setTPass] = useState("");
  const [tMsg, setTMsg] = useState("");
  if (!user) return <p className="font-bold">سجّل الدخول بحساب الإدارة أولًا.</p>;
  if (user.role !== "admin") {
    return (
      <div className="card space-y-4">
        <h1 className="text-3xl font-black text-brand-900">لوحة الإدارة</h1>
        <p className="leading-8 text-slate-700">هذه الصفحة للمشرف فقط (بريد الإدارة: drhendy1@gmail.com). حسابك الحالي دوره «{user.role === "student" ? "طالب" : "معلم"}».</p>
      </div>
    );
  }
  const s = stats();
  const users = listUsers();
  const payments = listPayments();
  const enrolls = listEnrollments();
  const codes = listCodes();

  const promote = (email: string, role: Role) => { setRole(email, role); setRefresh((r) => r + 1); };

  return (
    <div className="space-y-8" key={refresh}>
      <div>
        <span className="badge bg-brand-900 text-white">لوحة الإدارة</span>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">لوحة الإدارة</h1>
        <p className="font-bold text-muted">الاشتراكات ودورة المصادر والمناهج والإحصائيات والتقارير — وإدارة المحتوى والنتائج.</p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="الطلاب" value={`${s.students}`} />
        <StatCard label="المعلمون" value={`${s.teachers}`} />
        <StatCard label="الاشتراكات" value={`${s.enrollments}`} />
        <StatCard label="الإيراد (تجريبي)" value={`${s.revenue} جنيه`} />
        <StatCard label="المدفوعات" value={`${s.payments}`} />
        <StatCard label="الأكواد الصادرة" value={`${s.codes}`} />
        <StatCard label="نتائج الاختبارات" value={`${s.results}`} />
        <StatCard label="هدف المليون" value="500 طالب" sub="بالترم الكامل (2000 جنيه) سنويًا" />
      </section>

      <section className="card">
        <SectionHead eyebrow="الأدوار" title="المستخدمون والأدوار" sub="الإدارة ترفع حسابًا إلى «معلم» — حساب المعلم الواحد يُنشأ هنا بعد إنشاء حسابه." />
        <div className="rounded-2xl border-2 border-gold-400 bg-amber-50/60 p-4">
          <h3 className="text-lg font-black text-brand-900">إنشاء حساب معلم</h3>
          <p className="mt-1 text-sm font-bold text-muted">
            حساب المعلم الواحد للدكتور نفسه — يُنشأ من هنا مفعّلًا مباشرة لأن الإدارة تحققت من بريده بنفسها،
            ويقدر يدخل فورًا من /login بلا انتظار بريد تأكيد.
            والمعلم يقدر أيضًا ينشئ حسابه بنفسه من صفحة إنشاء الحساب (/signup) باختيار دور «معلم»،
            ثم يفعّله من رابط التفعيل المرسل إلى بريده قبل أول دخول.
          </p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await createTeacherAccount(tName, tEmail, tPhone, tPass);
              if (res.ok) {
                setTMsg(`تم إنشاء حساب المعلم «${tName.trim()}» (${tEmail.trim().toLowerCase()}) — يقدر يدخل دلوقتي من /login.`);
                setTName(""); setTEmail(""); setTPhone(""); setTPass("");
                setRefresh((r) => r + 1);
              } else {
                setTMsg(res.error ?? "تعذّر إنشاء الحساب.");
              }
            }}
            className="mt-3 grid gap-3 md:grid-cols-2"
          >
            <input value={tName} onChange={(e) => setTName(e.target.value)} placeholder="اسم المعلم" className="input" required />
            <input value={tEmail} onChange={(e) => setTEmail(e.target.value)} placeholder="البريد الإلكتروني" type="email" dir="ltr" className="input" required />
            <input value={tPhone} onChange={(e) => setTPhone(e.target.value)} placeholder="التليفون" dir="ltr" className="input" />
            <input value={tPass} onChange={(e) => setTPass(e.target.value)} placeholder="كلمة المرور (6 أحرف على الأقل)" type="password" dir="ltr" className="input" required />
            <button className="btn-primary md:col-span-2">إنشاء حساب المعلم</button>
          </form>
          {tMsg && <p className="mt-3 text-sm font-black text-brand-800">{tMsg}</p>}
        </div>
        <ul className="mt-4 space-y-2 text-sm font-bold">
          {users.map((u) => (
            <li key={u.id} className="row-item">
              <span>{u.name} — {u.email} — {u.role}</span>
              <span className="flex gap-2">
                <button onClick={() => promote(u.email, "teacher")} className="btn-warn px-3 py-1 text-sm">اجعله معلمًا</button>
                <button onClick={() => promote(u.email, "student")} className="btn-ghost px-3 py-1 text-sm">طالب</button>
              </span>
            </li>
          ))}
          {users.length === 0 && <li className="font-bold text-muted">لا يوجد مستخدمون بعد.</li>}
        </ul>
      </section>

      <section className="card">
        <SectionHead eyebrow="الاشتراكات" title="الاشتراكات والمدفوعات" sub="المدفوعات هنا في الوضع التجريبي — التحصيل الحقيقي بعد تفعيل بوابة الدفع بمفاتيح الدكتور." />
        <ul className="space-y-2 text-sm font-bold">
          {payments.map((p) => (
            <li key={p.id} className="row-item">
              <span>{p.userEmail} — {p.scope} — {p.amount} جنيه — {p.method} — {p.status}</span>
              <span dir="ltr" className="font-black text-brand-800">{p.code}</span>
            </li>
          ))}
          {payments.length === 0 && <li className="font-bold text-muted">لا توجد مدفوعات بعد.</li>}
        </ul>
        <h3 className="mt-5 text-lg font-black text-brand-900">الأكواد</h3>
        <ul className="mt-2 space-y-2 text-sm font-bold">
          {codes.map((c) => (
            <li key={c.code} className="row-item">
              <span dir="ltr" className="font-black text-brand-800">{c.code}</span>
              <span>{c.ownerEmail} — {c.scope} — {c.deviceId ? `مربوط بجهاز (${c.deviceType})` : "لم يُربط بعد"}</span>
            </li>
          ))}
          {codes.length === 0 && <li className="font-bold text-muted">لا توجد أكواد بعد.</li>}
        </ul>
      </section>

      <section className="card-navy">
        <h2 className="text-xl font-black">التقارير</h2>
        <p className="mt-2 text-base leading-8 text-brand-100">
          الاشتراكات: {enrolls.length} • الإيراد التجريبي: {s.revenue} جنيه •
          للوصول لمليون جنيه سنويًا يلزم 500 طالب بالترم الكامل (2000 جنيه) أو 2000 طالب بالوحدة (500 جنيه) أو 6667 طالب بالحصة (150 جنيه).
        </p>
        <p className="mt-2 text-sm font-bold text-brand-100">دورة المصادر والمناهج: المحتوى يلتزم حرفيًا بكتاب الوزارة والمعاصر — بانتظار رفع الكتابين من الدكتور.</p>
      </section>
    </div>
  );
}
