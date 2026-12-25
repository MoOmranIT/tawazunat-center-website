"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Logo } from "@/components/logo";
import { SearchExpand } from "@/components/search-expand";
import type { NavLink } from "@/content/types";

const VT_STYLE_ID = "beui-theme-toggle-vt";
const VT_CSS = `
html[data-beui-vt="circle"]::view-transition-old(root) {
  animation: none;
  mix-blend-mode: normal;
}
html[data-beui-vt="circle"]::view-transition-new(root) {
  mix-blend-mode: normal;
  animation: beui-circle-reveal 700ms cubic-bezier(0.4, 0, 0.2, 1);
}
@keyframes beui-circle-reveal {
  from { clip-path: circle(0% at var(--beui-vt-origin, 50% 50%)); }
  to   { clip-path: circle(150% at var(--beui-vt-origin, 50% 50%)); }
}
`;

export function SiteHeader({
  links,
  cta,
  lightLabel,
  darkLabel,
  menuLabel,
  searchPlaceholder,
}: {
  links: NavLink[];
  cta: string;
  lightLabel: string;
  darkLabel: string;
  menuLabel: string;
  searchPlaceholder: string;
}) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pressed, setPressed] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!document.getElementById(VT_STYLE_ID)) {
      const el = document.createElement("style");
      el.id = VT_STYLE_ID;
      el.textContent = VT_CSS;
      document.head.appendChild(el);
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const button = toggleRef.current;
    const root = document.documentElement;
    if (button) {
      const rect = button.getBoundingClientRect();
      root.style.setProperty("--beui-vt-origin", `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`);
    }
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (reduce || !doc.startViewTransition) {
      setTheme(next);
      return;
    }
    root.dataset.beuiVt = "circle";
    const vt = doc.startViewTransition(() => setTheme(next));
    vt.finished.finally(() => {
      delete root.dataset.beuiVt;
    });
  }

  const dark = mounted && resolvedTheme === "dark";

  return (
    <header className={`site-header${compact ? " is-compact" : ""}${open ? " is-open" : ""}`}>
      <div className="container">
        <Link href="/" className="logo-link" aria-label="مركز توازنات للشراكات الجيوستراتيجية">
          <Logo tone={dark ? "white" : "color"} width={compact ? 176 : 210} priority />
        </Link>
        <nav aria-label="التنقل الرئيسي">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href + link.label.ar}>
                <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label.ar}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <SearchExpand placeholder={searchPlaceholder} />
          <Link className="header-lang" href="/en">EN</Link>
          <button
            ref={toggleRef}
            className={`theme-toggle${dark ? " is-dark" : ""}${pressed ? " is-pressed" : ""}`}
            type="button"
            onClick={toggleTheme}
            onPointerDown={() => setPressed(true)}
            onPointerUp={() => setPressed(false)}
            onPointerLeave={() => setPressed(false)}
            aria-label={dark ? "التبديل إلى الوضع النهاري" : "التبديل إلى الوضع الليلي"}
            aria-pressed={dark}
          >
            <Sun className="theme-toggle-icon" size={14} aria-hidden="true" />
            <Moon className="theme-toggle-icon" size={14} aria-hidden="true" />
            <span className="theme-toggle-thumb" aria-hidden="true">
              {dark ? <Moon size={14} /> : <Sun size={14} />}
            </span>
            <span className="sr-only">{dark ? lightLabel : darkLabel}</span>
          </button>
          <Link className="btn" href="/contact?type=partnership">{cta}</Link>
          <button className="menu-btn" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {menuLabel}
          </button>
        </div>
      </div>
      {open ? (
        <div className="container" style={{ paddingBottom: 16 }}>
          <ul className="nav-links" style={{ display: "flex", flexWrap: "wrap" }}>
            {links.map((link) => (
              <li key={`m-${link.href}`}>
                <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)}>{link.label.ar}</Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
