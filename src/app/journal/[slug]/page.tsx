import { JournalCover } from "@/components/journal-cover";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getJournal } from "@/lib/cms";
import { scholarlyArticleSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export function generateStaticParams() {
  return getJournal().articles.filter((item) => item.status === "published").map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getJournal().articles.find((entry) => entry.slug === slug && entry.status === "published");
  return item ? metadataFromSeo(item.seo) : {};
}

export default async function JournalDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getJournal().articles.find((entry) => entry.slug === slug && entry.status === "published");
  if (!item) notFound();
  const journal = getJournal();
  return (
    <PublicShell>
      <JsonLd data={scholarlyArticleSchemas()} />
      <article className="section">
        <div className="container detail detail-journal">
          <div className="reading">
            <Link href="/initiatives#journal" className="text-link">المجلة العلمية ←</Link>
            <h1 className="sec-title">{item.title.ar}</h1>
            <p className="hero-desc">{item.abstract.ar}</p>
            <p>{item.authors.map((author) => author.ar).join("، ")}</p>
          </div>
          <JournalCover line1={journal.titleLines[0].ar} line2={journal.titleLines[1].ar} vol={journal.issue.label} />
        </div>
      </article>
    </PublicShell>
  );
}
