export async function GET() {
  return Response.json({
    ok: true,
    service: "agentic-honeypot-challenge",
    timestamp: new Date().toISOString(),
  });
}
