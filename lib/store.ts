// مخزن المنصة — الوضع المحلي (متصفح الطالب) مع ربط Supabase الفعلي.
// نفس نمط بداية براند: من دون إعداد Supabase يعمل الموقع في وضع تجريبي
// محلي آمن، وعند ضبط متغيرات البيئة وتشغيل supabase/migration.sql
// تُحفظ الحسابات والتقدم والنتائج والمدفوعات والأكواد في Supabase
// (جداول profiles/courses/units/lessons/enrollments/access_codes/
// payments/quiz_results/lesson_progress/teacher_reviews/custom_lessons
// + bucket lesson-videos للفيديو).
// القاعدة الذهبية هنا: المخزن المحلي (localStorage) هو «نموذج القراءة»
// الذي تقرأ منه كل الصفحات فورًا وبلا انتظار، وSupabase هو «مصدر الحقيقة
// المشترك» — كل كتابة تُحفظ محليًا أولًا ثم تُدفع إلى Supabase في الخلفية،
// وكل قراءة تسحب نسخة جديدة من Supabase في الخلفية وتدمجها محليًا.
// بهذا لا تنكسر أي صفحة إن تأخر الشبكة أو غابت المفاتيح.
// لا تُحفظ كلمات مرور صريحة أبدًا — تُحفظ بصمتها فقط (SHA-256 محليًا،
// وSupabase Auth يجزّئها هو من جهته عند إنشاء الحساب).
import { UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5, UNIT_6, UNIT_7, UNIT_8, UNIT_9, UNIT_10, STORY, WEEKLY_MODELS, WEEKLY_MODELS_2, WEEKLY_MODELS_3, WEEKLY_MODELS_4, WEEKLY_MODELS_5, WEEKLY_MODELS_6, WEEKLY_MODELS_7, WEEKLY_MODELS_8, WEEKLY_MODELS_9, WEEKLY_MODELS_10, TEACHER_COURSES, ENGLISH_COURSE_ID, type TeacherAssignment, type TermId } from "./data";
import { MOASSER_STORY_CHAPTERS, MOASSER_APPENDIX, MOASSER_WRITING, MOASSER_REVIEWS } from "./moasser-data";
import { getSupabase, supabaseConfigured } from "./supabase";

export type Role = "student" | "teacher" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  createdAt: string;
  // حالة تفعيل البريد — خاصة بالمعلم المسجَّل بنفسه:
  // false = بانتظار التفعيل من بريده (لا يدخل قبل التفعيل)،
  // true أو غير موجود = مفعّل (توافق خلفي مع الحسابات القديمة).
  activated?: boolean;
  // تخصيص المعلم بالمقرر والترم — قائمة بعناصر { courseId, term }.
  // معلم بلا تخصيص محفوظ يأخذ افتراضيًا المقرر الإنجليزي + الترم الأول
  // (انظر teacherAssignments أدناه). الإدارة لا تُقيَّد بتخصيص.
  assignments?: TeacherAssignment[];
};

export type Enrollment = {
  id: string;
  userEmail: string;
  scope: "lesson" | "unit" | "term" | "revision";
  lessonId?: string;
  unitId?: string;
  price: number;
  code: string;
  createdAt: string;
};

export type AccessCode = {
  code: string;
  ownerEmail: string;
  scope: string;
  deviceId: string | null;
  deviceType: string | null;
  createdAt: string;
};

export type Payment = {
  id: string;
  userEmail: string;
  scope: string;
  amount: number;
  method: string;
  status: "demo" | "paid";
  code: string;
  createdAt: string;
};

export type QuizResult = {
  id: string;
  userEmail: string;
  quizId: string;
  correct: number;
  total: number;
  percent: number;
  createdAt: string;
};

export type Review = {
  id: string;
  itemId: string;
  itemTitle: string;
  status: "pending" | "approved" | "changes" | "reviewed";
  note: string;
  by: string;
  createdAt: string;
};

// درس يضيفه المعلم بنفسه — يُحفظ في المخزن المحلي (ولاحقًا في Supabase)،
// ولا يُكتب في lib/data.ts حتى لا يختلط بالمحتوى التعليمي الموثق من الكتب.
export type CustomLesson = {
  id: string;
  unitId: string;
  titleEn: string;
  titleAr: string;
  summary: string;
  videoUrl: string;
  videoMinutes: string;
  createdBy: string;
  createdAt: string;
};

export const ADMIN_EMAIL = "drhendy1@gmail.com";
const KEY = "bacaloria-eng-v1";
const DEVICE_KEY = "bacaloria-eng-device";

// فيديو شرح يرفعه المعلم ويربطه بدرس محدد — يُحفظ في المخزن المحلي
// (ولاحقًا في Supabase)، ويظهر مشغَّلًا حقيقيًا في صفحة الدرس.
// status: "uploaded" = رُفع ملف إلى Supabase Storage، "link" = سُجِّل رابط فيديو فقط.
export type TeacherVideo = {
  id: string;
  unitId: string;
  lessonId: string;
  lessonTitle: string;
  videoUrl?: string;
  storagePath?: string;
  status: "uploaded" | "link";
  createdBy: string;
  createdAt: string;
};

type DB = {
  users: (User & { passHash: string })[];
  sessionEmail: string | null;
  enrollments: Enrollment[];
  codes: AccessCode[];
  payments: Payment[];
  results: QuizResult[];
  reviews: Review[];
  customLessons: CustomLesson[];
  teacherVideos: TeacherVideo[];
  completedLessons: Record<string, string[]>; // email -> lessonIds
  // رموز تفعيل محلية (الوضع التجريبي بلا Supabase): رمز لمرة واحدة لكل معلم بانتظار التفعيل.
  activationTokens: { token: string; email: string; createdAt: string }[];
  // إخفاء الإدارة: معرّفات دروس ووحدات مدمجة أخفاها مدير النظام عن الطلاب
  // (بلا حذف محتوى الكتب من الكود — تُستعاد بزر «إظهار» من /admin).
  hiddenLessons: string[];
  hiddenUnits: string[];
  // بريدات حسابات حذفها مدير النظام — لا تدخل ولا تُعاد إنشاؤها ذاتيًا أبدًا؛
  // وإعادة إنشائها من /admin فقط ترفع الحذف عنها.
  deletedEmails: string[];
};

function emptyDB(): DB {
  return { users: [], sessionEmail: null, enrollments: [], codes: [], payments: [], results: [], reviews: [], customLessons: [], teacherVideos: [], completedLessons: {}, activationTokens: [], hiddenLessons: [], hiddenUnits: [], deletedEmails: [] };
}

export function loadDB(): DB {
  if (typeof window === "undefined") return emptyDB();
  try {
    const raw = localStorage.getItem(KEY);
    const db: DB = raw ? { ...emptyDB(), ...JSON.parse(raw) } : emptyDB();
    // سحب خفيف من Supabase في الخلفية (مقيّد بزمن) حتى تظهر للطالب
    // بياناته المشتركة — دروس المعلم ومراجعاته ونتائجه — من أي جهاز.
    void maybePullFromSupabase();
    return db;
  } catch {
    return emptyDB();
  }
}

function saveDB(db: DB) {
  localStorage.setItem(KEY, JSON.stringify(db));
  window.dispatchEvent(new Event("bacaloria-store-change"));
}

