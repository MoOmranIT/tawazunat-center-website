import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "لوحة المحتوى وSEO وGEO | توازنات",
  robots: { index: false, follow: false },
};

const links = [
  ["/admin", "لوحة المتابعة"],
  ["/admin/content", "إدارة المحتوى"],
  ["/admin/seo", "الـ SEO والبيانات المنظمة"],
  ["/admin/geo", "الـ GEO وملفات الذكاء الاصطناعي"],
  ["/admin/media", "مكتبة الوسائط"],
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <p style={{ fontWeight: 800, marginTop: 0 }}>توازنات · الإدارة</p>
        <nav aria-label="أقسام لوحة الإدارة">
          {links.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <p style={{ marginTop: 28 }}>
          <Link href="/">العودة إلى الموقع</Link>
        </p>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
