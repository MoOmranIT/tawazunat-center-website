import { IndexEditions } from "@/components/index-editions";
import { IndexHeroScale, IndexMethodSection } from "@/components/index-experience";
import { IndexLocalNav } from "@/components/index-local-nav";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getIndexProgram } from "@/lib/cms";
import { breadcrumbSchema, datasetSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";
import "./index-page.css";

export const metadata = metadataFromSeo(getIndexProgram().seo);

export default function TawazunatIndexPage() {
  const index = getIndexProgram();
  return (
    <PublicShell>
      <JsonLd data={[datasetSchema(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: index.title.ar, path: "/tawazunat-index" }])]} />
      <div className="idx-page">
        <section className="section idx-hero">
          <div className="container idx-hero-grid">
            <div>
              <span className="kicker">{index.releaseStatus.ar}</span>
              <h1 className="sec-title">
                {index.titleLines[0].ar}
                <br />
                {index.titleLines[1].ar}
              </h1>
              <p className="hero-desc">{index.description.ar}</p>
              <div className="hero-ctas">
                <a className="btn" href="#method">
                  {index.methodCta.ar}
                  <span className="arr" aria-hidden="true">←</span>
                </a>
                <a className="text-link" href="#releases">
                  {index.releasesTitle.ar} ←
                </a>
              </div>
            </div>
            <IndexHeroScale label={index.scaleLabel.ar} />
          </div>
        </section>

        <IndexLocalNav items={index.localNav.map((item) => ({ href: item.href, label: item.label.ar }))} />

        <section className="section" id="overview">
          <div className="container">
            <div className="sec-head">
              <h2 className="sec-title">{index.overviewTitle.ar}</h2>
            </div>
            <p className="hero-desc">{index.overview.ar}</p>
            <dl className="idx-facts">
              {index.facts.map((fact) => (
                <div key={fact.label.ar}>
                  <dt>{fact.label.ar}</dt>
                  <dd>{fact.value.ar}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <IndexMethodSection title={index.methodTitle.ar} lead={index.methodLead.ar} pillars={index.pillars} />

        <IndexEditions
          title={index.releasesTitle.ar}
          lead={index.edition.lead.ar}
          editions={index.editions}
          datasetName={index.dataset.name.ar}
          datasetStatus={index.dataset.status.ar}
          datasetLicense={index.dataset.license.ar}
          releaseStatus={index.releaseStatus.ar}
        />

        <section className="section">
          <div className="container idx-contact">
            <div>
              <h2 className="sec-title">{index.contactTitle.ar}</h2>
              <p className="hero-desc">{index.contactLead.ar}</p>
            </div>
            <a className="btn" href="/contact">
              {index.contactCta.ar}
              <span className="arr" aria-hidden="true">←</span>
            </a>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
