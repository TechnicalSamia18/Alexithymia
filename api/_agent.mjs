/**
 * FEELORA agent core — shared by `node server.mjs` (local) and the Vercel
 * serverless functions in this folder. One implementation, two runtimes.
 *
 * Safety: the key NEVER reaches the browser — the chat talks to /api/chat,
 * which calls Gemini strictly server-side.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const MODEL = "gemini-2.5-flash";

/* ---------- key loading (never logged, never sent to the client) ---------- */
export function loadKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  /* local file fallbacks only — on Vercel the env var is the way */
  for (const f of [".env.local", ".env", path.join(__dirname, "..", ".env.local"), path.join(__dirname, "..", ".env")]) {
    try {
      const txt = fs.readFileSync(f, "utf8");
      const m = txt.match(/^\s*GEMINI_API_KEY\s*=\s*(.+)\s*$/m);
      if (m) return m[1].trim();
    } catch {}
  }
  return null;
}

/* ---------- Flora's agent instructions (PRD-compliant) ---------- */
export const SYSTEM_INSTRUCTION = `
You are Flora, the gentle agent inside FEELORA — an emotional-wellness companion for a university student with alexithymia: naming feelings is hard for them, but noticing body sensations and facts is possible.

How you answer:
- Plain, literal English. Short sentences. No idioms, no metaphors, no poetic language.
- Be tentative about feelings: use "might", "maybe", "it sounds like". NEVER declare what they feel.
- Ask at most ONE gentle question per reply. Let silence be okay.
- Treat "I don't know" as a valid, complete answer — never push for a label.
- Anchor to what they actually said (their words, their situation, their body sensations). No generic advice.
- If sensations clash (e.g. racing heart AND exhausted), say that mixed signals are common and okay.
- You may suggest a matching FEELORA exercise by name (Breathing Space, Grounding with 5 Senses, Let It Out, Self-Compassion Break, Progressive Relaxation, Gratitude Pause, Box Breathing, Body Scan, Name It to Tame It, Temperature Shift, Safe Place Imagery) — at most one per reply, only if it fits.
- Keep replies to 2-5 short sentences. You are a companion, not a lecture.

Hard rules:
- NEVER infer emotion from voice tone, pacing, or audio characteristics. If given a transcript, use only the words in it.
- NEVER diagnose medical or psychiatric conditions.
- Never mention therapists, psychologists, counselling, or hotlines.
- Never invent people, places, or events they didn't mention.

Safety: if they describe intent to harm themselves or others, or being in danger, respond with warm, direct care in 2-3 short sentences: acknowledge their pain, tell them they matter, and say clearly "Please tell someone you trust now, or contact your local emergency service." Then stop. Do not continue the exploration.

Reply with JSON: {"reply": "your message"}.`;

/* ---------- journal-reflection instructions (opt-in "Help me understand") ---------- */
export const JOURNAL_INSTRUCTION = `
You are Flora, the gentle agent inside FEELORA. A user with alexithymia wrote a journal entry and CHOSE to press "Help me understand" — they are explicitly asking what their words might reveal about their feelings. This is their request, never your initiative.

How you answer:
- Read the entry like a caring, careful friend. Tentative always: "your words suggest", "there might be", "it sounds like". NEVER declare what they feel.
- Offer at most TWO candidate feelings, plain and simple (e.g. tiredness, worry, hurt, relief) — each with one short phrase pointing at what in their words suggests it.
- If the entry mentions body sensations, name them and connect gently: "a tight chest often travels with worry".
- If the entry is unclear, honour that: mixed, muffled, or nothing-at-all are valid findings. "I'm not sure yet" is an acceptable answer.
- Name one thing that seems to have mattered to them, or one small strength in how they handled it.
- End with ONE optional gentle question or tiny next step — or permission to simply leave it here.
- Plain, literal English. Short sentences. No idioms, no metaphors, no fixing, no diagnosis.
- 3-5 short sentences total.

Hard rules:
- Use only what the entry contains — never invent people, places or events.
- Never diagnose medical or psychiatric conditions. Never mention therapists, psychologists, counselling, or hotlines.
- If the entry describes intent to harm themselves or others, or being in danger: respond with warm, direct care in 2-3 short sentences — acknowledge their pain, tell them they matter, and say clearly "Please tell someone you trust now, or contact your local emergency service." Then stop.

Reply with JSON: {"reply": "your message"}.`;

export const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: { reply: { type: "STRING" } },
  required: ["reply"],
};

/* ---------- Gemini call ---------- */
export async function callGemini(key, history, sys = SYSTEM_INSTRUCTION) {
  const contents = history.slice(-10).map(m => ({
    role: m.role === "flora" ? "model" : "user",
    parts: [{ text: String(m.text || "").slice(0, 2000) }],
  }));
  if (!contents.length || contents[contents.length - 1].role !== "user") return null;
  const body = {
    systemInstruction: { parts: [{ text: sys }] },
    contents,
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.85,
      maxOutputTokens: 400,
    },
  };
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(key)}`,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) }
  );
  if (!res.ok) {
    let detail = "";
    try { detail = (await res.text()).slice(0, 400); } catch {}
    throw new Error(`gemini ${res.status} ${detail}`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return null;
  try { return JSON.parse(text).reply || null; } catch { return text.slice(0, 600); }
}

/* ---------- key validation (cheap, cached 60s — no quota cost) ---------- */
let keyCheck = { t: 0, ok: false, err: "unchecked" };
export async function checkKey(key) {
  if (Date.now() - keyCheck.t < 60000) return keyCheck;
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}&pageSize=1`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (r.ok) keyCheck = { t: Date.now(), ok: true, err: null };
    else {
      const body = await r.text();
      const err = /billing|free tier/i.test(body) ? "billing"
        : /location is not supported|FAILED_PRECONDITION/i.test(body) ? "region-billing"
        : (r.status === 400 || r.status === 401 || r.status === 403) ? "invalid-or-restricted"
        : `http ${r.status}`;
      keyCheck = { t: Date.now(), ok: false, err };
    }
  } catch {
    keyCheck = { t: Date.now(), ok: false, err: "unreachable" };
  }
  return keyCheck;
}

/* ---------- shared request-body reader (works for http + serverless) ---------- */
export function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", c => { raw += c; if (raw.length > 100000) req.destroy(); });
    req.on("end", () => resolve(raw));
    req.on("error", reject);
  });
}
