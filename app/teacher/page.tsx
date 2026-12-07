"use client";
import { useState } from "react";
import Link from "next/link";
import { SectionHead, StatCard, reviewBadgeClass, reviewStatusLabel, useUser } from "../../components/ui";
import { ALL_UNITS, TERM_LABEL, termOfUnit, unitIdOfReviewItem, formatAssignments } from "../../lib/data";
import { supabaseConfigured } from "../../lib/supabase";
import { listUsers, setReview, listReviews, teacherReviewItems, teacherAssignments, addLesson, listLessons, uploadLessonVideo, saveTeacherVideo, listTeacherVideos, type Review } from "../../lib/store";

function listResults() {
  return (typeof window === "undefined" ? [] : JSON.parse(localStorage.getItem("bacaloria-eng-v1") ?? "{}").results ?? []) as { userEmail: string; quizId: string; percent: number }[];
}

// صلاحيات المعلم — تُعرض في بطاقة واضحة أعلى اللوحة.
const TEACHER_PERMISSIONS = [
  "إضافة فيديو شرح لدروس مقرراتك المخصصة — رفع ملف فيديو أو تسجيل رابط فيديو",
  "إضافة دروس جديدة لوحدات مقرراتك — تظهر للطلاب في صفحة الوحدة بعلامة «أضافه المعلم»",
  "مراجعة محتوى مقرراتك — ملخصات ونصوص قراءة وبنوك أسئلة واختبارات وواجبات وتقييمات أسبوعية والقصة",
  "متابعة أداء الطلاب — نتائج الاختبارات والمتوسط لكل طالب",
  "إدارة بنك الأسئلة والاختبارات — اعتمادها أو طلب تعديلات عليها بملاحظة للمساعد",
];

