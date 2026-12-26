"use client";

import { useState } from "react";
import { WaveSlider } from "@/components/motion/wave-slider";

type Pillar = { id: string; num: string; title: { ar: string }; body: { ar: string } };

export function IndexExplorer({ pillars }: { pillars: Pillar[] }) {
  const [weight, setWeight] = useState(50);
  const [stage, setStage] = useState(0);
  const current = pillars[stage];

  return (
    <section className="section index-explorer" id="index-method">
      <div className="container">
        <h2 className="sec-title">مراحل المؤشر <bdi dir="ltr">01–04</bdi></h2>
        <div className="pillars">
          {pillars.map((item, index) => (
            <button type="button" className="pillar" key={item.id} aria-pressed={index === stage} onClick={() => setStage(index)}>
              <span className="latin">{item.num}</span>
              {item.title.ar}
            </button>
          ))}
        </div>
        <div className="index-explorer-grid">
          <div>
            <p aria-live="polite"><b>{current.title.ar}</b> · {current.body.ar}</p>
            <WaveSlider
              min={0}
              max={Math.max(0, pillars.length - 1)}
              step={1}
              value={stage}
              onValueChange={setStage}
              label="تصفح مراحل مؤشر توازنات"
              valueText={current.title.ar}
            />
          </div>
          <div>
            <p className="wave-labels"><b>وزن القوة الناعمة ↔ القوة الخشنة</b><output>{weight}</output></p>
            <WaveSlider
              min={0}
              max={100}
              step={1}
              value={weight}
              onValueChange={setWeight}
              label="وزن القوة الناعمة مقابل القوة الخشنة"
              valueText={`${weight} تمثيل منهجي توضيحي`}
            />
            <p className="map-honesty">تمثيل منهجي توضيحي</p>
          </div>
        </div>
      </div>
    </section>
  );
}
