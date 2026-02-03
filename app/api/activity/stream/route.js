import { getActivities, getStats, subscribe } from "../../../lib/activityStore";

export const runtime = "nodejs";

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const send = (event, data) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
        );
      };

      send("snapshot", { items: getActivities(12), stats: getStats() });

      const unsubscribe = subscribe((activity, stats) => {
        send("activity", activity);
        send("stats", stats);
      });

      this.unsubscribe = unsubscribe;
    },
    cancel() {
      if (this.unsubscribe) {
        this.unsubscribe();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
