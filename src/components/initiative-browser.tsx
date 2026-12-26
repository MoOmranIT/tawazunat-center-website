"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type Initiative = {
  id: string;
  slug: string;
  number: string;
  featured: boolean;
  image: string;
  imageAlt: { ar: string };
  title: { ar: string };
  summary: { ar: string };
};

export function InitiativeBrowser({ items }: { items: Initiative[] }) {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim();
    if (!needle) return items;
    return items.filter((item) => `${item.title.ar} ${item.summary.ar}`.includes(needle));
  }, [items, query]);

  return (
    <>
      <label className="initiative-filter">
        تصفية المبادرات والبرامج
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في المبادرات والبرامج" />
      </label>
      {!visible.length && <p role="status">لا توجد نتائج مطابقة.</p>}
      <div className="init-grid">
        {visible.map((item) => (
          <Link className={`initiative${item.featured ? " featured" : ""}`} href={`/initiatives/${item.slug}`} key={item.id}>
            <Image src={item.image} alt={item.imageAlt.ar} width={960} height={540} />
            <span className="pad">
              <span className="top"><bdi className="num latin">{item.number}{item.featured && " · FLAGSHIP"}</bdi>{!item.featured && <span aria-hidden="true">↙</span>}</span>
              <span>
                <h2>{item.title.ar}</h2>
                <p>{item.summary.ar}</p>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
