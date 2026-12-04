// مخزن المنصة — الوضع المحلي (متصفح الطالب) مع جاهزية Supabase.
// نفس نمط بداية براند: من دون إعداد Supabase يعمل الموقع في وضع تجريبي
// محلي آمن، وعند ضبط متغيرات البيئة وتشغيل supabase/migration.sql
// تُحفظ الحسابات والتقدم والنتائج والمدفوعات والأكواد في Supabase.
// لا تُحفظ كلمات مرور صريحة أبدًا — تُحفظ بصمتها فقط.
import { UNIT_1, STORY, WEEKLY_MODELS } from "./data";

export type Role = "student" | "teacher" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  createdAt: string;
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
  status: "pending" | "approved" | "changes";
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

type DB = {
  users: (User & { passHash: string })[];
  sessionEmail: string | null;
  enrollments: Enrollment[];
  codes: AccessCode[];
  payments: Payment[];
  results: QuizResult[];
  reviews: Review[];
  customLessons: CustomLesson[];
  completedLessons: Record<string, string[]>; // email -> lessonIds
};

function emptyDB(): DB {
  return { users: [], sessionEmail: null, enrollments: [], codes: [], payments: [], results: [], reviews: [], customLessons: [], completedLessons: {} };
}

export function loadDB(): DB {
  if (typeof window === "undefined") return emptyDB();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyDB();
    return { ...emptyDB(), ...JSON.parse(raw) };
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

export function currentUser(): User | null {
  const db = loadDB();
  if (!db.sessionEmail) return null;
  return db.users.find((u) => u.email === db.sessionEmail) ?? null;
}

export async function signUp(name: string, email: string, phone: string, pass: string): Promise<{ ok: boolean; error?: string }> {
  const db = loadDB();
  const clean = email.trim().toLowerCase();
  if (db.users.some((u) => u.email === clean)) return { ok: false, error: "هذا البريد مسجل بالفعل — سجّل الدخول." };
  if (pass.length < 6) return { ok: false, error: "كلمة المرور 6 أحرف على الأقل." };
  const user: User & { passHash: string } = {
    id: `u-${Date.now().toString(36)}`,
    name: name.trim(),
    email: clean,
    phone: phone.trim(),
    role: clean === ADMIN_EMAIL ? "admin" : "student",
    createdAt: new Date().toISOString(),
    passHash: await hashPass(pass),
  };
  db.users.push(user);
  db.sessionEmail = clean;
  saveDB(db);
  return { ok: true };
}

// إنشاء حساب معلم — من لوحة الإدارة فقط، وليس من صفحة التسجيل العامة.
// حساب المعلم الواحد للدكتور نفسه. لا يغيّر الجلسة الحالية (جلسة الإدارة).
export async function createTeacherAccount(name: string, email: string, phone: string, pass: string): Promise<{ ok: boolean; error?: string }> {
  const db = loadDB();
  const clean = email.trim().toLowerCase();
  if (!name.trim()) return { ok: false, error: "اكتب اسم المعلم أولًا." };
  if (!clean.includes("@")) return { ok: false, error: "اكتب بريدًا صحيحًا." };
  if (db.users.some((u) => u.email === clean)) return { ok: false, error: "هذا البريد مسجل بالفعل — استخدم بريدًا آخر أو ارفع الحساب من القائمة." };
  if (pass.length < 6) return { ok: false, error: "كلمة المرور 6 أحرف على الأقل." };
  const user: User & { passHash: string } = {
    id: `u-${Date.now().toString(36)}`,
    name: name.trim(),
    email: clean,
    phone: phone.trim(),
    role: "teacher",
    createdAt: new Date().toISOString(),
    passHash: await hashPass(pass),
  };
  db.users.push(user);
  saveDB(db);
  return { ok: true };
}

export async function signIn(email: string, pass: string): Promise<{ ok: boolean; error?: string }> {
  const db = loadDB();
  const clean = email.trim().toLowerCase();
  const user = db.users.find((u) => u.email === clean);
  if (!user) return { ok: false, error: "لا يوجد حساب بهذا البريد — أنشئ حسابًا أولًا." };
  if (user.passHash !== (await hashPass(pass))) return { ok: false, error: "كلمة المرور غير صحيحة." };
  db.sessionEmail = clean;
  saveDB(db);
  return { ok: true };
}

export function signOut() {
  const db = loadDB();
  db.sessionEmail = null;
  saveDB(db);
}

export function setRole(email: string, role: Role) {
  const db = loadDB();
  const u = db.users.find((x) => x.email === email.toLowerCase());
  if (u) {
    u.role = role;
    saveDB(db);
  }
}

export function listUsers(): User[] {
  return loadDB().users;
}

// ---------- الاشتراكات والأكواد والمدفوعات ----------
export function enrollmentsFor(email: string): Enrollment[] {
  return loadDB().enrollments.filter((e) => e.userEmail === email);
}

export function hasAccess(email: string, item: { kind: "lesson" | "revision"; lessonId: string; unitId: string }): boolean {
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
  return full;
}

export function addPayment(p: Omit<Payment, "id" | "createdAt">) {
  const db = loadDB();
  const full: Payment = { ...p, id: `pay-${Date.now().toString(36)}`, createdAt: new Date().toISOString() };
  db.payments.push(full);
  saveDB(db);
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
  return full;
}

export function listLessons(unitId?: string): CustomLesson[] {
  const all = loadDB().customLessons ?? [];
  return unitId ? all.filter((l) => l.unitId === unitId) : all;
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
  for (const l of UNIT_1.lessons) {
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
  for (const m of WEEKLY_MODELS) {
    items.push({ id: `weekly-${m.id}`, title: `التقييم الأسبوعي — ${m.title}` });
  }
  items.push({ id: "unit-1-test", title: "اختبار الوحدة الأولى — 10 أسئلة" });
  items.push(
    { id: "story-ch1-summary", title: `ملخص القصة — ${STORY.title}` },
    { id: "story-ch1-questions", title: "أسئلة القصة التلخيصية — الفصل الأول" },
    { id: "story-ch1-jre", title: "أسئلة JRE للقصة — الفصل الأول" },
  );
  return items;
}

export function setReview(itemId: string, itemTitle: string, status: "approved" | "changes", note: string, by: string) {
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
