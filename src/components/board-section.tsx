import Image from "next/image";
import Link from "next/link";
import { getLeadership, getUi } from "@/lib/cms";

export function BoardSection() {
  const leaders = getLeadership();
  const ui = getUi();
  return (
    <section className="section section-tint" id="board">
      <div className="container">
        <h2 className="sec-title">{ui.leadershipHeading.ar}</h2>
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
                  <Link className="text-link" href="/contact?type=partnership">{ui.partnershipCta.ar} ←</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
