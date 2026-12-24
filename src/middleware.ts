import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { redirects } from "@/content/site";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-session";

function withAdminHeaders(response: NextResponse) {
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login" || pathname === "/api/admin/login" || pathname === "/api/admin/logout") {
    return withAdminHeaders(NextResponse.next());
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/api/admin/")) {
    const authed = await verifyAdminSession(request.cookies.get(ADMIN_COOKIE)?.value);
    if (!authed) {
      if (pathname.startsWith("/api/admin/")) {
        return withAdminHeaders(NextResponse.json({ ok: false }, { status: 401 }));
      }
      const login = request.nextUrl.clone();
      login.pathname = "/admin/login";
      login.search = "";
      return withAdminHeaders(NextResponse.redirect(login));
    }
    return withAdminHeaders(NextResponse.next());
  }

  const rule = redirects.find((item) => item.from === pathname);
  if (!rule) return NextResponse.next();
  const url = request.nextUrl.clone();
  const [path, hash] = rule.to.split("#");
  url.pathname = path || "/";
  url.hash = hash ? `#${hash}` : "";
  return NextResponse.redirect(url, rule.status);
}

export const config = {
  matcher: [
    "/initiatives-old",
    "/index-old",
    "/media",
    "/media/:path*",
    "/board",
    "/journal",
    "/admin",
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};
