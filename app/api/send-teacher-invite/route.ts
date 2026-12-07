// إرسال مباشر لإيميل بيانات دخول المعلم عبر Gmail SMTP من بريد المدير.
// ملاحظة أمنية: هذا المسار يتحقق فقط أن حقل `from` — إن أُرسل في الطلب —
// هو بريد الإدارة drhendy1@gmail.com، وهذا فحص بديل مؤقت حتى يُربط
// التحقق بجلسة Supabase عند تفعيلها (حينها يُقبل الطلب من جلسة إدارة فقط).
// لا تُكتب أي بيانات اعتماد حقيقية هنا إطلاقًا — تُقرأ من متغيرات البيئة
// GMAIL_USER وGMAIL_APP_PASSWORD (كلمة مرور تطبيقات Gmail من 16 حرفًا).
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const dynamic = "force-dynamic";

const ADMIN_EMAIL = "drhendy1@gmail.com";
const LOGIN_URL = "https://english-baccalaureate.vercel.app/login";
const MAX_PER_MINUTE = 5;

// عدّاد في الذاكرة: حد أقصى 5 رسائل في الدقيقة من نفس الخادم.
const sentAt: number[] = [];
function rateLimited(): boolean {
  const now = Date.now();
  while (sentAt.length > 0 && now - sentAt[0] > 60_000) sentAt.shift();
  if (sentAt.length >= MAX_PER_MINUTE) return true;
  sentAt.push(now);
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { to?: string; name?: string; email?: string; password?: string; from?: string; assignments?: { courseId?: string; term?: number }[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body", message: "بيانات الطلب غير صالحة." }, { status: 400 });
  }

  const to = (body.to ?? "").trim().toLowerCase();
  const name = (body.name ?? "").trim();
  const loginEmail = (body.email ?? "").trim().toLowerCase();
  const password = body.password ?? "";
  // إن أُرسل حقل `from` فلا يُقبل إلا بريد الإدارة.
  if (body.from && body.from.trim().toLowerCase() !== ADMIN_EMAIL) {
    return NextResponse.json({ ok: false, error: "forbidden", message: "غير مصرّح بهذا المرسل." }, { status: 403 });
  }
  if (!EMAIL_RE.test(to) || !EMAIL_RE.test(loginEmail) || !name || !password) {
    return NextResponse.json({ ok: false, error: "invalid_input", message: "بيانات المعلم غير مكتملة أو البريد غير صحيح." }, { status: 400 });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  if (!gmailUser || !gmailAppPassword) {
    return NextResponse.json(
      { ok: false, error: "email_not_configured", message: "الإرسال المباشر غير مفعّل — فعّل بريد Gmail من الإعدادات." },
      { status: 503 },
    );
  }

  if (rateLimited()) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", message: "تم تجاوز حد الإرسال (5 رسائل في الدقيقة) — حاول بعد دقيقة." },
      { status: 429 },
    );
  }

  // سطر التخصيص بالمقرر والترم — يُبنى من بيانات لوحة الإدارة فقط (لا يُوثق به).
  const COURSE_TITLES: Record<string, string> = { "english-2nd-baccalaureate": "اللغة الإنجليزية — ثانية ثانوي بكالوريا" };
  const TERM_NAMES: Record<number, string> = { 1: "الترم الأول", 2: "الترم الثاني" };
  const assignmentLines = (body.assignments ?? [])
    .filter((a) => a && COURSE_TITLES[a.courseId ?? ""] && (a.term === 1 || a.term === 2))
    .map((a) => `${COURSE_TITLES[a.courseId as string]} — ${TERM_NAMES[a.term as number]}`);
  const assignmentLine = assignmentLines.length ? `المقرر: ${assignmentLines.join(" • ")}` : "";

  const subject = "بيانات دخولك إلى منصة بكالوريا برو — تم تفعيل حساب المعلم";
  const text = [
    `أهلًا ${name}،`,
    "",
    "تم تفعيل حسابك كمعلم على منصة «بكالوريا برو» — منصة تعليم الإنجليزي لثانية ثانوي نظام البكالوريا — وحسابك جاهز للدخول الآن.",
    "",
    ...(assignmentLine ? [assignmentLine, ""] : []),
    "بيانات دخولك:",
    `• رابط الدخول: ${LOGIN_URL}`,
    `• البريد الإلكتروني: ${loginEmail}`,
    `• كلمة المرور: ${password}`,
    "",
    "ادخل من بوابة «دخول معلم» في صفحة الدخول، ومن لوحة المعلم تقدر ترفع فيديوهات الشرح وتضيف دروسًا جديدة وتراجع المحتوى وتتابع أداء الطلاب.",
    "",
    "نصيحة أمنية: غيّر كلمة المرور بعد أول دخول من إعدادات حسابك.",
    "",
    "مع تحيات إدارة منصة بكالوريا برو.",
  ].join("\n");

  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"></head><body style="font-family:Tahoma,Arial,sans-serif;line-height:1.9;color:#12233d;background:#f6f8fc;margin:0;padding:24px">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:24px">
<h1 style="color:#0b2a5b;margin:0 0 8px">أهلًا ${name}،</h1>
<p>تم تفعيل حسابك كمعلم على منصة <strong>«بكالوريا برو»</strong> — منصة تعليم الإنجليزي لثانية ثانوي نظام البكالوريا — وحسابك جاهز للدخول الآن.</p>
${assignmentLine ? `<p><strong>${assignmentLine}</strong></p>` : ""}
<h2 style="color:#0b2a5b">بيانات دخولك:</h2>
<ul>
<li>رابط الدخول: <a href="${LOGIN_URL}" dir="ltr">${LOGIN_URL}</a> (ادخل من بوابة «دخول معلم»)</li>
<li>البريد الإلكتروني: <span dir="ltr">${loginEmail}</span></li>
<li>كلمة المرور: <code dir="ltr" style="background:#f6f8fc;padding:2px 8px;border-radius:6px">${password}</code></li>
</ul>
<p>من لوحة المعلم تقدر ترفع فيديوهات الشرح وتضيف دروسًا جديدة وتراجع المحتوى وتتابع أداء الطلاب.</p>
<p style="color:#64748b;font-size:14px">نصيحة أمنية: غيّر كلمة المرور بعد أول دخول من إعدادات حسابك.</p>
<p>مع تحيات إدارة منصة بكالوريا برو.</p>
</div></body></html>`;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailAppPassword },
    });
    await transporter.sendMail({
      from: `بكالوريا برو <${gmailUser}>`,
      to,
      subject,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("تعذّر إرسال إيميل المعلم:", e instanceof Error ? e.message : e);
    return NextResponse.json(
      { ok: false, error: "send_failed", message: "تعذّر إرسال الإيميل — تحقق من إعدادات Gmail وحاول مرة أخرى." },
      { status: 502 },
    );
  }
}
