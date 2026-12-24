import { JournalShowcase } from "@/components/journal-showcase";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getJournal, getSite, getUi } from "@/lib/cms";
import { breadcrumbSchema, periodicalSchema, scholarlyArticleSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getJournal().seo);

export default function JournalPage() {
  const journal = getJournal();
  const ui = getUi();
  const site = getSite();
  return (
    <PublicShell>
      <JsonLd data={[periodicalSchema(), ...scholarlyArticleSchemas(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: journal.title.ar, path: "/journal" }])]} />
      <section className="section journal-sec">
        <div className="container">
          <p className="kicker latin">{ui.journalKicker.ar}</p>
          <h1 className="sec-title">{journal.title.ar}</h1>
          <JournalShowcase
            line1={journal.titleLines[0].ar}
            line2={journal.titleLines[1].ar}
            vol={journal.issue.label}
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
