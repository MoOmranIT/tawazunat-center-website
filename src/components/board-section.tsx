import Image from "next/image";
import { getLeadership, getUi } from "@/lib/cms";

export function BoardSection() {
  const leaders = getLeadership();
  const ui = getUi();
  return (
    <section className="section board-section" id="board">
      <div className="container">
        <div className="sec-head" data-reveal>
          <h2 className="sec-title">{ui.leadershipHeading.ar}</h2>
        </div>
        <div className="trustees">
          {leaders.map((person) => (
            <article className="trustee" key={person.id}>
              <div className="portrait-frame">
                <Image
                  src={person.image}
                  alt={person.imageAlt.ar}
                  width={360}
                  height={480}
                  className="portrait-photo"
                />
              </div>
              <div>
                <span className={`role${person.slug.includes("shatha") ? " vice" : ""}`}>{person.role.ar}</span>
                <blockquote className="quote">
                  {person.quoteLead.ar}
                  <strong>{person.quoteStrong.ar}</strong>
                  {person.quoteTail.ar}
                </blockquote>
                <div className="trustee-foot">
                  <div>
                    <div className="person">{person.title.ar}</div>
                    <div className="bio">{person.bio.ar}</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
