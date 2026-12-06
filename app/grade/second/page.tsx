import Link from "next/link";
import { GRADE_2_SUBJECTS, GRADE_2_TRACKS } from "../../../lib/data";
import { SectionHead } from "../../../components/ui";

export default function GradeSecondPage() {
  const core = GRADE_2_SUBJECTS.filter((s) => s.group === "core");
  const others = GRADE_2_SUBJECTS.filter((s) => s.group === "other");

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-bold text-brand-600">نظام البكالوريا المصرية • الصف الثاني الثانوي</p>
        <h1 className="mt-1 text-3xl font-black text-brand-900 md:text-4xl">الصف الثاني الثانوي — المقررات الدراسية</h1>
        <p className="mt-2 max-w-2xl text-base leading-8 text-slate-600">
          مقررات الصف الثاني الثانوي بنظام البكالوريا حسب القرار الوزاري. اختار مادتك وابدأ رحلة التعلم —
          اللغة الإنجليزية متاحة الآن كاملة، وباقي المواد تُضاف قريبًا.
        </p>
      </div>

      {/* ===== المواد الأساسية المشتركة — تدخل المجموع ===== */}
      <section>
        <SectionHead
          eyebrow="تدخل المجموع"
          title="المواد الأساسية المشتركة"
          sub="مواد أساسية مشتركة لكل المسارات الأربعة وتدخل في المجموع."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {core.map((s) =>
            s.status === "available" ? (
              <Link
                key={s.id}
                href={s.href ?? "/courses"}
                className="card-hover border-2 border-gold-400 bg-amber-50/60 ring-2 ring-gold-400"
              >
                <span className="badge-gold">✅ متاحة الآن — ابدأ رحلة التعلم</span>
                <h3 className="mt-3 text-xl font-black text-brand-900">{s.name}</h3>
                <p className="mt-1 text-sm leading-7 text-slate-600">{s.note}</p>
                <p className="mt-2 text-sm font-bold text-brand-700">
                  الوحدات 1–10 • فيديو شرح • بنك أسئلة • اختبارات تفاعلية • مراجعات نهائية
                </p>
                <span className="mt-4 inline-block btn-gold">ابدأ رحلة التعلم</span>
              </Link>
            ) : (
              <div key={s.id} className="card">
                <span className="badge-lock">قريبًا</span>
                <h3 className="mt-3 text-xl font-black text-brand-900">{s.name}</h3>
                <p className="mt-1 text-sm leading-7 text-slate-600">{s.note}</p>
              </div>
            ),
          )}
        </div>
      </section>

      {/* ===== مواد التخصص حسب المسار ===== */}
      <section>
        <SectionHead
          eyebrow="يختار الطالب مادة واحدة من مواد مساره"
          title="مواد التخصص حسب المسار"
          sub="أربعة مسارات — في كل مسار مادتان يختار الطالب واحدة منهما."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {GRADE_2_TRACKS.map((track) => (
            <div key={track} className="card">
              <h3 className="text-lg font-black text-brand-900">{track}</h3>
              <div className="mt-3 space-y-3">
                {GRADE_2_SUBJECTS.filter((s) => s.group === "track" && s.track === track).map((s) => (
                  <div
                    key={s.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border-2 border-slate-100 bg-slate-50 p-3"
                  >
                    <div>
                      <p className="font-black text-brand-900">{s.name}</p>
                      <p className="text-xs leading-6 text-muted">{s.note}</p>
                    </div>
                    <span className="badge-lock shrink-0">قريبًا</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== مقررات أخرى — لا تدخل المجموع ===== */}
      <section>
        <SectionHead eyebrow="خارج المجموع" title="مقررات أخرى" />
        <div className="grid gap-4 md:grid-cols-2">
          {others.map((s) => (
            <div key={s.id} className="card">
              <span className="badge-lock">قريبًا</span>
              <h3 className="mt-3 text-xl font-black text-brand-900">{s.name}</h3>
              <p className="mt-1 text-sm leading-7 text-slate-600">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs leading-6 text-slate-500">
        المصدر: القرار الوزاري لنظام البكالوريا المصرية (كما نشرته المصري اليوم). المواد المعروضة هي المقررة
        للصف الثاني الثانوي فقط، والمواد المميزة بـ«قريبًا» بلا محتوى بعد.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-outline">
          الرجوع للصفحة الرئيسية
        </Link>
      </div>
    </div>
  );
}
