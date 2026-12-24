import { Areas } from "@/components/areas";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getAbout, getUi } from "@/lib/cms";
import { aboutSchema, breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getAbout().seo);

export default function AboutPage() {
  const about = getAbout();
  const ui = getUi();
  return (
    <PublicShell>
      <JsonLd data={[aboutSchema(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: about.title.ar, path: "/about" }])]} />
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <h1 className="sec-title">{about.title.ar}</h1>
            <p className="sec-aside">{about.aside.ar}</p>
          </div>
          <div className="about-intro">
            <div>
              <span className="kicker">{about.kicker.ar}</span>
              <h2>
                {about.headingLines[0].ar}
                <br />
                {about.headingLines[1].ar}
              </h2>
            </div>
            <div className="prose">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.ar}>{paragraph.ar}</p>
              ))}
            </div>
          </div>
          <div className="vm-grid">
            <article className="vm-card vm-vision">
              <div className="meta-row latin"><span>01</span><span>VISION</span></div>
              <h2>{about.vision.title.ar}</h2>
              <p>{about.vision.body.ar}</p>
            </article>
            <article className="vm-card vm-mission">
              <div className="meta-row latin"><span>02</span><span>MISSION</span></div>
              <h2>{about.mission.title.ar}</h2>
              <p>{about.mission.body.ar}</p>
            </article>
          </div>
          <div className="subhead">
            <h2>{ui.valuesHeading.ar}</h2>
            <p>{about.valuesIntro.ar}</p>
          </div>
          <div className="values">
            {about.values.map((value) => (
              <article className={`value${value.num === "05" ? " value-wide" : ""}`} key={value.id}>
                <span className="num latin">{value.num}</span>
                <h3>{value.title.ar}</h3>
                <p>{value.body.ar}</p>
              </article>
            ))}
          </div>
          <div className="subhead" style={{ marginTop: 72 }}>
            <div>
              <h2>{ui.domainsHeading.ar}</h2>
              <p style={{ marginTop: 8 }}>{about.domainsNote.ar}</p>
            </div>
            <p>{about.domainsIntro.ar}</p>
          </div>
          <Areas domains={about.domains} explore={ui.exploreDomain.ar} />
        </div>
      </section>
    </PublicShell>
  );
}
