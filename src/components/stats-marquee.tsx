"use client";

import { Marquee } from "@/components/motion/marquee";

type Stat = {
  id: string;
  value: string;
  label: { ar: string };
  accent: boolean;
};

export function StatsMarquee({ stats, label }: { stats: Stat[]; label: string }) {
  return (
    <section className="stats" aria-label={label}>
      <Marquee speed={40} pauseOnHover gap="2.5rem" className="stats-marquee">
        {stats.map((stat) => (
          <div className="stat" key={stat.id}>
            <b className={stat.accent ? "accent" : undefined}>{stat.value}</b>
            <span>{stat.label.ar}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