export function getDevice(): { id: string; type: string } {
  if (typeof window === "undefined") return { id: "", type: "لاب" };
  let raw = localStorage.getItem(DEVICE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // fallthrough
    }
  }
  const isPhone = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  const d = { id: `dev-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`, type: isPhone ? "تليفون" : "لاب" };
  localStorage.setItem(DEVICE_KEY, JSON.stringify(d));
  return d;
}

export async function hashPass(pass: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`bacaloria-eng:${pass}`));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ===================== طبقة Supabase =====================
// كل الدوال هنا «أطلق وانسَ» (fire-and-forget) أو اختيارية: فشل الشبكة
// أو غياب المفاتيح لا يكسر الصفحة أبدًا — يبقى المخزن المحلي شغالًا.

/** هل Supabase مضبوط (متغيرات البيئة موجودة)؟ */
export function isSupabaseMode(): boolean {
  return supabaseConfigured();
}

/** معرّف مستخدم Supabase Auth الحالي (من الجلسة)، أو null. */
async function currentAuthUid(): Promise<string | null> {
  const client = getSupabase();
  if (!client) return null;
  try {
    const { data } = await client.auth.getSession();
    return data.session?.user.id ?? null;
  } catch {
    return null;
  }
}

/** إدخال/تحديث صف المستخدم في جدول profiles (يحتاج جلسة Supabase). */
async function upsertProfile(user: User, uid: string): Promise<void> {
  const client = getSupabase();
  if (!client) return;
  const { error } = await client.from("profiles").upsert({
    id: uid,
    email: user.email,
    display_name: user.name,
    phone: user.phone,
    role: user.role,
    assignments: user.assignments ?? [],
  });
  if (error) console.warn("تعذّر حفظ الملف في Supabase:", error.message);
}

/** دفع صف إلى جدول Supabase في الخلفية — أي خطأ يُسجَّل فقط ولا يكسر شيئًا. */
function pushToSupabase(work: () => Promise<unknown>): void {
  if (!supabaseConfigured()) return;
  void work().catch((e) => console.warn("تعذّرت المزامنة مع Supabase:", e instanceof Error ? e.message : e));
}

// ---------- السحب من Supabase ودمجه محليًا ----------
let lastPullAt = 0;
let pullRunning = false;
const PULL_INTERVAL_MS = 60_000; // سحب جديد كل دقيقة على الأكثر

function maybePullFromSupabase(): void {
  if (typeof window === "undefined" || pullRunning) return;
  if (!supabaseConfigured()) return;
  if (Date.now() - lastPullAt < PULL_INTERVAL_MS) return;
  void syncFromSupabase();
}

/**
 * يسحب البيانات المشتركة من Supabase ويدمجها في المخزن المحلي
 * (المحلي يبقى للقراءة الفورية، وSupabase مصدر الحقيقة المشترك).
 * يُستدعى تلقائيًا من loadDB (مقيّد بدقيقة)، ويمكن استدعاؤه يدويًا.
 */
