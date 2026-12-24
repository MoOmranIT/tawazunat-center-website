import Link from "next/link";
import { AdminLogoutButton } from "@/components/admin/logout-button";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const links = [
  ["/admin", "لوحة المتابعة"],
  ["/admin/content", "إدارة المحتوى"],
  ["/admin/seo", "تحسين البحث (SEO)"],
  ["/admin/geo", "جاهزية الذكاء (GEO)"],
  ["/admin/media", "مكتبة الوسائط"],
];

export default async function AdminConsoleLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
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
        <AdminLogoutButton />
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
