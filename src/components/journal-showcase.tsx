"use client";

import Link from "next/link";
import { useState } from "react";
import { JournalCover } from "@/components/journal-cover";

type Step = { id: string; en: string; title: { ar: string } };
type Article = { id: string; slug: string; title: { ar: string }; abstract: { ar: string }; status: string };

export function JournalShowcase({
  kicker,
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
  kicker: string;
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
        <p className="journal-label latin">{kicker}</p>
        <h2>{line1}<span>{line2}</span></h2>
        <p className="hero-desc">{summary}</p>
        <div className="filters" role="group" aria-label="أقسام المجلة">
          {steps.map((step) => (
            <button
              key={step.id}
              type="button"
              aria-pressed={tab === step.id}
              className={`chip-btn${tab === step.id ? " active" : ""}`}
              onClick={() => setTab(step.id)}
            >
              <span className="latin">{step.en}</span>{step.title.ar}
            </button>
          ))}
        </div>
        <p className="identifiers"><span>ISSN: {issn}</span> <span>DOI: {doi}</span></p>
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
