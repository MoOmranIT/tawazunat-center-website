import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getBoardPage, getLeadership, getUi } from "@/lib/cms";
import { breadcrumbSchema, personSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getBoardPage().seo);

export default function BoardPage() {
  const page = getBoardPage();
  const leaders = getLeadership();
  const ui = getUi();
  return (
    <PublicShell>
      <JsonLd data={[...personSchemas(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: page.title.ar, path: "/board" }])]} />
      <section className="section section-tint">
        <div className="container">
          <h1 className="sec-title">{page.title.ar}</h1>
          <p className="hero-desc">{page.geo.aiSummary}</p>
          <div className="trustees" style={{ marginTop: 36 }}>
            {leaders.map((person) => (
              <article className="trustee" key={person.id}>
                <Image src={person.image} alt={person.imageAlt.ar} width={168} height={210} />
                <div>
                  <span className={`role${person.slug.includes("shatha") ? " vice" : ""}`}>{person.role.ar}</span>
                  <blockquote className="quote">
                    {person.quoteLead.ar}
                    <strong>{person.quoteStrong.ar}</strong>
                    {person.quoteTail.ar}
                  </blockquote>
                  <p>{person.quote.ar}</p>
                  <div className="trustee-foot">
                    <div>
                      <div className="person">{person.title.ar}</div>
                      <div className="bio">{person.bio.ar}</div>
                    </div>
                    <Link className="text-link" href="/contact">{ui.partnershipCta.ar} ←</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
