import { buildLlmsTxt } from "@/lib/llms";

export function GET() {
  return new Response(buildLlmsTxt(true), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
