"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MotionRoot() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rail = document.querySelector<HTMLElement>(".progress-rail span");
    const onScroll = () => {
      if (!rail) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      rail.style.height = `${pct}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduce) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const land = document.querySelector(".map-land");
      const arcs = document.querySelectorAll(".map-arc");
      if (land) {
        gsap.fromTo(land, { opacity: 0 }, { opacity: 1, duration: 1.05, ease: "power3.out" });
      }
      if (arcs.length) {
        gsap.fromTo(arcs, { opacity: 0 }, { opacity: 0.55, duration: 0.9, delay: 0.25, stagger: 0.08, ease: "power2.out" });
      }
      if (document.querySelector(".hero h1 .line > span")) {
        gsap.from(".hero h1 .line > span", {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.15,
          ease: "power3.out",
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" },
        });
      });
    });

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="progress-rail" aria-hidden="true">
      <span />
    </div>
  );
}
