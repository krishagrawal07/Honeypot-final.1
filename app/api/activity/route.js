import { getActivities, getStats } from "../../lib/activityStore";

export const runtime = "nodejs";

export async function GET() {
  return Response.json({
    ok: true,
    items: getActivities(12),
    stats: getStats(),
  });
}
