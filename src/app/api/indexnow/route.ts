import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { adminSessionFromCookieHeader } from "@/lib/admin-auth";

function safeEqual(left: string, right: string) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

async function indexNowAllowed(request: Request) {
  const token = process.env.INDEXNOW_SUBMIT_TOKEN;
  const provided = request.headers.get("x-indexnow-token") ?? "";
  if (token && safeEqual(provided, token)) return true;
  return adminSessionFromCookieHeader(request.headers.get("cookie"));
}

export async function GET(request: Request) {
  if (!(await indexNowAllowed(request))) {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "private, no-store" } });
  }
  const configured = Boolean(process.env.INDEXNOW_KEY);
  return NextResponse.json(
    {
      enabled: configured,
      note: configured
        ? "IndexNow is configured. Submissions require the server token."
        : "IndexNow is disabled until INDEXNOW_KEY is set in the production environment.",
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function POST(request: Request) {
  const key = process.env.INDEXNOW_KEY;
  const token = process.env.INDEXNOW_SUBMIT_TOKEN;
  if (!key || !token) {
    return NextResponse.json(
      { ok: false, disabled: true, reason: "IndexNow stays disabled until INDEXNOW_KEY and INDEXNOW_SUBMIT_TOKEN are configured." },
      { status: 503 },
    );
  }
  const provided = request.headers.get("x-indexnow-token") ?? "";
  if (!safeEqual(provided, token)) {
    return NextResponse.json({ ok: false, reason: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    queued: false,
    note: "Production submission adapter is ready. Connect the live IndexNow endpoint after the public host is confirmed.",
  });
}
