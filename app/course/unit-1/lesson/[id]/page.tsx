"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { UNIT_1 } from "../../../../../lib/data";
import { BooksNotice, LessonPlayer, LockCard, ProgressBar, Quiz, SectionHead, useUser } from "../../../../../components/ui";
import { hasAccess, markLessonDone, ownsUnitOrTerm, completedLessons } from "../../../../../lib/store";

const SECTIONS = [
  { id: "watch", n: "01", title: "شرح" },
  { id: "summary", n: "02", title: "تدريب" },
  { id: "images", n: "03", title: "صور الشروح" },
  { id: "quiz", n: "04", title: "تقييم" },
  { id: "revision", n: "05", title: "مراجعة" },
];

export default function LessonPage() {
  const params = useParams();
  const id = String(params.id);
  const lesson = UNIT_1.lessons.find((l) => l.id === id);
  const user = useUser();
  const done = user ? completedLessons(user.email).includes(id) : false;

  if (!lesson) {
    return <p className="font-bold">الدرس غير موجود. <Link href="/course/unit-1" className="text-brand-600">ارجع للوحدة الأولى</Link></p>;
  }

  const access = user ? hasAccess(user.email, { kind: "lesson", lessonId: lesson.id, unitId: lesson.unitId }) : false;
  const revisionFree = user ? ownsUnitOrTerm(user.email, lesson.unitId) : false;
  const revisionAccess = user ? hasAccess(user.email, { kind: "revision", lessonId: lesson.id, unitId: lesson.unitId }) : false;
  const lessonIndex = UNIT_1.lessons.findIndex((l) => l.id === id);
  const progress = user ? Math.round((completedLessons(user.email).length / UNIT_1.lessons.length) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* ===== رأس الدرس ===== */}
      <div>
        <Link href="/course/unit-1" className="text-sm font-bold text-brand-600 hover:text-brand-700">← الوحدة الأولى: Living Well in a Complex World</Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="badge-brand">الدرس {lessonIndex + 1} من 4</span>
          <span className="badge-free">5 دقائق مجانية + اختبار واحد مجانًا</span>
          {done && <span className="badge bg-green-100 text-green-800">✅ أنهيت هذا الدرس</span>}
        </div>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">{lesson.titleEn}</h1>
        <p className="text-xl font-bold text-slate-700">{lesson.titleAr}</p>
        <p className="mt-1 text-sm font-bold text-muted">فيديو شرح {lesson.videoMinutes} • كل حصة متاح منها 5 دقائق مجانية واختبار واحد مجانًا — والباقي مدفوع.</p>
        {user && (
          <div className="mt-3 max-w-md">
            <p className="text-sm font-bold text-muted">تقدمك في الوحدة الأولى: {progress}%</p>
            <ProgressBar percent={progress} />
          </div>
        )}
      </div>

      {/* ===== روابط الأقسام ===== */}
      <nav className="flex flex-wrap gap-2" aria-label="أقسام الدرس">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border-2 border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">
            {s.n} — {s.title}
          </a>
        ))}
      </nav>

      <BooksNotice />

      {/* ===== 01 شرح — المشغل ===== */}
      <section id="watch" className="scroll-mt-24 space-y-3">
        <SectionHead eyebrow="01 — شرح" title="فيديو الشرح" sub="فيديو مسجل يقدمه المعلم — تفاعل كل 15 دقيقة أثناء الشرح لقياس فهمك." />
        <LessonPlayer
          lessonTitle={lesson.titleEn}
          videoMinutes={lesson.videoMinutes}
          checkIn={lesson.checkIn}
          onDone={() => user && markLessonDone(user.email, lesson.id)}
        />
      </section>

      {/* ===== صورة الدرس ===== */}
      {lesson.image && (
        <figure className="card overflow-hidden p-0">
          <span className="relative block h-64 w-full overflow-hidden md:h-80">
            <Image src={lesson.image} alt={`صورة شرح — ${lesson.titleAr}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 800px" />
          </span>
          <figcaption className="p-4 text-sm font-bold text-muted">صورة شرح الدرس — {lesson.titleAr}</figcaption>
        </figure>
      )}

      {/* ===== 02 تدريب — الملخص والقراءة ===== */}
      <section id="summary" className="card scroll-mt-24">
        <SectionHead eyebrow="02 — تدريب" title="ملخص الدرس — صفحة واحدة" />
        <p className="text-base leading-9 text-slate-700">{lesson.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {lesson.keywords.map((k) => (
            <span key={k} className="chip" dir="ltr">{k}</span>
          ))}
        </div>
        <p className="mt-4 text-base leading-8 text-slate-700"><b className="text-brand-900">القراءة:</b> {lesson.reading}</p>
      </section>

      {/* ===== 03 صور الشروح ===== */}
      <section id="images" className="scroll-mt-24">
        <SectionHead eyebrow="03 — صور الشروح" title="صور شروح — يقدمها المساعد" />
        <div className="grid gap-3 md:grid-cols-2">
          {lesson.explanationImages.map((img, i) => (
            <div key={img.title} className="card-hover">
              <p className="text-2xl font-black text-gold-500">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-lg font-black text-brand-900">{img.title}</p>
              <p className="mt-1 text-sm leading-7 text-muted">{img.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 04 تقييم — الاختبار المجاني ثم بنك الأسئلة ===== */}
      <section id="quiz" className="scroll-mt-24 space-y-6">
        <SectionHead eyebrow="04 — تقييم" title="اختبار مجاني — سؤال واحد" sub="اختبار واحد مجانًا لكل حصة — باقي بنك الأسئلة مدفوع." />
        <Quiz quizId={`${lesson.id}-free`} questions={lesson.practice.slice(0, 1)} title="السؤال المجاني" />
        {!access ? (
          <LockCard title="بنك الأسئلة الكامل والتدريبات — محتوى مدفوع" price={150} href={`/pricing?scope=lesson&lesson=${lesson.id}`} />
        ) : (
          <div className="space-y-6">
            <Quiz quizId={`${lesson.id}-bank`} questions={lesson.practice} title={`بنك أسئلة الدرس — ${lesson.practice.length} أسئلة`} />
            <div className="card">
              <h3 className="text-lg font-black text-brand-900">JRE — رأي + تبرير + دليل</h3>
              <p className="mt-2 text-base leading-8 text-slate-700">{lesson.jre}</p>
              <h3 className="mt-4 text-lg font-black text-brand-900">مهمة إضافية</h3>
              <p className="mt-1 text-base leading-8 text-slate-700">{lesson.extraTask}</p>
            </div>
          </div>
        )}
      </section>

      {/* ===== 05 مراجعة ===== */}
      <section id="revision" className="card scroll-mt-24">
        <SectionHead eyebrow="05 — مراجعة" title="المراجعة النهائية للدرس — يقدمها المعلم" sub="كل درس له مراجعة نهائية. مجانية مع الوحدة الكاملة أو الترم الكامل، و100 جنيه مع الحصة الواحدة." />
        {revisionAccess || revisionFree ? (
          <p className="rounded-xl bg-green-50 p-4 text-base font-bold text-green-800">✅ المراجعة النهائية متاحة لك — {revisionFree ? "مجانية مع اشتراكك في الوحدة أو الترم." : "اشتريتها."} (فيديو المراجعة يرفعه المعلم.)</p>
        ) : (
          <LockCard title="المراجعة النهائية للدرس" price={revisionFree ? 0 : 100} href={`/pricing?scope=revision&lesson=${lesson.id}`} />
        )}
      </section>

      {/* ===== تفاعل — الدرس التالي ===== */}
      <section className="card-navy flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black">تفاعل — أكمل رحلتك في الوحدة</h2>
          <p className="mt-1 text-sm font-bold text-brand-100">بعد الدرس: حل بنك الأسئلة، ثم انتقل للدرس التالي.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {lessonIndex + 1 < UNIT_1.lessons.length ? (
            <Link href={`/course/unit-1/lesson/${UNIT_1.lessons[lessonIndex + 1].id}`} className="btn-gold">الدرس التالي ←</Link>
          ) : (
            <Link href="/quiz/unit-1" className="btn-gold">اختبار الوحدة — 10 أسئلة</Link>
          )}
          <Link href="/course/unit-1" className="btn rounded-xl border-2 border-white/50 px-5 py-3 font-bold text-white hover:bg-white/10">كل دروس الوحدة</Link>
        </div>
      </section>

      {!user && (
        <div className="card-navy text-center">
          <p className="text-lg font-black">سجّل الدخول ليُحفظ تقدمك ونتائجك، وليظهر لك ما دفعت لأجله فقط.</p>
          <Link href="/signup" className="btn-gold mt-4">إنشاء حساب مجاني</Link>
        </div>
      )}
    </div>
  );
}
