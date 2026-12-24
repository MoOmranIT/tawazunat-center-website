"use client";

import { useMemo, useState } from "react";

export type SeoRecord = {
  id: string;
  title: string;
  url: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  schema: unknown;
};

export function SeoInspector({ records, redirects }: { records: SeoRecord[]; redirects: { from: string; to: string; status: number }[] }) {
  const [id, setId] = useState(records[0]?.id ?? "");
  const active = useMemo(() => records.find((record) => record.id === id) ?? records[0], [id, records]);
  if (!active) return null;

  return (
    <>
      <label>
        السجل
        <select value={active.id} onChange={(event) => setId(event.target.value)} style={{ display: "block", marginTop: 8, width: "100%", maxWidth: 420 }}>
          {records.map((record) => (
            <option key={record.id} value={record.id}>{record.title}</option>
          ))}
        </select>
      </label>
      <div className="admin-editor">
        <div>
          <h2>معاينة نتيجة البحث</h2>
          <div className="serp" dir="rtl">
            <div className="url latin"><a href={active.url}>{active.url}</a></div>
            <div className="title">{active.metaTitle}</div>
            <div className="desc">{active.metaDescription}</div>
          </div>
          <p>طول العنوان: <span className="tabular">{active.metaTitle.length}</span> / 60</p>
          <div className="meter"><i style={{ width: `${Math.min(100, (active.metaTitle.length / 60) * 100)}%` }} /></div>
          <p>طول الوصف: <span className="tabular">{active.metaDescription.length}</span> / 155</p>
          <div className="meter"><i style={{ width: `${Math.min(100, (active.metaDescription.length / 155) * 100)}%` }} /></div>
          <h2>بطاقة المشاركة</h2>
          <div className="admin-card">
            <strong>{active.ogTitle}</strong>
            <p>{active.ogDescription}</p>
          </div>
        </div>
        <div>
          <h2>JSON-LD</h2>
          <pre className="pre">{JSON.stringify(active.schema, null, 2)}</pre>
        </div>
      </div>
      <h2>قواعد التحويل</h2>
      <table className="admin-table">
        <thead><tr><th>من</th><th>إلى</th><th>النوع</th></tr></thead>
        <tbody>
          {redirects.map((rule) => (
            <tr key={rule.from}><td className="latin">{rule.from}</td><td className="latin">{rule.to}</td><td>{rule.status}</td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
