import Link from "next/link";
import { COURSES } from "../../lib/data";
import { BooksNotice } from "../../components/ui";

export default function CoursesPage() {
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
            {c.id === "english-2nd-baccalaureate" ? (
              <Link href="/course/unit-1" className="mt-4 inline-block btn-primary">فتح المقرر — الوحدة الأولى</Link>
            ) : (
              <span className="mt-4 inline-block rounded-lg bg-slate-100 px-5 py-2.5 font-bold text-slate-500">يُضاف لاحقًا</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
