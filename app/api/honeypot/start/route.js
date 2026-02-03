import { randomUUID } from "crypto";
import { startSession } from "../../../lib/honeypotStore";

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

async function handleStart(request) {
  const authError = authorize(request);
  if (authError) return authError;

  const id = randomUUID();
  const session = startSession(id);

  return Response.json({
    ok: true,
    sessionId: session.id,
    messages: session.messages,
    evidence: session.evidence,
    detected: session.detected,
  });
}

export async function GET(request) {
  return handleStart(request);
}

export async function POST(request) {
  return handleStart(request);
}
