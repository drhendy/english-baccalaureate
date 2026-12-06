import Link from "next/link";
import Image from "next/image";
import { BooksNotice, SectionHead } from "../components/ui";
import { UNIT_1, UNITS, UNITS_TERM2, SYLLABUS_CONTEXT } from "../lib/data";
import { studentsForMillion } from "../lib/logic";

const JOURNEY = [
  { n: "01", title: "اختار مادتك", desc: "إنجليزي — ثانية ثانوي بكالوريا، وحدد وحدتك" },
  { n: "02", title: "اتعلم", desc: "شاهد فيديو الشرح للمعلم خطوة بخطوة" },
  { n: "03", title: "اتدرب", desc: "حل بنك الأسئلة والتدريبات على الدرس" },
  { n: "04", title: "اختبر", desc: "اختبر نفسك بدرجة فورية تعرف مستواك" },
  { n: "05", title: "راجع", desc: "راجع الملخص والمراجعة النهائية قبل الامتحان" },
  { n: "06", title: "ادخل الامتحان واثقًا", desc: "تدريب ومحاكاة حقيقية لورقة الامتحان" },
];

const INSIDE_LESSON = [
  { n: "01", title: "شرح", desc: "فيديو مسجل يقدمه المعلم — 5–10 دقائق لكل درس" },
  { n: "02", title: "تدريب", desc: "بنك أسئلة على الدرس: اختيار من متعدد وترجمة وWord Formation" },
  { n: "03", title: "تقييم", desc: "اختبار تفاعلي بعد كل حصة يقيس فهمك فورًا" },
  { n: "04", title: "مراجعة", desc: "ملخص صفحة واحدة + مراجعة نهائية لكل درس" },
  { n: "05", title: "تفاعل", desc: "سؤال أو شرح زيادة كل 15 دقيقة أثناء الشرح" },
];

