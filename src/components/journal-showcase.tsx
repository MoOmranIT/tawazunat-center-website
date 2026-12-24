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
  const published = articles;

  return (
    <div className="journal-wrap">
      <div>
        <div className="filters" role="tablist" aria-label="أقسام المجلة">
          {steps.map((step) => (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={tab === step.id}
              className={`chip-btn${tab === step.id ? " active" : ""}`}
              onClick={() => setTab(step.id)}
            >
              {step.title.ar}
            </button>
          ))}
        </div>
        <p className="hero-desc">{summary}</p>
        <p>ISSN: {issn}</p>
        <p>DOI: {doi}</p>
        {tab === "submit" ? (
          <div className="hero-ctas">
            <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(submitLabel)}`}>{submitLabel} ←</a>
          </div>
        ) : null}
        {tab === "review" ? (
          <p>تخضع الإسهامات لمعايير المراجعة والتحكيم المعلنة قبل أي نشر.</p>
        ) : null}
        {tab === "archive" ? (
          <div>
            {published.map((article) => (
              <article key={article.id} className="faq-item" style={{ marginTop: 18 }}>
                <h2>{article.title.ar}</h2>
                <p>{article.abstract.ar}</p>
                <Link href={`/journal/${article.slug}`}>{issueLabel}</Link>
              </article>
            ))}
          </div>
        ) : null}
      </div>
      <JournalCover line1={line1} line2={line2} vol={vol} />
    </div>
  );
}
