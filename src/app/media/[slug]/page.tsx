import { notFound } from "next/navigation";
import { PublicShell } from "@/components/public-shell";
import { getMedia, getUi } from "@/lib/cms";
import { metadataFromSeo } from "@/lib/seo";

export function generateStaticParams() {
  return getMedia().items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getMedia().items.find((entry) => entry.slug === slug);
  return item ? metadataFromSeo(item.seo) : {};
}

export default async function MediaDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getMedia().items.find((entry) => entry.slug === slug);
  const ui = getUi();
  if (!item) notFound();
  return (
    <PublicShell>
      <article className="section">
        <div className="container">
          <h1 className="sec-title">{item.title.ar}</h1>
          <p className="hero-desc">{item.subtitle.ar}</p>
          <p>{item.durationLabel.ar}</p>
          <h2>{ui.transcriptHeading.ar}</h2>
          <p>{item.transcript.ar}</p>
        </div>
      </article>
    </PublicShell>
  );
}
