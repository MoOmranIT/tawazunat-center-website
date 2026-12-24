import { InitiativeBrowser } from "@/components/initiative-browser";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getInitiatives, getInitiativesPage } from "@/lib/cms";
import { breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getInitiativesPage().seo);

export default function InitiativesPage() {
  const page = getInitiativesPage();
  const items = getInitiatives();
  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: page.title.ar, path: "/initiatives" }])} />
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{page.title.ar}</h1>
          <p className="hero-desc">{page.geo.aiSummary}</p>
          <InitiativeBrowser items={items} />
        </div>
      </section>
    </PublicShell>
  );
}
