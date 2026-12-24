import { notFound } from "next/navigation";
import { PublicShell } from "@/components/public-shell";
import { getLibrary } from "@/lib/cms";
import { metadataFromSeo } from "@/lib/seo";

export function generateStaticParams() {
  return getLibrary().items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getLibrary().items.find((entry) => entry.slug === slug);
  return item ? metadataFromSeo(item.seo) : {};
}

export default async function LibraryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getLibrary().items.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <PublicShell>
      <article className="section">
        <div className="container">
          <p className="kicker">{item.pill.ar}</p>
          <h1 className="sec-title">{item.title.ar}</h1>
          <p className="hero-desc">{item.summary.ar}</p>
          <h2>أبرز النقاط</h2>
          <ul>{item.takeaways.map((point) => <li key={point.ar}>{point.ar}</li>)}</ul>
          <p className="note">ملف PDF يُتاح عند نشر النسخة النهائية.</p>
        </div>
      </article>
    </PublicShell>
  );
}
