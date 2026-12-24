"use client";

import Link from "next/link";
import { useState } from "react";
import { JournalCover } from "@/components/journal-cover";

type Step = { id: string; en: string; title: { ar: string } };
type Article = { id: string; slug: string; title: { ar: string }; abstract: { ar: string }; status: string };

export function JournalShowcase({
  line1,
  line2,
  vol,
  summary,
  issn,
  doi,
  steps,
  articles,
  submitLabel,
  issueLabel,
  email,
}: {
  line1: string;
  line2: string;
  vol: string;
  summary: string;
  issn: string;
  doi: string;
  steps: Step[];
  articles: Article[];
  submitLabel: string;
  issueLabel: string;
  email: string;
}) {
  const [tab, setTab] = useState(steps[0]?.id ?? "submit");

  return (
    <div className="journal-wrap">
      <div>
        <div className="journal-tabs" role="tablist" aria-label="أقسام المجلة">
          {steps.map((step) => (
            <button
              key={step.id}
              type="button"
              role="tab"
              id={`journal-tab-${step.id}`}
              aria-controls={`journal-panel-${step.id}`}
              aria-selected={tab === step.id}
              className="journal-tab"
              onClick={() => setTab(step.id)}
            >
              {step.title.ar}
            </button>
          ))}
        </div>

        <dl className="spec-grid">
          <div>
            <dt className="latin" dir="ltr">ISSN</dt>
            <dd>{issn}</dd>
          </div>
          <div>
            <dt className="latin" dir="ltr">DOI</dt>
            <dd>{doi}</dd>
          </div>
        </dl>

        {tab === "submit" ? (
          <div className="journal-panel" role="tabpanel" id="journal-panel-submit" aria-labelledby="journal-tab-submit">
            <p>{summary}</p>
            <p>تُرسل الإسهامات إلى هيئة التحرير مع ملخص وبيانات الباحث، وفق معايير التقديم المعلنة للمجلة.</p>
            <div className="hero-ctas">
              <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(submitLabel)}`}>{submitLabel} ←</a>
            </div>
          </div>
        ) : null}

        {tab === "review" ? (
          <div className="journal-panel" role="tabpanel" id="journal-panel-review" aria-labelledby="journal-tab-review">
            <p>تخضع الإسهامات لمعايير المراجعة والتحكيم المعلنة قبل أي نشر.</p>
            <p>تمر الأبحاث بفحص أولي ثم تحكيم علمي، ولا يُعتمد نص للنشر قبل استيفاء ملاحظات هيئة التحرير.</p>
            <ol>
              <li>استلام البحث والتحقق من اكتمال المتطلبات.</li>
              <li>مراجعة علمية وفق المعايير المعلنة.</li>
              <li>إبلاغ الباحث بالنتيجة قبل أي نشر.</li>
            </ol>
          </div>
        ) : null}

        {tab === "archive" ? (
          <div className="journal-panel" role="tabpanel" id="journal-panel-archive" aria-labelledby="journal-tab-archive">
            <p>الأعداد السابقة تُتاح بعد صدور العدد الأول. لا يتوفر بعد أرشيف منشور.</p>
            {articles.map((article) => (
              <article key={article.id} className="faq-item">
                <h3>{article.title.ar}</h3>
                <p>{article.abstract.ar}</p>
                <Link className="text-link" href={`/journal/${article.slug}`}>{issueLabel}</Link>
              </article>
            ))}
          </div>
        ) : null}
      </div>
      <JournalCover line1={line1} line2={line2} vol={vol} />
    </div>
  );
}
