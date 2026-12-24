import { notFound } from "next/navigation";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getMedia, getUi } from "@/lib/cms";
import { breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export function generateStaticParams() {
  return getMedia().items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getMedia().items.find((entry) => entry.slug === slug);
  return item ? metadataFromSeo(item.seo) : {};
}

export default async function VisualDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getMedia().items.find((entry) => entry.slug === slug);
  const ui = getUi();
  if (!item) notFound();
  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema([
        { name: "الرئيسية", path: "/" },
        { name: "المرئيات", path: "/visuals" },
        { name: item.title.ar, path: `/visuals/${item.slug}` },
      ])} />
      <article className="section">
        <div className="container">
          <h1 className="sec-title">{item.title.ar}</h1>
          <p className="hero-desc">{item.subtitle.ar}</p>
          <Image className="photo-grade" src={item.image} alt={item.imageAlt.ar} width={960} height={420} style={{ width: "100%", height: "auto", margin: "24px 0", objectFit: "cover" }} />
          <p>{item.durationLabel.ar}</p>
          <h2>{ui.transcriptHeading.ar}</h2>
          <p>{item.transcript.ar}</p>
        </div>
      </article>
    </PublicShell>
  );
}
