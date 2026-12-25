"use client";

import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps {
  children: ReactNode;
  direction?: "left" | "right";
  speed?: number;
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
  fade?: boolean;
}

export function Marquee({
  children,
  direction = "left",
  speed = 40,
  pauseOnHover = true,
  gap = "1.5rem",
  className,
  fade = true,
}: MarqueeProps) {
  const reverse = direction === "right";
  const items = Children.toArray(children);

  return (
    <div
      className={cn("marquee", fade && "marquee-fade", className)}
      dir="ltr"
      style={{ ["--gap" as string]: gap, gap }}
    >
      {[0, 1].map((dup) => (
        <div
          key={dup}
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
          {items.map((child, index) => (
            <div key={index} className="marquee-item" dir="rtl">
              {child}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
