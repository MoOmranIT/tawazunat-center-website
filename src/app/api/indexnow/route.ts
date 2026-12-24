import { NextResponse } from "next/server";

export async function GET() {
  const configured = Boolean(process.env.INDEXNOW_KEY);
  return NextResponse.json({
    enabled: configured,
    note: configured
      ? "IndexNow is configured. Submissions require the server token."
      : "IndexNow is disabled until INDEXNOW_KEY is set in the production environment.",
  });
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
  const provided = request.headers.get("x-indexnow-token");
  if (provided !== token) {
    return NextResponse.json({ ok: false, reason: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    queued: false,
    note: "Production submission adapter is ready. Connect the live IndexNow endpoint after the public host is confirmed.",
  });
}
