"use client";
import { useState } from "react";
import { SectionHead, StatCard, reviewBadgeClass, reviewStatusLabel, useUser } from "../../components/ui";
import { ALL_UNITS, TEACHER_COURSES, ENGLISH_COURSE_ID, TERM_LABEL, formatAssignments, type TeacherAssignment } from "../../lib/data";
import { listUsers, listPayments, listEnrollments, listCodes, stats, setRole, createTeacherAccount, setTeacherAssignments, teacherAssignments, addLesson, editLesson, deleteLesson, deleteUser, listLessons, isLessonHidden, isUnitHidden, setLessonHidden, setUnitHidden, teacherReviewItems, listReviews, setReview, activateCode, type Role, type CustomLesson } from "../../lib/store";

export default function AdminPage() {
  const user = useUser();
  const [refresh, setRefresh] = useState(0);
  const [tName, setTName] = useState("");
  const [tEmail, setTEmail] = useState("");
  const [tPhone, setTPhone] = useState("");
  const [tPass, setTPass] = useState("");
  // تخصيص المعلم بالمقرر والترم عند الإنشاء (الافتراضي: الإنجليزية + الترم الأول).
  const [tCourse, setTCourse] = useState(ENGLISH_COURSE_ID);
  const [tTerm1, setTTerm1] = useState(true);
  const [tTerm2, setTTerm2] = useState(false);
  const [tMsg, setTMsg] = useState("");
  const [createdTeacher, setCreatedTeacher] = useState<{ name: string; email: string; pass: string; assignments: TeacherAssignment[] } | null>(null);
  // تعديل تخصيص معلم موجود — مسودة لكل معلم (المقرر + الترمين) ورسالة حفظ.
  const [assignDraft, setAssignDraft] = useState<Record<string, { courseId: string; term1: boolean; term2: boolean }>>({});
  const [assignMsg, setAssignMsg] = useState<Record<string, string>>({});
  const [copyMsg, setCopyMsg] = useState("");
  // الإرسال المباشر لإيميل المعلم عبر Gmail SMTP.
  const [sendingInvite, setSendingInvite] = useState(false);
  const [sendInviteMsg, setSendInviteMsg] = useState("");
  const [inviteNotConfigured, setInviteNotConfigured] = useState(false);
  const sendInviteEmail = async () => {
    if (!createdTeacher || sendingInvite) return;
    setSendingInvite(true);
    setSendInviteMsg("");
    setInviteNotConfigured(false);
    try {
      const res = await fetch("/api/send-teacher-invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: createdTeacher.email, name: createdTeacher.name, email: createdTeacher.email, password: createdTeacher.pass, assignments: createdTeacher.assignments }),
      });
      const data = await res.json().catch(() => ({} as { error?: string; message?: string }));
      if (res.ok && data.ok) {
        setSendInviteMsg(`✅ تم إرسال الإيميل بنجاح إلى ${createdTeacher.email}`);
      } else if (data.error === "email_not_configured") {
        setInviteNotConfigured(true);
        setSendInviteMsg(data.message ?? "الإرسال المباشر غير مفعّل — فعّل بريد Gmail من الإعدادات.");
      } else {
        setSendInviteMsg(data.message ?? "تعذّر إرسال الإيميل — حاول مرة أخرى.");
      }
    } catch {
      setSendInviteMsg("تعذّر الاتصال بالخادم — تحقق من الاتصال وحاول مرة أخرى.");
    } finally {
      setSendingInvite(false);
    }
  };
  // إدارة المقررات — نموذج إضافة درس + تعديل درس مضاف.
  const [newLesson, setNewLesson] = useState({ unitId: "unit-1", titleEn: "", titleAr: "", summary: "", videoUrl: "", videoMinutes: "5–10 دقائق" });
  const [lessonMsg, setLessonMsg] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState({ titleEn: "", titleAr: "", summary: "", videoUrl: "", videoMinutes: "" });
  // مراجعة المحتوى — ملاحظة لكل عنصر + فلترة.
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [reviewFilter, setReviewFilter] = useState("");
  const [reviewUnit, setReviewUnit] = useState("all");
  // تأكيد الأكواد.
  const [codeInput, setCodeInput] = useState("");
  const [codeEmail, setCodeEmail] = useState("");
  const [codeMsg, setCodeMsg] = useState("");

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
  const inviteText = (t: { name: string; email: string; pass: string; assignments?: TeacherAssignment[] }) => {
    const loginUrl = `${typeof window !== "undefined" ? window.location.origin : "https://english-baccalaureate.vercel.app"}/login`;
    const assignmentLine = t.assignments?.length ? `المقرر: ${formatAssignments(t.assignments)}` : "";
    return [
      `أهلًا ${t.name}،`,
      "",
      "تم إنشاء حسابك كمعلم على منصة «بكالوريا برو» — منصة تعليم الإنجليزي لثانية ثانوي نظام البكالوريا.",
      "",
      ...(assignmentLine ? [assignmentLine, ""] : []),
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
  const customLessons = listLessons();
  const reviews = listReviews();
  const reviewItems = teacherReviewItems();
  const statusOf = (id: string) => reviews.find((r) => r.itemId === id);

  const promote = (email: string, role: Role) => { setRole(email, role); setRefresh((r) => r + 1); };

  return (
    <div className="space-y-8" key={refresh}>
      <div>
        <span className="badge bg-brand-900 text-white">لوحة الإدارة</span>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">لوحة الإدارة</h1>
        <p className="font-bold text-muted">الاشتراكات ودورة المصادر والمناهج والإحصائيات والتقارير — وإدارة المقررات والمراجعة والأكواد بكل الصلاحيات.</p>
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
            صفحة إنشاء الحساب (/signup) للطلاب فقط. وعند الإنشاء خصّص معه المقرر والترم (الأول أم الثاني أو الترمين معًا)
            لربطه بالمقرر الدراسي الذي سيشتغل عليه — وتقدر تغيّر التخصيص لاحقًا من قائمة المستخدمين أدناه. وبعد الإنشاء تظهر بطاقة بيانات الدخول — أرسلها للمعلم على بريده
            بزر «إرسال بالإيميل» أو انسخ الرسالة وأرسلها له.
          </p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const assignments: TeacherAssignment[] = [];
              if (tTerm1) assignments.push({ courseId: tCourse, term: 1 });
              if (tTerm2) assignments.push({ courseId: tCourse, term: 2 });
              const created = { name: tName.trim(), email: tEmail.trim().toLowerCase(), pass: tPass, assignments };
              const res = await createTeacherAccount(tName, tEmail, tPhone, tPass, assignments);
              if (res.ok) {
                setCreatedTeacher(created);
                setCopyMsg("");
                setSendInviteMsg("");
                setInviteNotConfigured(false);
                setTMsg(`تم إنشاء حساب المعلم «${created.name}» (${created.email}) — ${formatAssignments(assignments)} — يقدر يدخل دلوقتي من «دخول معلم» في /login.`);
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
            <label className="text-sm font-black text-brand-900">المقرر الذي سيشتغل عليه
              <select value={tCourse} onChange={(e) => setTCourse(e.target.value)} className="input mt-1 w-full">
                {TEACHER_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
              <span className="mt-1 block text-xs font-bold text-muted">مقررات أخرى قريبًا — حاليًا الإنجليزية فقط.</span>
            </label>
            <fieldset className="rounded-2xl border-2 border-slate-200 bg-white p-3">
              <legend className="px-1 text-sm font-black text-brand-900">الترم (اختر ترمًا واحدًا أو الترمين)</legend>
              <label className="flex items-center gap-2 text-sm font-bold">
                <input type="checkbox" checked={tTerm1} onChange={(e) => setTTerm1(e.target.checked)} className="h-4 w-4 accent-brand-700" />
                {TERM_LABEL[1]} — الوحدات 1–5
              </label>
              <label className="mt-2 flex items-center gap-2 text-sm font-bold">
                <input type="checkbox" checked={tTerm2} onChange={(e) => setTTerm2(e.target.checked)} className="h-4 w-4 accent-brand-700" />
                {TERM_LABEL[2]} — الوحدات 6–10
              </label>
            </fieldset>
            <button className="btn-primary md:col-span-2">إنشاء حساب المعلم</button>
          </form>
          {tMsg && <p className="mt-3 text-sm font-black text-brand-800">{tMsg}</p>}
          {createdTeacher && (
            <div className="mt-4 rounded-2xl border-2 border-brand-600 bg-white p-4">
              <h4 className="text-base font-black text-brand-900">📩 بيانات دخول المعلم — أرسلها له</h4>
              <dl className="mt-3 space-y-2 text-sm font-bold">
                <div className="row-item"><span>المقرر</span><span>{formatAssignments(createdTeacher.assignments)}</span></div>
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
                <button
                  type="button"
                  className="btn-gold"
                  onClick={sendInviteEmail}
                  disabled={sendingInvite}
                >{sendingInvite ? "جارٍ الإرسال…" : "✉️ إرسال بالإيميل"}</button>
                {inviteNotConfigured && (
                  <a
                    className="btn-ghost"
                    href={`mailto:${createdTeacher.email}?subject=${encodeURIComponent("بيانات دخولك كمعلم على منصة بكالوريا برو")}&body=${encodeURIComponent(inviteText(createdTeacher))}`}
                  >📬 فتح بريدي لإرسالها يدويًا</a>
                )}
              </div>
              {copyMsg && <p className="mt-2 text-sm font-black text-brand-800">{copyMsg}</p>}
              {sendInviteMsg && <p className="mt-2 text-sm font-black text-brand-800">{sendInviteMsg}</p>}
              {inviteNotConfigured && (
                <p className="mt-2 text-sm font-black leading-7 text-amber-700">
                  الإرسال المباشر يحتاج إعداد Gmail: فعّل التحقق بخطوتين في حساب Google ثم أنشئ كلمة مرور تطبيقات
                  (App passwords) وضعها في متغيرات البيئة GMAIL_USER وGMAIL_APP_PASSWORD في Vercel — وحتى تُضبط
                  المتغيرات يبقى زر «فتح بريدي لإرسالها يدويًا» هو البديل.
                </p>
              )}
              <p className="mt-3 text-xs font-bold leading-6 text-muted">
                زر «إرسال بالإيميل» يرسل الإيميل مباشرةً من المنصة عبر بريد Gmail الخاص بالإدارة وفيه تفعيل الحساب
                وبيانات الدخول، بعد ضبط متغيري GMAIL_USER وGMAIL_APP_PASSWORD في Vercel. وإن فُعّل Supabase لاحقًا
                يصل المعلم أيضًا بريد تأكيد من Supabase عند أول دخول (الترحيل الحالي).
              </p>
            </div>
          )}
        </div>
        <ul className="mt-4 space-y-2 text-sm font-bold">
          {users.map((u) => {
            const isTeacher = u.role === "teacher";
            const current = isTeacher ? teacherAssignments(u) : [];
            const draft = assignDraft[u.email] ?? {
              courseId: current[0]?.courseId ?? ENGLISH_COURSE_ID,
              term1: current.some((a) => a.term === 1),
              term2: current.some((a) => a.term === 2),
            };
            const setDraft = (patch: Partial<typeof draft>) =>
              setAssignDraft((d) => ({ ...d, [u.email]: { ...draft, ...patch } }));
            return (
              <li key={u.id} className="rounded-2xl border border-slate-200 bg-white p-3">
                <div className="row-item">
                  <span>{u.name} — {u.email} — {u.role}{isTeacher ? ` — ${formatAssignments(current)}` : ""}</span>
                  <span className="flex gap-2">
                    <button onClick={() => promote(u.email, "teacher")} className="btn-warn px-3 py-1 text-sm">اجعله معلمًا</button>
                    <button onClick={() => promote(u.email, "student")} className="btn-ghost px-3 py-1 text-sm">طالب</button>
                    {isTeacher && (
                      <button
                        onClick={() => {
                          if (!window.confirm(`متأكد إنك عايز تحذف حساب المعلم «${u.name}» (${u.email})؟ مش هيقدر يدخل تاني ولا ينشئ حساب بنفس البريد، والمحتوى اللي عمله (دروس وفيديوهات) هيفضل موجود.`)) return;
                          const res = deleteUser(u.email);
                          setAssignMsg((m) => ({ ...m, [u.email]: res.ok ? `تم حذف حساب المعلم «${u.name}» — لن يستطيع الدخول مجددًا.` : (res.error ?? "تعذّر الحذف.") }));
                          if (res.ok) setRefresh((r) => r + 1);
                        }}
                        className="rounded-xl bg-red-600 px-3 py-1 text-sm font-bold text-white hover:bg-red-700"
                      >🗑️ حذف المعلم</button>
                    )}
                  </span>
                </div>
                {isTeacher && (
                  <div className="mt-3 rounded-xl bg-brand-50/70 p-3">
                    <p className="text-xs font-black text-brand-900">تخصيص المعلم بالمقرر والترم:</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <select value={draft.courseId} onChange={(e) => setDraft({ courseId: e.target.value })} className="input w-auto flex-1">
                        {TEACHER_COURSES.map((c) => (
                          <option key={c.id} value={c.id}>{c.title}</option>
                        ))}
                      </select>
                      <label className="flex items-center gap-1.5 text-sm font-bold">
                        <input type="checkbox" checked={draft.term1} onChange={(e) => setDraft({ term1: e.target.checked })} className="h-4 w-4 accent-brand-700" />
                        {TERM_LABEL[1]}
                      </label>
                      <label className="flex items-center gap-1.5 text-sm font-bold">
                        <input type="checkbox" checked={draft.term2} onChange={(e) => setDraft({ term2: e.target.checked })} className="h-4 w-4 accent-brand-700" />
                        {TERM_LABEL[2]}
                      </label>
                      <button
                        type="button"
                        className="btn-primary px-3 py-1.5 text-sm"
                        onClick={() => {
                          const next: TeacherAssignment[] = [];
                          if (draft.term1) next.push({ courseId: draft.courseId, term: 1 });
                          if (draft.term2) next.push({ courseId: draft.courseId, term: 2 });
                          const res = setTeacherAssignments(u.email, next);
                          setAssignMsg((m) => ({ ...m, [u.email]: res.ok ? `تم حفظ التخصيص: ${formatAssignments(next)}` : (res.error ?? "تعذّر الحفظ.") }));
                          if (res.ok) setRefresh((r) => r + 1);
                        }}
                      >حفظ التخصيص</button>
                    </div>
                    {assignMsg[u.email] && <p className="mt-2 text-xs font-black text-brand-800">{assignMsg[u.email]}</p>}
                  </div>
                )}
              </li>
            );
          })}
          {users.length === 0 && <li className="font-bold text-muted">لا يوجد مستخدمون بعد.</li>}
        </ul>
      </section>

      {/* ===== إدارة المقررات — إضافة/تعديل/حذف/إخفاء ===== */}
      <section className="card">
        <SectionHead eyebrow="المقررات" title="إدارة المقررات" sub="الدرس المضاف يُحذف نهائيًا بزر «حذف» — أما دروس الكتب المدمجة ووحداتها فلا تُحذف، بل تُخفى عن الطلاب فقط بزر «إخفاء» وتُستعاد بزر «إظهار» (المحتوى يبقى في الكود)." />
        <div className="rounded-2xl border-2 border-brand-600 bg-brand-50/50 p-4">
          <h3 className="text-lg font-black text-brand-900">إضافة درس جديد لأي وحدة</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newLesson.titleEn.trim()) { setLessonMsg("اكتب عنوان الدرس بالإنجليزية أولًا."); return; }
              addLesson({ unitId: newLesson.unitId, titleEn: newLesson.titleEn.trim(), titleAr: newLesson.titleAr.trim(), summary: newLesson.summary.trim(), videoUrl: newLesson.videoUrl.trim(), videoMinutes: newLesson.videoMinutes.trim() || "5–10 دقائق", createdBy: user.email });
              setLessonMsg(`تمت إضافة الدرس «${newLesson.titleEn.trim()}» إلى ${newLesson.unitId} — يظهر للطلاب بعلامة «أضافه المعلم».`);
              setNewLesson({ unitId: "unit-1", titleEn: "", titleAr: "", summary: "", videoUrl: "", videoMinutes: "5–10 دقائق" });
              setRefresh((r) => r + 1);
            }}
            className="mt-3 grid gap-3 md:grid-cols-2"
          >
            <select value={newLesson.unitId} onChange={(e) => setNewLesson({ ...newLesson, unitId: e.target.value })} className="input">
              {ALL_UNITS.map((u, i) => <option key={u.id} value={u.id}>الوحدة {i + 1}: {u.titleEn}</option>)}
            </select>
            <input value={newLesson.titleEn} onChange={(e) => setNewLesson({ ...newLesson, titleEn: e.target.value })} placeholder="عنوان الدرس بالإنجليزية" dir="ltr" className="input" required />
            <input value={newLesson.titleAr} onChange={(e) => setNewLesson({ ...newLesson, titleAr: e.target.value })} placeholder="عنوان الدرس بالعربية" className="input" />
            <input value={newLesson.videoMinutes} onChange={(e) => setNewLesson({ ...newLesson, videoMinutes: e.target.value })} placeholder="مدة الفيديو (مثال: 5–10 دقائق)" className="input" />
            <input value={newLesson.videoUrl} onChange={(e) => setNewLesson({ ...newLesson, videoUrl: e.target.value })} placeholder="رابط فيديو الشرح (اختياري)" dir="ltr" className="input" />
            <textarea value={newLesson.summary} onChange={(e) => setNewLesson({ ...newLesson, summary: e.target.value })} placeholder="ملخص الدرس" className="input md:col-span-2" rows={2} />
            <button className="btn-primary md:col-span-2">إضافة الدرس</button>
          </form>
          {lessonMsg && <p className="mt-3 text-sm font-black text-brand-800">{lessonMsg}</p>}
        </div>

        <div className="mt-5 space-y-4">
          {ALL_UNITS.map((u, ui) => (
            <div key={u.id} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-black text-brand-900">الوحدة {ui + 1}: {u.titleEn} <span className="text-sm text-slate-500">{u.titleAr}</span></h3>
                <button
                  onClick={() => { setUnitHidden(u.id, !isUnitHidden(u.id), user.email); setRefresh((r) => r + 1); }}
                  className={isUnitHidden(u.id) ? "btn-success px-3 py-1 text-sm" : "btn-warn px-3 py-1 text-sm"}
                >
                  {isUnitHidden(u.id) ? "👁️ إظهار الوحدة" : "🙈 إخفاء الوحدة"}
                </button>
              </div>
              {isUnitHidden(u.id) && <p className="mt-1 text-sm font-black text-amber-700">هذه الوحدة مخفية عن الطلاب حاليًا — تظهر للإدارة والمعلم فقط.</p>}
              <ul className="mt-3 space-y-2">
                {u.lessons.map((l) => (
                  <li key={l.id} className="row-item text-sm font-bold">
                    <span>{l.titleEn} <span className="text-slate-500">— {l.titleAr}</span> {isLessonHidden(l.id) && <span className="badge bg-amber-100 text-amber-800">مخفي</span>}</span>
                    <button
                      onClick={() => { setLessonHidden(l.id, !isLessonHidden(l.id), user.email); setRefresh((r) => r + 1); }}
                      className={isLessonHidden(l.id) ? "btn-success px-3 py-1 text-sm" : "btn-warn px-3 py-1 text-sm"}
                    >
                      {isLessonHidden(l.id) ? "👁️ إظهار" : "🙈 إخفاء"}
                    </button>
                  </li>
                ))}
                {customLessons.filter((l) => l.unitId === u.id).map((l: CustomLesson) => (
                  <li key={l.id} className="row-item border-2 border-gold-400 bg-amber-50/50 text-sm font-bold">
                    <span>⭐ {l.titleEn} <span className="text-slate-500">— {l.titleAr} (أضافه المعلم)</span> {isLessonHidden(l.id) && <span className="badge bg-amber-100 text-amber-800">مخفي</span>}</span>
                    <span className="flex flex-wrap gap-2">
                      <button
                        onClick={() => { setEditingId(l.id); setEditDraft({ titleEn: l.titleEn, titleAr: l.titleAr, summary: l.summary, videoUrl: l.videoUrl, videoMinutes: l.videoMinutes }); }}
                        className="btn-ghost px-3 py-1 text-sm"
                      >✏️ تعديل</button>
                      <button
                        onClick={() => { setLessonHidden(l.id, !isLessonHidden(l.id), user.email); setRefresh((r) => r + 1); }}
                        className={isLessonHidden(l.id) ? "btn-success px-3 py-1 text-sm" : "btn-warn px-3 py-1 text-sm"}
                      >
                        {isLessonHidden(l.id) ? "👁️ إظهار" : "🙈 إخفاء"}
                      </button>
                      <button
                        onClick={() => { if (window.confirm(`حذف الدرس «${l.titleEn}» نهائيًا؟ لا يمكن التراجع.`)) { deleteLesson(l.id); setRefresh((r) => r + 1); } }}
                        className="rounded-lg bg-red-100 px-3 py-1 text-sm font-black text-red-700 hover:bg-red-200"
                      >🗑️ حذف</button>
                    </span>
                  </li>
                ))}
              </ul>
              {editingId && customLessons.some((l) => l.id === editingId && l.unitId === u.id) && (
                <div className="mt-3 rounded-2xl border-2 border-brand-600 bg-white p-4">
                  <h4 className="font-black text-brand-900">تعديل الدرس المضاف</h4>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <input value={editDraft.titleEn} onChange={(e) => setEditDraft({ ...editDraft, titleEn: e.target.value })} placeholder="عنوان الدرس بالإنجليزية" dir="ltr" className="input" />
                    <input value={editDraft.titleAr} onChange={(e) => setEditDraft({ ...editDraft, titleAr: e.target.value })} placeholder="عنوان الدرس بالعربية" className="input" />
                    <input value={editDraft.videoMinutes} onChange={(e) => setEditDraft({ ...editDraft, videoMinutes: e.target.value })} placeholder="مدة الفيديو" className="input" />
                    <input value={editDraft.videoUrl} onChange={(e) => setEditDraft({ ...editDraft, videoUrl: e.target.value })} placeholder="رابط فيديو الشرح" dir="ltr" className="input" />
                    <textarea value={editDraft.summary} onChange={(e) => setEditDraft({ ...editDraft, summary: e.target.value })} placeholder="ملخص الدرس" className="input md:col-span-2" rows={2} />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      className="btn-primary"
                      onClick={() => { if (editingId) { editLesson(editingId, { titleEn: editDraft.titleEn.trim(), titleAr: editDraft.titleAr.trim(), summary: editDraft.summary.trim(), videoUrl: editDraft.videoUrl.trim(), videoMinutes: editDraft.videoMinutes.trim() }); setEditingId(null); setLessonMsg("تم حفظ تعديل الدرس."); setRefresh((r) => r + 1); } }}
                    >💾 حفظ التعديل</button>
                    <button className="btn-ghost" onClick={() => setEditingId(null)}>إلغاء</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ===== مراجعة المحتوى — نفس أدوات المعلم من الإدارة ===== */}
      <section className="rounded-3xl border-2 border-gold-400 bg-amber-50/60 p-6 shadow-lift md:p-8">
        <span className="badge-gold">🔍 مراجعة المحتوى</span>
        <h2 className="mt-2 text-2xl font-black text-brand-900 md:text-3xl">مراجعة كل محتوى المقرر</h2>
        <p className="mt-1 font-bold text-muted">نفس أدوات المعلم — لكل عنصر ثلاثة أزرار: اعتماد، أو طلب تعديلات، أو «✓ تمت المراجعة»، وملاحظة للمساعد (اختياري). تُسجَّل المراجعة باسم مدير النظام.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <select value={reviewUnit} onChange={(e) => setReviewUnit(e.target.value)} className="input w-auto">
            <option value="all">كل الوحدات والقصة والمعاصر</option>
            {ALL_UNITS.map((u, i) => <option key={u.id} value={u.id}>الوحدة {i + 1}: {u.titleEn}</option>)}
          </select>
          <input value={reviewFilter} onChange={(e) => setReviewFilter(e.target.value)} placeholder="ابحث في العناصر (مثال: بنك أسئلة، JRE، القصة)…" className="input flex-1" />
        </div>
        <div className="mt-5 space-y-3">
          {reviewItems
            .filter((item) => {
              if (reviewUnit !== "all") {
                const lessonId = item.id.startsWith("lesson-") ? item.id.split("-").slice(0, 2).join("-") : null;
                const unitOf = lessonId ? ALL_UNITS.find((u) => u.lessons.some((l) => l.id === lessonId))?.id : null;
                const unitTest = item.id.startsWith("unit-") ? item.id.replace("-test", "") : null;
                const weeklyUnit = item.id.startsWith("weekly-unit-") ? item.id.replace("weekly-", "").split("-").slice(0, 2).join("-") : null;
                if (unitOf !== reviewUnit && unitTest !== reviewUnit && weeklyUnit !== reviewUnit) return false;
              }
              if (reviewFilter.trim() && !item.title.includes(reviewFilter.trim())) return false;
              return true;
            })
            .slice(0, 60)
            .map((item) => {
              const st = statusOf(item.id);
              return (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-lg font-black text-brand-900">{item.title}</p>
                    <span className={`badge ${reviewBadgeClass(st?.status)}`}>{reviewStatusLabel(st?.status ?? "pending")}</span>
                  </div>
                  {st?.note && <p className="mt-1 text-sm font-bold text-muted">ملاحظة: {st.note} — بواسطة {st.by}</p>}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <input
                      value={notes[item.id] ?? ""}
                      onChange={(e) => setNotes((n) => ({ ...n, [item.id]: e.target.value }))}
                      placeholder="ملاحظة للمساعد (اختياري)"
                      className="input flex-1"
                    />
                    <button onClick={() => { setReview(item.id, item.title, "approved", notes[item.id] ?? "", user.email); setRefresh((r) => r + 1); }} className="btn-success">✓ اعتماد</button>
                    <button onClick={() => { setReview(item.id, item.title, "changes", notes[item.id] ?? "", user.email); setRefresh((r) => r + 1); }} className="btn-warn">✏️ طلب تعديلات</button>
                    <button onClick={() => { setReview(item.id, item.title, "reviewed", notes[item.id] ?? "", user.email); setRefresh((r) => r + 1); }} className="btn bg-violet-600 text-white hover:bg-violet-700">✓ تمت المراجعة</button>
                  </div>
                </div>
              );
            })}
          <p className="text-sm font-bold text-muted">يعرض أول 60 عنصرًا مطابقًا — ضيّق البحث أو اختر وحدة لعرض باقي العناصر. إجمالي عناصر المراجعة: {reviewItems.length}.</p>
        </div>
      </section>

      {/* ===== تأكيد الأكواد ===== */}
      <section className="card">
        <SectionHead eyebrow="الأكواد" title="تأكيد أكواد الدخول" sub="أكّد كودًا لطالب ببريده (يربطه بجهازه الحالي)، وتابع حالة كل الأكواد والاشتراكات المرتبطة بها." />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = activateCode(codeInput, codeEmail.trim().toLowerCase());
            setCodeMsg(res.ok ? `تم تأكيد الكود «${codeInput.trim().toUpperCase()}» للطالب ${codeEmail.trim().toLowerCase()} — رُبط بجهازه الحالي.` : (res.error ?? "تعذّر تأكيد الكود."));
            if (res.ok) { setCodeInput(""); setRefresh((r) => r + 1); }
          }}
          className="flex flex-wrap gap-3"
        >
          <input value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="الكود (مثال: BK-XXXXXX)" dir="ltr" className="input flex-1" required />
          <input value={codeEmail} onChange={(e) => setCodeEmail(e.target.value)} placeholder="بريد الطالب صاحب الكود" type="email" dir="ltr" className="input flex-1" required />
          <button className="btn-primary">✅ تأكيد الكود</button>
        </form>
        {codeMsg && <p className="mt-3 text-sm font-black text-brand-800">{codeMsg}</p>}
        <h3 className="mt-5 text-lg font-black text-brand-900">كل الأكواد ({codes.length})</h3>
        <ul className="mt-2 space-y-2 text-sm font-bold">
          {codes.map((c) => (
            <li key={c.code} className="row-item">
              <span dir="ltr" className="font-black text-brand-800">{c.code}</span>
              <span>{c.ownerEmail} — {c.scope} — {c.deviceId ? `مفعّلة ومربوطة بجهاز (${c.deviceType})` : "صادرة — لم تُفعَّل بعد"}</span>
            </li>
          ))}
          {codes.length === 0 && <li className="font-bold text-muted">لا توجد أكواد بعد.</li>}
        </ul>
        <h3 className="mt-5 text-lg font-black text-brand-900">الاشتراكات المرتبطة ({enrolls.length})</h3>
        <ul className="mt-2 space-y-2 text-sm font-bold">
          {enrolls.map((e) => (
            <li key={e.id} className="row-item">
              <span>{e.userEmail} — {e.scope}{e.unitId ? ` — ${e.unitId}` : ""}{e.lessonId ? ` — ${e.lessonId}` : ""} — {e.price} جنيه</span>
              <span dir="ltr" className="font-black text-brand-800">{e.code}</span>
            </li>
          ))}
          {enrolls.length === 0 && <li className="font-bold text-muted">لا توجد اشتراكات بعد.</li>}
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
