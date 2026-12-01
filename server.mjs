#!/usr/bin/env node
/**
 * FEELORA agent server — the real Flora (Gemini) behind the chat.
 *
 * Zero npm dependencies: plain Node 18+ with built-in fetch.
 * The agent logic lives in api/_agent.mjs — shared with the Vercel
 * serverless functions (api/chat.mjs, api/health.mjs), so the exact
 * same code runs locally AND on Vercel.
 *
 *   1. Put index.html (or feelora.html) next to this file.
 *   2. Provide the key either via  GEMINI_API_KEY=...  or a .env.local file:
 *        GEMINI_API_KEY=your-key-here
 *   3. Run:  node server.mjs   →  open http://localhost:8787
 *
 * Safety: the key NEVER reaches the browser — the chat talks to /api/chat,
 * which calls Gemini strictly server-side.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MODEL, loadKey, checkKey, callGemini, readBody } from "./api/_agent.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 8787;

/* ---------- tiny static + API server ---------- */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/health") {
    const key = loadKey();
    const st = key ? await checkKey(key) : { ok: false, err: "no key" };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ agent: true, model: MODEL, key: st.ok, keyError: st.err }));
    return;
  }

  if (url.pathname === "/api/chat" && req.method === "POST") {
    try {
      const { history = [] } = JSON.parse((await readBody(req)) || "{}");
      if (!Array.isArray(history)) throw new Error("bad history");
      const key = loadKey();
      if (!key) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ reply: "My agent brain isn't connected yet — add GEMINI_API_KEY to .env.local and restart the server. I'm still listening locally. 💜" }));
        return;
      }
      const reply = await callGemini(key, history);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ reply: reply || "I'm here with you. 💜" }));
    } catch (err) {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: String(err.message || err) }));
    }
    return;
  }

  /* static: index.html at "/" (feelora.html also works if index.html is absent) */
  let file = url.pathname === "/" ? (fs.existsSync(path.join(__dirname, "index.html")) ? "index.html" : "feelora.html")
    : url.pathname.replace(/^\/+/, "");
  const full = path.join(__dirname, file);
  if (!full.startsWith(__dirname) || !fs.existsSync(full) || !fs.statSync(full).isFile()) {
    res.writeHead(404); res.end("Not found"); return;
  }
  const mime = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".md": "text/markdown" }[path.extname(full)] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": mime });
  fs.createReadStream(full).pipe(res);
});

server.listen(PORT, () => {
  const hasKey = Boolean(loadKey());
  console.log(`\n  🌸 FEELORA running at  http://localhost:${PORT}`);
  console.log(`  Agent: ${hasKey ? `Gemini (${MODEL}) connected — Flora is real` : "no GEMINI_API_KEY found — add one to .env.local"}\n`);
});