export async function syncFromSupabase(): Promise<void> {
  const client = getSupabase();
  if (!client || typeof window === "undefined" || pullRunning) return;
  pullRunning = true;
  lastPullAt = Date.now();
  try {
    const { data: sess } = await client.auth.getSession().catch(() => ({ data: { session: null } }));
    const authed = Boolean(sess?.session);

    // الجداول العامة (قراءة للجميع): الملفات ودروس المعلم وعناصر الإخفاء.
    const [profilesRes, lessonsRes, hiddenRes] = await Promise.all([
      client.from("profiles").select("id,email,display_name,phone,role,assignments,created_at"),
      client.from("custom_lessons").select("id,unit_id,title_en,title_ar,summary,video_url,video_minutes,created_by,created_at"),
      client.from("hidden_items").select("kind,item_id"),
    ]);
    if (profilesRes.error) console.warn("تعذّر سحب الملفات:", profilesRes.error.message);
    if (lessonsRes.error) console.warn("تعذّر سحب دروس المعلم:", lessonsRes.error.message);
    if (hiddenRes.error) console.warn("تعذّر سحب عناصر الإخفاء:", hiddenRes.error.message);

    // الجداول الخاصة بالمستخدم (تحتاج جلسة): المراجعات والنتائج والتقدم والاشتراكات.
    let reviewsRes: { data: unknown; error: { message: string } | null } = { data: null, error: null };
    let resultsRes: { data: unknown; error: { message: string } | null } = { data: null, error: null };
    let progressRes: { data: unknown; error: { message: string } | null } = { data: null, error: null };
    let enrollRes: { data: unknown; error: { message: string } | null } = { data: null, error: null };
    let codesRes: { data: unknown; error: { message: string } | null } = { data: null, error: null };
    let paymentsRes: { data: unknown; error: { message: string } | null } = { data: null, error: null };
    if (authed) {
      [reviewsRes, resultsRes, progressRes, enrollRes, codesRes, paymentsRes] = await Promise.all([
        client.from("teacher_reviews").select("id,item_id,item_title,status,note,by_email,created_at"),
        client.from("quiz_results").select("id,user_email,quiz_id,correct,total,percent,created_at"),
        client.from("lesson_progress").select("user_email,lesson_id,completed"),
        client.from("enrollments").select("id,user_email,scope,lesson_id,unit_id,price,code,created_at"),
        client.from("access_codes").select("code,owner_email,scope,device_id,device_type,created_at"),
        client.from("payments").select("id,user_email,scope,amount,method,status,code,created_at"),
      ]);
    }

    const raw = localStorage.getItem(KEY);
    const db: DB = raw ? { ...emptyDB(), ...JSON.parse(raw) } : emptyDB();
    const before = JSON.stringify(db);

    // الملفات: دمج بالبريد — يُحدَّث الاسم والتليفون والدور والتخصيص، وتبقى بصمة كلمة المرور المحلية.
    type ProfileRow = { id: string; email: string; display_name: string; phone: string; role: Role; assignments?: unknown; created_at: string };
    for (const p of (profilesRes.data as ProfileRow[] | null) ?? []) {
      const existing = db.users.find((u) => u.email === p.email.toLowerCase());
      if (existing) {
        existing.id = p.id;
        existing.name = p.display_name || existing.name;
        existing.phone = p.phone || existing.phone;
        existing.role = p.role;
        if (Array.isArray(p.assignments)) existing.assignments = normalizeAssignments(p.assignments as TeacherAssignment[]);
      } else {
        db.users.push({
          id: p.id,
          name: p.display_name || p.email,
          email: p.email.toLowerCase(),
          phone: p.phone || "",
          role: p.role,
          assignments: Array.isArray(p.assignments) ? normalizeAssignments(p.assignments as TeacherAssignment[]) : undefined,
          createdAt: p.created_at || new Date().toISOString(),
          passHash: "",
        });
      }
    }

    // دروس المعلم: دمج بالمعرّف (المعرّف نفسه يُدفع إلى Supabase عند الإضافة).
    type CustomLessonRow = { id: string; unit_id: string; title_en: string; title_ar: string; summary: string; video_url: string; video_minutes: string; created_by: string; created_at: string };
    for (const l of (lessonsRes.data as CustomLessonRow[] | null) ?? []) {
      const row: CustomLesson = {
        id: l.id, unitId: l.unit_id, titleEn: l.title_en, titleAr: l.title_ar,
        summary: l.summary ?? "", videoUrl: l.video_url ?? "", videoMinutes: l.video_minutes ?? "",
        createdBy: l.created_by, createdAt: l.created_at,
      };
      const i = db.customLessons.findIndex((x) => x.id === row.id);
      if (i >= 0) db.customLessons[i] = row;
      else db.customLessons.push(row);
    }

    // مراجعات المعلم: دمج بمعرّف العنصر — نسخة Supabase هي الأحدث المشتركة.
    type ReviewRow = { id: string; item_id: string; item_title: string; status: Review["status"]; note: string; by_email: string; created_at: string };
    for (const r of (reviewsRes.data as ReviewRow[] | null) ?? []) {
      const row: Review = { id: r.id, itemId: r.item_id, itemTitle: r.item_title, status: r.status, note: r.note ?? "", by: r.by_email, createdAt: r.created_at };
      const i = db.reviews.findIndex((x) => x.itemId === row.itemId);
      if (i >= 0) db.reviews[i] = row;
      else db.reviews.push(row);
    }

    // نتائج الاختبارات: دمج بمفتاح (البريد + الاختبار + وقت الإنشاء) لأن المعرّف يتولد من جديد في Supabase.
    type ResultRow = { id: string; user_email: string; quiz_id: string; correct: number; total: number; percent: number; created_at: string };
    for (const r of (resultsRes.data as ResultRow[] | null) ?? []) {
      const key = `${r.user_email}|${r.quiz_id}|${r.created_at}`;
      const exists = db.results.some((x) => `${x.userEmail}|${x.quizId}|${x.createdAt}` === key);
      if (!exists) {
        db.results.push({ id: r.id, userEmail: r.user_email, quizId: r.quiz_id, correct: r.correct, total: r.total, percent: r.percent, createdAt: r.created_at });
      }
    }

    // تقدم الدروس: دمج بمفتاح (البريد + الدرس).
    type ProgressRow = { user_email: string; lesson_id: string; completed: boolean };
    for (const p of (progressRes.data as ProgressRow[] | null) ?? []) {
      if (!p.completed) continue;
      const list = db.completedLessons[p.user_email] ?? [];
      if (!list.includes(p.lesson_id)) db.completedLessons[p.user_email] = [...list, p.lesson_id];
    }

    // الاشتراكات والمدفوعات: دمج بالكود (الكود نفسه يُدفع إلى Supabase عند الإنشاء).
    type EnrollmentRow = { id: string; user_email: string; scope: Enrollment["scope"]; lesson_id: string | null; unit_id: string | null; price: number; code: string; created_at: string };
    for (const e of (enrollRes.data as EnrollmentRow[] | null) ?? []) {
      if (db.enrollments.some((x) => x.code === e.code)) continue;
      db.enrollments.push({
        id: e.id, userEmail: e.user_email, scope: e.scope,
        lessonId: e.lesson_id ?? undefined, unitId: e.unit_id ?? undefined,
        price: e.price, code: e.code, createdAt: e.created_at,
      });
    }
    type CodeRow = { code: string; owner_email: string; scope: string; device_id: string | null; device_type: string | null; created_at: string };
    for (const c of (codesRes.data as CodeRow[] | null) ?? []) {
      const i = db.codes.findIndex((x) => x.code === c.code);
      const row: AccessCode = { code: c.code, ownerEmail: c.owner_email, scope: c.scope, deviceId: c.device_id, deviceType: c.device_type, createdAt: c.created_at };
      if (i >= 0) db.codes[i] = row;
      else db.codes.push(row);
    }
    type PaymentRow = { id: string; user_email: string; scope: string; amount: number; method: string; status: Payment["status"]; code: string; created_at: string };
    for (const p of (paymentsRes.data as PaymentRow[] | null) ?? []) {
      if (db.payments.some((x) => x.code === p.code && x.amount === p.amount)) continue;
      db.payments.push({ id: p.id, userEmail: p.user_email, scope: p.scope, amount: p.amount, method: p.method, status: p.status, code: p.code, createdAt: p.created_at });
    }

    // عناصر الإخفاء: دمج بمفتاح (النوع + المعرّف) — نسخة Supabase هي الأحدث المشتركة.
    type HiddenRow = { kind: "lesson" | "unit"; item_id: string };
    for (const h of (hiddenRes.data as HiddenRow[] | null) ?? []) {
      const list = h.kind === "lesson" ? (db.hiddenLessons ?? []) : (db.hiddenUnits ?? []);
      if (!list.includes(h.item_id)) list.push(h.item_id);
      if (h.kind === "lesson") db.hiddenLessons = list;
      else db.hiddenUnits = list;
    }

    if (JSON.stringify(db) !== before) saveDB(db);
  } catch (e) {
    console.warn("تعذّرت المزامنة مع Supabase:", e instanceof Error ? e.message : e);
  } finally {
    pullRunning = false;
  }
}

