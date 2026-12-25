"use client";

import Link from "next/link";
import { CylinderCarousel } from "@/components/motion/cylinder-carousel";
import { SkeletonMedia } from "@/components/skeleton-media";

type Item = {
  slug: string;
  title: { ar: string };
  pill: { ar: string };
  image: string;
  imageAlt: { ar: string };
};

export function LibraryCarousel({ items }: { items: Item[] }) {
  return (
    <div className="library-carousel" aria-label="إصدارات مختارة">
      <p className="kicker">إصدارات مختارة</p>
      <CylinderCarousel autoRotate={false} itemWidth={285} visibleItems={5} minScale={0.72}>
        {items.map((item) => (
          <Link key={item.slug} href={`/library/${item.slug}`} className="cover-card" dir="rtl">
            <SkeletonMedia src={item.image} alt={item.imageAlt.ar} aspect="3 / 4" sizes="285px" />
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
