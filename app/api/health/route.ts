import { NextResponse } from "next/server";
import { supabaseConfigured } from "../../../lib/supabase";

export function GET() {
  return NextResponse.json({
    ok: true,
    platform: "english-baccalaureate",
    supabaseConfigured: supabaseConfigured(),
    mode: supabaseConfigured() ? "supabase" : "local-demo",
    note: "من دون مفاتيح Supabase يعمل التطبيق في الوضع المحلي التجريبي؛ فعّلها من README.md.",
  });
}
