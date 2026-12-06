import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "../components/ui";

export const metadata: Metadata = {
  title: "بكالوريا برو | منصة تعليم الإنجليزي لثانية ثانوي",
  description: "بكالوريا برو — منصة تعليم اللغة الإنجليزية لطلاب ثانية ثانوي نظام البكالوريا: شرح وتدريب وتقييم ومراجعة وتفاعل.",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="theme-color" content="#0b2a5b" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Tajawal:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className="min-h-screen bg-surface font-sans text-ink">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
