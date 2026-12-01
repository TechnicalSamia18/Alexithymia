# 🌸 FEELORA: a gentle, agent-powered wellness space for alexithymia

**FEELORA** helps people who struggle to name emotions (alexithymia — common with autism, ADHD and anxiety) explore what they feel through **body sensations, journaling, and a real AI agent that never tells you what you feel**.

Built for **DevFest Pakistan 2026 Buildathon** ("Agents of Change") and the university **HCI PBL: Technology for Persons with Special Abilities**.

---

## Run it (1 minute, zero npm installs)

```bash
# 1. put your Gemini key in .env.local (next to server.mjs):
echo "GEMINI_API_KEY=your-key-here" > .env.local

# 2. run (Node 18+, no dependencies):
node server.mjs

# 3. open http://localhost:8787
```

The chat badge turns green: **"Connected to Flora's real agent (Gemini, server-side)"**.

Without the server, `feelora.html` still opens as a fully working static demo (scripted Flora, all pages, all data in localStorage).

## Project layout

| File | What it is |
|---|---|
| `index.html` | App markup (loads `styles.css`, the `imgs-*.js` art modules, then `app.js`) |
| `styles.css` | All styling |
| `app.js` | All app logic — moods, chat, journal, exercises, voice, history |
| `imgs-a.js … imgs-d.js` | The artwork (hero, background, mood tiles, Flora) as small data-URI modules |
| `server.mjs` | Local server: serves the app + `/api/chat` + `/api/health` |
| `api/*.mjs` | The same agent core as **Vercel serverless functions** — one implementation, two runtimes |

## Where the agent is (and why it's safe)

- `server.mjs` → `/api/chat` proxies to **Gemini 2.5 Flash** with a strict persona ("Flora"):
  tentative language only, one gentle question at a time, no idioms, "I don't know" respected,
  **never** infers emotion from voice/tone, never diagnoses, and a direct safety response when someone is in danger.
- The API key **never reaches the browser** — all Gemini calls happen server-side.
- The chat never stores your reflections; journal/moods live only in your browser's localStorage.

## App tour

| Page | What it does |
|---|---|
| **Home** | Mood check-in (5 kitten moods + "Not sure"), weekly pattern chart, daily gentle quest, streak, quick tools |
| **Discover** | Chat with Flora — real Gemini agent (or demo mode offline) |
| **Body Explorer** | Labeled body map: Head · Chest · Shoulders · Stomach · Hands · Legs, each with neutral sensation words |
| **Exercises** | 6 guided practices (grounding, breathing, release, self-compassion) with a step-by-step player |
| **Journal** | Daily reflection prompt, saves only when *you* press Save, delete anytime |
| **History** | Mood history + top emotions + full journal archive with dates + exercise log |
| **Learn** | Emotion vocabulary — 8 topics: Anxiety, Stress, Sadness, Anger, Joy, Calm, Self-Care, Healthy Habits (mood cards deep-link to the matching topic) |
| **Settings** | Light / Nature / Calm themes, text size, reduce animations, erase-all-data |
| **Account** | Local profile, photo, honest notes about what's local |

"Duolingo, but for emotions": a **daily gentle quest** (rotates automatically), a **forgiving streak** (built from your own check-ins — it counts *noticing*, not perfection), and a **daily journal seed prompt**. No shame mechanics — the streak is called "gentle streak" on purpose.

## For submission

- **Agents at the core:** Flora is a tool-using single agent (structured-output Gemini with persona + safety rules + exercise suggestions) doing the core work: turning vague feelings into tentative words and next steps.
- **Google Cloud credits:** the Gemini API call is the credit usage — screenshot the redemption and note "Gemini API powers the Flora agent's chat" in the form.
- **Deploy ideas:** Cloud Run / Render / Railway — it's one Node file, `node server.mjs` is the start command. Set `GEMINI_API_KEY` as an env var in the host.
- **Repo tips:** put `feelora.html`, `server.mjs`, `package.json`, this README and a `.gitignore` (add `.env.local`!) on GitHub. Record the demo video with the agent connected so the green badge shows.
- **Voice (Phase 4, done):** transcript-first voice input — speech is transcribed on-device, **you review/edit the words**, and only the text reaches the agent. Emotion is never read from tone (deliberate PRD decision, ethically important for alexithymia). Chrome/Edge/Safari transcribe; other browsers get an editable text fallback.

## Ethics notes 

- FEELORA is explicitly **not** a diagnosis or therapy, and says so in the footer.
- Tentative vocabulary + "Not sure?" options everywhere; consent-based journaling; delete/erase always available.
- Accessibility: keyboard focus states, aria labels, reduced-motion support, text size control, low-stimulation dark theme, plain literal language throughout.
