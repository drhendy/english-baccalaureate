// عميل Supabase — يُستخدم عندما تكون متغيرات البيئة مضبوطة،
// ويعيد null بأمان من دونها فيعمل التطبيق في الوضع المحلي التجريبي.
// لا توجد مفاتيح أو روابط حقيقية هنا — القيم من متغيرات البيئة فقط:
//   NEXT_PUBLIC_SUPABASE_URL
//   NEXT_PUBLIC_SUPABASE_ANON_KEY
// خطوات التفعيل في supabase/migration.sql وفي README.md.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function supabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY),
  );
}

/** وضع التشغيل الحالي: «supabase» عند ضبط المفاتيح، وإلا «local-demo». */
export function supabaseMode(): "supabase" | "local-demo" {
  return supabaseConfigured() ? "supabase" : "local-demo";
}

let client: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    client = null;
    return client;
  }
  client = createClient(url, key, {
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
  return client;
}
