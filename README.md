# Feelora: a gentle, agent-powered wellness space for alexithymia

**Feelora** helps people who struggle to name emotions (alexithymia, which is common with autism, ADHD and anxiety) explore what they feel through **body sensations, journaling, and a real AI agent that never tells you what you feel**.

Built for **DevFest Pakistan 2026 Buildathon** ("Agents of Change") and the university **HCI PBL: Technology for Persons with Special Abilities**.

Live app: **https://alexithymia.vercel.app/**

## Run it locally (1 minute, zero npm installs)

```bash
# 1. put your Gemini key in .env.local (next to server.mjs):
echo "GEMINI_API_KEY=your-key-here" > .env.local

# 2. run (Node 18+, no dependencies):
node server.mjs

# 3. open http://localhost:8787
```

The chat badge turns green: **"Connected to Flora's real agent (Gemini, server-side)"**.

Without the server, `index.html` still opens as a fully working static demo (scripted Flora, all pages, all data in localStorage).

## Project layout

| File | What it is |
|---|---|
| `index.html` | App markup (loads `styles.css`, the `imgs-*.js` art modules, then `app.js`) |
| `styles.css` | All styling |
| `app.js` | All app logic: moods, chat, journal, exercises, voice, history |
| `imgs-a.js ... imgs-d.js` | The artwork (hero, background, mood tiles, Flora) as small data-URI modules |
| `server.mjs` | Local server: serves the app + `/api/chat` + `/api/health` |
| `api/*.mjs` | The same agent core as **Vercel serverless functions** (one implementation, two runtimes) |

## Key & billing (read this if the badge is yellow)

The chat badge diagnoses your setup precisely: green means agent ready, yellow means the server was reached but the key was blocked (with the reason shown), and grey means demo mode (no server).

Note: Google can flag a free-tier Gemini project (for example with a 403 "free tier not available" message). This is **not a code bug**. Completing the verification Google asks for in AI Studio (or enabling billing) restores the key. When the app runs on Vercel's US region, requests also originate from a supported location.

## Deploy: GitHub to Vercel (recommended, free, mic + real agent)

The repo is ready: `index.html` (static app) + `api/chat.mjs` & `api/health.mjs` (Vercel serverless functions sharing one agent core with `server.mjs`).

1. Push this folder to a GitHub repo (`.gitignore` already protects `.env.local`).
2. On [vercel.com](https://vercel.com): **Add New > Project > Import** the repo, Framework Preset: **Other**, Deploy. No build settings needed.
3. Project > **Settings > Environment Variables**: add `GEMINI_API_KEY` = your key, then **Redeploy**.
4. Open your `https://<project>.vercel.app`. The badge goes green (or yellow with the reason), **the microphone works** (https), and Flora is the real Gemini agent.

Why Vercel + GitHub works: Vercel serves the app over **https** (so the browser allows the mic), and the serverless functions run in a US region (`iad1` is pinned in `vercel.json`), which usually also clears the Gemini region error *without* billing. Every `git push` auto-deploys.

GitHub Pages alone is **not** enough for the Buildathon: mic works there (https) but there is no backend, so Flora stays in demo mode.

## Where the agent is (and why it's safe)

- `server.mjs` and the Vercel functions proxy to **Gemini 2.5 Flash** with a strict persona ("Flora"): tentative language only, one gentle question at a time, no idioms, "I don't know" respected, **never** infers emotion from voice/tone, never diagnoses, and a direct safety response when someone is in danger.
- When **you** ask Flora to help understand a journal entry (there is a separate "help me understand" button, it is always your choice), Flora reads the entry and offers **tentative guesses**. It pays special attention to body cues: a line like "my chest hurts" is read as a body signal, and Flora connects it to likely feelings (for example hurt, disappointment, pressure) and gently asks what fits.
- Flora's replies use plain punctuation only (no em dashes or long dashes), so the language stays literal and easy to read for alexithymia users.
- The API key **never reaches the browser** (all Gemini calls happen server-side).
- The chat never stores your reflections; journal/moods live only in your browser's localStorage.

## App tour

| Page | What it does |
|---|---|
| **Home** | Mood check-in (5 kitten moods + "Not sure"), weekly pattern chart, daily gentle quest, streak, quick tools |
| **Discover** | Chat with Flora, the real Gemini agent (or demo mode offline) |
| **Body Explorer** | Labeled body map: Head, Chest, Shoulders, Stomach, Hands, Legs, each with neutral sensation words |
| **Exercises** | 11 guided practices, all research-informed (grounding, box breathing, body scan, name it to tame it, temperature shift, safe place imagery, gratitude, self-compassion and more) with a step-by-step player |
| **Journal** | "Write it out" opens a side journal page. Saving an entry gives it an auto-picked picture. Then **you choose** whether to press "Help me understand" and let Flora offer tentative words for what you feel. Past entries stay openable any time |
| **History** | Mood history + top emotions + full journal archive with dates + exercise log |
| **Learn** | Emotion vocabulary for 8 topics (Anxiety, Stress, Sadness, Anger, Joy, Calm, Self-Care, Healthy Habits). Each topic now also lists **how the emotion typically shows up in the body** (tight chest, heavy shoulders, warm face...) so people with alexithymia can match their sensations to a feeling, with art that changes per emotion |
| **Settings** | Light / Nature / Calm themes, text size, reduce animations, erase-all-data |
| **Account** | Local profile, photo, honest notes about what's local |

"Duolingo, but for emotions": a **daily gentle quest** (rotates automatically), a **forgiving streak** (built from your own check-ins, it counts *noticing*, not perfection), and a **daily journal seed prompt**. No shame mechanics, the streak is called "gentle streak" on purpose.

## For the Buildathon submission

- **Agents at the core:** Flora is a tool-using single agent (structured-output Gemini with persona + safety rules + exercise suggestions) doing the core work: turning vague feelings into tentative words and next steps, including reading body cues from journal entries when the user asks for help.
- **Google Cloud credits:** the Gemini API call is the credit usage. Screenshot the redemption and note "Gemini API powers the Flora agent's chat" in the form.
- **Deploy:** Vercel (this repo, auto-deploys on push), or Render/Railway with `node server.mjs` as the start command. Set `GEMINI_API_KEY` as an env var in the host.
- **Voice (done):** transcript-first voice input. Speech is transcribed on-device, **you review/edit the words**, and only the text reaches the agent. Emotion is never read from tone (deliberate PRD decision, ethically important for alexithymia).

## Ethics notes (HCI PBL)

- Feelora is explicitly **not** a diagnosis or therapy, and says so in the footer.
- Tentative vocabulary + "Not sure?" options everywhere; consent-based journaling (Flora only interprets an entry when the user explicitly asks); delete/erase always available.
- Accessibility: keyboard focus states, aria labels, reduced-motion support, text size control, low-stimulation dark theme, plain literal language throughout (no em dashes, no idioms in app copy).
