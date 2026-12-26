"use client";

import { useState } from "react";
import { Marquee } from "@/components/motion/marquee";

type Stat = {
  id: string;
  value: string;
  label: { ar: string };
  accent: boolean;
};

export function StatsMarquee({ stats, label }: { stats: Stat[]; label: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <section className="stats" aria-label={label}>
      <div className="stats-marquee">
        <Marquee speed={48} gap="0px" pauseOnHover paused={paused} fade={false} className="stats-marquee-track">
          {stats.map((stat) => (
            <div className="stat" key={stat.id}>
              <b className={stat.accent ? "accent" : undefined}>{stat.value}</b>
              <span>{stat.label.ar}</span>
            </div>
          ))}
        </Marquee>
        <button
          type="button"
          className="stats-marquee-toggle"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "تشغيل حركة الأرقام" : "إيقاف حركة الأرقام"}
        </button>
      </div>
    </section>
  );
}
