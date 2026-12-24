"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function FooterNav({ links }: { links: { href: string; label: { ar: string } }[] }) {
  const pathname = usePathname();
  return (
    <ul>
      {links.map((link) => (
        <li key={link.label.ar}>
          <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label.ar}</Link>
        </li>
      ))}
    </ul>
  );
}
