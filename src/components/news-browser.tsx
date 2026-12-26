"use client";

import Link from "next/link";
import { useState } from "react";
import { Timeline } from "@/components/motion/timeline";
import { SkeletonMedia } from "@/components/skeleton-media";

type NewsItem = {
  id: string;
  slug: string;
  title: { ar: string };
  summary: { ar: string };
  date: string;
  dateLabel: { ar: string };
  location: { ar: string };
  category: { ar: string };
  image: string;
  imageAlt: { ar: string };
};

export function NewsBrowser({ items }: { items: NewsItem[] }) {
  const [view, setView] = useState<"grid" | "timeline">("grid");

  return (
    <div>
      <div className="filters" role="group" aria-label="طريقة العرض">
        <button type="button" aria-pressed={view === "grid"} className={`chip-btn${view === "grid" ? " active" : ""}`} onClick={() => setView("grid")}>شبكة</button>
        <button type="button" aria-pressed={view === "timeline"} className={`chip-btn${view === "timeline" ? " active" : ""}`} onClick={() => setView("timeline")}>الخط الزمني</button>
      </div>
      {view === "timeline" ? (
        <Timeline
          label="الخط الزمني للأخبار والفعاليات"
          events={items.map((item) => ({
            id: item.id,
            href: `/news/${item.slug}`,
            date: item.date,
            dateLabel: item.dateLabel.ar,
            title: item.title.ar,
            summary: item.summary.ar,
            image: item.image,
            imageAlt: item.imageAlt.ar,
            meta: `${item.category.ar} · ${item.location.ar}`,
          }))}
        />
      ) : (
        <div className="news-grid">
          {items.map((item, index) => (
            <article className="news-grid-card" key={item.id}>
              <SkeletonMedia src={item.image} alt={item.imageAlt.ar} aspect="16 / 10" sizes="(max-width: 800px) 92vw, 48vw" />
              <div>
                <p className="byline"><span>{item.category.ar}</span> <time dateTime={item.date}>{item.dateLabel.ar}</time></p>
                <h2><Link href={`/news/${item.slug}`}>{item.title.ar}</Link></h2>
                <p>{item.summary.ar}</p>
                {!index && <span className="event-more">تفاصيل الفعالية ←</span>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
