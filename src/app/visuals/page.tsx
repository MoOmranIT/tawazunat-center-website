import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { VisualsGallery } from "@/components/visuals-gallery";
import { getMedia } from "@/lib/cms";
import { breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

function Wave() {
  return (
    <span className="wave" aria-hidden="true">
      {[8, 14, 22, 16, 28, 12, 18, 26, 12, 20, 16, 10, 6].map((height, index) => (
        <i key={index} style={{ height }} />
      ))}
    </span>
  );
}

export const metadata = metadataFromSeo(getMedia().page.seo);

export default function VisualsPage() {
  const media = getMedia();
  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: media.page.title.ar, path: "/visuals" }])} />
      <section className="section">
        <div className="container media-panel">
          <div className="media-head">
            <span className="latin">MEDIA CENTRE</span>
            <p>المكتبة المعرفية · المرئيات</p>
            <h1><Wave />{media.page.title.ar}<Wave /></h1>
            <span className="latin">TAWAZUNAT MEDIA</span>
          </div>
          <VisualsGallery items={media.items} />
          <div className="media-actions">
            {media.page.actions.slice(1).map((action) => (
              <a key={action.ar} href="/contact#inquiry">{action.ar}</a>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
