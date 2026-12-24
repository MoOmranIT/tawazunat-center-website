"use client";

import { useEffect, useRef } from "react";
import { peninsulaMapSvg } from "@/components/map-markup";

export function HeroMap({
  kuwait,
  kuwaitRole,
  riyadh,
}: {
  kuwait: string;
  kuwaitRole: string;
  riyadh: string;
}) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const plane = node.querySelector<HTMLElement>(".map-plane");
    if (!plane) return;
    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotY = Math.max(-3.2, Math.min(3.2, x * 6));
      const rotX = Math.max(-2.4, Math.min(2.4, -y * 5));
      plane.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    };
    const onLeave = () => {
      plane.style.transform = "rotateX(0deg) rotateY(0deg)";
    };
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="map-stage" ref={stage} aria-hidden="false">
      <div className="map-plane">
        <div className="map-shadow" />
        <div dangerouslySetInnerHTML={{ __html: peninsulaMapSvg }} />
        <div className="map-card map-kwt">
          {kuwait} <span>· {kuwaitRole}</span>
        </div>
        <div className="map-card map-ruh">{riyadh}</div>
      </div>
    </div>
  );
}