// ---------- رفع فيديو الدرس إلى bucket lesson-videos ----------
export async function uploadLessonVideo(
  file: File,
  lessonId: string,
): Promise<{ ok: boolean; url?: string; path?: string; error?: string }> {
  const client = getSupabase();
  if (!client) {
    return { ok: false, error: "Supabase غير مضبوط بعد — فعّل Supabase وأنشئ bucket باسم lesson-videos أولًا (الخطوات في README). الفيديو لم يُرفع." };
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_") || "lesson-video";
  const path = `${lessonId}/${Date.now()}-${safeName}`;
  const { error } = await client.storage.from("lesson-videos").upload(path, file, {
    contentType: file.type || undefined,
    upsert: false,
  });
  if (error) {
    const missingBucket = /bucket not found|not found/i.test(error.message);
    return {
      ok: false,
      error: missingBucket
        ? "الـ bucket باسم lesson-videos غير موجود — أنشئه من Supabase ← Storage باسم lesson-videos (public) ثم أعد الرفع."
        : `تعذّر رفع الفيديو: ${error.message}`,
    };
  }
  const { data } = client.storage.from("lesson-videos").getPublicUrl(path);
  // حفظ الرابط على صف الدرس في جدول lessons ليُربط بالصفحة لاحقًا.
  void client.from("lessons").update({ video_url: data.publicUrl }).eq("id", lessonId)
    .then(({ error: updateError }) => {
      if (updateError) console.warn("تعذّر حفظ رابط الفيديو على الدرس:", updateError.message);
    });
  return { ok: true, url: data.publicUrl, path };
}

export function currentUser(): User | null {
  const db = loadDB();
  if (!db.sessionEmail) return null;
  return db.users.find((u) => u.email === db.sessionEmail) ?? null;
}

export type SignUpResult = { ok: boolean; error?: string };

// إنشاء حساب طالب فقط — من صفحة التسجيل العامة.
// حساب المعلم لا يُنشأ من هنا إطلاقًا؛ تنشئه إدارة المنصة فقط من /admin
// (createTeacherAccount) وتصله بيانات الدخول على بريده.
// بريد الإدارة (drhendy1@gmail.com) يبقى دور «إدارة» تلقائيًا.
export async function signUp(
  name: string,
  email: string,
  phone: string,
  pass: string,
): Promise<SignUpResult> {
  const db = loadDB();
  const clean = email.trim().toLowerCase();
  // حساب حذفه مدير النظام لا يُعاد إنشاؤه ذاتيًا أبدًا.
  if ((db.deletedEmails ?? []).includes(clean)) return { ok: false, error: "هذا الحساب محذوف — تواصل مع إدارة المنصة." };
  if (!name.trim()) return { ok: false, error: "اكتب اسمك أولًا." };
  if (!clean.includes("@")) return { ok: false, error: "اكتب بريدًا صحيحًا." };
  if (db.users.some((u) => u.email === clean)) return { ok: false, error: "هذا البريد مسجل بالفعل — سجّل الدخول." };
  if (pass.length < 6) return { ok: false, error: "كلمة المرور 6 أحرف على الأقل." };
  const role: Role = clean === ADMIN_EMAIL ? "admin" : "student";
  const user: User & { passHash: string } = {
    id: `u-${Date.now().toString(36)}`,
    name: name.trim(),
    email: clean,
    phone: phone.trim(),
    role,
    activated: true,
    createdAt: new Date().toISOString(),
    passHash: await hashPass(pass),
  };
  const client = getSupabase();
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const emailRedirectTo = origin ? `${origin}/activate` : undefined;


  // ---- طالب أو إدارة: كما كان — إنشاء فوري وجلسة فورية (بلا تأكيد بريد) ----
  if (client) {
    try {
      const { data, error } = await client.auth.signUp({
        email: clean,
        password: pass,
        options: { emailRedirectTo },
      });
      if (error) {
        if (/already registered|already exists|user already/i.test(error.message)) {
          return { ok: false, error: "هذا البريد مسجل بالفعل — سجّل الدخول." };
        }
        console.warn("تعذّر إنشاء الحساب في Supabase Auth، سيُنشأ محليًا فقط:", error.message);
      } else if (data.user) {
        user.id = data.user.id;
        // مع إيقاف «Confirm email» تكون الجلسة موجودة فورًا فيُحفظ الملف؛
        // وإن كان التأكيد مفعّلًا يفشل الحفظ بهدوء ويُرحَّل عند أول دخول.
        if (data.session) await upsertProfile(user, data.user.id);
      }
    } catch (e) {
      console.warn("تعذّر إنشاء الحساب في Supabase Auth، سيُنشأ محليًا فقط:", e instanceof Error ? e.message : e);
    }
  }
  db.users.push(user);
  db.sessionEmail = clean;
  saveDB(db);
  return { ok: true };
}

// إنشاء حساب معلم — من لوحة الإدارة فقط، وليس من صفحة التسجيل العامة.
// حساب المعلم الواحد للدكتور نفسه. لا يغيّر الجلسة الحالية (جلسة الإدارة).
// يُنشأ مفعّلًا مباشرة لأن الإدارة تحققت من بريده بنفسها — بلا انتظار بريد تأكيد.
// ملاحظة Supabase: إنشاء حساب Auth جديد من المتصفح كان سيبدّل جلسة الإدارة
// بجلسة المعلم، لذلك يُنشأ الحساب محليًا هنا، ويُرحَّل تلقائيًا إلى
// Supabase Auth + جدول profiles عند أول دخول للمعلم من /login.
export async function createTeacherAccount(name: string, email: string, phone: string, pass: string, assignments?: TeacherAssignment[]): Promise<{ ok: boolean; error?: string }> {
  const db = loadDB();
  const clean = email.trim().toLowerCase();
  if (!name.trim()) return { ok: false, error: "اكتب اسم المعلم أولًا." };
  if (!clean.includes("@")) return { ok: false, error: "اكتب بريدًا صحيحًا." };
  // إعادة إنشاء معلم محذوف من /admin ترفع الحذف عنه (قرار الإدارة).
  if ((db.deletedEmails ?? []).includes(clean)) db.deletedEmails = db.deletedEmails.filter((e) => e !== clean);
  if (db.users.some((u) => u.email === clean)) return { ok: false, error: "هذا البريد مسجل بالفعل — استخدم بريدًا آخر أو ارفع الحساب من القائمة." };
  if (pass.length < 6) return { ok: false, error: "كلمة المرور 6 أحرف على الأقل." };
  const user: User & { passHash: string } = {
    id: `u-${Date.now().toString(36)}`,
    name: name.trim(),
    email: clean,
    phone: phone.trim(),
    role: "teacher",
    activated: true,
    assignments: normalizeAssignments(assignments),
    createdAt: new Date().toISOString(),
    passHash: await hashPass(pass),
  };
  db.users.push(user);
  saveDB(db);
  return { ok: true };
}

// ---------- تفعيل حساب المعلم ----------
// مصدر الحقيقة للتفعيل مع Supabase هو بريد Auth المؤكد (email_confirmed_at)؛
// والمخزن المحلي يعكس الحالة في حقل activated (غير موجود = مفعّل — توافق خلفي).

/** تفعيل محلي برمز تجريبي (بلا Supabase): يتحقق من الرمز لمرة واحدة ويُفعّل الحساب. */
export function activateWithToken(token: string): { ok: boolean; email?: string; error?: string } {
  const db = loadDB();
  const rec = (db.activationTokens ?? []).find((t) => t.token === token.trim());
  if (!rec) return { ok: false, error: "رابط التفعيل غير صحيح أو مستخدم من قبل — أعد إنشاء حساب المعلم أو افتح رابط التفعيل من بريدك." };
  const user = db.users.find((u) => u.email === rec.email);
  if (!user) return { ok: false, error: "الحساب غير موجود — أنشئ حساب معلم أولًا." };
  user.activated = true;
  db.activationTokens = (db.activationTokens ?? []).filter((t) => t.token !== rec.token);
  saveDB(db);
  return { ok: true, email: user.email };
}

/** تثبيت التفعيل محليًا + إكمال الملف في Supabase (يحتاج جلسة). */
async function markActivatedLocal(email: string, uid?: string): Promise<void> {
  const db = loadDB();
  const user = db.users.find((u) => u.email === email.toLowerCase());
  if (!user) return;
  user.activated = true;
  saveDB(db);
  if (uid) await upsertProfile(user, uid);
}

/**
 * تفعيل عبر Supabase — تُستدعى من صفحة /activate:
 * 1) كود PKCE من رابط البريد (?code=...) يُبدَّل بجلسة،
 * 2) وإلا جلسة موجودة (التدفق الضمني من رابط البريد، أو جلسة التسجيل
 *    عند إيقاف «Confirm email») يقرأها supabase-js تلقائيًا.
 * لا تفتح جلسة محلية هنا — الصفحة تعرض النجاح وزر دخول.
 */
export async function activateViaSupabase(): Promise<{ ok: boolean; email?: string; error?: string }> {
  const client = getSupabase();
  if (!client || typeof window === "undefined") return { ok: false, error: "Supabase غير مضبوط — استخدم رابط التفعيل التجريبي." };
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  if (code) {
    const { data, error } = await client.auth.exchangeCodeForSession(code);
    if (!error && data.user?.email) {
      await markActivatedLocal(data.user.email, data.user.id);
      return { ok: true, email: data.user.email };
    }
    console.warn("تعذّر تبادل كود التفعيل:", error?.message);
  }
  try {
    const { data } = await client.auth.getSession();
    const session = data.session;
    const email = session?.user.email;
    if (session && email) {
      await markActivatedLocal(email, session.user.id);
      return { ok: true, email };
    }
  } catch (e) {
    console.warn("تعذّرت قراءة جلسة Supabase في صفحة التفعيل:", e instanceof Error ? e.message : e);
  }
  return { ok: false, error: "لم يصل رمز تأكيد — افتح رابط التفعيل من بريدك مرة أخرى، أو أعد إنشاء حساب المعلم." };
}

/** ترحيل حساب محلي قديم إلى Supabase Auth + profiles عند أول دخول ناجح محليًا. */
async function migrateLocalAccountToSupabase(email: string, pass: string, local: User & { passHash: string }): Promise<void> {
  const client = getSupabase();
  if (!client) return;
  try {
    const { data, error } = await client.auth.signUp({ email, password: pass });
    if (error || !data.user) return; // موجود أصلًا في Auth أو خطأ آخر — لا شيء نفعله
    if (data.session) await upsertProfile({ ...local, id: data.user.id }, data.user.id);
  } catch {
    // الترحيل اختياري — الدخول المحلي نجح أصلًا.
  }
}

export async function signIn(email: string, pass: string): Promise<{ ok: boolean; error?: string; role?: Role }> {
  const db = loadDB();
  const clean = email.trim().toLowerCase();
  // حساب حذفه مدير النظام لا يدخل أبدًا — حتى لو بقي حسابه في Supabase Auth.
  if ((db.deletedEmails ?? []).includes(clean)) return { ok: false, error: "هذا الحساب محذوف — تواصل مع إدارة المنصة." };
  const client = getSupabase();

  // مع Supabase: الدخول عبر Supabase Auth أولًا.
  if (client) {
    try {
      const { data, error } = await client.auth.signInWithPassword({ email: clean, password: pass });
      if (!error && data.user) {
        // معلم مسجَّل بنفسه لم يُفعَّل محليًا بعد لا يدخل قبل التفعيل —
        // حتى مع إيقاف «Confirm email» يبقى التفعيل شرطًا على هذا الجهاز.
        const pendingLocal = db.users.find((u) => u.email === clean);
        if (pendingLocal?.role === "teacher" && pendingLocal.activated === false) {
          return { ok: false, error: "فعّل حسابك من بريدك أولًا — افتح رابط التفعيل المرسل إلى بريدك." };
        }
        // جلب الملف (الدور والاسم) من profiles وتثبيته محليًا لتقرأه الصفحات فورًا.
        let role: Role = clean === ADMIN_EMAIL ? "admin" : "student";
        let displayName = clean;
        let phone = "";
        try {
          const { data: prof } = await client.from("profiles").select("display_name,phone,role").eq("id", data.user.id).maybeSingle();
          const p = prof as { display_name?: string; phone?: string; role?: Role } | null;
          if (p?.role) role = p.role;
          if (p?.display_name) displayName = p.display_name;
          if (p?.phone) phone = p.phone;
        } catch {
          // الملف غير موجود بعد — يُنشأ من البيانات المحلية أدناه.
        }
        const existing = db.users.find((u) => u.email === clean);
        const passHash = await hashPass(pass);
        if (existing) {
          existing.id = data.user.id;
          existing.role = role;
          existing.name = displayName !== clean ? displayName : existing.name;
          existing.phone = phone || existing.phone;
          existing.passHash = passHash;
          // دخول ناجح عبر Auth = بريد مؤكد في Auth — فعّل الحساب محليًا.
          existing.activated = true;
        } else {
          db.users.push({ id: data.user.id, name: displayName, email: clean, phone, role, activated: true, createdAt: new Date().toISOString(), passHash });
        }
        db.sessionEmail = clean;
        saveDB(db);
        // إن كان الملف ناقصًا في Supabase، أكمله الآن (الجلسة موجودة).
        const me = db.users.find((u) => u.email === clean);
        if (me) await upsertProfile(me, data.user.id);
        return { ok: true, role };
      }
      // «البريد غير مؤكد» في Auth: لا نرجع فورًا — نجرّب الدخول المحلي أدناه
      // (الطالب يدخل فورًا محليًا كما كان، والمعلم غير المفعّل يُرفض برسالة التفعيل).
      if (error && !/email not confirmed|not confirmed/i.test(error.message)) {
        console.warn("تعذّر الدخول عبر Supabase، سأجرّب الدخول المحلي:", error.message);
      }
    } catch (e) {
      console.warn("تعذّر الدخول عبر Supabase، سأجرّب الدخول المحلي:", e instanceof Error ? e.message : e);
    }
  }

  const user = db.users.find((u) => u.email === clean);
  if (!user) return { ok: false, error: "لا يوجد حساب بهذا البريد — أنشئ حسابًا أولًا." };
  if (user.passHash !== (await hashPass(pass))) return { ok: false, error: "كلمة المرور غير صحيحة." };
  // معلم غير مفعّل: يرفض الدخول برسالة واضحة حتى يفعّل حسابه من بريده.
  if (user.role === "teacher" && user.activated === false) {
    return { ok: false, error: "فعّل حسابك من بريدك أولًا — افتح رابط التفعيل المرسل إلى بريدك." };
  }
  db.sessionEmail = clean;
  saveDB(db);
  // حساب محلي قديم نجح دخوله — رحّله إلى Supabase Auth في الخلفية.
  if (client) void migrateLocalAccountToSupabase(clean, pass, user);
  return { ok: true, role: user.role };
}

export function signOut() {
  const client = getSupabase();
  if (client) void client.auth.signOut().catch(() => undefined);
  const db = loadDB();
  db.sessionEmail = null;
  saveDB(db);
}

// ---------- تخصيص المعلم بالمقرر والترم ----------
// التخصيص الافتراضي لمعلم بلا تخصيص محفوظ: المقرر الإنجليزي + الترم الأول.
export const DEFAULT_TEACHER_ASSIGNMENTS: TeacherAssignment[] = [{ courseId: ENGLISH_COURSE_ID, term: 1 }];

// تنظيف قائمة تخصيصات: مقررات موجودة وترم 1 أو 2 فقط، وبلا تكرار.
// قائمة فارغة أو غير صالحة تعود إلى التخصيص الافتراضي.
export function normalizeAssignments(list?: TeacherAssignment[] | null): TeacherAssignment[] {
  const seen = new Set<string>();
  const clean: TeacherAssignment[] = [];
  for (const a of list ?? []) {
    if (!a || typeof a.courseId !== "string") continue;
    const course = TEACHER_COURSES.find((c) => c.id === a.courseId);
    if (!course || (a.term !== 1 && a.term !== 2) || !course.terms.includes(a.term as TermId)) continue;
    const key = `${a.courseId}|${a.term}`;
    if (seen.has(key)) continue;
    seen.add(key);
    clean.push({ courseId: a.courseId, term: a.term });
  }
  return clean.length ? clean : [...DEFAULT_TEACHER_ASSIGNMENTS];
}

// تخصيصات معلم — الإدارة والطالب بلا تخصيص (الإدارة ترى كل شيء).
export function teacherAssignments(user: User | null | undefined): TeacherAssignment[] {
  if (!user || user.role !== "teacher") return [];
  return normalizeAssignments(user.assignments);
}

// معلمو مقرر وترم معينين — لعرض «معلم المقرر» في صفحة المقررات.
export function teachersForCourse(courseId: string, term: TermId): User[] {
  return loadDB().users.filter(
    (u) => u.role === "teacher" && teacherAssignments(u).some((a) => a.courseId === courseId && a.term === term),
  );
}

// تغيير تخصيص معلم موجود — من لوحة الإدارة فقط.
export function setTeacherAssignments(email: string, assignments: TeacherAssignment[]): { ok: boolean; error?: string } {
  const db = loadDB();
  const u = db.users.find((x) => x.email === email.toLowerCase());
  if (!u) return { ok: false, error: "الحساب غير موجود." };
  if (u.role !== "teacher") return { ok: false, error: "التخصيص للمعلم فقط — هذا الحساب ليس حساب معلم." };
  const clean = normalizeAssignments(assignments);
  u.assignments = clean;
  saveDB(db);
  // دفع التخصيص الجديد إلى profiles (سياسة «Profiles admin write» تسمح للإدارة).
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { error } = await client.from("profiles").update({ assignments: clean }).eq("email", u.email);
    if (error) console.warn("تعذّر تحديث التخصيص في Supabase:", error.message);
  });
  return { ok: true };
}

