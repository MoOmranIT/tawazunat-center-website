"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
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
  const [open, setOpen] = useState<Item | null>(null);
  const visible = useMemo(() => {
    const needle = query.trim();
    return items.filter((item) => {
      const inCategory = category === "all" || item.category === category;
      const inQuery = !needle || `${item.title.ar} ${item.summary.ar} ${item.pill.ar}`.includes(needle);
      return inCategory && inQuery;
    });
  }, [category, items, query]);

  return (
    <div>
      <label className="initiative-filter">
        بحث في المكتبة
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في المكتبة المعرفية" />
      </label>
      <div className="filters" role="tablist" aria-label="تصنيف المكتبة">
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip-btn${category === item.id ? " active" : ""}`}
            onClick={() => setCategory(item.id)}
          >
            {item.label.ar}
          </button>
        ))}
      </div>
      {visible.length === 0 ? <p className="note">لا توجد نتائج مطابقة.</p> : null}
      <motion.div className="lib-row" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.button
              layout
              layoutId={item.slug}
              key={item.slug}
              type="button"
              className={`lib-card${item.featured ? " featured" : ""}`}
              onClick={() => setOpen(item)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <SkeletonMedia src={item.image} alt={item.imageAlt.ar} aspect="4 / 5" sizes="30vw" />
              <span className="shade" />
              <span className="body">
                <span className="lib-pill">{item.pill.ar}</span>
                <h3>{item.title.ar}</h3>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      {open ? (
        <div className="drawer-backdrop" onClick={() => setOpen(null)}>
          <motion.aside
            className="drawer"
            layoutId={open.slug}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="library-drawer-title"
          >
            <button className="btn-ghost" type="button" onClick={() => setOpen(null)}>إغلاق</button>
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
          </motion.aside>
        </div>
      ) : null}
    </div>
  );
}
