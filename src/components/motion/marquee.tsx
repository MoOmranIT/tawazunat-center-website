"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps {
  children: ReactNode;
  direction?: "left" | "right";
  speed?: number;
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
  fade?: boolean;
  paused?: boolean;
}

export function Marquee({
  children,
  direction = "left",
  speed = 42,
  pauseOnHover = true,
  gap = "1.5rem",
  className,
  fade = false,
  paused = false,
}: MarqueeProps) {
  const reverse = direction === "right";
  const items = Children.toArray(children);
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(1);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || reduce) {
      setCopies(1);
      return;
    }
    const measure = () => {
      const rootWidth = root.clientWidth;
      const trackWidth = track.scrollWidth / copies;
      if (!rootWidth || !trackWidth) return;
      const next = Math.max(1, Math.ceil(rootWidth / trackWidth));
      setCopies((current) => (current === next ? current : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(track);
    return () => observer.disconnect();
  }, [copies, items.length, reduce]);

  const sequence = Array.from({ length: copies }, (_, copy) =>
    items.map((child, index) => (
      <div key={`${copy}-${index}`} className="marquee-item" dir="rtl">
        {child}
      </div>
    )),
  );

  return (
    <div
      ref={rootRef}
      className={cn("marquee", fade && "marquee-fade", paused && "is-paused", className)}
      dir="ltr"
      tabIndex={reduce ? 0 : undefined}
      style={{ ["--gap" as string]: gap, ["--marquee-speed" as string]: `${speed}s`, gap }}
    >
      {(reduce ? [0] : [0, 1]).map((dup) => (
        <div
          key={dup}
          ref={dup === 0 ? trackRef : undefined}
          aria-hidden={dup === 1}
          inert={dup === 1 ? true : undefined}
          style={{
            animationDuration: `${speed}s`,
            animationDirection: reverse ? "reverse" : "normal",
            gap,
          }}
          className={cn(
            "marquee-track",
            pauseOnHover && "marquee-pause",
            dup === 1 && "marquee-dup",
          )}
        >
          {sequence}
        </div>
      ))}
    </div>
  );
}
