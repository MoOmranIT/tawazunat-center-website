import { IndexExplorer } from "@/components/index-explorer";
import { IndexShowcase } from "@/components/index-showcase";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getIndexProgram, getUi } from "@/lib/cms";
import { breadcrumbSchema, datasetSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getIndexProgram().seo);

export default function TawazunatIndexPage() {
  const index = getIndexProgram();
  const ui = getUi();
  return (
    <PublicShell>
      <JsonLd data={[datasetSchema(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: index.title.ar, path: "/tawazunat-index" }])]} />
      <section className="index-section">
        <IndexShowcase
          heading="h1"
          title={index.titleLines[0].ar}
          title2={index.titleLines[1].ar}
          description={index.description.ar}
          status={index.releaseStatus.ar}
          note={index.illustrativeNote.ar}
          methodology={ui.methodology.ar}
          pillars={index.pillars}
          metrics={index.metrics}
        />
      </section>
      <IndexExplorer />
      <section className="section">
        <div className="container">
          <h2 className="sec-title">{ui.methodology.ar}</h2>
          <p className="hero-desc">{index.geo.aiSummary}</p>
          <ul>
            {index.geo.keyFacts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
          <p>{index.dataset.name.ar}: {index.dataset.status.ar}</p>
        </div>
      </section>
    </PublicShell>
  );
}
