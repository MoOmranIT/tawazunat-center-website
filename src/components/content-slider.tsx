"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { SkeletonMedia } from "@/components/skeleton-media";

export type SliderItem = {
  href: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  kicker: string;
};

export function ContentSlider({
  label,
  items,
  listingHref,
  listingLabel,
  interval = 3000,
}: {
  label: string;
  items: SliderItem[];
  listingHref: string;
  listingLabel: string;
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const regionId = useId();
  const reduceRef = useRef(false);
  const count = items.length;
  const current = items[index] ?? items[0];

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (!count || paused || reduceRef.current) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [count, interval, paused]);

  if (!current) return null;

  function go(delta: number) {
    setIndex((value) => (value + delta + count) % count);
  }

  return (
    <div
      className="content-slider"
      role="region"
      aria-roledescription="شريط متحرك"
      aria-labelledby={regionId}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="content-slider-head">
        <h2 className="sec-title" id={regionId}>{label}</h2>
        <Link className="text-link" href={listingHref}>{listingLabel} ←</Link>
      </div>
      <div className="content-slider-stage">
        <Link className="content-slider-card" href={current.href}>
          <SkeletonMedia src={current.image} alt={current.imageAlt} aspect="16 / 10" sizes="(max-width: 900px) 92vw, 720px" />
          <span className="content-slider-copy">
            <span className="kicker">{current.kicker}</span>
            <strong>{current.title}</strong>
            <span>{current.summary}</span>
          </span>
        </Link>
        <div className="content-slider-controls">
          <button type="button" className="slider-nav" onClick={() => go(-1)} aria-label="العنصر السابق">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <div className="slider-dots" role="tablist" aria-label={label}>
            {items.map((item, itemIndex) => (
              <button
                key={item.href}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={item.title}
                className={itemIndex === index ? "is-active" : undefined}
                onClick={() => setIndex(itemIndex)}
              />
            ))}
          </div>
          <button type="button" className="slider-nav" onClick={() => go(1)} aria-label="العنصر التالي">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
