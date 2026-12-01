/**
 * Vercel serverless function: GET /api/health
 * Reports whether the deployed agent is ready — the chat badge shows the reason if not.
 */
import { MODEL, loadKey, checkKey } from "./_agent.mjs";

export default async function handler(req, res) {
  const key = loadKey();
  const st = key ? await checkKey(key) : { ok: false, err: "no key" };
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ agent: true, model: MODEL, key: st.ok, keyError: st.err }));
}
