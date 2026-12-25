"use client";

import { useMemo, useState } from "react";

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
  { id: "kuwait", name: "الكويت", role: "المقر", x: 322, y: 112, soft: 86, hard: 42, note: "مقر المركز ومنصة الحوار والشراكات المعرفية." },
  { id: "riyadh", name: "الرياض", role: "حضور مؤسسي", x: 292, y: 228, soft: 82, hard: 58, note: "حضور العمل والشراكة السعودية–الكويتية." },
  { id: "jeddah", name: "جدة", role: "محور تواصل", x: 176, y: 268, soft: 74, hard: 46, note: "محور تواصل إقليمي على الواجهة الغربية." },
  { id: "doha", name: "الدوحة", role: "محور خليجي", x: 378, y: 176, soft: 78, hard: 44, note: "محور خليجي للحوار والسياسات." },
  { id: "manama", name: "المنامة", role: "محور خليجي", x: 358, y: 154, soft: 71, hard: 40, note: "محور خليجي للشراكات المؤسسية." },
  { id: "abudhabi", name: "أبوظبي", role: "محور خليجي", x: 438, y: 206, soft: 80, hard: 52, note: "محور خليجي للدبلوماسية والشراكات." },
  { id: "muscat", name: "مسقط", role: "محور تواصل", x: 512, y: 278, soft: 69, hard: 38, note: "محور تواصل على الواجهة الشرقية." },
];

const ARCS: [string, string][] = [
  ["kuwait", "riyadh"],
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
  const my = (from.y + to.y) / 2 - 28;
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
        <svg className="hero-drawn-map" viewBox="0 0 600 500" role="img" aria-label="خريطة تفاعلية لشبه الجزيرة العربية ومراكز عمل توازنات">
          <defs>
            <linearGradient id="landFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d7e6f6" />
              <stop offset="100%" stopColor="#b7cce6" />
            </linearGradient>
            <linearGradient id="arcStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#278FCC" />
              <stop offset="100%" stopColor="#17478F" />
            </linearGradient>
          </defs>
          <rect width="600" height="500" fill="transparent" />
          <path
            className="map-land"
            d="M214 62 C248 48 292 50 322 68 C338 78 332 98 318 112 C336 118 352 128 358 146 C372 142 386 150 392 166 C408 162 430 176 448 196 C478 214 512 236 528 272 C540 304 528 342 498 372 C468 404 424 428 372 442 C318 456 262 448 220 422 C178 396 150 352 142 304 C134 256 146 210 168 168 C184 136 196 96 214 62 Z"
            fill="url(#landFill)"
            stroke="#17478F"
            strokeWidth="1.6"
          />
          <path d="M176 150 C168 210 172 270 188 328 C198 364 214 396 236 420" fill="none" stroke="#7eadd0" strokeWidth="14" opacity="0.28" />
          <path d="M358 146 C372 176 378 214 366 250" fill="none" stroke="#7eadd0" strokeWidth="16" opacity="0.26" />
          <path d="M448 196 C470 214 492 214 508 198" fill="none" stroke="#17478F" strokeWidth="1.2" opacity="0.35" />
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
                stroke="url(#arcStroke)"
                strokeWidth={lit ? 2.4 : 1.3}
                opacity={lit ? 0.95 : 0.38}
              />
            );
          })}
          {HUBS.map((hub) => {
            const value = mode === "soft" ? hub.soft : hub.hard;
            const selected = hub.id === activeId;
            return (
              <g key={hub.id}>
                <circle cx={hub.x} cy={hub.y} r={selected ? 16 : 11} fill={selected ? "#17478F" : "#278FCC"} opacity={0.18 + value / 220} />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={selected ? 7 : 5}
                  fill={selected ? "#17478F" : "#fff"}
                  stroke="#17478F"
                  strokeWidth="1.6"
                  tabIndex={0}
                  role="button"
                  aria-label={`${hub.name} · ${hub.role}`}
                  aria-pressed={selected}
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
              </g>
            );
          })}
        </svg>
        <div className="map-card map-kwt">{kuwait} <span>· {kuwaitRole}</span></div>
        <div className="map-card map-ruh">{riyadh}</div>
        <span className="map-sea map-sea-gulf">الخليج</span>
        <span className="map-sea map-sea-red">البحر الأحمر</span>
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
