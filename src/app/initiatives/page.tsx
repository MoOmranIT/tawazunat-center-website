import { InitiativeBrowser } from "@/components/initiative-browser";
import { JournalShowcase } from "@/components/journal-showcase";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getInitiatives, getInitiativesPage, getJournal, getSite, getUi } from "@/lib/cms";
import { breadcrumbSchema, periodicalSchema, scholarlyArticleSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getInitiativesPage().seo);

export default function InitiativesPage() {
  const page = getInitiativesPage();
  const items = getInitiatives();
  const journal = getJournal();
  const ui = getUi();
  const site = getSite();
  return (
    <PublicShell>
      <JsonLd
        data={[
          periodicalSchema(),
          ...scholarlyArticleSchemas(),
          breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: "المبادرات والمجلة", path: "/initiatives" }]),
        ]}
      />
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <h1 className="sec-title">المبادرات والبرامج</h1>
          </div>
          <p className="hero-desc">{page.geo.aiSummary}</p>
          <InitiativeBrowser items={items} />
        </div>
      </section>
      <section className="section journal-sec" id="journal">
        <div className="container">
          <div className="journal-head">
            <div>
              <p className="kicker latin">{ui.journalKicker.ar}</p>
              <h2 className="sec-title">المجلة العلمية</h2>
            </div>
            <p className="sec-aside">{journal.summary.ar}</p>
          </div>
          <JournalShowcase
            line1={journal.titleLines[0].ar}
            line2={journal.titleLines[1].ar}
            vol="VOL. 01 · 2026"
            summary={journal.summary.ar}
            issn={journal.issn.ar}
            doi={journal.doiPrefix.ar}
            steps={journal.steps}
            articles={journal.articles}
            submitLabel={ui.submitPaper.ar}
            issueLabel={ui.issueDetails.ar}
            email={site.email}
          />
        </div>
      </section>
    </PublicShell>
  );
}
