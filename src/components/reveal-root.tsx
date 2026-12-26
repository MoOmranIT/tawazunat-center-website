"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = [
  "#main .sec-title",
  "#main .hero-desc",
  "#main .trustee",
  "#main .news-grid-card",
  "#main .publication",
  "#main .lib-card",
  "#main .initiative",
  "#main .value",
  "#main .faq-item",
  "#main .index-hook",
  "#main .partner",
  "#main .home-editorial",
  "#main .reading h1",
  "#main .office",
].join(",");

export function RevealRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (reduce) {
      root.classList.remove("js-reveal");
      return;
    }

    root.classList.add("js-reveal");
    const nodes = [...document.querySelectorAll<HTMLElement>(SELECTOR)].filter((node) => {
      if (node.closest(".hero, .admin-shell, .marquee, .map-stage, .stats")) return false;
      if (node.closest(".hero-heading")) return false;
      return true;
    });

    nodes.forEach((node, index) => {
      node.dataset.reveal = "";
      node.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 50}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      nodes.forEach((node) => {
        node.classList.remove("is-revealed");
        delete node.dataset.reveal;
        node.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
