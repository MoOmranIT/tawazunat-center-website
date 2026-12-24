"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Pillar = { id: string; num: string; title: { ar: string }; body: { ar: string } };
type Metric = { id: string; label: { ar: string }; value: number };

const STAGE_METRICS: Metric[][] = [
  [
    { id: "partnerships", label: { ar: "الشراكات الإقليمية" }, value: 62 },
    { id: "knowledge", label: { ar: "الدبلوماسية المعرفية" }, value: 58 },
    { id: "policy", label: { ar: "استقرار السياسات" }, value: 54 },
  ],
  [
    { id: "partnerships", label: { ar: "الشراكات الإقليمية" }, value: 71 },
    { id: "knowledge", label: { ar: "الدبلوماسية المعرفية" }, value: 68 },
    { id: "policy", label: { ar: "استقرار السياسات" }, value: 64 },
  ],
  [
    { id: "partnerships", label: { ar: "الشراكات الإقليمية" }, value: 78 },
    { id: "knowledge", label: { ar: "الدبلوماسية المعرفية" }, value: 74 },
    { id: "policy", label: { ar: "استقرار السياسات" }, value: 69 },
  ],
  [
    { id: "partnerships", label: { ar: "الشراكات الإقليمية" }, value: 84 },
    { id: "knowledge", label: { ar: "الدبلوماسية المعرفية" }, value: 81 },
    { id: "policy", label: { ar: "استقرار السياسات" }, value: 76 },
  ],
];

function IndexViz({ stage, title }: { stage: number; title: string }) {
  const nodes = useMemo(() => {
    const sets = [
      [
        [70, 150], [130, 92], [210, 118], [286, 74], [348, 132],
      ],
      [
        [64, 128], [128, 128], [192, 128], [256, 128], [320, 128], [384, 128],
      ],
      [
        [78, 168], [126, 112], [174, 146], [222, 86], [270, 124], [318, 72], [366, 108],
      ],
      [
        [92, 78], [92, 118], [92, 158], [210, 78], [210, 118], [210, 158], [328, 118],
      ],
    ];
    return sets[stage] ?? sets[0];
  }, [stage]);

  return (
    <svg viewBox="0 0 420 240" role="img" aria-label={`تصور منهجي توضيحي لمرحلة ${title}`}>
      <rect x="24" y="24" width="372" height="176" fill="none" stroke="rgba(255,255,255,0.16)" />
      {[0, 1, 2, 3, 4].map((line) => (
        <line
          key={`h-${line}`}
          x1="24"
          x2="396"
          y1={24 + line * 44}
          y2={24 + line * 44}
          stroke="rgba(255,255,255,0.08)"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((line) => (
        <line
          key={`v-${line}`}
          y1="24"
          y2="200"
          x1={24 + line * 74.4}
          x2={24 + line * 74.4}
          stroke="rgba(255,255,255,0.08)"
        />
      ))}
      {stage === 0 ? (
        <>
          <circle cx="210" cy="112" r="62" fill="none" stroke="#8ec8ea" strokeWidth="1.2" />
          <circle cx="210" cy="112" r="28" fill="none" stroke="rgba(255,255,255,0.35)" />
          <path d="M210 50 L210 174" stroke="rgba(255,255,255,0.28)" />
          <path d="M148 112 L272 112" stroke="rgba(255,255,255,0.28)" />
        </>
      ) : null}
      {stage === 1 ? (
        <>
          <path d="M64 168 L128 92 L192 128 L256 74 L320 118 L384 86" fill="none" stroke="#8ec8ea" strokeWidth="1.6" />
          <path d="M64 148 L384 148" stroke="rgba(255,255,255,0.28)" />
        </>
      ) : null}
      {stage === 2 ? (
        <>
          <path d="M48 176 L96 132 L144 150 L192 88 L240 118 L288 70 L336 104 L384 82" fill="none" stroke="#8ec8ea" strokeWidth="1.8" />
          <path d="M48 176 L384 176" stroke="rgba(255,255,255,0.28)" />
        </>
      ) : null}
      {stage === 3 ? (
        <>
          <rect x="78" y="62" width="86" height="112" fill="none" stroke="#8ec8ea" />
          <rect x="168" y="78" width="86" height="96" fill="none" stroke="rgba(255,255,255,0.45)" />
          <rect x="258" y="94" width="86" height="80" fill="none" stroke="rgba(255,255,255,0.28)" />
        </>
      ) : null}
      {nodes.map(([x, y], index) => (
        <g key={`${stage}-${index}`}>
          <rect x={x - 3.5} y={y - 3.5} width="7" height="7" fill={index === stage + 1 ? "#ffffff" : "#8ec8ea"} />
        </g>
      ))}
      <text x="210" y="222" textAnchor="middle" fill="#d7eef8" fontSize="13">{title}</text>
    </svg>
  );
}

export function IndexShowcase({
  title,
  title2,
  description,
  status,
  methodology,
  pillars,
  heading = "h2",
}: {
  title: string;
  title2: string;
  description: string;
  status: string;
  note?: string;
  methodology: string;
  pillars: Pillar[];
  metrics?: Metric[];
  heading?: "h1" | "h2";
}) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const pillar = pillars[active] ?? pillars[0];
  const metrics = STAGE_METRICS[active] ?? STAGE_METRICS[0];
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
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
            <p className="index-note">بيانات منهجية توضيحية — ليست نتائج منشورة</p>
            <IndexViz stage={active} title={pillar?.title.ar ?? ""} />
            {metrics.map((metric) => (
              <div className="metric" key={metric.id}>
                <div className="metric-row">
                  <span>{metric.label.ar}</span>
                  <span className="tabular">{metric.value}</span>
                </div>
                <div className="track" aria-hidden="true">
                  <i style={{ width: `${metric.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
