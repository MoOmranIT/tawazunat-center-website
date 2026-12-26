type Pillar = { id: string; num: string; title: { ar: string }; body: { ar: string } };

export function IndexMethod({
  title,
  lead,
  pillars,
}: {
  title: string;
  lead: string;
  pillars: Pillar[];
}) {
  return (
    <section className="section" id="method">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">{title}</h2>
        </div>
        <p className="hero-desc">{lead}</p>
        <ol className="idx-process">
          {pillars.map((pillar) => (
            <li key={pillar.id}>
              <div className="idx-process-head">
                <span className="latin">{pillar.num}</span>
                <h3>{pillar.title.ar}</h3>
              </div>
              <p>{pillar.body.ar}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
