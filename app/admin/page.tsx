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
  const [createdTeacher, setCreatedTeacher] = useState<{ name: string; email: string; pass: string } | null>(null);
  const [copyMsg, setCopyMsg] = useState("");

  // توليد كلمة مرور عشوائية قوية (12 حرفًا) لحساب المعلم الجديد.
  const genTeacherPass = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*";
    let out = "";
    for (let i = 0; i < 12; i++) {
      const r = typeof window !== "undefined" && window.crypto?.getRandomValues
        ? window.crypto.getRandomValues(new Uint32Array(1))[0]
        : Math.floor(Math.random() * 4294967296);
      out += chars[r % chars.length];
    }
    setTPass(out);
  };

  // نص رسالة الدعوة الجاهزة ببيانات دخول المعلم — للنسخ أو للإرسال بالإيميل.
  const inviteText = (t: { name: string; email: string; pass: string }) => {
    const loginUrl = `${typeof window !== "undefined" ? window.location.origin : "https://english-baccalaureate.vercel.app"}/login`;
    return [
      `أهلًا ${t.name}،`,
      "",
      "تم إنشاء حسابك كمعلم على منصة «بكالوريا برو» — منصة تعليم الإنجليزي لثانية ثانوي نظام البكالوريا.",
      "",
      "بيانات دخولك:",
      `• رابط الدخول: ${loginUrl}`,
      `• البريد الإلكتروني: ${t.email}`,
      `• كلمة المرور: ${t.pass}`,
      "",
      "ادخل من «دخول معلم» في صفحة الدخول، ومن لوحة المعلم تقدر ترفع فيديوهات الشرح وتضيف دروسًا جديدة وتراجع المحتوى وتتابع أداء الطلاب.",
      "",
      "مع تحيات إدارة المنصة.",
    ].join("\n");
  };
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
            حساب المعلم الواحد للدكتور نفسه — يُنشأ من هنا فقط ومفعّلًا مباشرة لأن الإدارة تحققت من بريده بنفسها،
            ويقدر يدخل فورًا من «دخول معلم» في /login بلا انتظار بريد تأكيد. المعلم لا يستطيع إنشاء حسابه بنفسه إطلاقًا؛
            صفحة إنشاء الحساب (/signup) للطلاب فقط. وبعد الإنشاء تظهر بطاقة بيانات الدخول — أرسلها للمعلم على بريده
            بزر «إرسال بالإيميل» أو انسخ الرسالة وأرسلها له.
          </p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const created = { name: tName.trim(), email: tEmail.trim().toLowerCase(), pass: tPass };
              const res = await createTeacherAccount(tName, tEmail, tPhone, tPass);
              if (res.ok) {
                setCreatedTeacher(created);
                setCopyMsg("");
                setTMsg(`تم إنشاء حساب المعلم «${created.name}» (${created.email}) — يقدر يدخل دلوقتي من «دخول معلم» في /login.`);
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
            <div className="flex gap-2">
              <input value={tPass} onChange={(e) => setTPass(e.target.value)} placeholder="كلمة المرور (6 أحرف على الأقل)" type="text" dir="ltr" className="input flex-1" required />
              <button type="button" className="btn-ghost shrink-0" onClick={genTeacherPass}>🔑 توليد كلمة مرور</button>
            </div>
            <button className="btn-primary md:col-span-2">إنشاء حساب المعلم</button>
          </form>
          {tMsg && <p className="mt-3 text-sm font-black text-brand-800">{tMsg}</p>}
          {createdTeacher && (
            <div className="mt-4 rounded-2xl border-2 border-brand-600 bg-white p-4">
              <h4 className="text-base font-black text-brand-900">📩 بيانات دخول المعلم — أرسلها له</h4>
              <dl className="mt-3 space-y-2 text-sm font-bold">
                <div className="row-item"><span>رابط الدخول</span><span dir="ltr" className="text-brand-700">{`${typeof window !== "undefined" ? window.location.origin : "https://english-baccalaureate.vercel.app"}/login`}</span></div>
                <div className="row-item"><span>البريد الإلكتروني</span><span dir="ltr">{createdTeacher.email}</span></div>
                <div className="row-item"><span>كلمة المرور</span><span dir="ltr" className="font-black text-brand-800">{createdTeacher.pass}</span></div>
              </dl>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(inviteText(createdTeacher));
                      setCopyMsg("تم نسخ الرسالة — الصقها وأرسلها للمعلم.");
                    } catch {
                      setCopyMsg("تعذّر النسخ التلقائي — انسخ البيانات من البطاقة يدويًا.");
                    }
                  }}
                >📋 نسخ الرسالة</button>
                <a
                  className="btn-gold"
                  href={`mailto:${createdTeacher.email}?subject=${encodeURIComponent("بيانات دخولك كمعلم على منصة بكالوريا برو")}&body=${encodeURIComponent(inviteText(createdTeacher))}`}
                >✉️ إرسال بالإيميل</a>
              </div>
              {copyMsg && <p className="mt-2 text-sm font-black text-brand-800">{copyMsg}</p>}
              <p className="mt-3 text-xs font-bold leading-6 text-muted">
                المنصة نفسها بلا خدمة بريد فلا ترسل إيميلًا تلقائيًا ببيانات الدخول — الإرسال يتم من بريد الإدارة
                بالزر «إرسال بالإيميل» أو بنسخ الرسالة. وإن فُعّل Supabase لاحقًا يصل المعلم أيضًا بريد تأكيد
                من Supabase عند أول دخول (الترحيل الحالي).
              </p>
            </div>
          )}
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
