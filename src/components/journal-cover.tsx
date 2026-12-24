"use client";

import { useRef } from "react";
import { Logo } from "@/components/logo";

export function JournalCover({
  line1,
  line2,
  vol,
}: {
  line1: string;
  line2: string;
  vol: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const rotY = Math.max(-3.5, Math.min(3.5,  -8 + x * 6));
    const rotX = Math.max(-3, Math.min(3, -y * 5));
    node.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
    node.style.boxShadow = `${28 - x * 18}px ${36 + y * 10}px 60px -28px rgba(8, 18, 36, 0.55)`;
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "rotateY(-8deg) rotateX(1deg)";
    node.style.boxShadow = "28px 36px 60px -28px rgba(8, 18, 36, 0.55)";
  }

  return (
    <div className="book-stage">
      <div
        className="book"
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ transform: "rotateY(-8deg) rotateX(1deg)" }}
      >
        <Logo tone="white" width={210} className="cover-logo" />
        <div className="book-mid">
          <div className="book-rule" />
          <h3>
            {line1}
            <br />
            {line2}
          </h3>
          <div className="vol latin">{vol}</div>
        </div>
      </div>
    </div>
  );
}
