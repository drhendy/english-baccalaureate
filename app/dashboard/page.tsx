"use client";
import Link from "next/link";
import { ProgressBar, PackagesStrip, SectionHead, StatCard, useUser } from "../../components/ui";
import { UNIT_1 } from "../../lib/data";
import { completedLessons, enrollmentsFor, resultsFor, listCodes } from "../../lib/store";
import { levelReport } from "../../lib/logic";

export default function DashboardPage() {
  const user = useUser();
  if (!user) {
    return (
      <div className="card mx-auto max-w-xl text-center">
        <p className="text-5xl">👋</p>
        <h1 className="mt-3 text-3xl font-black text-brand-900">لوحتي</h1>
        <p className="mt-2 font-bold text-muted">سجّل الدخول أولًا لترى تقدمك ونتائجك.</p>
        <Link href="/login" className="btn-primary mt-5">تسجيل الدخول</Link>
      </div>
    );
  }
  const done = completedLessons(user.email);
  const percent = Math.round((done.length / UNIT_1.lessons.length) * 100);
  const enrolls = enrollmentsFor(user.email);
  const results = resultsFor(user.email);
  const codes = listCodes().filter((c) => c.ownerEmail === user.email);
  const last = results[results.length - 1];
  const skills = ["Vocabulary", "Grammar", "Reading", "Writing", "JRE"] as const;
  const report = levelReport(
    skills.map((s) => {
      const rs = results.filter((r) => r.quizId.includes("unit-1"));
      const avg = rs.length ? Math.round(rs.reduce((a, r) => a + r.percent, 0) / rs.length) : 0;
      return { skill: s, percent: avg };
    }),
  );

  return (
    <div className="space-y-8">
      <div>
        <span className="badge-brand">لوحة الطالب</span>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">أهلًا {user.name} 👋</h1>
        <p className="font-bold text-muted">{user.email} • {user.role === "student" ? "طالب" : user.role === "teacher" ? "معلم" : "إدارة"} • تليفون: {user.phone}</p>
      </div>

      {enrolls.length === 0 && (
        <div>
          <p className="mb-3 text-base font-black text-brand-900">لسه مشتركتش في أي باقة — اختر باقتك وابدأ التعلم.</p>
          <PackagesStrip />
        </div>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        <div className="stat-card text-right">
          <p className="font-black text-brand-900">تقدمي في الوحدة الأولى</p>
          <p className="stat-value">{percent}%</p>
          <p className="stat-label">أنهيت {done.length} من {UNIT_1.lessons.length} دروس</p>
          <ProgressBar percent={percent} />
          <Link href="/course/unit-1" className="mt-3 inline-block text-sm font-bold text-brand-700">متابعة الدروس ←</Link>
        </div>
        <StatCard
          label="آخر نتيجة اختبار"
          value={last ? `${last.percent}%` : "—"}
          sub={last ? `${last.quizId} — ${last.correct}/${last.total}` : "لم تحل أي اختبار بعد"}
          href="/quiz/unit-1"
          linkLabel="ابدأ اختبار الوحدة"
        />
        <StatCard
          label="اشتراكاتي وأكوادي"
          value={`${enrolls.length} / ${codes.length}`}
          sub={`اشتراكات: ${enrolls.length} • أكواد: ${codes.length}`}
          href="/pricing"
          linkLabel="اشتراك جديد"
        />
      </section>

      {enrolls.length > 0 && (
        <section className="card">
          <h2 className="text-lg font-black text-brand-900">اشتراكاتي</h2>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {enrolls.map((e) => (
              <li key={e.id} className="row-item">
                <span>{e.scope} — {e.price} جنيه</span>
                <span dir="ltr" className="font-black text-brand-800">{e.code}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card">
        <SectionHead eyebrow="تقرير المستوى" title="تقرير مستواي" sub="بناءً على نتائج اختباراتك — قوي / متوسط / يحتاج مراجعة." />
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-5">
          {report.map((r) => (
            <div key={r.skill} className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-sm font-black text-brand-900">{r.skill}</p>
              <p className={`mt-1 text-xl font-black ${r.level === "قوي" ? "text-green-700" : r.level === "متوسط" ? "text-amber-700" : "text-red-700"}`}>{r.level}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm font-bold text-muted">الدروس: {UNIT_1.lessons.map((l) => `${l.titleEn} ${done.includes(l.id) ? "✅" : "⬜"}`).join(" • ")}</p>
      </section>

      <section className="card">
        <h2 className="text-lg font-black text-brand-900">نتائجي</h2>
        {results.length === 0 ? (
          <p className="mt-2 text-sm font-bold text-muted">لا توجد نتائج بعد.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {results.map((r) => (
              <li key={r.id} className="row-item">
                <span>{r.quizId} — {r.correct}/{r.total}</span>
                <span className="text-brand-700">{r.percent}% — {new Date(r.createdAt).toLocaleDateString("ar-EG")}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
