"use client";

import { useEffect, useId, useRef } from "react";

export function IndexScale({ label }: { label: string }) {
  const uid = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);
  const beam = useRef<SVGGElement>(null);
  const panL = useRef<SVGGElement>(null);
  const panR = useRef<SVGGElement>(null);

  useEffect(() => {
    const node = root.current;
    const beamNode = beam.current;
    const left = panL.current;
    const right = panR.current;
    if (!node || !beamNode || !left || !right) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    let reduce = motion.matches;
    let frame = 0;
    let last = performance.now();
    let angle = 0;
    let velocity = 0;
    let pointer = 0;
    let hovering = false;
    let visible = true;
    let running = false;

    const apply = (value: number) => {
      const tilt = value.toFixed(3);
      const counter = (-value).toFixed(3);
      beamNode.style.transform = `rotate(${tilt}deg)`;
      left.style.transform = `rotate(${counter}deg)`;
      right.style.transform = `rotate(${counter}deg)`;
    };

    const step = (now: number) => {
      running = true;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const goal = hovering ? pointer : 0;

      if (reduce || !visible) {
        angle = goal;
        velocity = 0;
        apply(angle);
        running = false;
        return;
      }

      velocity += ((goal - angle) * 22 - velocity * 8.4) * dt;
      angle += velocity * dt;

      if (Math.abs(goal - angle) < 0.01 && Math.abs(velocity) < 0.02) {
        angle = goal;
        velocity = 0;
        apply(angle);
        running = false;
        return;
      }

      apply(angle);
      frame = requestAnimationFrame(step);
    };

    const kick = () => {
      if (running) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      if (reduce || !fine.matches) return;
      const box = node.getBoundingClientRect();
      const nx = (event.clientX - (box.left + box.width / 2)) / (box.width / 2);
      pointer = Math.max(-1, Math.min(1, nx)) * 3.2;
      hovering = true;
      kick();
    };

    const onLeave = () => {
      pointer = 0;
      hovering = false;
      kick();
    };

    const onMotion = () => {
      reduce = motion.matches;
      kick();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (entry.isIntersecting) kick();
      },
      { threshold: 0.08 },
    );

    apply(0);
    observer.observe(node);
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    motion.addEventListener("change", onMotion);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div className="idx-scale" ref={root} role="img" aria-label={label}>
      <svg viewBox="0 0 640 560" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-beam`} x1="0" x2="1">
            <stop offset="0" stopColor="#278FCC" />
            <stop offset=".5" stopColor="#1C4693" />
            <stop offset="1" stopColor="#17478F" />
          </linearGradient>
          <linearGradient id={`${uid}-beam-hi`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".38" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-col`} x1="0" x2="1">
            <stop offset="0" stopColor="#1C4693" />
            <stop offset=".55" stopColor="#17478F" />
            <stop offset="1" stopColor="#12366F" />
          </linearGradient>
          <linearGradient id={`${uid}-base`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1C4693" />
            <stop offset="1" stopColor="#12366F" />
          </linearGradient>
          <radialGradient id={`${uid}-dish`} cx=".5" cy=".28" r=".8">
            <stop offset="0" stopColor="#278FCC" stopOpacity=".34" />
            <stop offset="1" stopColor="#1C4693" stopOpacity=".08" />
          </radialGradient>
          <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0E1A30" floodOpacity=".16" />
          </filter>
        </defs>

        <ellipse cx="320" cy="528" rx="168" ry="10" fill="#0E1A30" opacity=".08" />

        <g filter={`url(#${uid}-soft)`}>
          <path d="M320 196 L292 492 L348 492 Z" fill={`url(#${uid}-col)`} />
          <path d="M320 196 L320 492 L348 492 Z" fill="#0E1A30" opacity=".16" />
          <rect x="228" y="490" width="184" height="14" rx="4" fill={`url(#${uid}-base)`} />
          <rect x="198" y="504" width="244" height="12" rx="4" fill="#17478F" />
        </g>

        <g className="idx-beam" ref={beam}>
          <rect x="78" y="188" width="484" height="16" rx="8" fill={`url(#${uid}-beam)`} />
          <rect x="86" y="190" width="468" height="6" rx="3" fill={`url(#${uid}-beam-hi)`} />

          <g className="idx-pan idx-pan-l" ref={panL}>
            <circle className="idx-pan-joint" cx="112" cy="196" r="8" />
            <path className="idx-pan-cord" d="M112 196 L58 348 M112 196 L166 348" />
            <path className="idx-pan-dish" d="M50 348 Q112 404 174 348 Z" fill={`url(#${uid}-dish)`} />
            <ellipse className="idx-pan-rim" cx="112" cy="348" rx="62" ry="10" />
            <ellipse cx="112" cy="344" rx="40" ry="5" fill="#ffffff" opacity=".18" />
          </g>

          <g className="idx-pan idx-pan-r" ref={panR}>
            <circle className="idx-pan-joint" cx="528" cy="196" r="8" />
            <path className="idx-pan-cord" d="M528 196 L474 348 M528 196 L582 348" />
            <path className="idx-pan-dish" d="M466 348 Q528 404 590 348 Z" fill={`url(#${uid}-dish)`} />
            <ellipse className="idx-pan-rim" cx="528" cy="348" rx="62" ry="10" />
            <ellipse cx="528" cy="344" rx="40" ry="5" fill="#ffffff" opacity=".18" />
          </g>
        </g>

        <circle className="idx-pivot" cx="320" cy="196" r="16" />
        <circle cx="320" cy="196" r="6" fill="#278FCC" />
      </svg>
    </div>
  );
}
