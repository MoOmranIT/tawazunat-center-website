"use client";

import { useEffect, useMemo, useState } from "react";

type Row = {
  id: string;
  collection: string;
  title: string;
  status: string;
  metaTitle: string;
  metaDescription: string;
  aiSummary: string;
  keyFacts: string;
  url: string;
};

const STORAGE = "tawazunat-admin-drafts";

export function ContentEditor({ rows }: { rows: Row[] }) {
  const [drafts, setDrafts] = useState<Record<string, Row>>({});
  const [activeId, setActiveId] = useState(rows[0]?.id ?? "");
  const [tab, setTab] = useState<"content" | "seo" | "geo">("content");
  const [collection, setCollection] = useState("الكل");
  const collections = ["الكل", ...Array.from(new Set(rows.map((row) => row.collection)))];

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE);
    if (raw) setDrafts(JSON.parse(raw) as Record<string, Row>);
  }, []);

  const allRows = useMemo(
    () => rows.map((row) => drafts[row.id] ?? row),
    [drafts, rows],
  );
  const merged = useMemo(
    () => allRows.filter((row) => collection === "الكل" || row.collection === collection),
    [allRows, collection],
  );
  const active = merged.find((row) => row.id === activeId) ?? merged[0];

  function update(patch: Partial<Row>) {
    if (!active) return;
    const next = { ...drafts, [active.id]: { ...active, ...patch } };
    setDrafts(next);
    localStorage.setItem(STORAGE, JSON.stringify(next));
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(allRows, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tawazunat-cms-drafts.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function importJson(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = JSON.parse(String(reader.result)) as Row[];
      const next: Record<string, Row> = {};
      parsed.forEach((row) => {
        next[row.id] = row;
      });
      setDrafts(next);
      localStorage.setItem(STORAGE, JSON.stringify(next));
    };
    reader.readAsText(file);
  }

  return (
    <div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        <label>
          المجموعة
          <select value={collection} onChange={(event) => setCollection(event.target.value)}>
            {collections.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <button className="btn" type="button" onClick={exportJson}>تصدير JSON</button>
        <label className="btn-ghost">
          استيراد JSON
          <input
            type="file"
            accept="application/json"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) importJson(file);
            }}
          />
        </label>
      </div>
      <div className="admin-editor">
        <div style={{ overflow: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr><th>المجموعة</th><th>العنوان</th><th>الرابط</th><th>الحالة</th></tr>
            </thead>
            <tbody>
              {merged.map((row) => (
                <tr key={row.id}>
                  <td>{row.collection}</td>
                  <td>
                    <button className="text-link" type="button" onClick={() => setActiveId(row.id)}>{row.title}</button>
                  </td>
                  <td className="latin"><a href={row.url}>{row.url}</a></td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {active ? (
          <div className="admin-card">
            <div className="tabs">
              <button className={`chip-btn${tab === "content" ? " active" : ""}`} type="button" onClick={() => setTab("content")}>المحتوى</button>
              <button className={`chip-btn${tab === "seo" ? " active" : ""}`} type="button" onClick={() => setTab("seo")}>SEO</button>
              <button className={`chip-btn${tab === "geo" ? " active" : ""}`} type="button" onClick={() => setTab("geo")}>GEO</button>
            </div>
            {tab === "content" ? (
              <>
                <p className="latin"><a href={active.url}>{active.url}</a></p>
                <label>العنوان<input value={active.title} onChange={(event) => update({ title: event.target.value })} /></label>
                <label>الحالة
                  <select value={active.status} onChange={(event) => update({ status: event.target.value })}>
                    <option value="draft">draft</option>
                    <option value="published">published</option>
                    <option value="scheduled">scheduled</option>
                  </select>
                </label>
              </>
            ) : null}
            {tab === "seo" ? (
              <>
                <label>metaTitle<input value={active.metaTitle} onChange={(event) => update({ metaTitle: event.target.value })} /></label>
                <div className="meter"><i style={{ width: `${Math.min(100, (active.metaTitle.length / 60) * 100)}%` }} /></div>
                <label>metaDescription<textarea value={active.metaDescription} onChange={(event) => update({ metaDescription: event.target.value })} /></label>
                <div className="meter"><i style={{ width: `${Math.min(100, (active.metaDescription.length / 155) * 100)}%` }} /></div>
              </>
            ) : null}
            {tab === "geo" ? (
              <>
                <label>aiSummary<textarea value={active.aiSummary} onChange={(event) => update({ aiSummary: event.target.value })} /></label>
                <label>keyFacts<textarea value={active.keyFacts} onChange={(event) => update({ keyFacts: event.target.value })} /></label>
              </>
            ) : null}
            <p className="note" style={{ marginTop: 14 }}>المسودة محلية. الموقع العام لا يتغير حتى تُعتمد في نظام الإنتاج.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
