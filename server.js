import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "honeypot-challenge", timestamp: new Date().toISOString() });
});

app.post("/api/submit", (req, res) => {
  const payload = req.body || {};
  res.json({ received: true, payload });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