export function setRole(email: string, role: Role) {
  const db = loadDB();
  const u = db.users.find((x) => x.email === email.toLowerCase());
  if (u) {
    u.role = role;
    // طالب أو إدارة مفعّلان دائمًا؛ ومعلم رُفع من حساب نشط يبقى مفعّلًا.
    // (معلم بانتظار التفعيل يُنقل إلى «طالب» يُفعَّل فورًا بدل أن يبقى مقفلًا.)
    if (role !== "teacher") u.activated = true;
    // معلم رُفع من القائمة بلا تخصيص يأخذ التخصيص الافتراضي (الإنجليزية + الترم الأول).
    if (role === "teacher" && !(u.assignments ?? []).length) u.assignments = [...DEFAULT_TEACHER_ASSIGNMENTS];
    saveDB(db);
    // دفع الدور الجديد إلى profiles (سياسة «Profiles admin write» تسمح للإدارة).
    pushToSupabase(async () => {
      const client = getSupabase();
      if (!client) return;
      const { error } = await client.from("profiles").update({ role, assignments: u.assignments ?? [] }).eq("email", u.email);
      if (error) console.warn("تعذّر تحديث الدور في Supabase:", error.message);
    });
  }
}

/**
 * حذف حساب (يستخدمه مدير النظام لحذف معلم من /admin).
 * - يرفض حذف حساب الإدارة نفسه.
 * - يزيل الحساب من المستخدمين ويضيف بريده إلى قائمة المحذوفين فلا يدخل
 *   ولا يُعاد إنشاؤه ذاتيًا أبدًا (حتى لو بقي حسابه في Supabase Auth —
 *   فالحذف الكامل من Auth يتم من لوحة Supabase نفسها).
 * - الدروس والفيديوهات والمراجعات التي عملها تبقى موجودة.
 * - إعادة إنشائه من /admin عبر createTeacherAccount ترفع الحذف عنه.
 */
