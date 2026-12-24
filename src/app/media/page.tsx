import Link from "next/link";
import { PublicShell } from "@/components/public-shell";
import { getMedia } from "@/lib/cms";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getMedia().page.seo);

export default function MediaPage() {
  const media = getMedia();
  return (
    <PublicShell>
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{media.page.title.ar}</h1>
          <div className="faq-list" style={{ marginTop: 24 }}>
            {media.items.map((item) => (
              <article className="faq-item" key={item.id}>
                <h2><Link href={`/media/${item.slug}`}>{item.title.ar}</Link></h2>
                <p>{item.subtitle.ar}</p>
                <p>{item.durationLabel.ar}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