export default function Home() {
  const goal = studentsForMillion();
  return (
    <div className="space-y-12">
      {/* ===== اختار صفك الدراسي — أول ما يظهر في الصفحة ===== */}
      <section>
        <SectionHead
          eyebrow="نظام البكالوريا"
          title="اختار صفك الدراسي"
          sub="ابدأ من صفك: مقررات الصف الثاني الثانوي متاحة الآن، ومقررات الصف الثالث الثانوي تحت الإنشاء."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/grade/second" className="card-hover border-t-4 border-t-brand-600">
            <span className="badge-brand">✅ متاح الآن</span>
            <h3 className="mt-3 text-2xl font-black text-brand-900">الصف الثاني الثانوي</h3>
            <p className="mt-1 text-sm leading-7 text-muted">
              مقررات الصف الثاني الثانوي بنظام البكالوريا — المواد الأساسية المشتركة ومواد التخصص حسب المسار.
              اللغة الإنجليزية متاحة الآن: شرح وتدريب وتقييم ومراجعة وتفاعل.
            </p>
            <span className="mt-4 inline-block btn-primary">تصفح المقررات</span>
          </Link>
          <Link href="/grade/third" className="card-hover border-t-4 border-t-gold-400">
            <span className="badge-gold">🚧 تحت الإنشاء</span>
            <h3 className="mt-3 text-2xl font-black text-brand-900">الصف الثالث الثانوي</h3>
            <p className="mt-1 text-sm leading-7 text-muted">
              مقررات الصف الثالث الثانوي ستُضاف قريبًا بعد اكتمال محتواها — اضغط لمعرفة حالة الإنشاء.
            </p>
            <span className="mt-4 inline-block btn-outline">تحت الإنشاء</span>
          </Link>
        </div>
      </section>

      {/* ===== الهيرو ===== */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-b from-brand-950 via-brand-900 to-brand-800 p-8 text-white shadow-lift md:p-12">
        <span className="badge-gold">بكالوريا برو</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-snug md:text-5xl">
          بكالوريا برو — منصة الإنجليزي لثانية ثانوي
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-9 text-brand-100">
          شرح وتدريب وتقييم ومراجعة وتفاعل — في مكان واحد. كل حصة فيها فيديو شرح للمعلم، وصور شروح، وبنك أسئلة، واختبارات تفاعلية، ومراجعة نهائية. وتفاعل كل 15 دقيقة أثناء الشرح لقياس فهمك.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/course/unit-1" className="btn-gold text-lg">ابدأ الوحدة الأولى</Link>
          <Link href="/pricing" className="btn rounded-xl border-2 border-white/50 px-5 py-3 text-lg font-bold text-white hover:bg-white/10">الأسعار — الحصة 150 جنيه</Link>
          <Link href="/signup" className="btn rounded-xl bg-white px-5 py-3 text-lg font-bold text-brand-900 hover:bg-brand-50">إنشاء حساب مجاني</Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold">⏱️ كل حصة 5 دقائق مجانية</span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold">📝 اختبار واحد مجانًا لكل حصة</span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold">🔑 كود دخول مربوط بتليفونك واللاب فقط</span>
        </div>
      </section>

      <BooksNotice />

      {/* ===== رحلة الطالب ===== */}
      <section>
        <SectionHead
          eyebrow="رحلة البكالوريا"
          title="رحلتك من أول درس لحد الامتحان"
          sub="مش مجرد صفحة حصص — دي رحلتك الكاملة من أول يوم مذاكرة لحد لحظة دخولك الامتحان واثقًا."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {JOURNEY.map((s) => (
            <div key={s.n} className="card-hover">
              <span className="step-num">{s.n}</span>
              <h3 className="mt-3 text-lg font-black text-brand-900">{s.title}</h3>
              <p className="mt-1 text-sm leading-7 text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== الأعمدة الثلاثة ===== */}
      <section>
        <SectionHead eyebrow="كيف تعمل المنصة" title="المنصة تقوم على ثلاثة أعمدة" />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card-hover border-t-4 border-t-brand-600">
            <p className="text-4xl">🎓</p>
            <h3 className="mt-2 text-lg font-black text-brand-900">الطالب</h3>
            <p className="mt-1 text-sm leading-7 text-muted">يتعلم ويتدرب ويختبر ويتابع مستواه. يسجل ويدفع ويحصل على كود دخول، ويرى فقط ما دفع لأجله.</p>
          </div>
          <div className="card-hover border-t-4 border-t-gold-400">
            <p className="text-4xl">👨‍🏫</p>
            <h3 className="mt-2 text-lg font-black text-brand-900">المعلم — دكتور واحد</h3>
            <p className="mt-1 text-sm leading-7 text-muted">يقدم محتوى واختبارات للطلاب ويتابع أداء الطلاب. يرفع دروس الشرح فيديو، وله زر لمراجعة ما يقدمه المساعد من محتوى.</p>
          </div>
          <div className="card-hover border-t-4 border-t-brand-800">
            <p className="text-4xl">⚙️</p>
            <h3 className="mt-2 text-lg font-black text-brand-900">الإدارة</h3>
            <p className="mt-1 text-sm leading-7 text-muted">الاشتراكات ودورة المصادر والمناهج والإحصائيات والتقارير، وتدير المحتوى والنتائج.</p>
          </div>
        </div>
      </section>

      {/* ===== جوّه كل حصة ===== */}
      <section>
        <SectionHead
          eyebrow="بنية المحتوى"
          title="جوّه كل حصة"
          sub="كل حصة على المنصة مبنية بنفس الطريقة: فيديو تشرح بيه، امتحان تتأكد بيه، وملفات ترجع لها وقت ما تحتاج."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INSIDE_LESSON.map((x) => (
            <div key={x.n} className="card text-center">
              <p className="text-3xl font-black text-gold-500">{x.n}</p>
              <h3 className="mt-1 text-lg font-black text-brand-900">{x.title}</h3>
              <p className="mt-1 text-xs leading-6 text-muted">{x.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm font-bold text-muted">المحتوى: تسجيلات فيديو يقدمها المعلم، وصور شروح وبنوك أسئلة واختبارات تفاعلية يقدمها المساعد، ومراجعات نهائية يقدمها المعلم.</p>
      </section>

      {/* ===== الوحدة الأولى ===== */}
      <section className="card">
        <SectionHead
          eyebrow="نموذج المنصة"
          title="الوحدة الأولى"
          sub={`${UNIT_1.titleEn} — ${UNIT_1.titleAr} • ${UNIT_1.concept} • 4 دروس • فيديو 5–10 دقائق لكل درس • ملخص صفحة • بنك أسئلة • اختبار 10 أسئلة بدرجة فورية • واجب منزلي • تقييم أسبوعي • تقرير مستوى • ربط بقصة The Lost World (الفصل الأول)`}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {UNIT_1.lessons.map((l, i) => (
            <Link key={l.id} href={`/course/unit-1/lesson/${l.id}`} className="card-hover group overflow-hidden p-0">
              {l.image && (
                <span className="relative block h-44 w-full overflow-hidden">
                  <Image src={l.image} alt={`صورة شرح — ${l.titleAr}`} fill className="object-cover transition-transform group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                </span>
              )}
              <span className="block p-4">
                <span className="badge-brand">الدرس {i + 1}</span>
                <span className="mt-2 block text-lg font-black text-brand-900">{l.titleEn}</span>
                <span className="block text-sm font-bold text-slate-600">{l.titleAr} — {l.videoMinutes}</span>
                <span className="mt-1 block text-xs leading-6 text-muted">كلمات: {l.keywords.join(" • ")}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/course/unit-1" className="btn-primary">فتح الوحدة الأولى</Link>
          <Link href="/story" className="btn-outline">قسم القصة — The Lost World</Link>
        </div>
      </section>

      {/* ===== وحدات الترم الأول — Units 1–5 ===== */}
      <section className="card">
        <SectionHead
          eyebrow="الترم الأول كاملًا"
          title="وحدات الترم الأول — Units 1–5"
          sub="كل وحدة فيها 4 دروس • فيديو 5–10 دقائق لكل درس • ملخص صفحة • بنك أسئلة موثق من كتاب التقييمات • اختبار 10 أسئلة بدرجة فورية • واجب منزلي • تقييم أسبوعي بنماذج A/B/C • ربط بقصة The Lost World"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {UNITS.map((u, i) => (
            <Link key={u.id} href={`/course/${u.id}`} className="card-hover">
              <span className="badge-brand">الوحدة {i + 1}</span>
              <span className="mt-2 block text-lg font-black text-brand-900">Unit {i + 1}: {u.titleEn}</span>
              <span className="block text-sm font-bold text-slate-600">{u.titleAr} — {u.concept}</span>
              <span className="mt-1 block text-xs leading-6 text-muted">{u.lessons.map((l) => l.titleEn).join(" • ")}</span>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/story" className="btn-outline">قسم القصة — The Lost World (الفصول العشرة)</Link>
          <Link href="/review" className="btn-outline">المراجعات — REVIEW 1 وREVIEW 2 والمراجعة النهائية</Link>
        </div>
      </section>

      {/* ===== وحدات الترم الثاني — Units 6–10 ===== */}
      <section className="card">
        <SectionHead
          eyebrow="الترم الثاني كاملًا"
          title="وحدات الترم الثاني — Units 6–10"
          sub="كل وحدة فيها 4 دروس • فيديو 5–10 دقائق لكل درس • ملخص صفحة • بنك أسئلة موثق من كتاب المقرر Part 2 • اختبار 10 أسئلة بدرجة فورية • واجب منزلي • تقييم أسبوعي بنماذج A/B/C • ربط بقصة The Lost World"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {UNITS_TERM2.map((u, i) => (
            <Link key={u.id} href={`/course/${u.id}`} className="card-hover">
              <span className="badge-brand">الوحدة {i + 6}</span>
              <span className="mt-2 block text-lg font-black text-brand-900">Unit {i + 6}: {u.titleEn}</span>
              <span className="block text-sm font-bold text-slate-600">{u.titleAr} — {u.concept}</span>
              <span className="mt-1 block text-xs leading-6 text-muted">{u.lessons.map((l) => l.titleEn).join(" • ")}</span>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/story" className="btn-outline">قسم القصة — The Lost World (الفصول العشرة)</Link>
          <Link href="/review" className="btn-outline">المراجعات — REVIEW 1 وREVIEW 2 والمراجعة النهائية</Link>
        </div>
      </section>

      {/* ===== الأسعار ===== */}
      <section>
        <SectionHead
          eyebrow="اشترك وابدأ"
          title="الأسعار"
          sub="الدفع إلكتروني بأكثر من نظام — بوابات الدفع الحقيقية قيد التفعيل وتحتاج مفاتيح من الدكتور. بعد الدفع يحصل الطالب على كود دخول مربوط بتليفونه واللاب فقط."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="plan-card">
            <p className="text-lg font-black text-brand-900">الحصة</p>
            <p className="plan-price">150 جنيه</p>
            <p className="mt-1 text-sm font-bold text-muted">حصة واحدة — والمراجعة النهائية لها 100 جنيه</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">5 دقائق مجانية + اختبار واحد مجانًا</p>
            <Link href="/pricing?scope=lesson" className="btn-outline mt-4">اشترك في حصة</Link>
          </div>
          <div className="plan-card">
            <p className="text-lg font-black text-brand-900">الوحدة</p>
            <p className="plan-price">500 جنيه</p>
            <p className="mt-1 text-sm font-bold text-muted">4 دروس + المراجعة النهائية مجانية</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">كل دروس الوحدة الأولى + بنوك الأسئلة + الاختبارات</p>
            <Link href="/pricing?scope=unit" className="btn-primary mt-4">اشترك في الوحدة</Link>
          </div>
          <div className="plan-featured">
            <span className="badge-gold absolute -top-3 right-1/2 translate-x-1/2">🏆 الأكثر توفيرًا</span>
            <p className="text-lg font-black text-brand-900">الترم كامل</p>
            <p className="plan-price">2000 جنيه</p>
            <p className="mt-1 text-sm font-bold text-muted">كل الوحدات + كل المراجعات النهائية مجانية</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">وفّر 500 جنيه مقارنة بشراء الوحدات منفصلة</p>
            <Link href="/pricing?scope=term" className="btn-gold mt-4">اشترك في الترم كامل</Link>
          </div>
        </div>
        <div className="mt-4 flex justify-center">
          <Link href="/pricing" className="btn-primary">اشترك الآن — كل الباقات وطرق الدفع</Link>
        </div>
      </section>

      {/* ===== الهدف المالي ===== */}
      <section className="card-navy">
        <span className="badge-gold">هدف المنصة المالي — مليون جنيه سنويًا</span>
        <p className="mt-3 text-base leading-8 text-brand-100">
          بالأسعار المؤكدة: {goal.termStudents} طالب بالترم الكامل (2000 جنيه) يحققون المليون في السنة،
          أو {goal.unitStudents} طالب بالوحدة (500 جنيه)، أو {goal.lessonStudents} طالب بالحصة (150 جنيه).
        </p>
        <p className="mt-2 text-sm font-bold text-brand-100">{SYLLABUS_CONTEXT.totalMarks}</p>
        <p className="mt-2 text-sm font-bold text-brand-100">الترم الأول: {SYLLABUS_CONTEXT.term1.join(" — ")} • الترم الثاني: {SYLLABUS_CONTEXT.term2.join(" — ")}</p>
      </section>
    </div>
  );
}
