import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, adminSecretsReady, verifyAdminSession } from "@/lib/admin-session";

export async function requireAdmin() {
  if (!adminSecretsReady()) redirect("/admin/login");
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!(await verifyAdminSession(token))) redirect("/admin/login");
}

export async function adminSessionFromCookieHeader(header: string | null) {
  const { readCookie } = await import("@/lib/admin-session");
  return verifyAdminSession(readCookie(header, ADMIN_COOKIE));
}
