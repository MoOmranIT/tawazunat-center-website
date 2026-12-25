"use client";

import { useState } from "react";
import { WaveSlider } from "@/components/motion/wave-slider";

const STAGES = [
  { id: "01", title: "اختيار موضوع الدورة" },
  { id: "02", title: "المنهجية والمعايير" },
  { id: "03", title: "البيانات والتحليل" },
  { id: "04", title: "التقرير والأرشيف" },
];

export function IndexExplorer() {
  const [weight, setWeight] = useState(50);
  const [stage, setStage] = useState(1);
  const stageIndex = Math.min(3, Math.max(0, Math.round(((stage - 1) / 99) * 3)));
  const current = STAGES[stageIndex];

  return (
    <section className="section index-explorer">
      <div className="container">
        <h2 className="sec-title">استكشاف أوزان المؤشر</h2>
        <p className="hero-desc">حرّك الموجة لموازنة القراءة المنهجية. الأرقام المعروضة تمثيل منهجي توضيحي وليست نتائج إصدار منشور.</p>
        <div className="index-explorer-grid">
          <article className="index-visual">
            <p className="kicker">وزن القوة الناعمة ↔ القوة الخشنة</p>
            <div className="wave-labels">
              <span>القوة الناعمة</span>
              <span className="tabular">{weight}</span>
              <span>القوة الخشنة</span>
            </div>
            <WaveSlider
              value={weight}
              onValueChange={setWeight}
              label="وزن القوة الناعمة مقابل القوة الخشنة"
              valueText={`${weight} تمثيل منهجي توضيحي`}
            />
            <p className="map-honesty">تمثيل منهجي توضيحي</p>
          </article>
          <article className="index-visual">
            <p className="kicker">مراحل المؤشر 01–04</p>
            <p className="person">{current.id} · {current.title}</p>
            <WaveSlider
              value={stage}
              onValueChange={setStage}
              min={1}
              max={100}
              label="تصفح مراحل مؤشر توازنات"
              valueText={current.title}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
