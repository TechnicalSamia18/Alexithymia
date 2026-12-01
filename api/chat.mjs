/**
 * Vercel serverless function: POST /api/chat
 * Same contract as the local server — the client needs zero changes.
 */
import { loadKey, callGemini, readBody } from "./_agent.mjs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "POST only" }));
    return;
  }
  try {
    const { history = [] } = JSON.parse((await readBody(req)) || "{}");
    if (!Array.isArray(history)) throw new Error("bad history");
    const key = loadKey();
    if (!key) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ reply: "My agent brain isn't connected yet — set GEMINI_API_KEY in the Vercel project's Environment Variables, then redeploy. I'm still here listening. 💜" }));
      return;
    }
    const reply = await callGemini(key, history);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ reply: reply || "I'm here with you. 💜" }));
  } catch (err) {
    res.writeHead(502, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: String(err.message || err) }));
  }
}
