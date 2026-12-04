"use client";
import { useState } from "react";
import { SectionHead, StatCard, useUser } from "../../components/ui";
import { UNIT_1 } from "../../lib/data";
import { listUsers, setReview, listReviews, type Review } from "../../lib/store";

function listResults() {
  return (typeof window === "undefined" ? [] : JSON.parse(localStorage.getItem("bacaloria-eng-v1") ?? "{}").results ?? []) as { userEmail: string; quizId: string; percent: number }[];
}

// عناصر المحتوى التي يقدمها المساعد — يراجعها المعلم بزر المراجعة.
const ASSISTANT_ITEMS = [
  ...UNIT_1.lessons.flatMap((l) => [
    { id: `${l.id}-images`, title: `صور شروح — ${l.titleEn}` },
    { id: `${l.id}-bank`, title: `بنك أسئلة — ${l.titleEn}` },
    { id: `${l.id}-quiz`, title: `اختبار تفاعلي — ${l.titleEn}` },
  ]),
  { id: "unit-1-test", title: "اختبار الوحدة الأولى — 10 أسئلة" },
];

export default function TeacherPage() {
  const user = useUser();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const reviews = listReviews();
  const statusOf = (id: string): Review | undefined => reviews.find((r) => r.itemId === id);

  if (!user) return <p className="font-bold">سجّل الدخول بحساب المعلم أولًا.</p>;
  if (user.role !== "teacher") {
    return (
      <div className="card space-y-4">
        <h1 className="text-3xl font-black text-brand-900">لوحة المعلم</h1>
        <p className="leading-8 text-slate-700">
          هذه الصفحة للمعلم (دكتور واحد). حسابك الحالي دوره «{user.role === "student" ? "طالب" : "إدارة"}».
          حساب المعلم يُنشئه الدكتور، أو ترفعه الإدارة (بريد drhendy1@gmail.com) إلى دور «معلم» من لوحة الإدارة.
        </p>
      </div>
    );
  }

  const students = listUsers().filter((u) => u.role === "student");
  const results = listResults();
  const pending = ASSISTANT_ITEMS.filter((i) => !statusOf(i.id)).length;
  const approved = ASSISTANT_ITEMS.filter((i) => statusOf(i.id)?.status === "approved").length;

  return (
    <div className="space-y-8">
      <div>
        <span className="badge-gold">لوحة المعلم — دكتور واحد</span>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">لوحة المعلم — {user.name}</h1>
        <p className="font-bold text-muted">تقدم محتوى واختبارات للطلاب وتتابع أداء الطلاب. ترفع دروس الشرح فيديو، وتراجع ما يقدمه المساعد من محتوى.</p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label="طلاب مسجلون" value={`${students.length}`} sub="طالب على المنصة" />
        <StatCard label="عناصر محتوى بانتظار مراجعتك" value={`${pending}`} sub={`من أصل ${ASSISTANT_ITEMS.length} عنصرًا`} />
        <StatCard label="عناصر معتمدة" value={`${approved}`} sub="اعتمدتها من محتوى المساعد" />
      </section>

      <section className="card">
        <SectionHead eyebrow="رفع المحتوى" title="رفع درس شرح جديد (فيديو)" sub="ارفع فيديو الشرح للدرس من جهازك. التخزين الحقيقي للفيديو يحتاج Supabase Storage (bucket) — يُفعّل بعد ضبط Supabase. في الوضع الحالي يُسجَّل عنوان الدرس وملاحظاتك، ويظهر الدرس بعلامة «فيديو المعلم بانتظار الرفع»." />
        <form
          onSubmit={(e) => { e.preventDefault(); alert("تم تسجيل طلب رفع الدرس — فعّل Supabase Storage لرفع الفيديو فعليًا."); }}
          className="grid gap-3 md:grid-cols-3"
        >
          <select className="input" required>
            {UNIT_1.lessons.map((l) => <option key={l.id} value={l.id}>{l.titleEn}</option>)}
          </select>
          <input type="file" accept="video/*" className="input" />
          <button className="btn-primary">تسجيل رفع الفيديو</button>
        </form>
      </section>

      {/* ===== زر مراجعة المعلم — القسم الأبرز ===== */}
      <section className="rounded-3xl border-2 border-gold-400 bg-amber-50/60 p-6 shadow-lift md:p-8">
        <span className="badge-gold">🔍 زر مراجعة المعلم للمحتوى</span>
        <h2 className="mt-2 text-2xl font-black text-brand-900 md:text-3xl">مراجعة ما يقدمه المساعد من محتوى</h2>
        <p className="mt-1 font-bold text-muted">لكل عنصر زر: اعتماد أو طلب تعديلات — وملاحظة للمساعد (اختياري). راجع كل عنصر قبل أن يعتمد نهائيًا في المنصة.</p>
        <div className="mt-5 space-y-3">
          {ASSISTANT_ITEMS.map((item) => {
            const st = statusOf(item.id);
            const statusLabel = st ? (st.status === "approved" ? "✅ معتمد" : st.status === "changes" ? "✏️ يحتاج تعديلات" : "⏳ بانتظار المراجعة") : "⏳ بانتظار المراجعة";
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-lg font-black text-brand-900">{item.title}</p>
                  <span className={`badge ${st?.status === "approved" ? "bg-green-100 text-green-800" : st?.status === "changes" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>{statusLabel}</span>
                </div>
                {st?.note && <p className="mt-1 text-sm font-bold text-muted">ملاحظتك: {st.note}</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  <input
                    value={notes[item.id] ?? ""}
                    onChange={(e) => setNotes((n) => ({ ...n, [item.id]: e.target.value }))}
                    placeholder="ملاحظة للمساعد (اختياري)"
                    className="input flex-1"
                  />
                  <button onClick={() => setReview(item.id, item.title, "approved", notes[item.id] ?? "", user.email)} className="btn-success">✓ اعتماد</button>
                  <button onClick={() => setReview(item.id, item.title, "changes", notes[item.id] ?? "", user.email)} className="btn-warn">✏️ طلب تعديلات</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card">
        <SectionHead eyebrow="متابعة الأداء" title={`أداء الطلاب (${students.length} طالب)`} />
        {students.length === 0 ? (
          <p className="text-sm font-bold text-muted">لا يوجد طلاب مسجلون بعد.</p>
        ) : (
          <ul className="space-y-2 text-sm font-bold">
            {students.map((s) => {
              const rs = results.filter((r) => r.userEmail === s.email);
              const avg = rs.length ? Math.round(rs.reduce((a, r) => a + r.percent, 0) / rs.length) : 0;
              return (
                <li key={s.id} className="row-item">
                  <span>{s.name} — {s.email}</span>
                  <span className="text-brand-700">اختبارات: {rs.length} • متوسط: {avg}%</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