export function deleteUser(email: string): { ok: boolean; error?: string } {
  const db = loadDB();
  const clean = email.trim().toLowerCase();
  if (isAdminEmail(clean)) return { ok: false, error: "لا يمكن حذف حساب مدير النظام." };
  const idx = db.users.findIndex((x) => x.email === clean);
  if (idx === -1) return { ok: false, error: "لا يوجد حساب بهذا البريد." };
  db.users.splice(idx, 1);
  if (!db.deletedEmails) db.deletedEmails = [];
  if (!db.deletedEmails.includes(clean)) db.deletedEmails.push(clean);
  if (db.sessionEmail === clean) db.sessionEmail = null;
  saveDB(db);
  // حذف الملف من profiles (سياسة «Profiles admin write» تسمح للإدارة)؛
  // وحساب Auth نفسه لا يُحذف من المتصفح — يُحذف من لوحة Supabase عند تفعيلها.
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { error } = await client.from("profiles").delete().eq("email", clean);
    if (error) console.warn("تعذّر حذف الملف من Supabase:", error.message);
  });
  return { ok: true };
}

export function listUsers(): User[] {
  return loadDB().users;
}

// ---------- الاشتراكات والأكواد والمدفوعات ----------
export function enrollmentsFor(email: string): Enrollment[] {
  return loadDB().enrollments.filter((e) => e.userEmail === email);
}

/** الإدارة ترى كل المحتوى المدفوع دون قيد (للمشاهدة فقط — دون تغيير سجلات الدفع أو منطق الأسعار). */
export function isAdminEmail(email: string): boolean {
  return loadDB().users.find((u) => u.email === email.toLowerCase())?.role === "admin";
}

export function hasAccess(email: string, item: { kind: "lesson" | "revision"; lessonId: string; unitId: string }): boolean {
  if (isAdminEmail(email)) return true;
  const list = enrollmentsFor(email);
  return list.some((e) => {
    if (e.scope === "term") return true;
    if (e.scope === "unit") return e.unitId === item.unitId;
    if (e.scope === "lesson") return e.lessonId === item.lessonId && item.kind === "lesson";
    if (e.scope === "revision") return e.lessonId === item.lessonId && item.kind === "revision";
    return false;
  });
}

export function ownsUnitOrTerm(email: string, unitId: string): boolean {
  if (isAdminEmail(email)) return true;
  return enrollmentsFor(email).some((e) => e.scope === "term" || (e.scope === "unit" && e.unitId === unitId));
}

export function addEnrollment(e: Omit<Enrollment, "id" | "createdAt">) {
  const db = loadDB();
  const full: Enrollment = { ...e, id: `en-${Date.now().toString(36)}`, createdAt: new Date().toISOString() };
  db.enrollments.push(full);
  db.codes.push({
    code: e.code,
    ownerEmail: e.userEmail,
    scope: e.scope,
    deviceId: null,
    deviceType: null,
    createdAt: full.createdAt,
  });
  saveDB(db);
  // Supabase: اشتراك + كود دخول.
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const uid = await currentAuthUid();
    const { error } = await client.from("enrollments").insert({
      user_id: uid,
      user_email: full.userEmail,
      scope: full.scope,
      lesson_id: full.lessonId ?? null,
      unit_id: full.unitId ?? null,
      price: full.price,
      code: full.code,
    });
    if (error) console.warn("تعذّر حفظ الاشتراك في Supabase:", error.message);
    const { error: codeError } = await client.from("access_codes").insert({
      code: full.code,
      owner_email: full.userEmail,
      scope: full.scope,
    });
    if (codeError) console.warn("تعذّر حفظ الكود في Supabase:", codeError.message);
  });
  return full;
}

export function addPayment(p: Omit<Payment, "id" | "createdAt">) {
  const db = loadDB();
  const full: Payment = { ...p, id: `pay-${Date.now().toString(36)}`, createdAt: new Date().toISOString() };
  db.payments.push(full);
  saveDB(db);
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { error } = await client.from("payments").insert({
      user_email: full.userEmail,
      scope: full.scope,
      amount: full.amount,
      method: full.method,
      status: full.status,
      code: full.code,
    });
    if (error) console.warn("تعذّر حفظ الدفعة في Supabase:", error.message);
  });
  return full;
}

export function listPayments(): Payment[] {
  return loadDB().payments;
}

export function listCodes(): AccessCode[] {
  return loadDB().codes;
}

export function listEnrollments(): Enrollment[] {
  return loadDB().enrollments;
}

