import { aiStatus } from "@/lib/ai-config";

export const dynamic = "force-dynamic";

/** GET /api/ai/status → { configured, model, unlimitedCredits }（不含 key） */
export async function GET() {
  return Response.json(aiStatus(), { headers: { "Cache-Control": "no-store" } });
}
