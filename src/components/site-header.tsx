"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import type { NavLink } from "@/content/types";

export function SiteHeader({
  links,
  cta,
  lightLabel,
  darkLabel,
  menuLabel,
}: {
  links: NavLink[];
  cta: string;
  lightLabel: string;
  darkLabel: string;
  menuLabel: string;
}) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const rect = event.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty("--vt-x", `${rect.left + rect.width / 2}px`);
    document.documentElement.style.setProperty("--vt-y", `${rect.top + rect.height / 2}px`);
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (doc.startViewTransition) doc.startViewTransition(() => setTheme(next));
    else setTheme(next);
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
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="تبديل الوضع النهاري والليلي">
            {dark ? lightLabel : darkLabel}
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
