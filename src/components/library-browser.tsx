"use client";

import Link from "next/link";
import { useMemo, useEffect, useRef, useState } from "react";
import { SkeletonMedia } from "@/components/skeleton-media";

type Item = {
  slug: string;
  category: string;
  pill: { ar: string };
  title: { ar: string };
  summary: { ar: string };
  image: string;
  imageAlt: { ar: string };
  featured: boolean;
  meta: { ar: string };
  takeaways: { ar: string }[];
};

export function LibraryBrowser({
  categories,
  items,
  initialQuery = "",
}: {
  categories: { id: string; label: { ar: string } }[];
  items: Item[];
  initialQuery?: string;
}) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState(initialQuery);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Item | null>(null);
  const visible = useMemo(() => {
    const needle = query.trim();
    return items.filter((item) => {
      const inCategory = category === "all" || item.category === category;
      const inQuery = !needle || `${item.title.ar} ${item.summary.ar} ${item.pill.ar}`.includes(needle);
      return inCategory && inQuery;
    });
  }, [category, items, query]);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  return (
    <div>
      <label className="initiative-filter">
        بحث في المكتبة
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في المكتبة المعرفية" />
      </label>
      <div className="filters" role="group" aria-label="تصنيف المكتبة">
        {categories.map((item) => (
          <button
            key={item.id}
            aria-pressed={category === item.id}
            type="button"
            className={`chip-btn${category === item.id ? " active" : ""}`}
            onClick={() => setCategory(item.id)}
          >
            {item.label.ar}
          </button>
        ))}
      </div>
      {visible.length === 0 ? <p className="note">لا توجد نتائج مطابقة.</p> : null}
      <div className="lib-row">
        {visible.map((item) => (
          <button
            key={item.slug}
            type="button"
            className="lib-card"
            onClick={() => setOpen(item)}
          >
            <SkeletonMedia src={item.image} alt={item.imageAlt.ar} aspect="4 / 5" sizes="100px" />
            <span>
              <span className="kicker">{item.pill.ar}</span>
              <strong>{item.title.ar}</strong>
              <span>{item.summary.ar}</span>
            </span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setOpen(null)} className="drawer" aria-labelledby="library-drawer-title"
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        {open && (
          <div>
            <button className="btn-ghost" type="button" onClick={() => dialog.current?.close()}>إغلاق</button>
            <p className="kicker">{open.pill.ar}</p>
            <h3 id="library-drawer-title">{open.title.ar}</h3>
            <p>{open.summary.ar}</p>
            <p className="bio">{open.meta.ar}</p>
            <ul>
              {open.takeaways.map((item) => (
                <li key={item.ar}>{item.ar}</li>
              ))}
            </ul>
            <p className="note">ملف PDF يُتاح عند نشر النسخة النهائية.</p>
            <Link className="text-link" href={`/library/${open.slug}`}>تفاصيل الإصدار ←</Link>
          </div>
        )}
      </dialog>
    </div>
  );
}
