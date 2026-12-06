import Link from "next/link";
import { MOASSER_APPENDIX, MOASSER_WRITING, MOASSER_REVIEWS, MOASSER_UNIT_ITEMS, MOASSER_BOOK } from "../../lib/moasser-data";
import { BOOKS_PENDING } from "../../lib/data";
import { BooksNotice, FlashCard, MoasserPracticeItemView, SectionHead } from "../../components/ui";

// ملحق المعاصر Pre-Assessment كاملًا — من كتاب المعاصر Elmoasser (Moasser-EB-L1.pdf، PDF ص 65–128).
// الأقسام: مفردات في السياق، فهم مقروء، إجابة إنشائية، صح/خطأ بالدليل، مهارة الكتابة، مراجعتا تجميع A وB.
// ما بلا إجابة مطبوعة في الكتاب يظهر بلا إجابة صراحةً — يُحل مع المعلم ولا تُخترع له إجابة.

export default function PreAssessmentPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-bold text-brand-600">من كتاب المعاصر — ملحق Pre-Assessment</p>
        <h1 className="mt-1 text-3xl font-black text-brand-900">ملحق Pre-Assessment من المعاصر</h1>
        <p className="mt-1 text-sm leading-7 text-slate-600">
          {MOASSER_BOOK.title} — {MOASSER_BOOK.coverage}. الصفحات المذكورة في المصادر هي أرقام صفحات PDF في الكتاب.
        </p>
      </div>
      <BooksNotice />

      <nav className="flex flex-wrap gap-2" aria-label="أقسام الملحق">
        {MOASSER_APPENDIX.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border-2 border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">
            {s.title}
          </a>
        ))}
        <a href="#writing" className="rounded-full border-2 border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">مهارة الكتابة</a>
        <a href="#reviews" className="rounded-full border-2 border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">مراجعتا التجميع A وB</a>
        <a href="#by-unit" className="rounded-full border-2 border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-800 hover:border-brand-600 hover:bg-brand-50">تدريبات حسب الوحدة</a>
      </nav>

      {MOASSER_APPENDIX.map((s) => (
        <section key={s.id} id={s.id} className="card scroll-mt-24">
          <SectionHead eyebrow="ملحق Pre-Assessment" title={s.title} sub={`المعاصر، ص ${s.pdfPages}`} />
          {s.summary && <p className="mt-2 text-sm leading-8 text-slate-700">{s.summary}</p>}

          {s.strategies && s.strategies.length > 0 && (
            <>
              <h3 className="mt-5 text-lg font-black">استراتيجيات وشرح — من المعاصر</h3>
              <div className="mt-2 space-y-3">
                {s.strategies.map((g) => (
                  <div key={g.title} className="rounded-2xl border border-slate-200 bg-white p-3">
                    <p className="font-black text-brand-900">{g.title}</p>
                    <p className="mt-1 text-sm leading-8 text-slate-700">{g.explanation}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {s.vocabulary && s.vocabulary.length > 0 && (
            <>
              <h3 className="mt-5 text-lg font-black">كلمات هذا القسم — بالمعاني العربية (اضغط على البطاقة لقلبها)</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {s.vocabulary.map((v) => (
                  <FlashCard key={v.word} word={v.word} meaning={v.meaningAr} example={v.example} />
                ))}
              </div>
            </>
          )}

          <h3 className="mt-5 text-lg font-black">التدريبات — {s.items.length} بندًا</h3>
          <ol className="mt-3 space-y-3">
            {s.items.map((item, i) => <MoasserPracticeItemView key={`${item.source}-${i}`} item={item} index={i} />)}
          </ol>
        </section>
      ))}

      {/* ===== مهارة الكتابة ===== */}
      <section id="writing" className="card scroll-mt-24">
        <SectionHead eyebrow="ملحق Pre-Assessment" title={MOASSER_WRITING.title} sub={`المعاصر، ص ${MOASSER_WRITING.pdfPages}`} />
        {MOASSER_WRITING.introSummaryAr && <p className="mt-2 text-sm leading-8 text-slate-700">{MOASSER_WRITING.introSummaryAr}</p>}
        {MOASSER_WRITING.beforeYouWrite && MOASSER_WRITING.beforeYouWrite.length > 0 && (
          <>
            <h3 className="mt-5 text-lg font-black">قبل أن تكتب</h3>
            <ul className="mt-2 list-disc space-y-1 pr-5 text-sm leading-7 text-slate-700">
              {MOASSER_WRITING.beforeYouWrite.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </>
        )}
        {MOASSER_WRITING.goldenRule && (
          <p className="mt-4 rounded-2xl bg-gold-50 border border-gold-400 p-3 text-sm font-bold leading-7 text-amber-900">
            القاعدة الذهبية: {typeof MOASSER_WRITING.goldenRule === "string" ? MOASSER_WRITING.goldenRule : `${MOASSER_WRITING.goldenRule.en} — ${MOASSER_WRITING.goldenRule.ar}`}
          </p>
        )}
        <h3 className="mt-5 text-lg font-black">أشكال الكتابة المقررة</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {MOASSER_WRITING.forms.map((f) => (
            <span key={f.en} className="chip" title={f.ar}>{f.en} — {f.ar}</span>
          ))}
        </div>
        <h3 className="mt-5 text-lg font-black">نماذج الكتابة — 6 نماذج</h3>
        <ol className="mt-3 space-y-3">
          {MOASSER_WRITING.models.map((m, i) => (
            <li key={i} className="rounded-2xl border border-slate-200 bg-white p-3">
              <p className="text-sm font-bold leading-7 text-slate-800">{i + 1}. {m.question}</p>
              {m.analysisAr && <p className="mt-1 text-sm leading-7 text-slate-600">{m.analysisAr}</p>}
              {m.page ? <p className="mt-1 text-xs text-slate-500">المصدر: المعاصر — ملحق Pre-Assessment، ص {m.page}</p> : null}
            </li>
          ))}
        </ol>
      </section>

      {/* ===== مراجعتا التجميع ===== */}
      <section id="reviews" className="scroll-mt-24 space-y-6">
        {MOASSER_REVIEWS.map((r) => (
          <div key={r.id} className="card">
            <SectionHead eyebrow="ملحق Pre-Assessment" title={r.title} sub={`المعاصر، ص ${r.pdfPages}`} />
            {r.readingPassageSummary && (
              <>
                <h3 className="mt-4 text-lg font-black">نص القراءة — ملخص</h3>
                <p className="mt-1 text-sm leading-8 text-slate-700">{r.readingPassageSummary}</p>
              </>
            )}
            <h3 className="mt-4 text-lg font-black">الأسئلة — {r.items.length} بندًا</h3>
            <ol className="mt-3 space-y-3">
              {r.items.map((item, i) => <MoasserPracticeItemView key={`${item.source}-${i}`} item={item} index={i} />)}
            </ol>
          </div>
        ))}
      </section>

      {/* ===== تدريبات حسب الوحدة (من الملحق) ===== */}
      <section id="by-unit" className="card scroll-mt-24">
        <SectionHead eyebrow="ملحق Pre-Assessment" title="تدريبات المعاصر حسب الوحدة" sub="أسئلة الإجابة الإنشائية وصح/خطأ من الملحق، مجموعة حسب الوحدة والدرس — بلا إجابات مطبوعة في الكتاب." />
        {[1, 2, 3, 4, 5].map((u) => (
          <div key={u} id={`unit-${u}`} className="mt-5 scroll-mt-24">
            <h3 className="text-lg font-black">الوحدة {u} — {MOASSER_UNIT_ITEMS[u]?.length ?? 0} بندًا</h3>
            <ol className="mt-2 space-y-3">
              {(MOASSER_UNIT_ITEMS[u] ?? []).map((item, i) => <MoasserPracticeItemView key={`${item.source}-${i}`} item={item} index={i} />)}
            </ol>
            <p className="mt-2 text-sm">
              <Link href={`/course/unit-${u}`} className="font-bold text-brand-700 underline">ارجع لصفحة الوحدة {u}</Link>
            </p>
          </div>
        ))}
      </section>

      <section className="card bg-brand-50">
        <h2 className="font-black text-brand-900">ملاحظة عن الإجابات</h2>
        <p className="mt-1 text-sm leading-7">
          كتاب المعاصر يطبع إجابات نموذجية لأسئلة قليلة فقط (أسئلة النموذج وبعض الإجابات الإبداعية). باقي التدريبات بلا إجابة مطبوعة في الكتاب، فتظهر بلا إجابة وتُحل مع المعلم — ولم تُخترع أي إجابة.
        </p>
        <Link href="/story" className="mt-3 inline-block btn-primary px-4 py-2 text-sm">ارجع لقسم القصة — كلمات الفصول من المعاصر</Link>
      </section>

      <p className="text-xs text-slate-500">{BOOKS_PENDING}</p>
    </div>
  );
}
