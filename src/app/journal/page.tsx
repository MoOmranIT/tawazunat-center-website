import Link from "next/link";
import { PublicShell } from "@/components/public-shell";
import { getJournal, getUi } from "@/lib/cms";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getJournal().seo);

export default function JournalPage() {
  const journal = getJournal();
  const ui = getUi();
  return (
    <PublicShell>
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{journal.title.ar}</h1>
          <p className="hero-desc">{journal.summary.ar}</p>
          <p>ISSN: {journal.issn.ar}</p>
          <p>DOI: {journal.doiPrefix.ar}</p>
          {journal.articles.filter((article) => article.status === "published").map((article) => (
            <article key={article.id} className="faq-item" style={{ marginTop: 18 }}>
              <h2>{article.title.ar}</h2>
              <p>{article.abstract.ar}</p>
              <Link href={`/journal/${article.slug}`}>{ui.issueDetails.ar}</Link>
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
