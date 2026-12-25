import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { VisualsGallery } from "@/components/visuals-gallery";
import { getMedia } from "@/lib/cms";
import { breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getMedia().page.seo);

export default function VisualsPage() {
  const media = getMedia();
  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: media.page.title.ar, path: "/visuals" }])} />
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{media.page.title.ar}</h1>
          <div style={{ marginTop: 28 }}>
            <VisualsGallery items={media.items} />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