// تفعيل كود على هذا الجهاز: أول استخدام يربطه بالجهاز،
// وأي جهاز آخر يُرفض — حسب مواصفات الدكتور.
export function activateCode(codeRaw: string, email: string): { ok: boolean; error?: string } {
  const code = codeRaw.trim().toUpperCase().replace(/[\s-]/g, "");
  const db = loadDB();
  const rec = db.codes.find((c) => c.code.replace(/[\s-]/g, "") === code);
  if (!rec) return { ok: false, error: "الكود غير موجود — تأكد من الكود بعد الدفع." };
  if (rec.ownerEmail !== email) return { ok: false, error: "هذا الكود يخص طالبًا آخر." };
  const device = getDevice();
  if (rec.deviceId && rec.deviceId !== device.id) {
    return { ok: false, error: "الكود مربوط بجهاز آخر (تليفون أو لاب واحد فقط) ولا يمكن مشاركته." };
  }
  if (!rec.deviceId) {
    rec.deviceId = device.id;
    rec.deviceType = device.type;
    saveDB(db);
    // Supabase: تثبيت ربط الجهاز على الكود.
    pushToSupabase(async () => {
      const client = getSupabase();
      if (!client) return;
      const { error } = await client.from("access_codes").update({ device_id: device.id, device_type: device.type }).eq("code", rec.code);
      if (error) console.warn("تعذّر ربط الجهاز بالكود في Supabase:", error.message);
    });
  }
  return { ok: true };
}

// ---------- التقدم والنتائج ----------
export function markLessonDone(email: string, lessonId: string) {
  const db = loadDB();
  const list = db.completedLessons[email] ?? [];
  if (!list.includes(lessonId)) {
    db.completedLessons[email] = [...list, lessonId];
    saveDB(db);
    pushToSupabase(async () => {
      const client = getSupabase();
      if (!client) return;
      const { error } = await client.from("lesson_progress").upsert(
        { user_email: email, lesson_id: lessonId, completed: true },
        { onConflict: "user_email,lesson_id" },
      );
      if (error) console.warn("تعذّر حفظ تقدم الدرس في Supabase:", error.message);
    });
  }
}

export function completedLessons(email: string): string[] {
  return loadDB().completedLessons[email] ?? [];
}

export function saveResult(r: Omit<QuizResult, "id" | "createdAt">) {
  const db = loadDB();
  const full: QuizResult = { ...r, id: `res-${Date.now().toString(36)}`, createdAt: new Date().toISOString() };
  db.results.push(full);
  saveDB(db);
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { error } = await client.from("quiz_results").insert({
      user_email: full.userEmail,
      quiz_id: full.quizId,
      correct: full.correct,
      total: full.total,
      percent: full.percent,
      created_at: full.createdAt,
    });
    if (error) console.warn("تعذّر حفظ نتيجة الاختبار في Supabase:", error.message);
  });
  return full;
}

export function resultsFor(email: string): QuizResult[] {
  return loadDB().results.filter((r) => r.userEmail === email);
}

// ---------- دروس المعلم المضافة ----------
// درس جديد يضيفه المعلم من لوحته — يُحفظ في المخزن ويظهر في صفحة الوحدة
// بعلامة «أضافه المعلم»، ولا يمس المحتوى الثابت الموثق في lib/data.ts.
export function addLesson(l: Omit<CustomLesson, "id" | "createdAt">): CustomLesson {
  const db = loadDB();
  const full: CustomLesson = { ...l, id: `cl-${Date.now().toString(36)}`, createdAt: new Date().toISOString() };
  db.customLessons.push(full);
  saveDB(db);
  // Supabase: جدول custom_lessons (قراءة للجميع، كتابة للمعلم والإدارة).
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { error } = await client.from("custom_lessons").upsert(
      {
        id: full.id,
        unit_id: full.unitId,
        title_en: full.titleEn,
        title_ar: full.titleAr,
        summary: full.summary,
        video_url: full.videoUrl,
        video_minutes: full.videoMinutes,
        created_by: full.createdBy,
        created_at: full.createdAt,
      },
      { onConflict: "id" },
    );
    if (error) console.warn("تعذّر حفظ درس المعلم في Supabase:", error.message);
  });
  return full;
}

export function listLessons(unitId?: string): CustomLesson[] {
  const all = loadDB().customLessons ?? [];
  return unitId ? all.filter((l) => l.unitId === unitId) : all;
}

/** تعديل درس مضاف (من الإدارة) — العنوانان والملخص ورابط الفيديو ومدته والوحدة. */
export function editLesson(
  id: string,
  patch: Partial<Pick<CustomLesson, "unitId" | "titleEn" | "titleAr" | "summary" | "videoUrl" | "videoMinutes">>,
): boolean {
  const db = loadDB();
  const lesson = (db.customLessons ?? []).find((l) => l.id === id);
  if (!lesson) return false;
  Object.assign(lesson, patch);
  saveDB(db);
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { error } = await client.from("custom_lessons").upsert(
      {
        id: lesson.id,
        unit_id: lesson.unitId,
        title_en: lesson.titleEn,
        title_ar: lesson.titleAr,
        summary: lesson.summary,
        video_url: lesson.videoUrl,
        video_minutes: lesson.videoMinutes,
        created_by: lesson.createdBy,
        created_at: lesson.createdAt,
      },
      { onConflict: "id" },
    );
    if (error) console.warn("تعذّر حفظ تعديل الدرس في Supabase:", error.message);
  });
  return true;
}

/** حذف درس مضاف نهائيًا (من الإدارة) — الدروس المدمجة من الكتب لا تُحذف، بل تُخفى فقط. */
export function deleteLesson(id: string): boolean {
  const db = loadDB();
  const before = (db.customLessons ?? []).length;
  db.customLessons = (db.customLessons ?? []).filter((l) => l.id !== id);
  if (db.customLessons.length === before) return false;
  saveDB(db);
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { error } = await client.from("custom_lessons").delete().eq("id", id);
    if (error) console.warn("تعذّر حذف الدرس من Supabase:", error.message);
  });
  return true;
}

// ---------- إخفاء الإدارة للدروس والوحدات المدمجة ----------
// الإخفاء لا يحذف محتوى الكتب من الكود — الدرس أو الوحدة المخفية تختفي
// عن الطلاب فقط (وتظهر للإدارة والمعلم بشارة «مخفي») وتُستعاد بزر «إظهار».

export function listHiddenLessons(): string[] {
  return loadDB().hiddenLessons ?? [];
}

export function listHiddenUnits(): string[] {
  return loadDB().hiddenUnits ?? [];
}

export function isLessonHidden(lessonId: string): boolean {
  return listHiddenLessons().includes(lessonId);
}

export function isUnitHidden(unitId: string): boolean {
  return listHiddenUnits().includes(unitId);
}

function pushHiddenItem(kind: "lesson" | "unit", itemId: string, hidden: boolean, by: string): void {
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    if (hidden) {
      const { error } = await client.from("hidden_items").upsert(
        { kind, item_id: itemId, hidden_by: by },
        { onConflict: "kind,item_id" },
      );
      if (error) console.warn("تعذّر حفظ الإخفاء في Supabase:", error.message);
    } else {
      const { error } = await client.from("hidden_items").delete().eq("kind", kind).eq("item_id", itemId);
      if (error) console.warn("تعذّر حذف الإخفاء من Supabase:", error.message);
    }
  });
}

export function setLessonHidden(lessonId: string, hidden: boolean, by = ""): void {
  const db = loadDB();
  const list = db.hiddenLessons ?? [];
  db.hiddenLessons = hidden ? (list.includes(lessonId) ? list : [...list, lessonId]) : list.filter((x) => x !== lessonId);
  saveDB(db);
  pushHiddenItem("lesson", lessonId, hidden, by);
}

