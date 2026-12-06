import Link from "next/link";

export default function GradeThirdPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 py-8 text-center">
      <span className="badge-gold">🚧 تحت الإنشاء</span>
      <h1 className="text-3xl font-black text-brand-900 md:text-4xl">الصف الثالث الثانوي — تحت الإنشاء</h1>
      <p className="text-base leading-8 text-slate-600">
        مقررات الصف الثالث الثانوي بنظام البكالوريا لسه تحت الإنشاء، وهتُضاف قريبًا بعد اكتمال محتواها.
        في الوقت الحالي تقدر تبدأ رحلة التعلم من مقررات الصف الثاني الثانوي — اللغة الإنجليزية متاحة الآن كاملة.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/grade/second" className="btn-gold">
          ابدأ بالصف الثاني الثانوي
        </Link>
        <Link href="/" className="btn-outline">
          الرجوع للصفحة الرئيسية
        </Link>
      </div>
    </div>
  );
}
