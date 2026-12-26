import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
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
        <div className="container detail detail-news">
          <div className="reading">
            <Link href="/news" className="text-link">الأخبار والفعاليات ←</Link>
            <p className="kicker">{item.category.ar}</p>
            <h1 className="sec-title">{item.title.ar}</h1>
            <p><time dateTime={item.date}>{item.dateLabel.ar}</time> · {item.location.ar}</p>
            <p className="hero-desc">{item.summary.ar}</p>
            <p>{item.registration.ar}</p>
          </div>
          <Image src={item.image} alt={item.imageAlt.ar} width={900} height={600} sizes="(max-width: 720px) 92vw, 40vw" priority />
        </div>
      </article>
    </PublicShell>
  );
}
