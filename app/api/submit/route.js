import { randomUUID } from "crypto";
import { addActivity } from "../../lib/activityStore";

export const runtime = "nodejs";

export async function POST(request) {
  let payload = {};
  try {
    payload = await request.json();
  } catch (error) {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const requiredFields = ["name", "email"];
  const missing = requiredFields.filter((field) => !payload[field]);
  if (missing.length > 0) {
    return Response.json(
      { ok: false, error: "Missing required fields.", missing },
      { status: 400 }
    );
  }

  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const entry = {
    id,
    createdAt,
    name: payload.name,
    email: payload.email,
    organization: payload.organization || "-",
    volume: payload.volume || "-",
    message: payload.message || "",
    source: "web",
  };

  addActivity(entry);
  console.log("[Lead]", entry);

  return Response.json({ ok: true, id });
}
