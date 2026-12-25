"use client";

import { useMemo, useState } from "react";
import { peninsulaMapSvg } from "@/components/map-markup";

type Mode = "soft" | "hard";

type Hub = {
  id: string;
  name: string;
  role: string;
  x: number;
  y: number;
  soft: number;
  hard: number;
  note: string;
};

const HUBS: Hub[] = [
  { id: "kuwait", name: "الكويت", role: "المقر", x: 321, y: 108, soft: 86, hard: 42, note: "مقر المركز ومنصة الحوار والشراكات المعرفية." },
  { id: "riyadh", name: "الرياض", role: "حضور مؤسسي", x: 293, y: 208, soft: 82, hard: 58, note: "حضور العمل والشراكة السعودية–الكويتية." },
  { id: "jeddah", name: "جدة", role: "محور تواصل", x: 178, y: 248, soft: 74, hard: 46, note: "محور تواصل إقليمي على الواجهة الغربية." },
  { id: "doha", name: "الدوحة", role: "محور خليجي", x: 352, y: 162, soft: 78, hard: 44, note: "محور خليجي للحوار والسياسات." },
  { id: "manama", name: "المنامة", role: "محور خليجي", x: 338, y: 142, soft: 71, hard: 40, note: "محور خليجي للشراكات المؤسسية." },
  { id: "abudhabi", name: "أبوظبي", role: "محور خليجي", x: 398, y: 188, soft: 80, hard: 52, note: "محور خليجي للدبلوماسية والشراكات." },
  { id: "muscat", name: "مسقط", role: "محور تواصل", x: 468, y: 246, soft: 69, hard: 38, note: "محور تواصل على الواجهة الشرقية." },
];

const ARCS: [string, string][] = [
  ["kuwait", "doha"],
  ["riyadh", "jeddah"],
  ["riyadh", "abudhabi"],
  ["doha", "manama"],
  ["abudhabi", "muscat"],
];

function hubById(id: string) {
  return HUBS.find((hub) => hub.id === id)!;
}

function arcPath(from: Hub, to: Hub) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2 - 16;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

export function PeninsulaMap({
  kuwait,
  kuwaitRole,
  riyadh,
}: {
  kuwait: string;
  kuwaitRole: string;
  riyadh: string;
}) {
  const [mode, setMode] = useState<Mode>("soft");
  const [activeId, setActiveId] = useState("kuwait");
  const active = useMemo(() => HUBS.find((hub) => hub.id === activeId) ?? HUBS[0], [activeId]);
  const weight = mode === "soft" ? active.soft : active.hard;

  return (
    <div className="map-stage peninsula-map">
      <div className="map-toolbar">
        <div className="map-modes" role="tablist" aria-label="نمط التفاعل">
          <button type="button" role="tab" aria-selected={mode === "soft"} className={mode === "soft" ? "is-active" : undefined} onClick={() => setMode("soft")}>
            القوة الناعمة
          </button>
          <button type="button" role="tab" aria-selected={mode === "hard"} className={mode === "hard" ? "is-active" : undefined} onClick={() => setMode("hard")}>
            القوة الخشنة
          </button>
        </div>
        <p className="map-honesty">تمثيل منهجي توضيحي — ليست نتائج مؤشر منشور</p>
      </div>
      <div className="map-plane">
        <div className="map-shadow" />
        <div dangerouslySetInnerHTML={{ __html: peninsulaMapSvg }} />
        <svg className="map-overlay" viewBox="0 0 600 500" aria-hidden="false">
          {ARCS.map(([fromId, toId]) => {
            const from = hubById(fromId);
            const to = hubById(toId);
            const lit = activeId === fromId || activeId === toId;
            return (
              <path
                key={`${fromId}-${toId}`}
                className={`map-arc${lit ? " is-lit" : ""}`}
                d={arcPath(from, to)}
                fill="none"
                stroke={lit ? "#17478F" : "#278FCC"}
                strokeWidth={lit ? 1.6 : 1.1}
                opacity={lit ? 0.85 : 0.32}
              />
            );
          })}
          {HUBS.filter((hub) => hub.id !== "kuwait" && hub.id !== "riyadh").map((hub) => {
            const selected = hub.id === activeId;
            return (
              <circle
                key={hub.id}
                cx={hub.x}
                cy={hub.y}
                r={selected ? 6 : 4.5}
                fill={selected ? "#17478F" : "#fff"}
                stroke="#17478F"
                strokeWidth="1.4"
              />
            );
          })}
          {HUBS.map((hub) => (
            <circle
              key={`hit-${hub.id}`}
              cx={hub.x}
              cy={hub.y}
              r="14"
              fill="transparent"
              tabIndex={0}
              role="button"
              aria-label={`${hub.name} · ${hub.role}`}
              aria-pressed={hub.id === activeId}
              onMouseEnter={() => setActiveId(hub.id)}
              onFocus={() => setActiveId(hub.id)}
              onClick={() => setActiveId(hub.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveId(hub.id);
                }
              }}
              style={{ cursor: "pointer" }}
            />
          ))}
        </svg>
        <div className="map-card map-kwt">{kuwait} <span>· {kuwaitRole}</span></div>
        <div className="map-card map-ruh">{riyadh}</div>
      </div>
      <aside className="map-panel" aria-live="polite">
        <p className="kicker">{mode === "soft" ? "القوة الناعمة" : "القوة الخشنة"} · {active.role}</p>
        <h3>{active.name}</h3>
        <p>{active.note}</p>
        <div className="metric">
          <div className="metric-row">
            <span>وزن التفاعل التوضيحي</span>
            <span className="tabular">{weight}</span>
          </div>
          <div className="track"><i style={{ width: `${weight}%` }} /></div>
        </div>
        <p className="map-honesty">تمثيل منهجي توضيحي</p>
      </aside>
    </div>
  );
}
