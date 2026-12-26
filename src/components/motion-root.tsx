"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

export function MotionRoot() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    gsap.registerPlugin(DrawSVGPlugin);
    const ctx = gsap.context(() => {
      const route = document.querySelector("[data-route]");
      if (route) gsap.fromTo(route, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.75, ease: "power2.out" });
    });
    return () => ctx.revert();
  }, []);

  return null;
}
