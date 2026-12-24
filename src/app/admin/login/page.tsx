import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/login-form";
import { adminSecretsReady } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "دخول الإدارة | توازنات",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  const configured = adminSecretsReady();
  const emailRequired = Boolean(process.env.ADMIN_EMAIL);
  return (
    <main className="admin-login">
      <section className="admin-login-card">
        <p className="kicker">توازنات · الإدارة</p>
        <h1>دخول الإدارة</h1>
        <p>هذه الصفحة مخصّصة لإدارة المحتوى. الموقع العام يبقى مفتوحاً دون تسجيل دخول.</p>
        {configured ? null : <p className="admin-login-error">تسجيل الدخول غير متاح حالياً.</p>}
        <AdminLoginForm emailRequired={emailRequired} configured={configured} />
      </section>
    </main>
  );
}
