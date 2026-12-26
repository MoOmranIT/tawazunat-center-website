import Image from "next/image";
import Link from "next/link";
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
        <div className="container detail detail-library">
          <div className="reading">
            <Link href="/library" className="text-link">المكتبة المعرفية ←</Link>
            <p className="kicker">{item.pill.ar}</p>
            <h1 className="sec-title">{item.title.ar}</h1>
            <p className="hero-desc">{item.summary.ar}</p>
            <h2>أبرز النقاط</h2>
            <ul>{item.takeaways.map((point) => <li key={point.ar}>{point.ar}</li>)}</ul>
            <p className="note">ملف PDF يُتاح عند نشر النسخة النهائية.</p>
          </div>
          <Image src={item.image} alt={item.imageAlt.ar} width={900} height={600} sizes="(max-width: 720px) 92vw, 40vw" priority />
        </div>
      </article>
    </PublicShell>
  );
}
