type Edition = {
  id: string;
  num: string;
  title: { ar: string };
  status: { ar: string };
  state: "forthcoming" | "published";
};

export function IndexEditions({
  title,
  lead,
  editions,
  datasetName,
  datasetStatus,
  datasetLicense,
  releaseStatus,
}: {
  title: string;
  lead: string;
  editions: Edition[];
  datasetName: string;
  datasetStatus: string;
  datasetLicense: string;
  releaseStatus: string;
}) {
  return (
    <section className="section section-tint" id="releases">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">{title}</h2>
        </div>
        <p className="hero-desc">{lead}</p>
        <div className="idx-releases">
          {editions.map((edition) => (
            <article key={edition.id} className="idx-release">
              <div>
                <span className="kicker">{releaseStatus}</span>
                <h3>{edition.title.ar}</h3>
                <p>{edition.status.ar}</p>
              </div>
              <dl>
                <div>
                  <dt>{datasetName}</dt>
                  <dd>
                    {datasetStatus}
                    <span>{datasetLicense}</span>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
