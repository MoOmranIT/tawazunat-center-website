"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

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

    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    const ctx = gsap.context(() => {
      const dots = document.querySelector("[data-map-dots]");
      const route = document.querySelector("[data-route]");
      if (dots) {
        gsap.fromTo(dots, { opacity: 0 }, { opacity: 1, duration: 1.05, ease: "power3.out" });
      }
      if (route) {
        gsap.fromTo(route, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.05, delay: 0.35, ease: "power2.out" });
      }
      if (document.querySelector(".hero h1 .line > span")) {
        gsap.from(".hero h1 .line > span", {
          clipPath: "inset(0 0 100% 0)",
          yPercent: 18,
          duration: 0.95,
          stagger: 0.12,
          delay: 0.12,
          ease: "power3.out",
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(0 0 18% 0)",
          y: 16,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-axis]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          },
        );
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
