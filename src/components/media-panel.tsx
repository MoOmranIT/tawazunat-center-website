"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { useState } from "react";

type MediaItem = {
  slug: string;
  title: { ar: string };
  subtitle: { ar: string };
  durationLabel: { ar: string };
  speakers: { ar: string };
  image: string;
  imageAlt: { ar: string };
};

const heights = [8, 14, 22, 16, 28, 34, 18, 26, 12, 20, 30, 14, 9];

export function MediaPanel({
  title,
  liveLabel,
  allLabel,
  items,
  actions,
}: {
  title: string;
  liveLabel: string;
  allLabel: string;
  items: MediaItem[];
  actions: string[];
}) {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <div className={`media-panel${playing ? " is-playing" : ""}`}>
      <div className="grain" />
      <div className="mv-top" style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <span className="pill" style={{ background: "rgba(255,255,255,0.1)", color: "white" }}>{liveLabel}</span>
        <Link href="/visuals" style={{ color: "white" }}>{allLabel}</Link>
      </div>
      <div className="media-head">
        <h2>
          <span className="wave" aria-hidden="true">
            {heights.map((height, index) => (
              <i key={`a-${index}`} style={{ height, animationDelay: `${index * 0.12}s` }} />
            ))}
          </span>
          <span>{title}</span>
          <span className="wave" aria-hidden="true">
            {heights.map((height, index) => (
              <i key={`b-${index}`} style={{ height, animationDelay: `${index * 0.12}s` }} />
            ))}
          </span>
        </h2>
      </div>
      <div className="media-grid">
        {items.map((item) => (
          <article className="media-card" key={item.slug}>
            <Image src={item.image} alt={item.imageAlt.ar} fill sizes="30vw" />
            <span className="shade" />
            <button
              className="play"
              type="button"
              aria-label={`تشغيل ${item.title.ar}`}
              onClick={() => setPlaying((current) => (current === item.slug ? null : item.slug))}
            >
              <Play size={16} fill="currentColor" aria-hidden="true" />
            </button>
            <div className="body">
              <h3>{item.title.ar}</h3>
              <p>{item.subtitle.ar}</p>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
                {item.speakers.ar} · {item.durationLabel.ar}
              </p>
            </div>
          </article>
        ))}
      </div>
      <div className="media-actions">
        {actions.map((action) => (
          <Link key={action} href="/contact">{action}</Link>
        ))}
      </div>
    </div>
  );
}