export function setUnitHidden(unitId: string, hidden: boolean, by = ""): void {
  const db = loadDB();
  const list = db.hiddenUnits ?? [];
  db.hiddenUnits = hidden ? (list.includes(unitId) ? list : [...list, unitId]) : list.filter((x) => x !== unitId);
  saveDB(db);
  pushHiddenItem("unit", unitId, hidden, by);
}

// ---------- فيديوهات المعلم المرتبطة بالدروس ----------
// تُحفظ في المخزن المحلي تحت حقل teacherVideos (نفس مفتاح bacaloria-eng-v1).
// ملاحظة: رفع الملف الفعلي يتم عبر uploadLessonVideo (يحتاج Supabase مضبوطًا
// وbucket باسم lesson-videos)؛ وإن لم يكن Supabase مضبوطًا يُسجَّل رابط
// الفيديو فقط عبر saveTeacherVideo مع status "link" ورسالة واضحة للمعلم.
export function saveTeacherVideo(v: Omit<TeacherVideo, "id" | "createdAt">): TeacherVideo {
  const db = loadDB();
  const full: TeacherVideo = { ...v, id: `tv-${Date.now().toString(36)}`, createdAt: new Date().toISOString() };
  const videos = db.teacherVideos ?? [];
  // فيديو واحد لكل درس: استبدال الفيديو القديم لنفس الدرس إن وُجد.
  const i = videos.findIndex((x) => x.unitId === full.unitId && x.lessonId === full.lessonId);
  if (i >= 0) videos[i] = full;
  else videos.push(full);
  db.teacherVideos = videos;
  saveDB(db);
  return full;
}

export function listTeacherVideos(): TeacherVideo[] {
  return loadDB().teacherVideos ?? [];
}

export function teacherVideoFor(unitId: string, lessonId: string): TeacherVideo | undefined {
  return listTeacherVideos().find((v) => v.unitId === unitId && v.lessonId === lessonId);
}

// ---------- مراجعة المعلم للمحتوى ----------
export function listReviews(): Review[] {
  return loadDB().reviews;
}

// قائمة مراجعة كل محتوى المقرر — يراجعها المعلم عنصرًا عنصرًا من لوحته:
// لكل درس (الملخص، نص القراءة، صور الشروح، بنك الأسئلة، الاختبار التفاعلي،
// سؤال JRE، الواجب المنزلي)، وللوحدة (التقييم الأسبوعي A/B/C واختبار الوحدة)،
// وللقصة (ملخص الفصل الأول وأسئلته وأسئلة JRE).
export type ReviewItem = { id: string; title: string };

export function teacherReviewItems(): ReviewItem[] {
  const items: ReviewItem[] = [];
  const allUnits = [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5, UNIT_6, UNIT_7, UNIT_8, UNIT_9, UNIT_10];
  const weeklyByUnit: { id: string; title: string }[][] = [
    WEEKLY_MODELS, WEEKLY_MODELS_2, WEEKLY_MODELS_3, WEEKLY_MODELS_4, WEEKLY_MODELS_5,
    WEEKLY_MODELS_6, WEEKLY_MODELS_7, WEEKLY_MODELS_8, WEEKLY_MODELS_9, WEEKLY_MODELS_10,
  ];
  allUnits.forEach((unit, ui) => {
    for (const l of unit.lessons) {
      items.push(
        { id: `${l.id}-summary`, title: `ملخص الدرس — ${l.titleEn}` },
        { id: `${l.id}-reading`, title: `نص القراءة — ${l.titleEn}` },
        { id: `${l.id}-images`, title: `صور شروح — ${l.titleEn}` },
        { id: `${l.id}-bank`, title: `بنك أسئلة — ${l.titleEn}` },
        { id: `${l.id}-quiz`, title: `اختبار تفاعلي — ${l.titleEn}` },
        { id: `${l.id}-jre`, title: `سؤال JRE — ${l.titleEn}` },
        { id: `${l.id}-homework`, title: `الواجب المنزلي — ${l.titleEn}` },
      );
    }
    // معرّفات الوحدة الأولى تبقى كما كانت (weekly-A…) حتى لا تضيع
    // مراجعاتها المحفوظة؛ وباقي الوحدات تُميَّز بمعرّف وحدتها.
    const weeklyPrefix = ui === 0 ? "weekly" : `weekly-${unit.id}`;
    for (const m of weeklyByUnit[ui] ?? []) {
      items.push({ id: `${weeklyPrefix}-${m.id}`, title: `التقييم الأسبوعي — ${m.title}` });
    }
    items.push({ id: `${unit.id}-test`, title: `اختبار الوحدة ${["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة", "العاشرة"][ui]} — 10 أسئلة` });
  });
  items.push(
    { id: "story-ch1-summary", title: `ملخص القصة — ${STORY.title}` },
    { id: "story-ch1-questions", title: "أسئلة القصة التلخيصية — الفصل الأول" },
    { id: "story-ch1-jre", title: "أسئلة JRE للقصة — الفصل الأول" },
  );
  // محتوى المعاصر — يراجعه المعلم بزر «تمت المراجعة» مثل باقي المحتوى.
  for (const c of MOASSER_STORY_CHAPTERS) {
    items.push(
      { id: `moasser-story-ch${c.chapter}-vocab`, title: `كلمات الفصل ${c.chapter} من المعاصر — بالمعاني العربية` },
      { id: `moasser-story-ch${c.chapter}-practice`, title: `تدريبات الفصل ${c.chapter} من المعاصر` },
    );
  }
  for (const s of MOASSER_APPENDIX) {
    items.push({ id: `moasser-${s.id}`, title: `ملحق Pre-Assessment — ${s.title}` });
  }
  items.push(
    { id: "moasser-writing", title: `مهارة الكتابة من المعاصر — ${MOASSER_WRITING.models.length} نماذج` },
  );
  for (const r of MOASSER_REVIEWS) {
    items.push({ id: `moasser-${r.id}`, title: `المعاصر — ${r.title}` });
  }
  return items;
}

export function setReview(itemId: string, itemTitle: string, status: "approved" | "changes" | "reviewed", note: string, by: string) {
  const db = loadDB();
  const existing = db.reviews.find((r) => r.itemId === itemId);
  if (existing) {
    existing.status = status;
    existing.note = note;
    existing.by = by;
  } else {
    db.reviews.push({ id: `rev-${Date.now().toString(36)}`, itemId, itemTitle, status, note, by, createdAt: new Date().toISOString() });
  }
  saveDB(db);
  // Supabase: جدول teacher_reviews (كتابة للمعلم والإدارة فقط).
  pushToSupabase(async () => {
    const client = getSupabase();
    if (!client) return;
    const { data: found } = await client.from("teacher_reviews").select("id").eq("item_id", itemId).maybeSingle();
    const row = { item_id: itemId, item_title: itemTitle, status, note, by_email: by };
    const foundRow = found as { id: string } | null;
    const { error } = foundRow
      ? await client.from("teacher_reviews").update(row).eq("id", foundRow.id)
      : await client.from("teacher_reviews").insert(row);
    if (error) console.warn("تعذّر حفظ المراجعة في Supabase:", error.message);
  });
}

export function stats() {
  const db = loadDB();
  const revenue = db.payments.reduce((s, p) => s + p.amount, 0);
  return {
    students: db.users.filter((u) => u.role === "student").length,
    teachers: db.users.filter((u) => u.role === "teacher").length,
    enrollments: db.enrollments.length,
    payments: db.payments.length,
    revenue,
    codes: db.codes.length,
    results: db.results.length,
  };
}
