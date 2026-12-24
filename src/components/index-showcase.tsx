"use client";

import { useEffect, useRef, useState } from "react";

type Pillar = { id: string; num: string; title: { ar: string }; body: { ar: string } };
type Metric = { id: string; label: { ar: string }; value: number };

export function IndexShowcase({
  title,
  title2,
  description,
  status,
  note,
  methodology,
  pillars,
  metrics,
  heading = "h2",
}: {
  title: string;
  title2: string;
  description: string;
  status: string;
  note: string;
  methodology: string;
  pillars: Pillar[];
  metrics: Metric[];
  heading?: "h1" | "h2";
}) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const pillar = pillars[active] ?? pillars[0];
  const Heading = heading;

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1101px)");
    if (reduce || !desktop.matches) return;

    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const travel = node.offsetHeight - window.innerHeight;
      if (travel <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const index = Math.min(pillars.length - 1, Math.floor(progress * pillars.length));
      setActive(index);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pillars.length]);

  return (
    <div className="index-scroll" ref={track}>
      <div className="index-pin" data-index-pin>
        <div className="index-shell">
          <div className="index-copy">
            <span className="pill">{status}</span>
            <Heading>
              {title}
              <span>{title2}</span>
            </Heading>
            <p className="hero-desc">{description}</p>
            <div className="hero-ctas">
              <a className="btn" href="#index-method">{methodology}</a>
            </div>
            <div className="pillars" id="index-method">
              {pillars.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  data-pillar
                  className={`pillar${index === active ? " active" : ""}`}
                  onClick={() => setActive(index)}
                >
                  <b>{item.num} · {item.title.ar}</b>
                  <span>{item.body.ar}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="index-visual" data-index-step={String(active + 1)}>
            <div className="grain" />
            <p className="kicker">{note}</p>
            <svg viewBox="0 0 420 240" role="img" aria-label="تصور هندسي لمنهجية مؤشر توازنات">
              <defs>
                <linearGradient id="idxLine" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#17478F" />
                  <stop offset="100%" stopColor="#278FCC" />
                </linearGradient>
              </defs>
              <path d="M40 170 C 110 70, 180 70, 210 120 S 320 190, 380 78" fill="none" stroke="url(#idxLine)" strokeWidth="2.5" />
              <circle cx="210" cy="120" r="46" fill="none" stroke="#1C4693" strokeWidth="1.5" opacity="0.45" />
              <circle cx="210" cy="120" r="8" fill="#17478F" />
              <path d="M210 74 L210 166" stroke="#278FCC" strokeWidth="1.5" />
              <path d="M164 120 L256 120" stroke="#278FCC" strokeWidth="1.5" />
              <text x="210" y="214" textAnchor="middle" fill="#17478F" fontSize="14">{pillar?.title.ar}</text>
            </svg>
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
      </div>
    </div>
  );
}
