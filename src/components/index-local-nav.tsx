"use client";

import { useEffect, useState } from "react";

type Item = { href: string; label: string };

export function IndexLocalNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.href ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector(item.href))
      .filter((node): node is Element => Boolean(node));

    const mark = () => {
      let chosen = items[0]?.href ?? "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 220) chosen = `#${section.id}`;
      }
      setActive(chosen);
    };

    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, [items]);

  return (
    <nav className="idx-localnav" aria-label="أقسام الصفحة">
      <div className="container">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={active === item.href ? "is-active" : undefined}
            aria-current={active === item.href ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
