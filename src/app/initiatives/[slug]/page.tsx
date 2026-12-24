import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getInitiatives } from "@/lib/cms";
import { breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export function generateStaticParams() {
  return getInitiatives().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getInitiatives().find((entry) => entry.slug === slug);
  if (!item) return {};
  return metadataFromSeo(item.seo);
}

export default async function InitiativeDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getInitiatives().find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: "المبادرات والبرامج", path: "/initiatives" }, { name: item.title.ar, path: `/initiatives/${item.slug}` }])} />
      <section className="section">
        <div className="container">
          <p className="kicker">المبادرات والبرامج</p>
          <h1 className="sec-title">{item.title.ar}</h1>
          <p className="hero-desc">{item.summary.ar}</p>
          <p>{item.geo.aiSummary}</p>
          <ul>{item.geo.keyFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </div>
      </section>
    </PublicShell>
  );
}
