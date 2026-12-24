import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminCookieOptions,
  adminRequestAllowed,
  adminSecretsReady,
  createAdminSession,
  requestIsSecure,
} from "@/lib/admin-session";

const failures = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function safeEqual(left: string, right: string) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

function tooMany(key: string) {
  const now = Date.now();
  const current = failures.get(key);
  if (!current || current.resetAt <= now) return false;
  return current.count >= MAX_FAILURES;
}

function recordFailure(key: string) {
  const now = Date.now();
  const current = failures.get(key);
  if (!current || current.resetAt <= now) {
    failures.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  current.count += 1;
}

function clearFailures(key: string) {
  failures.delete(key);
}

function privateHeaders() {
  return {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };
}

export async function POST(request: Request) {
  if (!adminRequestAllowed(request)) {
    return NextResponse.json({ ok: false }, { status: 403, headers: privateHeaders() });
  }
  if (!adminSecretsReady()) {
    return NextResponse.json({ ok: false }, { status: 503, headers: privateHeaders() });
  }

  const key = clientKey(request);
  if (tooMany(key)) {
    return NextResponse.json({ ok: false }, { status: 429, headers: privateHeaders() });
  }

  let password = "";
  let email = "";
  try {
    const body = (await request.json()) as { password?: unknown; email?: unknown };
    password = typeof body.password === "string" ? body.password : "";
    email = typeof body.email === "string" ? body.email : "";
  } catch {
    password = "";
  }

  const expectedPassword = process.env.ADMIN_PASSWORD ?? "";
  const expectedEmail = process.env.ADMIN_EMAIL ?? "";
  const passwordOk = safeEqual(password, expectedPassword);
  const emailOk = expectedEmail ? safeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase()) : true;

  if (!passwordOk || !emailOk) {
    recordFailure(key);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return NextResponse.json({ ok: false }, { status: 401, headers: privateHeaders() });
  }

  const session = await createAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false }, { status: 503, headers: privateHeaders() });
  }

  clearFailures(key);
  const response = NextResponse.json({ ok: true }, { headers: privateHeaders() });
  response.cookies.set(ADMIN_COOKIE, session, adminCookieOptions(requestIsSecure(request)));
  return response;
}