export default function TeacherPage() {
  const user = useUser();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [refresh, setRefresh] = useState(0);
  // نموذج إضافة درس جديد
  const [unitId, setUnitId] = useState("unit-1");
  const [titleEn, setTitleEn] = useState("");
  const [titleAr, setTitleAr] = useState("");
  const [summary, setSummary] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoMinutes, setVideoMinutes] = useState("");
  const [lessonMsg, setLessonMsg] = useState("");
  // رفع فيديو شرح مرتبط بدرس — رفع فعلي إلى Supabase Storage (bucket lesson-videos)
  // أو تسجيل رابط فيديو عند عدم ضبط Supabase.
  const [uploadUnitId, setUploadUnitId] = useState("unit-1");
  const [uploadLessonId, setUploadLessonId] = useState(ALL_UNITS[0].lessons[0]?.id ?? "lesson-1");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadLink, setUploadLink] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState("");
  const [uploadedUrl, setUploadedUrl] = useState("");
  // تبويب الترم — يظهر فقط إن كان المعلم مخصّصًا للترمين معًا.
  const [termTab, setTermTab] = useState<"all" | 1 | 2>("all");

  const reviews = listReviews();
  const statusOf = (id: string): Review | undefined => reviews.find((r) => r.itemId === id);

  if (!user) return <p className="font-bold">سجّل الدخول بحساب المعلم أو الإدارة أولًا.</p>;
  if (user.role !== "teacher" && user.role !== "admin") {
    return (
      <div className="card space-y-4">
        <h1 className="text-3xl font-black text-brand-900">لوحة المعلم</h1>
        <p className="leading-8 text-slate-700">
          هذه الصفحة للمعلم (دكتور واحد) وللإدارة — حسابك الحالي دوره «طالب».
          حساب المعلم تنشئه إدارة المنصة فقط من لوحة الإدارة (/admin) وتصله بيانات الدخول على بريده —
          المعلم لا يستطيع إنشاء حسابه بنفسه.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/login" className="btn-primary">تسجيل الدخول كمعلم</Link>
        </div>
      </div>
    );
  }

  const students = listUsers().filter((u) => u.role === "student");
  const results = listResults();
  const reviewItems = teacherReviewItems();
  // نطاق المعلم: أدوات اللوحة مقيّدة بتخصيصه (المقرر والترم) — والإدارة بلا تقييد.
  // تقسيم الترمات: الترم الأول = الوحدات 1–5، والترم الثاني = الوحدات 6–10.
  const isAdmin = user.role === "admin";
  const assignments = teacherAssignments(user);
  const assignedTerms = (isAdmin ? [1, 2] : [...new Set(assignments.map((a) => a.term))]) as (1 | 2)[];
  const scopedUnits = ALL_UNITS.filter((u) => {
    const t = termOfUnit(u.id);
    return t !== null && assignedTerms.includes(t);
  });
  const visibleUnits = termTab === "all" ? scopedUnits : scopedUnits.filter((u) => termOfUnit(u.id) === termTab);
  // الوحدة الفعّالة في النماذج — إن لم تكن الوحدة المختارة داخل النطاق نأخذ أول وحدة فيه.
  const addUnitId = visibleUnits.some((u) => u.id === unitId) ? unitId : (visibleUnits[0]?.id ?? "unit-1");
  const uploadUnitIdEffective = visibleUnits.some((u) => u.id === uploadUnitId) ? uploadUnitId : (visibleUnits[0]?.id ?? "unit-1");
  // عناصر المراجعة داخل النطاق — عناصر القصة والمعاصر على مستوى المقرر فتظهر لكل الترمات.
  const scopedReviewItems = reviewItems.filter((item) => {
    const uid = unitIdOfReviewItem(item.id);
    return !uid || scopedUnits.some((u) => u.id === uid);
  });
  const visibleReviewItems = reviewItems.filter((item) => {
    const uid = unitIdOfReviewItem(item.id);
    return !uid || visibleUnits.some((u) => u.id === uid);
  });
  const pending = scopedReviewItems.filter((i) => !statusOf(i.id)).length;
  const approved = scopedReviewItems.filter((i) => statusOf(i.id)?.status === "approved").length;
  const reviewed = scopedReviewItems.filter((i) => statusOf(i.id)?.status === "reviewed").length;
  const myLessons = listLessons().filter((l) => l.createdBy === user.email && scopedUnits.some((u) => u.id === l.unitId));
  const myVideos = listTeacherVideos().filter((v) => v.createdBy === user.email && scopedUnits.some((u) => u.id === v.unitId));

  return (
    <div className="space-y-8" key={refresh}>
      <div>
        <span className="badge-gold">لوحة المعلم — دكتور واحد</span>
        <h1 className="mt-2 text-3xl font-black text-brand-900 md:text-4xl">لوحة المعلم — {user.name}</h1>
        <p className="font-bold text-muted">صفحة إدارة المعلم: تضيف الدروس، وتراجع كل محتوى المقرر، وترفع فيديو الشرح، وتتابع أداء الطلاب.</p>
        {user.role === "admin" && (
          <p className="mt-3 rounded-2xl border border-brand-300 bg-brand-50 p-3 text-sm font-black text-brand-800">
            ⚙️ أنت تدخل كإدارة (drhendy1@gmail.com) — لك كل صلاحيات المعلم هنا: إضافة الدروس ورفع الفيديوهات والمراجعة ومتابعة الطلاب، مثل المعلم تمامًا.
          </p>
        )}
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="طلاب مسجلون" value={`${students.length}`} sub="طالب على المنصة" />
        <StatCard label="عناصر محتوى بانتظار مراجعتك" value={`${pending}`} sub={`من أصل ${scopedReviewItems.length} عنصرًا في نطاقك`} />
        <StatCard label="عناصر معتمدة" value={`${approved}`} sub="اعتمدتها من محتوى المقرر" />
        <StatCard label="عناصر تمت مراجعتها" value={`${reviewed}`} sub="راجعتها كاملة ✓" />
      </section>

      {/* ===== مقرراتي — التخصيص بالمقرر والترم ===== */}
      <section className="card">
        <SectionHead eyebrow="تخصيصي" title="مقرراتي" sub={isAdmin ? "أنت تدخل كإدارة — ترى كل المقررات والترمين بلا تقييد." : "المقرر والترم المخصّصان لك من إدارة المنصة — أدوات هذه اللوحة (إضافة الدروس ورفع الفيديو والمراجعة) مقيّدة بهذا النطاق فقط."} />
        {isAdmin ? (
          <p className="text-base font-black text-brand-900">اللغة الإنجليزية — ثانية ثانوي بكالوريا — الترم الأول والترم الثاني (كل الوحدات 1–10).</p>
        ) : (
          <ul className="space-y-2 text-base font-black text-brand-900">
            {assignments.map((a, i) => (
              <li key={i} className="row-item">
                <span>{formatAssignments([a])}</span>
                <span className="badge-gold">{a.term === 1 ? "الوحدات 1–5" : "الوحدات 6–10"}</span>
              </li>
            ))}
          </ul>
        )}
        {assignedTerms.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="اختيار الترم">
            <button type="button" onClick={() => setTermTab("all")} className={termTab === "all" ? "btn-primary px-4 py-2 text-sm" : "btn-ghost px-4 py-2 text-sm"}>كل الترمين</button>
            <button type="button" onClick={() => setTermTab(1)} className={termTab === 1 ? "btn-primary px-4 py-2 text-sm" : "btn-ghost px-4 py-2 text-sm"}>{TERM_LABEL[1]} — الوحدات 1–5</button>
            <button type="button" onClick={() => setTermTab(2)} className={termTab === 2 ? "btn-primary px-4 py-2 text-sm" : "btn-ghost px-4 py-2 text-sm"}>{TERM_LABEL[2]} — الوحدات 6–10</button>
          </div>
        )}
      </section>

      {/* ===== بطاقة صلاحيات المعلم ===== */}
      <section className="card-navy">
        <h2 className="text-xl font-black">صلاحيات المعلم</h2>
        <ul className="mt-3 list-disc space-y-2 pr-5 text-base leading-8 text-brand-100">
          {TEACHER_PERMISSIONS.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>

      {/* ===== إضافة درس جديد ===== */}
      <section className="card">
        <SectionHead eyebrow="إضافة محتوى" title="إضافة درس جديد" sub="الدرس الجديد يُحفظ فورًا ويظهر للطلاب في صفحة الوحدة بعلامة «أضافه المعلم»، مع ملخصه ورابط فيديو الشرح." />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addLesson({ unitId: addUnitId, titleEn: titleEn.trim(), titleAr: titleAr.trim(), summary: summary.trim(), videoUrl: videoUrl.trim(), videoMinutes: videoMinutes.trim() || "5–10 دقائق", createdBy: user.email });
            const unitTitle = ALL_UNITS.find((u) => u.id === addUnitId)?.titleEn ?? addUnitId;
            setLessonMsg(`تمت إضافة الدرس «${titleEn.trim()}» — ظهر دلوقتي في صفحة الوحدة (${unitTitle}).`);
            setTitleEn(""); setTitleAr(""); setSummary(""); setVideoUrl(""); setVideoMinutes("");
            setRefresh((r) => r + 1);
          }}
          className="grid gap-3 md:grid-cols-2"
        >
          <label className="text-sm font-black text-brand-900">الوحدة
            <select value={addUnitId} onChange={(e) => setUnitId(e.target.value)} className="input mt-1 w-full">
              {visibleUnits.map((u) => (
                <option key={u.id} value={u.id}>{u.titleAr} — {u.titleEn}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-black text-brand-900">مدة الفيديو
            <input value={videoMinutes} onChange={(e) => setVideoMinutes(e.target.value)} placeholder="مثال: 8 دقائق" className="input mt-1 w-full" />
          </label>
          <input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} placeholder="عنوان الدرس بالإنجليزية" dir="ltr" className="input" required />
          <input value={titleAr} onChange={(e) => setTitleAr(e.target.value)} placeholder="عنوان الدرس بالعربية" className="input" required />
          <textarea value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="ملخص الدرس — سطر أو سطران يشرحان فكرة الدرس للطالب" className="input md:col-span-2" rows={3} required />
          <input value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="رابط فيديو الشرح (اختياري — مثال: رابط يوتيوب أو ملف فيديو)" dir="ltr" className="input md:col-span-2" />
          <button className="btn-primary md:col-span-2">إضافة الدرس</button>
        </form>
        {lessonMsg && <p className="mt-3 text-sm font-black text-brand-800">{lessonMsg}</p>}
        <h3 className="mt-6 text-lg font-black text-brand-900">دروس أضفتها ({myLessons.length})</h3>
        {myLessons.length === 0 ? (
          <p className="mt-2 text-sm font-bold text-muted">لسه ما أضفتش دروس — أول درس تضيفه يظهر هنا وفي صفحة الوحدة.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {myLessons.map((l) => (
              <li key={l.id} className="row-item">
                <span>{l.titleEn} — {l.titleAr}</span>
                <span className="badge-gold">درس أضافه المعلم</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <SectionHead eyebrow="رفع المحتوى" title="فيديو شرح مرتبط بدرس" sub="اختر الوحدة ثم الدرس، وارفع ملف فيديو (Supabase Storage — bucket lesson-videos) أو سجّل رابط فيديو. يُحفظ فورًا ويرتبط بالدرس ويظهر مشغَّلًا في صفحته." />
        {!supabaseConfigured() && (
          <p className="mb-3 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-sm font-black text-amber-800">
            ⚠️ رفع ملف الفيديو متوقف الآن: Supabase غير مضبوط بعد. فعّل Supabase وأنشئ bucket باسم lesson-videos (الخطوات خطوة بخطوة في README.md) لرفع الملفات — وفي الوقت الحالي تقدر تسجّل رابط فيديو ويرتبط بالدرس فورًا.
          </p>
        )}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const unit = ALL_UNITS.find((u) => u.id === uploadUnitIdEffective);
            const lesson = unit?.lessons.find((l) => l.id === uploadLessonId);
            if (!lesson) { setUploadMsg("اختار الدرس أولًا."); return; }
            setUploadMsg("");
            setUploadedUrl("");
            // رفع ملف فيديو — يحتاج Supabase مضبوطًا.
            if (uploadFile) {
              if (!supabaseConfigured()) {
                setUploadMsg("رفع الملف يحتاج Supabase مضبوطًا وbucket باسم lesson-videos — فعّلهما أولًا، أو سجّل رابط فيديو بدلًا من ذلك. الفيديو لم يُرفع.");
                return;
              }
              setUploading(true);
              const res = await uploadLessonVideo(uploadFile, uploadLessonId);
              setUploading(false);
              if (!res.ok) { setUploadMsg(res.error ?? "تعذّر رفع الفيديو."); return; }
              saveTeacherVideo({ unitId: uploadUnitIdEffective, lessonId: uploadLessonId, lessonTitle: lesson.titleEn, videoUrl: res.url, storagePath: res.path, status: "uploaded", createdBy: user.email });
              setUploadedUrl(res.url ?? "");
              setUploadMsg(`تم رفع الفيديو بنجاح وربطه بدرس «${lesson.titleEn}» — يظهر مشغَّلًا في صفحة الدرس فورًا.`);
              setUploadFile(null);
              setRefresh((r) => r + 1);
              return;
            }
            // تسجيل رابط فيديو فقط — يعمل حتى من دون Supabase.
            if (uploadLink.trim()) {
              saveTeacherVideo({ unitId: uploadUnitIdEffective, lessonId: uploadLessonId, lessonTitle: lesson.titleEn, videoUrl: uploadLink.trim(), status: "link", createdBy: user.email });
              setUploadedUrl(uploadLink.trim());
              setUploadMsg(`تم حفظ رابط الفيديو وربطه بدرس «${lesson.titleEn}» — يظهر مشغَّلًا في صفحة الدرس فورًا.`);
              setUploadLink("");
              setRefresh((r) => r + 1);
              return;
            }
            setUploadMsg("اختار ملف فيديو أو سجّل رابط فيديو أولًا.");
          }}
          className="grid gap-3 md:grid-cols-2"
        >
          <label className="text-sm font-black text-brand-900">الوحدة
            <select
              value={uploadUnitIdEffective}
              onChange={(e) => {
                const u = ALL_UNITS.find((x) => x.id === e.target.value);
                setUploadUnitId(e.target.value);
                setUploadLessonId(u?.lessons[0]?.id ?? "");
              }}
              className="input mt-1 w-full"
            >
              {visibleUnits.map((u) => (
                <option key={u.id} value={u.id}>{u.titleAr} — {u.titleEn}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-black text-brand-900">الدرس
            <select value={uploadLessonId} onChange={(e) => setUploadLessonId(e.target.value)} className="input mt-1 w-full" required>
              {(ALL_UNITS.find((u) => u.id === uploadUnitIdEffective)?.lessons ?? []).map((l) => (
                <option key={l.id} value={l.id}>{l.titleEn} — {l.titleAr}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-black text-brand-900">ملف فيديو من جهازك
            <input
              type="file"
              accept="video/*"
              className="input mt-1 w-full"
              onChange={(e) => setUploadFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <label className="text-sm font-black text-brand-900">أو رابط فيديو (يوتيوب / ملف مباشر)
            <input value={uploadLink} onChange={(e) => setUploadLink(e.target.value)} placeholder="https://…" dir="ltr" className="input mt-1 w-full" />
          </label>
          <button className="btn-primary md:col-span-2" disabled={uploading}>{uploading ? "جارٍ الرفع…" : "حفظ الفيديو وربطه بالدرس"}</button>
        </form>
        {uploadMsg && <p className="mt-3 text-sm font-black text-brand-800">{uploadMsg}</p>}
        {uploadedUrl && (
          <p className="mt-2 break-all text-sm font-bold text-muted" dir="ltr">{uploadedUrl}</p>
        )}
        <h3 className="mt-6 text-lg font-black text-brand-900">فيديوهاتي ({myVideos.length})</h3>
        {myVideos.length === 0 ? (
          <p className="mt-2 text-sm font-bold text-muted">لسه ما رفعتش فيديوهات — أول فيديو ترفعه أو تسجّل رابطه يظهر هنا وفي صفحة الدرس.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {myVideos.map((v) => {
              const unitTitle = ALL_UNITS.find((u) => u.id === v.unitId);
              return (
                <li key={v.id} className="row-item">
                  <span>{unitTitle?.titleAr ?? v.unitId} — {v.lessonTitle}</span>
                  <span className="flex flex-wrap items-center gap-2">
                    <span className={`badge ${v.status === "uploaded" ? "bg-green-100 text-green-800" : "bg-brand-50 text-brand-700"}`}>{v.status === "uploaded" ? "📤 مرفوع" : "🔗 رابط"}</span>
                    <span className="text-xs text-muted">{new Date(v.createdAt).toLocaleDateString("ar-EG")}</span>
                    {v.videoUrl && <a href={v.videoUrl} target="_blank" rel="noreferrer" className="text-brand-600 hover:text-brand-700">مشاهدة ←</a>}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* ===== زر مراجعة المعلم — كل محتوى المقرر ===== */}
      <section className="rounded-3xl border-2 border-gold-400 bg-amber-50/60 p-6 shadow-lift md:p-8">
        <span className="badge-gold">🔍 زر مراجعة المعلم للمحتوى</span>
        <h2 className="mt-2 text-2xl font-black text-brand-900 md:text-3xl">مراجعة محتوى مقرراتك</h2>
        <p className="mt-1 font-bold text-muted">القائمة أدناه مقيّدة بنطاق تخصيصك ({isAdmin ? "الإدارة ترى كل المحتوى" : formatAssignments(assignments)}) — لكل عنصر ثلاثة أزرار: اعتماد، أو طلب تعديلات، أو «✓ تمت المراجعة» للعنصر الذي راجعته كاملًا — وملاحظة للمساعد (اختياري). القائمة تشمل كل درس (الملخص، نص القراءة، صور الشروح، بنك الأسئلة، الاختبار التفاعلي، سؤال JRE، الواجب المنزلي)، والتقييم الأسبوعي واختبار الوحدة، وملخص القصة وأسئلتها. راجع كل عنصر قبل أن يعتمد نهائيًا في المنصة.</p>
        <div className="mt-5 space-y-3">
          {visibleReviewItems.map((item) => {
            const st = statusOf(item.id);
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-lg font-black text-brand-900">{item.title}</p>
                  <span className={`badge ${reviewBadgeClass(st?.status)}`}>{reviewStatusLabel(st?.status ?? "pending")}</span>
                </div>
                {st?.note && <p className="mt-1 text-sm font-bold text-muted">ملاحظتك: {st.note}</p>}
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
