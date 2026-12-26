type Metric = { id: string; label: { ar: string }; value: number };

export function IndexShowcase({
  title,
  title2,
  description,
  status,
  note,
  methodology,
  metrics,
  heading = "h2",
}: {
  title: string;
  title2: string;
  description: string;
  status: string;
  note: string;
  methodology: string;
  metrics: Metric[];
  heading?: "h1" | "h2";
}) {
  const Heading = heading;

  return (
    <div className="container index-shell">
      <div className="index-copy">
        <span className="kicker">{status}</span>
        <Heading>
          {title}{" "}
          <span>{title2}</span>
        </Heading>
        <p className="hero-desc">{description}</p>
        <div className="hero-ctas">
          <a className="btn" href="#index-method">{methodology}</a>
        </div>
      </div>
      <div className="index-visual">
        <p className="kicker">{note}</p>
        {metrics.map((metric) => (
          <div className="metric" key={metric.id}>
            <div className="metric-row">
              <span>{metric.label.ar}</span>
              <span className="tabular">{metric.value}</span>
            </div>
            <div className="track"><i style={{ width: `${metric.value}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
