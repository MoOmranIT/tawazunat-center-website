"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { peninsulaMapSvgPrefixed } from "@/components/map-markup";

const MAG = 1.82;
const LENS_R = 54;
const PATH = [
  { x: 292, y: 148 },
  { x: 338, y: 168 },
  { x: 328, y: 198 },
  { x: 268, y: 248 },
  { x: 214, y: 286 },
  { x: 268, y: 328 },
  { x: 332, y: 292 },
  { x: 392, y: 246 },
  { x: 358, y: 188 },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function pointOnPath(progress: number) {
  const scaled = progress * PATH.length;
  const index = Math.floor(scaled) % PATH.length;
  const next = (index + 1) % PATH.length;
  const t = scaled - Math.floor(scaled);
  const ease = t * t * (3 - 2 * t);
  return {
    x: lerp(PATH[index].x, PATH[next].x, ease),
    y: lerp(PATH[index].y, PATH[next].y, ease),
  };
}

export function MapLens() {
  const rawId = useId().replace(/:/g, "");
  const prefix = `lens${rawId}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const plane = root?.parentElement;
    const glass = glassRef.current;
    const clip = clipRef.current;
    const zoom = zoomRef.current;
    if (!root || !plane || !glass || !clip || !zoom) return;

    const apply = (x: number, y: number) => {
      const width = plane.clientWidth;
      const height = plane.clientHeight;
      const cx = (x / 600) * width;
      const cy = (y / 500) * height;
      const radius = Math.max(34, Math.min(width, height) * (LENS_R / 500));
      glass.style.width = `${radius * 2}px`;
      glass.style.height = `${radius * 2}px`;
      glass.style.transform = `translate(${cx - radius}px, ${cy - radius}px)`;
      clip.style.clipPath = `circle(${radius - 5}px at ${cx}px ${cy}px)`;
      zoom.style.transform = `translate(${cx}px, ${cy}px) scale(${MAG}) translate(${-cx}px, ${-cy}px)`;
    };

    const start = reduced ? PATH[0] : pointOnPath(0);
    apply(start.x, start.y);

    const state = { progress: 0 };
    const tween = reduced
      ? null
      : gsap.to(state, {
          progress: 1,
          duration: 10,
          ease: "none",
          repeat: -1,
          onUpdate: () => {
            const point = pointOnPath(state.progress);
            apply(point.x, point.y);
          },
        });
    tweenRef.current = tween;

    const resize = new ResizeObserver(() => {
      const point = reduced ? PATH[0] : pointOnPath(state.progress);
      apply(point.x, point.y);
    });
    resize.observe(plane);

    const visible = { current: true };
    const syncPlay = () => {
      if (!tween) return;
      if (paused || reduced || document.hidden || !visible.current) tween.pause();
      else tween.resume();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = Boolean(entry?.isIntersecting);
        syncPlay();
      },
      { threshold: 0.2 },
    );
    observer.observe(plane);

    const onVisibility = () => syncPlay();
    document.addEventListener("visibilitychange", onVisibility);
    syncPlay();

    return () => {
      tween?.kill();
      tweenRef.current = null;
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [paused, reduced]);

  return (
    <div className="map-lens" ref={rootRef} aria-hidden={false}>
      <div className="map-lens-clip" ref={clipRef}>
        <div
          className="map-lens-zoom"
          ref={zoomRef}
          dangerouslySetInnerHTML={{ __html: peninsulaMapSvgPrefixed(prefix) }}
        />
      </div>
      <div className="map-lens-glass" ref={glassRef} aria-hidden="true">
        <svg viewBox="0 0 160 160" className="map-lens-svg">
          <defs>
            <linearGradient id={`${prefix}-rim`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3d6cb3" />
              <stop offset="38%" stopColor="#17478F" />
              <stop offset="72%" stopColor="#0f2d5c" />
              <stop offset="100%" stopColor="#1c4693" />
            </linearGradient>
            <linearGradient id={`${prefix}-handle`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a5aa3" />
              <stop offset="45%" stopColor="#12366f" />
              <stop offset="100%" stopColor="#0c244c" />
            </linearGradient>
            <radialGradient id={`${prefix}-glass`} cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="42%" stopColor="#d7ecfb" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#17478F" stopOpacity="0.05" />
            </radialGradient>
            <filter id={`${prefix}-shadow`} x="-30%" y="-20%" width="170%" height="180%">
              <feDropShadow dx="3" dy="8" stdDeviation="4.5" floodColor="#0b1c38" floodOpacity="0.28" />
            </filter>
          </defs>
          <g filter={`url(#${prefix}-shadow)`}>
            <rect x="108" y="104" width="42" height="13" rx="6.5" transform="rotate(42 108 104)" fill={`url(#${prefix}-handle)`} />
            <rect x="112" y="106.5" width="34" height="3.2" rx="1.6" transform="rotate(42 112 106.5)" fill="#d7e6f7" opacity="0.28" />
            <circle cx="70" cy="68" r="46" fill="none" stroke={`url(#${prefix}-rim)`} strokeWidth="9" />
            <circle cx="70" cy="68" r="41.5" fill={`url(#${prefix}-glass)`} />
            <circle cx="70" cy="68" r="41.5" fill="none" stroke="#ffffff" strokeOpacity="0.34" strokeWidth="1.2" />
            <path d="M46 48c8-10 22-14 34-10" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="54" cy="52" rx="10" ry="5" fill="#ffffff" opacity="0.18" />
          </g>
        </svg>
      </div>
      <button
        type="button"
        className="map-lens-toggle"
        aria-pressed={paused || reduced}
        onClick={() => setPaused((value) => !value)}
      >
        {paused || reduced ? "تشغيل حركة العدسة" : "إيقاف حركة العدسة"}
      </button>
    </div>
  );
}
