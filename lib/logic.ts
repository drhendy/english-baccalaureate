// منطق المنصة الخالص — بلا اعتماد على المتصفح، ليُختبر مباشرة.
// الأسعار المؤكدة من الدكتور (4 ديسمبر 2026):
// الحصة 150 جنيه، الوحدة 500 جنيه، الترم كامل 2000 جنيه،
// المراجعة النهائية مجانية مع الوحدة الكاملة أو الترم الكامل،
// و100 جنيه مع الحصة الواحدة.

export const PRICES = {
  lesson: 150,
  unit: 500,
  term: 2000,
  revisionWithLesson: 100,
  revisionWithUnitOrTerm: 0,
} as const;

export type Scope =
  | { type: "lesson"; lessonId: string }
  | { type: "unit"; unitId: string }
  | { type: "term" }
  | { type: "revision"; lessonId: string };

export function priceOf(scope: Scope, ownsUnitOrTerm: boolean): number {
  if (scope.type === "lesson") return PRICES.lesson;
  if (scope.type === "unit") return PRICES.unit;
  if (scope.type === "term") return PRICES.term;
  return ownsUnitOrTerm ? PRICES.revisionWithUnitOrTerm : PRICES.revisionWithLesson;
}

export function scopeLabel(scope: Scope): string {
  if (scope.type === "lesson") return `حصة ${scope.lessonId}`;
  if (scope.type === "unit") return `الوحدة ${scope.unitId}`;
  if (scope.type === "term") return "الترم كامل";
  return `المراجعة النهائية لدرس ${scope.lessonId}`;
}

// هل اشتراك ما يفتح عنصرًا ما؟
// الوحدة تفتح دروسها ومراجعاتها النهائية، والترم يفتح كل شيء.
export function scopeCovers(
  scope: Scope,
  item: { kind: "lesson" | "revision"; lessonId: string; unitId: string },
): boolean {
  if (scope.type === "term") return true;
  if (scope.type === "unit") return scope.unitId === item.unitId;
  if (scope.type === "lesson") return scope.lessonId === item.lessonId && item.kind === "lesson";
  if (scope.type === "revision") return scope.lessonId === item.lessonId && item.kind === "revision";
  return false;
}

// ---------- الأكواد ----------
// كود الدخول: BK- + 6 رموز. يُولَّد بعد الدفع، ويُربط بجهاز واحد
// (تليفون أو لاب) — لو استُخدم من جهاز مختلف يُرفض.
export function generateCode(random: () => number = Math.random): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(random() * chars.length)];
  return `BK-${out}`;
}

export function normalizeCode(code: string): string {
  return code.trim().toUpperCase().replace(/[\s-]/g, "");
}

export function isCodeFormat(code: string): boolean {
  return /^BK[A-Z0-9]{6}$/.test(normalizeCode(code));
}

// نتيجة استخدام كود على جهاز ما.
export function checkCodeOnDevice(
  code: { code: string; deviceId: string | null },
  deviceId: string,
): { ok: boolean; reason: string } {
  if (!code.deviceId) return { ok: true, reason: "bind" }; // أول استخدام: يُربط بهذا الجهاز
  if (code.deviceId === deviceId) return { ok: true, reason: "same-device" };
  return {
    ok: false,
    reason: "الكود مربوط بجهاز آخر (تليفون أو لاب واحد فقط). لا يمكن مشاركته مع طالب آخر.",
  };
}

// ---------- الاختبارات ----------
// درجة فورية: عدد الإجابات الصحيحة من المجموع.
export function scoreQuiz(answers: (number | null)[], correct: number[]): { correctCount: number; total: number; percent: number } {
  const total = correct.length;
  let correctCount = 0;
  correct.forEach((c, i) => {
    if (answers[i] === c) correctCount++;
  });
  return { correctCount, total, percent: total === 0 ? 0 : Math.round((correctCount / total) * 100) };
}

// تقرير مستوى من نتائج الاختبارات — ضعيف/قوي في كل مهارة.
export type Skill = "Vocabulary" | "Grammar" | "Reading" | "Writing" | "JRE";
export function levelReport(results: { skill: Skill; percent: number }[]): { skill: Skill; level: "قوي" | "متوسط" | "يحتاج مراجعة" }[] {
  return results.map((r) => ({
    skill: r.skill,
    level: r.percent >= 80 ? "قوي" : r.percent >= 50 ? "متوسط" : "يحتاج مراجعة",
  }));
}

// كم طالب بالترم الكامل يلزم للوصول لمليون جنيه سنويًا؟ (لصفحة الهدف المالي)
export function studentsForMillion(): { termStudents: number; unitStudents: number; lessonStudents: number } {
  return {
    termStudents: Math.ceil(1_000_000 / PRICES.term),
    unitStudents: Math.ceil(1_000_000 / PRICES.unit),
    lessonStudents: Math.ceil(1_000_000 / PRICES.lesson),
  };
}
