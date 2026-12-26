"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { SearchExpand } from "@/components/search-expand";
import { ThemeToggle } from "@/components/theme-toggle";
import type { NavLink } from "@/content/types";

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
  const { resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const isCurrent = (href: string) => pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined;
  const dark = mounted && resolvedTheme === "dark";

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <div className="container">
        <Link href="/" className="logo-link" aria-label="مركز توازنات للشراكات الجيوستراتيجية">
          <Logo tone={dark ? "white" : "color"} width={210} priority />
        </Link>
        <nav aria-label="التنقل الرئيسي">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href + link.label.ar}>
                <Link href={link.href} aria-current={isCurrent(link.href)}>{link.label.ar}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          {pathname !== "/" && <SearchExpand placeholder={searchPlaceholder} onOpen={() => setOpen(false)} />}
          <ThemeToggle lightLabel={lightLabel} darkLabel={darkLabel} />
          <Link className="btn" href="/contact?type=partnership">{cta}</Link>
          <button className="menu-btn" aria-controls={open ? "mobile-navigation" : undefined} type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {menuLabel}
          </button>
        </div>
      </div>
      {open ? (
        <div className="container mobile-navigation" id="mobile-navigation">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={`m-${link.href}`}>
                <Link href={link.href} aria-current={isCurrent(link.href)} onClick={() => setOpen(false)}>{link.label.ar}</Link>
              </li>
            ))}
            <li><Link href="/contact?type=partnership">{cta}</Link></li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
