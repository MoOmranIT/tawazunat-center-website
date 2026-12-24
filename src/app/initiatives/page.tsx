import Link from "next/link";
import { PublicShell } from "@/components/public-shell";
import { getInitiatives, getInitiativesPage } from "@/lib/cms";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getInitiativesPage().seo);

export default function InitiativesPage() {
  const page = getInitiativesPage();
  const items = getInitiatives();
  return (
    <PublicShell>
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{page.title.ar}</h1>
          <p className="hero-desc">{page.geo.aiSummary}</p>
          <div className="init-grid" style={{ marginTop: 32 }}>
            {items.map((item) => (
              <Link className="initiative" href={`/initiatives/${item.slug}`} key={item.id}>
                <span className="pad">
                  <span className="num latin">{item.number}</span>
                  <h2>{item.title.ar}</h2>
                  <p>{item.summary.ar}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
