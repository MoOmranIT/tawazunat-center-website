import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { redirects } from "@/content/site";

export function middleware(request: NextRequest) {
  const rule = redirects.find((item) => item.from === request.nextUrl.pathname);
  if (!rule) return NextResponse.next();
  const url = request.nextUrl.clone();
  const [path, hash] = rule.to.split("#");
  url.pathname = path || "/";
  url.hash = hash ? `#${hash}` : "";
  return NextResponse.redirect(url, rule.status);
}

export const config = {
  matcher: ["/initiatives-old", "/index-old", "/media", "/media/:path*", "/board", "/journal"],
};
