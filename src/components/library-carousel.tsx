"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CylinderCarousel } from "@/components/motion/cylinder-carousel";
import { SkeletonMedia } from "@/components/skeleton-media";

type Item = {
  slug: string;
  featured: boolean;
  title: { ar: string };
  pill: { ar: string };
  image: string;
  imageAlt: { ar: string };
};

export function LibraryCarousel({ items }: { items: Item[] }) {
  const featuredIndex = useMemo(
    () => Math.max(0, items.findIndex((item) => item.featured)),
    [items],
  );
  const [index, setIndex] = useState(featuredIndex);
  if (!items.length) return null;

  return (
    <div className="library-carousel" aria-label="إصدارات مختارة">
      <p className="kicker">إصدارات مختارة</p>
      <span className="sr-only" aria-live="polite">{items[index]?.title.ar}</span>
      <CylinderCarousel
        variant="convex"
        snap
        autoRotate={false}
        itemSize={256}
        visibleItems={5}
        minScale={0.74}
        dragSpeed={1.35}
        defaultIndex={featuredIndex}
        onIndexChange={setIndex}
      >
        {items.map((item) => (
          <Link key={item.slug} href={`/library/${item.slug}`} className="cover-card" dir="rtl">
            <SkeletonMedia src={item.image} alt={item.imageAlt.ar} aspect="3 / 4" sizes="256px" />
            <span className="cover-card-copy">
              <span className="lib-pill">{item.pill.ar}</span>
              <strong>{item.title.ar}</strong>
            </span>
          </Link>
        ))}
      </CylinderCarousel>
    </div>
  );
}
