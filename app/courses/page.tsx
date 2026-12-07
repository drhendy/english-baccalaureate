"use client";
import Link from "next/link";
import { COURSES, UNITS, UNITS_TERM2, ENGLISH_COURSE_ID } from "../../lib/data";
import { teachersForCourse } from "../../lib/store";
import { BooksNotice, useHidden, useUser } from "../../components/ui";

export default function CoursesPage() {
  const user = useUser();
  const { units: hiddenUnits } = useHidden();
  const isStaff = user?.role === "admin" || user?.role === "teacher";
  // معلم المقرر — أول معلم مخصّص للإنجليزية + الترم الأول (لا يُخترع اسم).
  const englishTeachers = teachersForCourse(ENGLISH_COURSE_ID, 1);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-brand-900">المقررات</h1>
      <p className="leading-8 text-slate-600">المنصة مرنة: مقررات ووحدات ودروس — وتستقبل مقررات دراسية أخرى بعد الإنجليزي.</p>
      <BooksNotice />
      <div className="grid gap-4 md:grid-cols-2">
        {COURSES.map((c) => (
          <div key={c.id} className="card-hover">
            <p className="text-sm font-bold text-brand-600">{c.grade}</p>
            <h2 className="mt-1 text-xl font-black">{c.title}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{c.description}</p>
            <p className="mt-2 text-sm font-bold">{c.status}{c.term ? ` — ${c.term}` : ""}</p>
            {c.id === "english-2nd-baccalaureate" && englishTeachers.length > 0 && (
              <p className="mt-2 text-sm font-black text-brand-700">👨‍🏫 معلم المقرر: {englishTeachers.map((t) => t.name).join("، ")}</p>
            )}
            {c.id === "english-2nd-baccalaureate" ? (
              <div className="mt-4 space-y-2">
                {(isStaff || !hiddenUnits.includes("unit-1")) && (<Link href="/course/unit-1" className="inline-block btn-primary">فتح المقرر — الوحدة الأولى</Link>)}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="w-full text-xs font-black text-slate-500">الترم الأول — Units 1–5:</span>
                  {UNITS.filter((u) => isStaff || !hiddenUnits.includes(u.id)).map((u, i) => (
                    <Link key={u.id} href={`/course/${u.id}`} className="rounded-full border-2 border-brand-200 bg-white px-3 py-1.5 text-xs font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">
                      الوحدة {u.id.replace("unit-", "")}: {u.titleEn}{hiddenUnits.includes(u.id) ? " — مخفي" : ""}
                    </Link>
                  ))}
                  <span className="w-full pt-2 text-xs font-black text-slate-500">الترم الثاني — Units 6–10:</span>
                  {UNITS_TERM2.filter((u) => isStaff || !hiddenUnits.includes(u.id)).map((u, i) => (
                    <Link key={u.id} href={`/course/${u.id}`} className="rounded-full border-2 border-brand-200 bg-white px-3 py-1.5 text-xs font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">
                      الوحدة {u.id.replace("unit-", "")}: {u.titleEn}{hiddenUnits.includes(u.id) ? " — مخفي" : ""}
                    </Link>
                  ))}
                  <Link href="/story" className="rounded-full border-2 border-gold-400 bg-white px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-gold-50">
                    القصة — The Lost World
                  </Link>
                  <Link href="/review" className="rounded-full border-2 border-gold-400 bg-white px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-gold-50">
                    المراجعات — REVIEW 1 وREVIEW 2 والنهائية
                  </Link>
                  <span className="w-full pt-2 text-xs font-black text-slate-500">المراجعة النهائية الكاملة — لكل وحدة (ملخص + كلمات + قواعد + اختبار بدرجة فورية):</span>
                  {[...UNITS, ...UNITS_TERM2].filter((u) => isStaff || !hiddenUnits.includes(u.id)).map((u, i) => (
                    <Link key={u.id} href={`/review/unit/${u.id}`} className="rounded-full border-2 border-gold-400 bg-white px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-gold-50">
                      المراجعة النهائية — الوحدة {u.id.replace("unit-", "")}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <span className="mt-4 inline-block rounded-lg bg-slate-100 px-5 py-2.5 font-bold text-slate-500">يُضاف لاحقًا</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
