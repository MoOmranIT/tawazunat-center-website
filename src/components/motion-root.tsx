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
        gsap.fromTo(
          dots,
          { opacity: 0, clipPath: "circle(0% at 52% 42%)" },
          { opacity: 1, clipPath: "circle(78% at 52% 42%)", duration: 1.1, ease: "power3.out" },
        );
      }
      if (route) {
        gsap.fromTo(route, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.05, delay: 0.35, ease: "power2.out" });
      }
      gsap.from(".hero h1 .line > span", {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.15,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" },
        });
      });

      const pin = document.querySelector<HTMLElement>("[data-index-pin]");
      if (pin && window.innerWidth > 1100) {
        const pillars = gsap.utils.toArray<HTMLElement>("[data-pillar]");
        ScrollTrigger.create({
          trigger: pin,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const index = Math.min(pillars.length - 1, Math.floor(self.progress * pillars.length));
            pillars.forEach((pillar, i) => pillar.classList.toggle("active", i === index));
            const visual = document.querySelector<HTMLElement>("[data-index-step]");
            if (visual) visual.dataset.indexStep = String(index + 1);
          },
        });
      }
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
