import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { MediaPanel } from "@/components/media-panel";
import { PublicShell } from "@/components/public-shell";
import { getMedia, getUi } from "@/lib/cms";
import { breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getMedia().page.seo);

export default function VisualsPage() {
  const media = getMedia();
  const ui = getUi();
  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: media.page.title.ar, path: "/visuals" }])} />
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{media.page.title.ar}</h1>
          <div style={{ marginTop: 28 }}>
            <MediaPanel
              title={media.page.title.ar}
              liveLabel={media.page.liveLabel.ar}
              allLabel={ui.allMedia.ar}
              items={media.items}
              actions={media.page.actions.map((item) => item.ar)}
            />
          </div>
          <div className="faq-list" style={{ marginTop: 28 }}>
            {media.items.map((item) => (
              <article className="faq-item" key={item.id}>
                <h2><Link href={`/visuals/${item.slug}`}>{item.title.ar}</Link></h2>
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
