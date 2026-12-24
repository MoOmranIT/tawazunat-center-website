"use client";

import { useRouter } from "next/navigation";

export function AdminLogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", {
      method: "POST",
      headers: { "x-tawazunat-admin": "1" },
    });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button className="admin-logout" type="button" onClick={logout}>
      تسجيل الخروج
    </button>
  );
}
