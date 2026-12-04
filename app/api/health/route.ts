import { NextResponse } from "next/server";
import { getSupabase, supabaseConfigured } from "../../../lib/supabase";

// فحص صحة فعلي — يُحسب في كل طلب (بلا تخزين مؤقت) حتى تعكس النتيجة
// الحالة الحقيقية الآن. لا يُكشف أي مفتاح أو قيمة سرية أبدًا:
// نعيد فقط «متصل / خطأ / وضع محلي» وحالة الـ bucket.
export const dynamic = "force-dynamic";

export async function GET() {
  if (!supabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      platform: "english-baccalaureate",
      supabaseConfigured: false,
      mode: "local-demo",
      supabase: "local-demo",
      videoBucket: "unknown",
      note: "من دون مفاتيح Supabase يعمل التطبيق في الوضع المحلي التجريبي؛ فعّلها من README.md.",
    });
  }

  const sb = getSupabase();
  let supabase: "connected" | "error" = "connected";
  let dbError: string | null = null;
  let videoBucket: "ready" | "missing" | "unknown" = "unknown";

  // 1) فحص قاعدة البيانات: قراءة خفيفة من جدول courses (سياسة قراءة عامة).
  try {
    const { error } = await sb!
      .from("courses")
      .select("id", { head: true, count: "exact" })
      .limit(1);
    if (error) {
      supabase = "error";
      dbError = error.message;
    }
  } catch (e) {
    supabase = "error";
    dbError = e instanceof Error ? e.message : "تعذّر الاتصال بقاعدة البيانات.";
  }

  // 2) فحص التخزين: هل bucket lesson-videos موجود؟
  try {
    const { data, error } = await sb!.storage.getBucket("lesson-videos");
    videoBucket = !error && data ? "ready" : "missing";
  } catch {
    videoBucket = "unknown";
  }

  return NextResponse.json({
    ok: supabase === "connected",
    platform: "english-baccalaureate",
    supabaseConfigured: true,
    mode: "supabase",
    supabase,
    videoBucket,
    ...(dbError ? { dbError } : {}),
    note:
      supabase === "connected"
        ? videoBucket === "ready"
          ? "Supabase متصل وbucket الفيديو جاهز — الحسابات والبيانات والفيديو تُحفظ في قاعدة البيانات."
          : "Supabase متصل، لكن bucket باسم lesson-videos غير موجود — أنشئه من Supabase ← Storage (الخطوات في README) ليشتغل رفع الفيديو."
        : "مفاتيح Supabase مضبوطة لكن الاتصال بقاعدة البيانات فشل — تأكد من تشغيل supabase/migration.sql ومن صحة المفاتيح في Vercel.",
  });
}
