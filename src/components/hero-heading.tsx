"use client";

import { useLayoutEffect, useState } from "react";

function graphemeCount(value: string) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return [...new Intl.Segmenter("ar", { granularity: "grapheme" }).segment(value)].length;
  }
  return Array.from(value).length;
}

export function HeroHeading({ line1, line2 }: { line1: string; line2: string }) {
  const [progress, setProgress] = useState({ line1: 100, line2: 100, cursor: false, active: false });

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const first = Math.max(1, graphemeCount(line1));
    const second = Math.max(1, graphemeCount(line2));
    const total = first + second;
    const duration = Math.min(2200, Math.max(1400, total * 72));
    const start = performance.now();
    let frame = 0;
    setProgress({ line1: 0, line2: 0, cursor: true, active: true });

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const typed = t * total;
      setProgress({
        line1: Math.min(100, (typed / first) * 100),
        line2: typed <= first ? 0 : Math.min(100, ((typed - first) / second) * 100),
        cursor: t < 1,
        active: t < 1,
      });
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [line1, line2]);

  return (
    <h1 className="hero-heading">
      <span className="line">
        <span
          className="hero-type"
          style={progress.active && progress.line1 < 100 ? { clipPath: `inset(0 0 0 ${100 - progress.line1}%)` } : undefined}
        >
          {line1}
        </span>
        {progress.cursor && progress.line1 < 100 ? (
          <span className="hero-caret" style={{ insetInlineStart: `${progress.line1}%` }} aria-hidden="true" />
        ) : null}
      </span>
      <span className="line line2">
        <span
          className="hero-type"
          style={progress.active && progress.line2 < 100 ? { clipPath: `inset(0 0 0 ${100 - progress.line2}%)` } : undefined}
        >
          {line2}
        </span>
        {progress.cursor && progress.line1 >= 100 ? (
          <span className="hero-caret" style={{ insetInlineStart: `${progress.line2}%` }} aria-hidden="true" />
        ) : null}
      </span>
    </h1>
  );
}
