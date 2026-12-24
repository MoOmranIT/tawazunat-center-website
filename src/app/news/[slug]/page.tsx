import { notFound } from "next/navigation";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getNews } from "@/lib/cms";
import { newsSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export function generateStaticParams() {
  return getNews().items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getNews().items.find((entry) => entry.slug === slug);
  return item ? metadataFromSeo(item.seo) : {};
}

export default async function NewsDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getNews().items.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <PublicShell>
      <JsonLd data={newsSchemas().filter((entry) => entry.headline === item.title.ar)} />
      <article className="section">
        <div className="container">
          <p className="kicker">{item.category.ar}</p>
          <h1 className="sec-title">{item.title.ar}</h1>
          <p><time dateTime={item.date}>{item.dateLabel.ar}</time> · {item.location.ar}</p>
          <Image className="photo-grade" src={item.image} alt={item.imageAlt.ar} width={960} height={420} style={{ width: "100%", height: "auto", margin: "24px 0", objectFit: "cover" }} />
          <p className="hero-desc">{item.summary.ar}</p>
          <p>{item.registration.ar}</p>
        </div>
      </article>
    </PublicShell>
  );
}
