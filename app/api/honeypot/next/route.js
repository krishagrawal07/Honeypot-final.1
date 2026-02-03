import { getSession, progressSession } from "../../../lib/honeypotStore";

export const runtime = "nodejs";

const API_KEY = process.env.API_KEY || process.env.HONEYPOT_API_KEY || "";

function getAuthToken(request) {
  const auth = request.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return (
    request.headers.get("x-api-key") ||
    request.headers.get("api-key") ||
    ""
  );
}

function authorize(request) {
  if (!API_KEY) return null;
  const token = getAuthToken(request);
  if (token !== API_KEY) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function POST(request) {
  const authError = authorize(request);
  if (authError) return authError;

  let payload = {};
  try {
    payload = await request.json();
  } catch (error) {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const { sessionId, mode, message } = payload;
  if (!sessionId) {
    return Response.json(
      { ok: false, error: "Missing sessionId." },
      { status: 400 }
    );
  }

  const session = getSession(sessionId);
  if (!session) {
    return Response.json(
      { ok: false, error: "Session not found." },
      { status: 404 }
    );
  }

  const nextMode = mode === "manual" ? "manual" : "auto";

  if (nextMode === "manual" && (!message || !message.trim())) {
    return Response.json(
      { ok: false, error: "Message is required for manual mode." },
      { status: 400 }
    );
  }

  const updated = progressSession(session, { mode: nextMode, message });

  return Response.json({
    ok: true,
    sessionId: updated.id,
    messages: updated.messages,
    evidence: updated.evidence,
    detected: updated.detected,
  });
}
