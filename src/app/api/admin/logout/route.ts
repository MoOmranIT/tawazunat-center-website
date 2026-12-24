import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminRequestAllowed, requestIsSecure } from "@/lib/admin-session";

export async function POST(request: Request) {
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };
  if (!adminRequestAllowed(request)) {
    return NextResponse.json({ ok: false }, { status: 403, headers });
  }
  const response = NextResponse.json({ ok: true }, { headers });
  response.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: requestIsSecure(request),
    maxAge: 0,
  });
  return response;
}
