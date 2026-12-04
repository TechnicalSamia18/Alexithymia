/* ---------- image map & static art wiring (art lives in tiny imgs-*.js modules) ---------- */
const IMG = window.FEELORA_IMGS || {};
(function(){
  if (IMG.tree) document.body.style.setProperty("--app-bg", 'url("' + IMG.tree + '")');
  document.querySelectorAll("[data-img]").forEach(el => { if (IMG[el.dataset.img]) el.src = IMG[el.dataset.img]; });
})();

"use strict";
/* ================= FEELORA · all pages, all themes ================= */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));

/* ---------- config ---------- */
const MOODS = {
  calm: { label:"Calm", color:"#87a06f", y:92, face:"smile" },
  joyful: { label:"Joyful", color:"#d3a04d", y:56, face:"grin" },
  sad: { label:"Sad", color:"#8b7ab8", y:128, face:"frown" },
  anxious: { label:"Anxious", color:"#a08cc9", y:148, face:"wobble" },
  angry: { label:"Angry", color:"#c98f8f", y:166, face:"frown" }
};
const EXERCISES = [
  { id:"ground", icon:IMG.k5, cat:"calm", title:"Grounding with 5 Senses", desc:"Anchor in the present through your senses.", dur:"2 min",
    steps:["Name 5 things you can see around you.","Then 4 things you can physically feel.","Then 3 you can hear, 2 you can smell, 1 you can taste."] },
  { id:"breathing", icon:IMG.k7, cat:"focus", title:"Breathing Space", desc:"Slow, guided breaths to settle your body.", dur:"3 min", breathe:true,
    steps:["Breathe in for 4, hold for 2.","Breathe out for 6, slowly.","Let each breath be a little softer than the last."] },
  { id:"letout", icon:IMG.k3, cat:"release", title:"Let It Out", desc:"A safe space to express what you feel.", dur:"4 min",
    steps:["Write or say what's sitting inside right now.","No need to fix it or name it perfectly.","When you're done, take one slow breath and close your eyes."] },
  { id:"compassion", icon:IMG.k2, cat:"self-compassion", title:"Self-Compassion Break", desc:"Speak to yourself like you'd speak to a friend.", dur:"5 min",
    steps:["Notice: 'this is a moment of difficulty'.","Remind yourself: 'difficulty is part of being human'.","Offer yourself one kind sentence, as to a friend."] },
  { id:"relax", icon:IMG.k5, cat:"release", title:"Progressive Relaxation", desc:"Release tension, one muscle group at a time.", dur:"5 min",
    steps:["Squeeze your fists tightly, then release.","Lift your shoulders to your ears, then let them drop.","Scrunch your face, release. Feel the softness spread."] },
  { id:"gratitude", icon:IMG.k2, cat:"self-compassion", title:"Gratitude Pause", desc:"Notice one small good thing, on purpose.", dur:"2 min",
    steps:["Think of one small thing that was okay today.","Picture it clearly for a few breaths.","Let yourself smile, even a tiny one."] },
  { id:"box", icon:IMG.k5, cat:"focus", title:"Box Breathing", desc:"Four even sides: in, hold, out, hold. Used by first responders.", dur:"3 min", breathe:true,
    steps:["Breathe in through your nose for a slow count of 4.","Hold, gently, for 4. No strain.","Breathe out for 4, same even pace.","Hold empty for 4, then repeat. Four rounds is plenty."] },
  { id:"scan", icon:IMG.k8, cat:"calm", title:"Body Scan", desc:"A slow tour of your body. The core MBSR practice.", dur:"6 min",
    steps:["Start at your feet: notice contact, warmth, pressure. Change nothing.","Move up to legs and stomach. Just observe what is already there.","Chest and shoulders next: is there tightness? Seeing it counts.","Finish at the jaw and face. Let everything be exactly as it is."] },
  { id:"label", icon:IMG.k1, cat:"focus", title:"Name It to Tame It", desc:"Affect labeling. Words soften what the body holds.", dur:"3 min",
    steps:["Notice one body sensation: tight, buzzy, heavy, warm…","Try words: “I notice a feeling that might be ______.” Tentative counts.","Say it slowly, once. Did the sensation shift, even a little?","No word fits? “Not sure” is still honest labeling of your state."] },
  { id:"temp", icon:IMG.k4, cat:"release", title:"Temperature Shift", desc:"Cold water triggers the dive reflex. A fast reset (DBT skill).", dur:"2 min",
    steps:["Hold something cold against your face or wrists for 15-30 seconds.","Breathe out slowly while the cold does its work.","Notice the rush easing. Big emotions often quiet down fast.","Use it whenever feelings spike and you need a quick anchor."] },
  { id:"safeplace", icon:IMG.k12, cat:"calm", title:"Safe Place Imagery", desc:"Guided imagery your body reads as real rest.", dur:"5 min",
    steps:["Close your eyes. Picture one place where you felt completely safe.","Add the details: sounds, smells, temperature, light.","Stay there for a few slow breaths. Let your body visit.","When you return, name one word the place left with you."] }
];
const PARTS = [
  { id:"head", name:"Head", sens:"Tight jaw · pressure · foggy thoughts",
    desc:"<b>Head</b>: a tight jaw, pressure around the temples, or thoughts that feel foggy and slow. Held tension often lives here. Unclenching the tongue from the roof of the mouth helps." },
  { id:"chest", name:"Chest", sens:"Fast heartbeat · heavy chest · shallow breath",
    desc:"<b>Chest</b>: a quicker or stronger heartbeat, a weight across the chest, or breathing that stays high. Your body preparing, not failing. Slow out-breaths usually help it settle." },
  { id:"shoulders",name:"Shoulders",sens:"Tension · heaviness · hunched",
    desc:"<b>Shoulders</b>: tightness, heaviness, or shoulders creeping up toward the ears. Muscles working even when you're resting. Letting them drop is a quiet signal of safety." },
  { id:"stomach", name:"Stomach", sens:"Knots · butterflies · unease",
    desc:"<b>Stomach</b>: knots, butterflies or a general unease in the belly. The gut is very sensitive to what the mind carries. A sensation, not a verdict." },
  { id:"hands", name:"Hands", sens:"Clammy · fidgety · restless",
    desc:"<b>Hands</b>: clamminess, tingling, or restlessness that wants to fidget. Energy looking for somewhere to go. Squeezing and releasing slowly gives it one." },
  { id:"legs", name:"Legs", sens:"Heavy · jittery · weak",
    desc:"<b>Legs</b>: heaviness, jitteriness, or a wobbly feeling. Sometimes the body wants to move, sometimes it wants to rest. Both are okay." }
];
const LEARN = {
  anxiety:{ t:"Anxiety", img:"k7", d:"<b>A feeling of worry, unease, or fear about what might happen.</b> Anxiety is your mind and body preparing for a possible threat, even when no real danger is present. It is an experience, never a character flaw.",
    ex:["Feeling nervous before a test","Worrying about the future","A racing heart before speaking up"], rel:["Fear","Overwhelm","Stress","Unease"],
    body:["<b>A racing or pounding heart</b>: your body adding fuel for a threat that isn't actually there.","<b>Tight chest, shallow breathing</b>: air stays high and quick; long slow out-breaths unlock it.","<b>Knots or butterflies in the stomach</b>: the gut is the body's second alarm bell.","<b>Restless legs, fidgety hands</b>: energy with nowhere to go.","<b>Tense jaw and shoulders</b>: the body quietly bracing for impact.","<b>Hot face or sweaty palms</b>: the cooling system switching on with the alarm."] },
  stress:{ t:"Stress", img:"k13", d:"<b>The pressure you feel when demands seem bigger than your resources.</b> Stress often builds quietly, through noise, deadlines, or too many people needing things at once. Naming it early makes it lighter.",
    ex:["Many deadlines at once","Noise and no quiet space","Too many people talking"], rel:["Overwhelm","Tension","Exhaustion","Anxiety"],
    body:["<b>A band of pressure around the forehead</b>: the classic stress headache.","<b>Jaw clenching, teeth grinding</b>: often at night, often unnoticed.","<b>Shoulders creeping toward the ears</b>: carrying the load, literally.","<b>Stomach knots or appetite swings</b>: eating much more or much less than usual.","<b>“Wired but tired”</b>: exhausted all day, wide awake at 2am."] },
  selfcare:{ t:"Self-Care", img:"k14", d:"<b>Small, deliberate acts that help your body and mind recover.</b> Self-care is not indulgence. It is maintenance. Tiny and repeated beats big and rare.",
    ex:["Drinking a glass of water","Stepping away from noise for a while","Going to bed a bit earlier"], rel:["Rest","Comfort","Balance"],
    bodyTitle:"Signs self-care is working in your body",
    body:["<b>Deeper breath without trying</b>: usually the first thing to come back.","<b>Shoulders dropping on their own</b>: tension leaving without being asked.","<b>Easier mornings</b>: less heaviness when you wake.","<b>Appetite returning</b>: food sounding appealing again."] },
  habits:{ t:"Healthy Habits", img:"k15", d:"<b>Routines that quietly support steadier moods.</b> Habits work in the background of your life. You rarely notice them working, only when they're missing.",
    ex:["Regular sleep and wake times","Short movement breaks","Time outdoors each day"], rel:["Energy","Focus","Calm"],
    bodyTitle:"Signs habits are working in your body",
    body:["<b>Steadier energy across the day</b>: fewer crashes and slumps.","<b>Falling asleep faster</b>: the body trusting the rhythm.","<b>Fewer unexplained aches</b>: a quieter baseline.","<b>Faster recovery after hard days</b>: the bounce-back shortening."] },
  sadness:{ t:"Sadness", img:"k3", d:"<b>A heavy, low-energy feeling that usually shows up when something mattered and is gone, or went differently than you hoped.</b> Sadness is not weakness. It's the mind marking something as important. It tends to come in waves, not all at once, and it passes more easily when it's allowed to exist.",
    ex:["Missing someone or something","A plan falling through","Feeling quiet and tired without a clear reason"], rel:["Low energy","Loneliness","Disappointment","Tiredness"],
    body:["<b>A weight on the chest or a lump in the throat</b>: sadness sits on the front of the body.","<b>Heavy limbs, slow steps</b>: everything costs more energy than usual.","<b>Stinging eyes, sudden tears</b>: even when you “didn't feel sad”.","<b>A hollow or empty stomach</b>: appetite often fades quietly.","<b>Wanting to curl up or hide</b>: the body asking for a smaller, safer space."] },
  anger:{ t:"Anger", img:"k4", d:"<b>Heat and pressure in the body, often a sign that a boundary, a fairness, or a hurt needs attention.</b> Anger usually stands guard over something that mattered. The feeling is allowed to be here; what you do next is the choice. Naming what it's guarding often takes the heat down a notch.",
    ex:["Being interrupted or dismissed","Something feeling unfair","A hurt that was never acknowledged"], rel:["Frustration","Irritation","Stress","Hurt"],
    body:["<b>Hot face and ears</b>: heat rising before any word does.","<b>Clenched fists and jaw</b>: the body gripping what words can't.","<b>Pressure in the chest</b>: like something inside needs to get out.","<b>Restless, ready-to-move energy</b>: fight-mode fuel in the arms and legs.","<b>A voice that gets louder before you notice</b>: the body speaking first."] },
  joy:{ t:"Joy", img:"k2", d:"<b>Lightness and energy. Smiling without deciding to, wanting to move, share, or create.</b> Joy is easy to skip past, especially when life is busy or heavy. Noticing it on purpose, even tiny joy, makes it last longer and gives it weight for harder days.",
    ex:["A small thing going right","Laughing with someone","Finishing something that took effort"], rel:["Excitement","Gratitude","Calm","Energy"],
    body:["<b>Light, open chest</b>: the opposite of heavy: breathing feels easy.","<b>A smile that arrives on its own</b>: the face finding it before you do.","<b>Bouncy energy in the legs</b>: wanting to move, dance, walk fast.","<b>Warm face and hands</b>: the body's “this is good” signal.","<b>Faster, brighter thoughts</b>: ideas connecting easily."] },
  calm:{ t:"Calm", img:"k5", d:"<b>A settled state: no alarms in the body, no racing thoughts.</b> Calm can feel quiet, slow, even a little boring. That's normal, not a problem. It's the easiest feeling to miss precisely because nothing is shouting. Noticing calm on purpose trains the body to find it again on harder days.",
    ex:["A quiet moment with nothing urgent","Breathing slowly without trying","Feeling “fine” in the good way"], rel:["Rest","Ease","Contentment","Balance"],
    bodyTitle:"How calm feels in the body",
    body:["<b>Slow, steady breath</b>: the exhale naturally longer than the inhale.","<b>A soft jaw, tongue resting</b>: no bracing anywhere in the face.","<b>Warm, heavy hands</b>: blood flowing back once the alarms switch off.","<b>Shoulders hanging low</b>: gravity doing the work, no effort.","<b>Heavier eyelids, slower thoughts</b>: the body's “safe” mode fully on."] }
};
const TITLES = { home:"Home · Your gentle space", discover:"Discover · Chat with Flora", body:"Body Explorer · What your body might be saying",
  exercises:"Exercises · Small steps, big difference", journal:"Journal · Write, reflect, grow", history:"History · Patterns, not scores",
  learn:"Learn · Understand your emotions", settings:"Settings · Make it yours", account:"Account · Your space, your journey" };
const FLORA = {
  light:["A body that feels light is often joy or excitement traveling in the chest, and a wedding is full of that: happiness, love, maybe some nervous flutter too. That counts as real data here, good feelings too. Would you call it joy, excitement, or something softer? 🌸",
         "Light usually means something good is moving through you: joy, relief, excitement. Noticing and naming the good ones is exactly what this space is for, not only the hard ones. Want to log it in your journal as joy, or keep telling me about the day? 💜"],
  heavy:["Heavy is usually what sadness, pressure, or tiredness feels like in the body. And its opposite, light, is often joy or relief: sounds like you were pointing at the light side. Does joy, excitement, or relief fit, even loosely? Even 'not sure' is fine. 💜",
         "A heavy body on a day like that can mean a mix: happiness for someone else, tiredness under it, maybe nerves too. Mixed signals are common and allowed here. If you had to pick one word for the weight right now, heavy or light, which is closer? 🌸"],
  failure:["Losing something you put effort into stings: disappointment is the usual weight, often with frustration right beside it. It says nothing about your worth. Rest counts as a response today. Want to tell me how it went, or let it sit for now? 💜",
           "Coming up short after trying hard hurts, and the disappointment is real even when everyone says it's fine. Bodies often carry it as heaviness or tiredness. Nothing to fix this second. Would writing it out here help get it out of your head?"],
  body:["A hurting head often travels with pressure, worry, or overload: the body reports what the words haven't named yet. You don't have to find the feeling; noticing the sensation already counts. A slow breath or some water might take the edge down. Does pressure or worry feel closer, even a little? 💜",
        "That sensation is real data, even without a feeling name. Heads, chests and stomachs most often carry stress, worry, or something that felt unfair. Nothing to fix this second. If one word fits it, heavy, tight, buzzy, say that and we'll go from there. 🌸",
        "Pain like that is the body speaking first. Sometimes it rides along with a feeling that hasn't found words yet; sometimes it's just a long day. Both are okay. Would a short Breathing Space help, or do you want to keep talking?"],
  grief:["I'm sorry. Losing someone is one of the heaviest things a person can carry. Feeling almost nothing while it happens is common: shock puts feelings on pause, and that does not mean you didn't love them. The hurting chest is often sadness and guilt traveling together. You don't have to name any of it right now. Would you like to tell me about them, or just breathe for a moment? 💜",
        "'Maybe it's my fault' is a very common thought after a loss, and it usually means you cared and wish you could have done more. It is not proof that you did something wrong. Shock and numbness after a death are the body protecting itself; the feelings usually arrive later, in pieces. Would you like to tell me a little about them, or would a slow breathing moment help more right now?",
        "Grief can look like flatness on the outside while the body holds the pain inside: a heavy, hurting chest is often exactly that. Nothing about your reaction is wrong or missing. When it feels ready, telling one small memory can let a little of it through. Want to write that here, or sit with it for now? 💜"],
  hurt:["That would sting anyone. Being called an 'ice block' hurts twice as much when you're still learning to name what's inside. Her words describe her frustration, not your worth: feelings are real even before they have names. When you're calm, you could tell her 'I do feel things, I just show them differently.' Want to write down what you'd say, or take a breath first? 💜",
        "Being told you 'don't even feel anything' is one of the most unfair things to hear. Especially when feeling is exactly what you're working on. It says more about her day than about you. Nothing to fix this second. Would it help to write your side of it here, so it's out of your head?"],
  hopeless:["Sometimes the mind whispers 'what's the point'. That's exhaustion talking, not truth. 💜 You don't have to carry this alone: is there one person you could tell today how heavy this is? I'm here too. And if it ever feels too heavy to hold, please tell someone you trust. You deserve real support, not just coping."],
  conflict:["Fights with someone close can leave your chest buzzing for hours. That's a normal body response, not you being 'too sensitive'. Nothing to fix this second: some water, a slower breath, maybe a few minutes away from the room. Later, 'I felt X when Y' lands better than blame. Would writing your side here first help, so it's out of your head?",
            "Ouch. Conflict with family cuts deep, and it's okay that it's still sitting with you. First take care of the body: unclench the jaw, drop the shoulders, one slow breath. Then, when ready, try hearing her words as stress leaking out, not as a verdict on you. Want to draft what you'd want to say, or would a grounding exercise help more right now?"],
  numb:["Not knowing is an answer too. Honestly, it's the most common starting point here. Try a slow scan: jaw, shoulders, chest, stomach. Whatever you notice is data, not a verdict. The Body Explorer was built exactly for this. Want to try it together, or keep talking? 🌸",
        "'I don't know what I feel' is allowed. No pressure to produce a name. Sometimes sensations are easier than words: warm, tight, heavy, buzzy. If one of those fits, tell me and we'll go from there. Or we can just sit quietly for a bit."],
  exam:["Deadlines and tests pile pressure on before you notice. One anchor helps: pick the single smallest next step, one page, one paragraph, and let the rest wait its turn. Want a 2-minute Breathing Space before you start, or shall we untangle the thoughts first?",
        "Study pressure is real, and 'I should be doing more' usually makes it heavier, not faster. Try this: 25 minutes on one thing, then a real 5-minute break. Progress counts even when it's small. What's the one subject that's loudest right now?"],
  lonely:["Feeling alone is heavy. And it doesn't mean nobody cares, even when it whispers that. 💜 One small contact counts today: a message to someone, sitting near people, even writing it here counts for right now. What would 'a little less alone' look like for you today?"],
  tired:["Tired days deserve gentle treatment. Nothing to fix right now. If you can, lower the bar on purpose today: water, a slower pace, earlier rest. Want a short calming exercise, or just to rest here a bit?"],
  anxious:["Anxious moments are your body trying to protect you. It's an alarm, not a prediction. Slowing the out-breath usually turns the volume down. Want to do a Breathing Space together, or tell me a bit more first?",
           "Thank you for telling me. You don't have to name it perfectly, 'anxious-ish' counts. Sometimes naming where you feel it (chest, stomach, shoulders) helps more than finding the right word."],
  sad:["I'm really glad you said that out loud. 🌧 Sadness is allowed to be here. It usually means something mattered. Would telling me a little more feel okay, or would a gentle exercise help more?"],
  angry:["Anger usually stands guard over something that mattered: a boundary, fairness, a hurt. It's allowed to be here. Would you like to let some of it out in the Journal, or breathe through it first?"],
  joy:["That's lovely to hear! ✨ Let's note this bright moment. They're worth remembering for the heavier days. What made it good, even in one word?"],
  default:["I'm listening. Take your time. You can tell me what happened, how your body feels, or just say 'not sure'. 💜","However unclear it feels right now, noticing it already counts. Would a small exercise feel helpful, or shall we keep talking?","I can't tell you what you feel. Only you know that. But I can stay here while you find words that fit. What's the loudest thing right now: a thought, a body feeling, or something that happened?"]
};
let floraIdx = 0;
const THUMBS = { jt1:IMG.k12, jt2:IMG.k9, jt3:IMG.k11 };
const QUESTS = [
  "Notice one sensation in your body. No need to explain it.",
  "Drink a glass of water slowly, like it's a small ceremony.",
  "Name one tiny good moment from today, even a really small one.",
  "Try a 2-minute Breathing Space. Your lungs will thank you.",
  "Write one line in the Journal. “I'm not sure” counts.",
  "Unclench your jaw, drop your shoulders, take one slow breath.",
  "Step outside or open a window. Let some air touch your face.",
  "Put a hand on your chest and feel it rise and fall three times.",
  "Send one kind message to someone. Or to yourself.",
  "Stretch for thirty seconds. Wiggling counts."
];
const PROMPTS = [
  "Today's seed: what took the most energy from you today?",
  "Today's seed: what was one moment that felt even slightly okay?",
  "Today's seed: if your body could say one sentence today, what would it say?",
  "Today's seed: what are you carrying right now that you could set down?",
  "Today's seed: what would 'enough' look like today?",
  "Today's seed: who or what felt safe today?",
  "Today's seed: what do you need more of tomorrow?"
];
function dayOfYear(){ const n = new Date(); return Math.floor((n - new Date(n.getFullYear(),0,0)) / 864e5); }
const todayQuest = () => QUESTS[dayOfYear() % QUESTS.length];
const todayPrompt = () => PROMPTS[dayOfYear() % PROMPTS.length];

/* ---------- state ---------- */
const KEY = "feelora_v2";      /* legacy pre-accounts data */
const UKEY = "feelora_users";  /* { username: { pw, state } } */
const SKEY = "feelora_session";/* current username, empty = guest */
const dkey = d => { const p = n => String(n).padStart(2,"0"); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`; };
function currentUser(){
  try { return localStorage.getItem(SKEY) || ""; } catch(e){ return ""; }
}
function readUsers(){
  try { return JSON.parse(localStorage.getItem(UKEY)) || {}; } catch(e){ return {}; }
}
function writeUsers(us){ try { localStorage.setItem(UKEY, JSON.stringify(us)); } catch(e){} }
function loadState(){
  let s = {};
  const u = currentUser();
  if (u){
    const us = readUsers();
    if (us[u] && us[u].state) s = us[u].state;
    /* migration: very old accounts carry the old demo entries (ids s1/s2/s3).
       They were identical for every account, which looked like one user
       reading another user's history. They go. */
    if (Array.isArray(s.journal)) s.journal = s.journal.filter(j => !/^s[123]$/.test(j.id));
  }
  /* guests start completely empty: no moods, no journal, nothing read from
     or written to storage. History only exists for signed-in accounts. */
  s.moods = s.moods || {};
  s.journal = s.journal || [];
  s.exLog = s.exLog || []; s.exStarted = s.exStarted || 0;
  s.streak = s.streak || 0; s.lastCheckIn = s.lastCheckIn || null;
  s.questsDone = s.questsDone || []; s.lastNudge = s.lastNudge || null;
  s.theme = s.theme || "light"; s.ts = s.ts || "m";
  s.reduceAnim = !!s.reduceAnim; s.notif = !!s.notif; s.insights = s.insights !== false;
  s.name = s.name || ""; s.email = s.email || ""; s.photo = s.photo || null;
  return s;
}
let state = loadState();
/* Guests get the full experience for the session, but nothing is written to
   storage: leave the page and the history is gone. Signed-in users persist. */
const save = () => {
  const u = currentUser();
  if (!u) return;
  const us = readUsers();
  if (us[u]){ us[u].state = state; writeUsers(us); }
};

let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3400);
}
function ago(ts){
  const m = Math.round((Date.now()-ts)/6e4);
  if (m < 60) return `${m||1}m ago`;
  if (m < 1440) return `${Math.round(m/60)}h ago`;
  return `${Math.round(m/1440)}d ago`;
}
function fmtDate(ts){
  return new Date(ts).toLocaleDateString(undefined, { month:"short", day:"numeric" });
}
function moodTile(m){
  if (MOODS[m]) return `<span class="rj-tile" style="background:${MOODS[m].color}">${MOODS[m].label[0]}</span>`;
  return `<span class="rj-tile" style="background:var(--ink-faint)">?</span>`;
}
const esc = s => String(s||"").replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
/* every entry gets real art: mood kitten when tagged, content-matched scene otherwise */
function autoPic(text){
  const t = (text||"").toLowerCase();
  const has = re => re.test(t);
  if (has(/not sure|don'?t.{0,12}know|no idea|confus|can'?t name|what i (feel|felt)|numb|blank|feel nothing/)) return IMG.k1;
  if (has(/cat|kitten|kitty|puppy|dog|pet|purr/)) return IMG.k6;
  if (has(/self.?care|self.?compassion|me.?time|treat myself|cozy|cosy/)) return IMG.k14;
  if (has(/flower|bloom|blossom|vase|spring|rose|pink/)) return IMG.k9;
  if (has(/outside|walk|field|garden|park|window|sky|sunrise|sunset|morning|fresh air|nature/)) return IMG.k11;
  if (has(/calm|relax|chill|serene|settled|at ease/)) return IMG.k5;
  if (has(/mountain|valley|mist|hike|quiet|still|peace/)) return IMG.k12;
  if (has(/grateful|thank|joy|happy|smile|laugh|love|warm|proud|good day|good news/)) return IMG.k2;
  if (has(/cry|tears|rain|sad|down|low|heavy|blue|lonel|missing|lost/)) return IMG.k3;
  if (has(/angry|mad|frustrat|annoy|rage|unfair|fight|yell|slam/)) return IMG.k4;
  if (has(/stress|overwhelm|burnout|exam|deadline|test|result|pressure|too much/)) return IMG.k13;
  if (has(/anx|nervous|worri|panic/)) return IMG.k7;
  if (has(/tired|sleep|exhaust|drain|rest|slow day|nap/)) return IMG.k14;
  if (has(/breath|tea|leaf|plant|grow|seed/)) return IMG.k12;
  const pool = [IMG.k8, IMG.k9, IMG.k10, IMG.k11, IMG.k12]; /* no keyword. Pick scene art, deterministically */
  let h = 0; for (const ch of (text||"x")) h = (h*31 + ch.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}
function entryImg(j){
  if (j.thumb && THUMBS[j.thumb]) return THUMBS[j.thumb];
  if (j.mood && MOODS[j.mood]) return MOOD_INFO[j.mood].img;
  return autoPic(j.text);
}

/* ---------- theme / prefs ---------- */
function applyPrefs(){
  document.body.dataset.theme = state.theme;
  document.documentElement.dataset.ts = state.ts;
  document.body.classList.toggle("no-anim", state.reduceAnim);
  $$("#themeRow .theme-opt").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.theme === state.theme)));
  $$("#tsRow .aa").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.ts === state.ts)));
  $("#animSwitch").setAttribute("aria-checked", String(state.reduceAnim));
  $("#notifSwitch").setAttribute("aria-checked", String(state.notif));
  $("#insSwitch").setAttribute("aria-checked", String(state.insights));
}
$$("#themeRow .theme-opt").forEach(b => b.addEventListener("click", () => {
  state.theme = b.dataset.theme; save(); applyPrefs(); toast(`Theme: ${b.querySelector("b").textContent}`); }));
$$("#tsRow .aa").forEach(b => b.addEventListener("click", () => { state.ts = b.dataset.ts; save(); applyPrefs(); }));
$("#animSwitch").addEventListener("click", () => { state.reduceAnim = !state.reduceAnim; save(); applyPrefs(); makePetals(); });
$("#notifSwitch").addEventListener("click", () => { state.notif = !state.notif; save(); applyPrefs(); });
$("#insSwitch").addEventListener("click", () => { state.insights = !state.insights; save(); applyPrefs(); });
$("#eraseBtn").addEventListener("click", () => {
  localStorage.removeItem(KEY); localStorage.removeItem(UKEY); localStorage.removeItem(SKEY);
  toast("Everything erased from this browser, including saved accounts. Starting fresh. 🌱");
  setTimeout(() => location.reload(), 1200);
});

/* ---------- navigation ---------- */
function go(page, tab){
  $$(".page").forEach(p => p.classList.toggle("active", p.id === "page-" + page));
  $$("#mainNav button").forEach(b => {
    const on = b.dataset.page === page;
    b.classList.toggle("active", on);
    if (on) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current");
  });
  $("#topTitle").textContent = TITLES[page] || "";
  $("#sidebar").classList.remove("open");
  window.scrollTo({ top:0, behavior:"smooth" });
  if (page === "history"){ renderHistory(); if (tab) activateHistTab(tab); }
  if (page === "journal") renderJournal();
  if (page === "home") renderHomeBits();
}
function activateHistTab(tab){
  $$("#hsTabs button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.tab === tab)));
  $$(".hs-panel").forEach(p => p.classList.toggle("active", p.id === "hs-" + tab));
}
$("#mainNav").addEventListener("click", e => { const b = e.target.closest("button[data-page]"); if (b) go(b.dataset.page); });
document.addEventListener("click", e => {
  const g = e.target.closest("[data-goto]");
  if (!g) return;
  go(g.dataset.goto, g.dataset.tab);
  if (g.dataset.topic && g.dataset.goto === "learn") renderLearn(g.dataset.topic); /* open the exact emotion, not the default */
});
$("#burger").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
$("#gearBtn").addEventListener("click", () => go("settings"));
$("#avatarBtn").addEventListener("click", () => go("account"));
$("#speakBtn").addEventListener("click", () => { go("discover"); openVoice(); });
$("#micBtn").addEventListener("click", openVoice);

/* ---------- home refresh ---------- */
function renderHomeBits(){ renderJournal(); renderProgress(); renderCharts(); renderInsights(); renderQuest(); }

/* ---------- daily quest & streak ---------- */
function bumpStreak(){
  const t = dkey(new Date());
  if (state.lastCheckIn === t) return;
  const y = new Date(); y.setDate(y.getDate()-1);
  state.streak = state.lastCheckIn === dkey(y) ? (state.streak || 0) + 1 : 1;
  state.lastCheckIn = t; save();
}
function renderQuest(){
  $("#streakChip").textContent = `✦ ${state.streak || 0}-day streak`;
  const done = state.questsDone.includes(dkey(new Date()));
  $("#questBody").innerHTML = done
    ? `<div class="quest-done"><svg><use href="#i-check"/></svg><span><b>${todayQuest()}</b><br>Done for today. See you tomorrow. &hearts;</span></div>`
    : `<div class="quest-text">${todayQuest()}</div>
       <button class="save-btn" id="questBtn" style="padding:9px 20px;font-size:.8rem"><svg><use href="#i-check"/></svg>Done for today</button>`;
  const btn = $("#questBtn");
  if (btn) btn.addEventListener("click", () => {
    state.questsDone.push(dkey(new Date())); save(); renderQuest();
    toast("Quest complete. Gentle streak going. ✦");
  });
}

/* ---------- mood check-in ---------- */
let todayKey, todayMood = null;
const MOOD_INFO = {
  calm: { img:IMG.k5, text:"<b>Calm</b>: a settled state, no alarms in the body, no racing thoughts. It can feel quiet, slow, even a little boring. That's normal, not a problem." },
  sad: { img:IMG.k3, text:"<b>Sad</b>: a heavy, low-energy feeling. It often shows up when something mattered and is gone, or went differently than you hoped. Tiredness, tears, wanting quiet: all normal." },
  anxious:{ img:IMG.k7, text:"<b>Anxious</b>: the body preparing for a possible threat, with a faster heartbeat, tight chest, and “what if” thoughts. An alarm, not a prediction, and usually louder than the real danger." },
  angry: { img:IMG.k4, text:"<b>Angry</b>: heat and pressure, clenched jaw, hot face, restless energy. It usually stands guard over something that mattered: a boundary, fairness, or a hurt." },
  joyful: { img:IMG.k2, text:"<b>Joyful</b>: lightness and energy, smiling without deciding to, wanting to move or share. Easy to skip past, and noticing it on purpose makes it last." },
  unsure: { img:null, text:"<b>Not sure</b>: a real state, not a failure, and with alexithymia it's the most common starting point. Sensations are easier to spot than emotions, so try the <b>Body Explorer</b>, or just be here." }
};
/* which Learn topic each mood opens. Every emotion has a matching page */
const MOOD_LEARN = { calm:"calm", sad:"sadness", anxious:"anxiety", angry:"anger", joyful:"joy" };
function renderMoodInfo(id){
  const el = $("#moodInfo"), info = MOOD_INFO[id];
  if (!info){ el.className = "mood-info"; el.innerHTML = ""; return; }
  el.className = "mood-info show";
  const topic = MOOD_LEARN[id];
  el.innerHTML = (info.img ? `<span class="mi-ico"><img src="${info.img}" alt=""></span>` : "") +
    `<span>${info.text}</span>
     <button class="link-btn" data-goto="${id === "unsure" ? "body" : "learn"}" ${topic ? `data-topic="${topic}"` : ""}>${id === "unsure" ? "Body Explorer" : "Read in Learn"} <svg width="13" height="13"><use href="#i-arrow"/></svg></button>`;
}
function initMood(){
  todayKey = dkey(new Date());
  todayMood = state.moods[todayKey] || null;
  $$(".mood").forEach(m => m.setAttribute("aria-pressed", String(m.dataset.mood === todayMood)));
  $("#todayTag").textContent = todayMood ? "checked in today ♡" : "today is open ✦";
  renderMoodInfo(todayMood);
}
$$(".mood").forEach(chip => chip.addEventListener("click", () => {
  todayMood = chip.dataset.mood;
  state.moods[todayKey] = todayMood; save();
  bumpStreak(); initMood(); renderCharts(); renderInsights(); renderProgress(); renderQuest();
  toast(`Noted. ${MOODS[todayMood].label.toLowerCase()} today. ${state.streak > 1 ? `Day ${state.streak} of noticing. ✦` : "Thank you for checking in 💜"}`);
}));
$("#unsureBtn").addEventListener("click", () => renderMoodInfo("unsure"));

/* ---------- charts ---------- */
function facePath(kind, cx, cy, r){
  const ey = cy - r*0.25, ex = r*0.42, mw = r*0.5;
  const eyes = `<circle cx="${cx-ex}" cy="${ey}" r="${r*0.11}" fill="#fff"/><circle cx="${cx+ex}" cy="${ey}" r="${r*0.11}" fill="#fff"/>`;
  let mouth;
  if (kind === "frown") mouth = `<path d="M${cx-mw} ${cy+r*0.42} q${mw} ${-r*0.34} ${2*mw} 0" stroke="#fff" fill="none" stroke-width="${r*0.13}" stroke-linecap="round"/>`;
  else if (kind === "grin") mouth = `<path d="M${cx-mw} ${cy+r*0.22} q${mw} ${r*0.5} ${2*mw} 0" fill="#fff"/>`;
  else if (kind === "wobble")mouth = `<path d="M${cx-mw} ${cy+r*0.38} q${mw/2} ${-r*0.18} ${mw} 0 q${mw/2} ${r*0.18} ${mw} 0" stroke="#fff" fill="none" stroke-width="${r*0.13}" stroke-linecap="round"/>`;
  else mouth = `<path d="M${cx-mw} ${cy+r*0.3} q${mw} ${r*0.3} ${2*mw} 0" stroke="#fff" fill="none" stroke-width="${r*0.13}" stroke-linecap="round"/>`;
  return eyes + mouth;
}
function renderChartInto(svgSel, daysSel){
  const svg = $(svgSel), now = new Date(), days = [];
  for (let i = 6; i >= 0; i--){ const d = new Date(now); d.setDate(d.getDate()-i); days.push(d); }
  const names = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  if (daysSel) $(daysSel).innerHTML = days.map(d => `<span>${names[(d.getDay()+6)%7]}</span>`).join("");
  const X0 = 46, STEP = 78, R = 13;
  const pts = days.map((d, i) => {
    const m = state.moods[dkey(d)];
    return { x: X0 + i*STEP, y: m ? MOODS[m].y : 112, m, today: i === 6 };
  });
  let inner = `<polyline points="${pts.filter(p=>p.m).map(p=>p.x+","+p.y).join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round" opacity=".7"/>`;
  pts.forEach(p => {
    if (p.m){
      inner += `<g><circle cx="${p.x}" cy="${p.y}" r="${R}" fill="${MOODS[p.m].color}" stroke="var(--card)" stroke-width="2.5"/>${facePath(MOODS[p.m].face, p.x, p.y, R)}<title>${MOODS[p.m].label}</title></g>`;
    } else {
      inner += `<g><circle cx="${p.x}" cy="${p.y}" r="${R}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 4"/><title>Check in on Home to fill today</title></g>`;
    }
  });
  svg.innerHTML = inner;
}
function renderCharts(){ renderChartInto("#weekChart","#chartDays"); renderChartInto("#histChart","#histDays"); }
function weekCounts(){
  const now = new Date(), c = {};
  for (let i = 0; i < 7; i++){ const d = new Date(now); d.setDate(d.getDate()-i);
    const m = state.moods[dkey(d)]; if (m) c[m] = (c[m]||0)+1; }
  return c;
}
function renderInsights(){
  let txt;
  if (!state.insights) txt = "Insight notes are off in Settings. You can turn them back on any time.";
  else if (!todayMood) txt = "Your day is still open. Check in above and this will grow with you. &hearts;";
  else txt = { calm:"You've felt <b>calmer</b> than last week! Gentle days are adding up. &hearts;",
    joyful:"A <b>bright</b> moment today. We'll remember it for the heavier ones. &hearts;",
    sad:"Some <b>heavy</b> days this week. Being gentle with yourself counts, too. &hearts;",
    anxious:"A few <b>unsettled</b> days lately. A small Breathing Space might feel nice. No rush.",
    angry:"Some <b>friction</b> showed up this week. It's allowed to be here." }[todayMood];
  $("#insightText").innerHTML = txt;
  $("#histInsight").innerHTML = txt;
}

/* ---------- progress ---------- */
function renderProgress(){
  const c = weekCounts(), days = Object.keys(c).length;
  const pct = Math.round(days/7*100);
  $("#pct").textContent = pct + "%";
  $("#ringVal").style.strokeDashoffset = (301.6*(1-pct/100)).toFixed(1);
  $("#statJournal").textContent = state.journal.length;
  $("#statEx").textContent = state.exStarted;
  $("#statDone").textContent = state.exLog.length;
}

/* ---------- journal ---------- */
function renderJournal(){
  const list = $("#journalList"), home = $("#homeRecent");
  const row = (j, home) => `<div class="rj" data-open="${j.id}" role="button" tabindex="0" aria-label="Open this entry">
    <img src="${entryImg(j)}" alt="">
    <div style="min-width:0;${home ? "" : "flex:1"}">
      <div class="rj-t">${j.title}${j.refl ? `<span class="rj-fl" title="Flora's reflection saved">✦</span>` : ""}</div>
      ${home ? "" : `<div class="rj-s">${j.text}</div>`}
      <div class="rj-time">${fmtDate(j.ts)} · ${ago(j.ts)}</div>
    </div>
    ${home ? "" : `<button class="rj-del" data-del="${j.id}" aria-label="Delete entry"><svg><use href="#i-x"/></svg></button>`}
  </div>`;
  list.innerHTML = state.journal.map(j => row(j)).join("") || `<div class="hs-empty">No entries yet. The first one is yours, whenever you like.</div>`;
  home.innerHTML = state.journal.slice(0,3).map(j => row(j, true)).join("") || `<div class="hs-empty">No entries yet.</div>`;
}
let delId = null; /* entry waiting for the user to confirm permanent delete */
document.addEventListener("click", e => {
  const del = e.target.closest("[data-del]");
  if (del){ delId = del.dataset.del; $("#delOverlay").classList.add("open"); return; }
  const open = e.target.closest("[data-open]");
  if (open && state.journal.some(j => j.id === open.dataset.open)) openEntry(open.dataset.open);
});
$("#delCancel").addEventListener("click", () => { $("#delOverlay").classList.remove("open"); delId = null; });
$("#delOverlay").addEventListener("click", e => { if (e.target === e.currentTarget) $("#delCancel").click(); });
$("#delGo").addEventListener("click", () => {
  if (!delId) return;
  state.journal = state.journal.filter(j => j.id !== delId); save();
  $("#delOverlay").classList.remove("open"); delId = null;
  renderJournal(); renderHistory(); renderProgress();
  toast("Entry deleted. It's gone, permanently.");
});

/* ---------- entry view · full text + opt-in Flora reflection ---------- */
let curEntry = null;
function openEntry(id){
  const j = state.journal.find(v => v.id === id); if (!j) return;
  curEntry = j;
  $("#jvImg").src = entryImg(j);
  $("#jvDate").textContent = `${fmtDate(j.ts)} · ${new Date(j.ts).toLocaleTimeString([], { hour:"numeric", minute:"2-digit" })} · ${ago(j.ts)}`;
  $("#jvTitle").textContent = "Journal entry";
  $("#jvText").textContent = j.text;
  $("#jvMood").innerHTML = j.mood && MOODS[j.mood]
    ? `<span class="tchip" style="background:${MOODS[j.mood].color}">${MOODS[j.mood].label}</span>`
    : `<span class="tchip" style="background:var(--ink-faint)">Not sure yet</span>`;
  $("#jvAskLbl").textContent = j.refl ? "Ask again" : "Help me understand";
  renderRefl(j);
  $("#jrOverlay").classList.add("open");
  $("#jvClose").focus();
}
function renderRefl(j){
  const box = $("#jvRefl");
  if (!j.refl){ box.style.display = "none"; box.innerHTML = ""; return; }
  box.style.display = "flex";
  box.innerHTML = `<svg><use href="#i-spark"/></svg><span><b>Flora reads your words:</b><br>${esc(j.refl)}</span>`;
}
$("#jvClose").addEventListener("click", () => $("#jrOverlay").classList.remove("open"));
$("#jrOverlay").addEventListener("click", e => { if (e.target === e.currentTarget) $("#jvClose").click(); });
$("#jvAsk").addEventListener("click", async () => {
  const btn = $("#jvAsk");
  if (!curEntry || btn.disabled) return;
  const j = curEntry;
  btn.disabled = true; $("#jvAskLbl").textContent = "Flora is reading your words…";
  const tagged = j.mood && j.mood !== "unsure" ? ` (I tagged it as: ${MOODS[j.mood].label.toLowerCase()})` : "";
  try{
    if (agentMode){
      const res = await fetch("/api/chat", { method:"POST", headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ mode:"journal", history:[{ role:"user", text:`My journal entry:\n"""\n${j.text}\n"""${tagged}` }] }) });
      if (!res.ok) throw new Error("agent " + res.status);
      const data = await res.json();
      const reply = (data.reply || "").trim();
      if (!reply) throw new Error("empty");
      j.refl = reply;
    } else {
      j.refl = localReflect(j.text);
    }
  } catch(e){
    j.refl = localReflect(j.text); /* agent hiccup. Still give gentle words, offline */
  }
  save(); renderJournal();
  btn.disabled = false; $("#jvAskLbl").textContent = "Ask again";
  renderRefl(j);
});
/* offline / demo fallback. Tentative reflections without the server */
function localReflect(text){
  const t = (text||"").toLowerCase();
  const has = re => re.test(t);
  /* situation reads first: concrete beats vague when the story is clear */
  if (has(/died|dead|death|pass(ed)? away|passing away|funeral|grief|grieving|mourn|grave|janaza|lost (someone|a loved one|my (mom|dad|mother|father|grand|uncle|aunt|brother|sister|cousin|friend|pet))|loved one/))
    return "Your words hold a real loss, and the flatness you describe is very common right after a death: shock can put feelings on pause while the body keeps the pain, which may be the hurting chest you mention. Feeling little in the moment does not mean you didn't love them, and “maybe it's my fault” usually means you cared and wish you had done more. Sadness and guilt often travel together with grief, arriving in pieces rather than all at once. If you'd like, tell me one small thing about them; if not, leaving it here is okay too. 💜";
  if (has(/wedding|engagement|party|celebrat|birthday|good news|promotion|graduat|feel(s|ing)? (so |kinda |kind of |really |)?(light|floaty|floating|warm|glowy)|float(y|ing)|can'?t stop smil/) && !has(/cry|crying|sad|disaster|ruined|cancel|fight|funeral/))
    return "Under the “idk” there seems to be something genuinely good here: a light, warm body usually means joy, excitement, or relief is moving through, maybe with a little nervous flutter beside it, and good feelings count as real data in this space as much as the hard ones. Naming them is the same skill: you noticed lightness where confusion usually sits, which is real progress. Joy looks like the closest fit so far, with excitement or love possibly in the mix. Would you like to log this one as joy? 💜";
  if (has(/friend.{0,50}(talk|other people|hanging|left)|talk(ing)? about me|behind my back|left ?out|exclud|ignor(e|ing|ed) me|left me out/))
    return "Your words tell a clear story: seeing your friends with other people while they talk about you, and a chest that literally hurts while you watch. When friendships wound like that, the usual feelings are hurt and disappointment, often with some anger underneath. “Maybe I don't care” is very often the mind protecting itself from exactly that hurt; your chest is reporting what the words won't admit yet. Nothing has to be decided today, and noticing it already counts. Does hurt or disappointment land closer, even a little?";
  if (has(/sister|brother|mom|mother|dad|father|parents|family|cousin|roommate|friend.*fight|fight|fought|argu|yell|slam/))
    return "Reading your words, there might be some hurt sitting right next to anger; friction with someone close usually leaves both. It often means the relationship, or a boundary, mattered, not that you reacted wrong. A chest that aches or buzzes afterwards is very often hurt showing up in the body. When it settles, writing what you wanted to say, only for yourself, might get it out of your head. Does hurt feel closer than anger right now?";
  if (has(/what'?s the point|no point|why bother|give up|hopeless|worthless|pointless|hate my ?self/))
    return "From your words, it sounds like exhaustion may be doing the talking. The “what's the point” voice usually shows up after carrying too much for too long, and it is a poor predictor of the future. You don't have to argue with it right now; rest counts as a response. Is there one person you could tell how heavy this is today? 💜";
  if (has(/exam|test|quiz|homework|assignment|deadline|study|uni|college|grades|result/))
    return "There might be pressure in these words; deadlines make the mind run a scoreboard that never rests. Under it I sense some worry about proving yourself, which usually means you care about something real. The smallest next step beats the whole mountain. Which subject is loudest right now?";
  if (has(/lonely|alone|no one|nobody|left out|isolated/))
    return "It sounds like there might be some loneliness in this entry. Wanting contact and not finding it is a body-level ache, not neediness. One small contact counts today: a message, sitting near people, even writing this entry counts. What would “a little less alone” look like for you today?";
  if (has(/tired|exhaust|sleepy|drain|no energy/))
    return "Your words sound tired, maybe more tired than you admitted when you wrote them. Tiredness is data, not weakness; it usually means the load, not the person, needs adjusting. Lowering the bar on purpose today is a valid strategy. What is one thing you could set down until tomorrow?";
  if (has(/anx|nervous|worri|panic|overwhelm|stress/))
    return "There might be worry running through these words. “What if” thoughts rarely travel alone; a quick heart or a tight stomach often keeps them company. Those are alarms, not predictions. A slow Breathing Space usually turns the volume down. Does the worry have a name yet, even a fuzzy one?";
  if (has(/sad|down|cry|blue|depress|tears/))
    return "From your words, there might be some sadness here; the kind that shows up when something mattered and is gone, or went differently than you hoped. It comes in waves, not all at once, and letting a wave exist is allowed. Is there a memory attached, even a small one?";
  if (has(/angry|mad|frustrat|annoy|furious|rage|unfair/))
    return "These words might be holding some anger. Heat like that usually stands guard over a boundary, a fairness, or a hurt that never got acknowledged. The feeling is allowed to be here; what happens next stays your choice. Writing the unfiltered version, just for you, often takes the heat down a notch. What is it guarding?";
  if (has(/happy|joy|great|excited|proud|grateful|good day|good news|smile|love/))
    return "There's something lighter in these words, maybe relief, small joy, or a moment that went right. Noticing good moments on purpose gives them more weight for the harder days. This one is worth remembering exactly as you wrote it. ✨";
  if (has(/chest|heart|stomach|headache|hurts|pain|ache|tense|tight/))
    return "Your body is reporting something even though your words aren't sure yet, and that mismatch is normal. Chest, stomach and head sensations most often travel with worry, hurt, or disappointment; a hurting chest during something painful usually means hurt that hasn't found its words yet. The best clue is what happened right before it started. Does worry feel closest, or does hurt?";
  if (has(/don'?t.{0,12}know (what|how)|not sure what|feel nothing|numb|empty|blank|no feelings|can'?t name/))
    return "Your words hold that muffled “not sure” place, and honestly, that's a real finding, not a failure. Not knowing often means feelings are present but speaking a language your words haven't learned yet. Sensations usually answer first: warm, tight, heavy, buzzy. If one of those fits anywhere in your body, that's your starting word. 💜";
  return "Reading your words, something seems to be sitting heavily without a name yet, and that's okay; “not sure” is a real place, not a dead end. What you just did, writing it out, already loosens things a little. If you like, scan slowly: jaw, shoulders, chest, stomach, and give any sensation one word. That word is enough for now. 💜";
}
let jrMood = null;
$$("#jrMoods .jm").forEach(b => b.addEventListener("click", () => {
  jrMood = b.dataset.mood;
  $$("#jrMoods .jm").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
}));
$("#jrSave").addEventListener("click", () => {
  const text = $("#jrText").value.trim();
  if (!text){ toast("Write a few words first. Even 'not sure' is a real entry."); return; }
  const title = text.length > 34 ? text.slice(0, 34).trim() + "…" : text;
  state.journal.unshift({ id:"j"+Date.now(), ts:Date.now(), mood: jrMood || "unsure", title, text });
  save(); $("#jrText").value = ""; jrMood = null;
  $$("#jrMoods .jm").forEach(x => x.setAttribute("aria-pressed","false"));
  renderJournal(); renderProgress();
  toast("Saved. Only because you chose to. &hearts; Open it and press “Help me understand” if you want Flora's read. 💜");
});

/* ---------- exercises ---------- */
function exCard(x, home){
  return `<div class="ex-card"><span class="ex-ico"><img src="${x.icon}" alt=""></span>
    <h4>${x.title}</h4><p>${x.desc}</p>
    <div class="ex-foot"><span class="dur"><svg><use href="#i-timer"/></svg>${x.dur}</span>
    <button class="start-btn" data-ex="${x.id}">Start <svg><use href="#i-arrow"/></svg></button></div></div>`;
}
function renderExGrids(){
  $("#exGridHome").innerHTML = EXERCISES.slice(0,4).map(x => exCard(x, true)).join("");
  renderExGrid("all");
}
function renderExGrid(cat){
  const list = cat === "all" ? EXERCISES : EXERCISES.filter(x => x.cat === cat);
  $("#exGrid").innerHTML = list.map(x => exCard(x)).join("") || `<div class="hs-empty">Nothing in this filter yet.</div>`;
}
$$("#exFilters .fchip").forEach(b => b.addEventListener("click", () => {
  $$("#exFilters .fchip").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  renderExGrid(b.dataset.cat);
}));

/* guided modal player */
let curEx = null, curStep = 0;
function openExercise(id){
  curEx = EXERCISES.find(x => x.id === id); if (!curEx) return;
  curStep = 0;
  $("#exKick").textContent = `${curEx.dur} · gentle pace`;
  $("#exTitle").textContent = curEx.title;
  $("#exDesc").textContent = curEx.desc;
  $("#breathRing").style.display = curEx.breathe ? "flex" : "none";
  $("#exSteps").innerHTML = `<li>${curEx.steps[0]}</li>`;
  $("#stepInd").style.display = "block";
  $("#exPrev").style.display = "none";
  $("#exNext").textContent = curEx.steps.length > 1 ? "Next" : "Finish";
  $("#overlay").classList.add("open");
  $("#exJournal").style.display = curEx.id === "letout" ? "inline-flex" : "none";
  $("#exClose").focus();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ex]"); if (b) openExercise(b.dataset.ex);
});
function stepNav(dir){
  if (!curEx) return;
  curStep = Math.min(curEx.steps.length, Math.max(0, curStep + dir));
  if (curStep >= curEx.steps.length){
    state.exLog.push({ id:"e"+Date.now(), name: curEx.title, ts: Date.now() }); save();
    renderProgress();
    $("#overlay").classList.remove("open");
    toast(`${curEx.title} complete 🌟 One gentle step at a time.`);
    return;
  }
  $("#exSteps").innerHTML = curEx.steps.slice(0, curStep+1).map(s => `<li>${s}</li>`).join("");
  $("#stepInd").textContent = `step ${curStep+1} of ${curEx.steps.length}`;
  $("#exPrev").style.display = curStep > 0 ? "inline-block" : "none";
  $("#exNext").textContent = curStep === curEx.steps.length-1 ? "Finish" : "Next";
}
$("#exNext").addEventListener("click", () => stepNav(1));
$("#exPrev").addEventListener("click", () => stepNav(-1));
$("#exClose").addEventListener("click", () => { $("#overlay").classList.remove("open");
  if (curEx){ state.exStarted += 1; save(); renderProgress(); curEx = null; } });
$("#exJournal").addEventListener("click", () => {
  $("#overlay").classList.remove("open");
  if (curEx){ state.exStarted += 1; save(); renderProgress(); curEx = null; }
  go("journal");
  setTimeout(() => { const t = $("#jrText"); if (t) t.focus(); }, 450);
});
$("#overlay").addEventListener("click", e => { if (e.target === e.currentTarget) $("#exClose").click(); });
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if ($("#jrOverlay").classList.contains("open")){ $("#jvClose").click(); return; }
  if ($("#voiceOverlay").classList.contains("open")) closeVoice(); else $("#exClose").click();
});

/* ---------- chat with Flora ---------- */
let agentMode = false; // true when server + Gemini agent is reachable
const chatHistory = []; // {role:'user'|'flora', text} for the agent
/* context-aware fallback for demo mode: anchor to the user's own words,
   vary the reply, never repeat the same line twice in a row */
let lastEcho = "";
function echoReply(text){
  const s = (text || "").trim().replace(/\s+/g, " ");
  const snip = s.length > 70 ? s.slice(0, 70).trim() + "…" : s;
  const pos = /\b(happy|joy|great|amazing|wonderful|light|floaty|excited|good news|won|win|proud|celebrat|wedding|party|beautiful|lovely)\b/.test(s.toLowerCase());
  const opts = pos ? [
    `"${snip}" sounds like it carried something good: joy, excitement, or relief often show up as lightness or warmth in the body. Naming the good feelings counts here just as much as the hard ones. Which word fits best, even loosely? 🌸`,
    `I hear you: "${snip}". That has a bright shape to it: light, buzzy, warm body feelings usually mean joy or excitement is moving through, maybe with a little nervous flutter beside it. Want to keep telling me, or log it as joy in the journal? 💜`
  ] : [
    `I hear you: "${snip}". That sounds like it took real energy. When something like that lands, the body usually notices first: heavy, tense, tight, or tired. Does one of those fit anywhere right now? Even "not sure" is an answer. 💜`,
    `Thank you for telling me: "${snip}". I won't guess what you feel; only you know that. But you can scan slowly: jaw, shoulders, chest, stomach. Whatever you notice is data, not a verdict. What shows up, even a little? 🌸`,
    `"${snip}" sounds like it mattered. Situations like that often carry several feelings at once, and mixed signals are common and okay. If you want, tell me what happened right before it, or how your body is right now. I'm listening. 💜`,
    `I read your words twice: "${snip}". Nothing about that needs fixing right away. Naming is hard, so start smaller: what got heavier after it, and what got lighter? One word is enough. 🌸`
  ];
  let r = opts[Math.floor(Math.random() * opts.length)];
  if (r === lastEcho) r = opts[(opts.indexOf(r) + 1) % opts.length];
  lastEcho = r;
  return r;
}
function floraReply(text){
  const t = text.toLowerCase();
  const pick = a => a[Math.floor(Math.random()*a.length)];
  if (/^\s*(hi+|hello+|hey+|salam|assalam[ou]?alaikum|yo|good (morning|evening|afternoon))\b/.test(t) || t === "hi")
    return "Hi! I'm Flora 🌸 It's good to see you. How are you feeling right now, or is that a hard question today? Either answer is fine.";
  if (/thank|shukriya|thx/.test(t)) return "Any time. 💜 I'm here whenever you want to talk, explore, or just be.";
  if (/^(ok|okay|cool|nice|same|nm)\b/.test(t)) return pick(FLORA.default);
  /* situation-aware first. Most specific topics win. Grief outranks everything */
  if (/\b(died|dies|dead|death|deceased)\b|\bpass(ed|ing)? away\b|funeral|grief|grieving|mourn|\bgrave\b|janaza|lost (someone|a loved one|my (mom|dad|mother|father|grand|uncle|aunt|brother|sister|cousin|friend|pet))|loved one/.test(t)) return pick(FLORA.grief);
  if (/ice block|iceberg|cold[- ]?heart|like a robot|you (don'?t|do not) (even )?feel|called me|makes? fun|mock|insult|stupid|idiot|useless/.test(t)) return pick(FLORA.hurt);
  if (/what'?s the point|no point|why bother|give up|hopeless|worthless|pointless|hate my ?self|life is pointless/.test(t)) return pick(FLORA.hopeless);
  /* valence matters: light/warm/celebration reads as joy, not weight */
  if (!/\bcry|crying|sad|disaster|ruined|cancel|fight|funeral\b/.test(t) && /wedding|engagement|party|celebrat|birthday|good news|promotion|graduat|body (feels|is) light|feel(s|ing)? (so |kinda |kind of |really |)?(light|floaty|floating|warm|glowy)|float(y|ing)|can'?t stop smil/.test(t)) return pick(FLORA.light);
  if (/\bheavy\b|weighs? (me|us) down|weighed down/.test(t)) return pick(FLORA.heavy);
  if (/\b(race|match|game|competition|contest|tournament|final)\b.*\b(lost|lose)|\b(lost|lose)\b.*\b(race|match|game|competition|contest|tournament|final)|\bfail(ed|ing|ure)?\b|didn'?t win|last place|flunk(ed)?/.test(t)) return pick(FLORA.failure);
  if (/sister|brother|mom|mother|dad|father|parents|family|cousin|roommate|friend.*fight|fight|fought|argu|yell|shout|slam|argument/.test(t)) return pick(FLORA.conflict);
  if (/don'?t know (what|how).*(feel|feeling)|no idea what|not sure what i feel|feel nothing|feeling nothing|numb|empty|can'?t feel|don'?t feel anything|blank inside|no feelings/.test(t)) return pick(FLORA.numb);
  if (/\b(head ?ache|migraine|my head|hurts?|ach(e|ing)|pain|stomach|chest|tense|tight|heart rac(e|ing)|shak(e|ing)|sweat|knot)/.test(t)) return pick(FLORA.body);
  if (/exam|test|quiz|homework|assignment|deadline|study|studying|uni|university|college|semester|grades|marks|result/.test(t)) return pick(FLORA.exam);
  if (/lonely|alone|no one|nobody|left out|isolated|no friends/.test(t)) return pick(FLORA.lonely);
  if (/tired|exhaust|sleepy|drain|no energy/.test(t)) return pick(FLORA.tired);
  if (/anx|nervous|worri|panic|overwhelm|stress/.test(t)) return pick(FLORA.anxious);
  if (/sad|down|cry|blue|depress/.test(t)) return pick(FLORA.sad);
  if (/angry|mad at|frustrat|annoy|furious|rage/.test(t)) return pick(FLORA.angry);
  if (/good|great|happy|calm|better|joy|excited|proud/.test(t)) return pick(FLORA.joy);
  if (/breath/.test(t)) return "Let's breathe together. 💜 I'm opening the Breathing Space for you.";
  return echoReply(text);
}
function addMsg(text, me){
  const div = document.createElement("div");
  div.className = "msg " + (me ? "me" : "fl");
  div.innerHTML = (me ? "" : `<img src="${IMG.k1}" alt="">`) + `<div class="bubble"></div>`;
  div.querySelector(".bubble").textContent = text;
  const sc = $("#chatScroll"); sc.appendChild(div); sc.scrollTop = sc.scrollHeight;
  return div;
}
async function askAgent(){
  const res = await fetch("/api/chat", {
    method:"POST", headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ history: chatHistory.slice(-10) })
  });
  if (!res.ok) throw new Error("agent " + res.status);
  const data = await res.json();
  return (data.reply || "").trim() || "I'm here with you. 💜";
}
async function sendChat(){
  const inp = $("#chatInput"), text = inp.value.trim();
  if (!text || sendChat.busy) return;
  addMsg(text, true); inp.value = "";
  chatHistory.push({ role:"user", text });
  if (/breathing exercise/i.test(text) && /try|open|start|do/.test(text.toLowerCase())){
    setTimeout(() => openExercise("breathing"), 700);
  }
  if (agentMode){
    sendChat.busy = true;
    const typing = addMsg("Flora is thinking…", false);
    typing.querySelector(".bubble").style.opacity = ".6";
    try{
      const reply = await askAgent();
      typing.querySelector(".bubble").style.opacity = "";
      typing.querySelector(".bubble").textContent = reply;
      chatHistory.push({ role:"flora", text: reply });
    } catch(e){
      agentMode = false;
      typing.querySelector(".bubble").textContent = "My agent brain couldn't be reached just now (server: check GEMINI_API_KEY / billing). I'll chat in gentle demo mode until it's back. 💜";
      const reply = floraReply(chatHistory[chatHistory.length-1].text);
      setTimeout(() => { addMsg(reply, false); chatHistory.push({ role:"flora", text: reply }); }, 600);
    }
    sendChat.busy = false;
    const sc = $("#chatScroll"); sc.scrollTop = sc.scrollHeight;
    return;
  }
  setTimeout(() => {
    const reply = floraReply(text);
    addMsg(reply, false);
    chatHistory.push({ role:"flora", text: reply });
    if (/Let's breathe together/.test(reply)) setTimeout(() => openExercise("breathing"), 900);
  }, 650);
}
async function initAgent(){
  try{
    const res = await fetch("/api/health", { signal: AbortSignal.timeout(3500) });
    const data = await res.json();
    if (data.agent && data.key){
      agentMode = true;
      $(".chat-note").innerHTML = "🟢 Connected to <b>Flora's real agent</b> (Gemini · server-side · key never exposed). Your reflections are never stored.";
    } else if (data.agent && (data.keyError === "billing" || data.keyError === "region-billing")){
      agentMode = false;
      $(".chat-note").innerHTML = "🟡 Agent server reached. But Gemini's free tier isn't available for this region/project. <b>Enable billing on the project</b> (the Buildathon's Google Cloud credits do exactly this) or deploy the server to Cloud Run. Gentle demo mode until then.";
    } else if (data.agent){
      agentMode = false;
      $(".chat-note").innerHTML = "🟡 Agent server reached, but the Gemini key isn't working yet (" + (data.keyError || "no key found in .env.local") + "). Gentle demo mode until then.";
    } else {
      agentMode = false;
    }
  } catch(e){
    agentMode = false; /* opened as a plain file / no server → silent demo mode */
  }
}
$("#sendBtn").addEventListener("click", sendChat);
$("#chatInput").addEventListener("keydown", e => { if (e.key === "Enter") sendChat(); });
$$("#chatSugg .sugg").forEach(b => b.addEventListener("click", () => {
  $("#chatInput").value = b.dataset.say; sendChat();
}));
$("#modeText").addEventListener("click", () => { $("#modeText").setAttribute("aria-pressed","true"); $("#modeVoice").setAttribute("aria-pressed","false"); });
$("#modeVoice").addEventListener("click", () => { $("#modeVoice").setAttribute("aria-pressed","true"); $("#modeText").setAttribute("aria-pressed","false"); openVoice(); });

/* ---------- voice input · transcript-first (Phase 4) ---------- */
/* PRD rule: the agent only ever receives the reviewed TEXT. Never audio, never tone. */
let recog = null, voiceWanted = false, voiceErr = false, voiceEdited = false, voiceRestarts = 0;
function voiceMsg(html){ $("#voiceStatus").innerHTML = html; }
async function openVoice(){
  $("#voiceOverlay").classList.add("open");
  $("#voiceText").value = "";
  voiceEdited = false;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR){
    voiceMsg("This browser can't transcribe speech. <b>Chrome, Edge and Safari can</b>. You can type your words below instead, then send. 💜");
    return;
  }
  if (location.protocol === "file:"){
    voiceMsg("Voice needs a served page: run <b>node server.mjs</b> and open <b>http://localhost:8787</b>, since microphones are blocked on file:// pages. Typing below works right now. 💜");
    return;
  }
  if (!window.isSecureContext){
    voiceMsg("Voice needs a secure page (https or localhost). Open the app on <b>localhost:8787</b> or its deployed https address. Or type below for now. 💜");
    return;
  }
  voiceMsg("Checking microphone…");
  try{
    const stream = await navigator.mediaDevices.getUserMedia({ audio:true }); /* real diagnosis instead of Chrome's vague "not-allowed" */
    stream.getTracks().forEach(t => t.stop());
  } catch(err){
    const n = (err && err.name) || "UnknownError";
    const mob = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
    voiceMsg(
      n === "NotAllowedError" || n === "PermissionDeniedError" ?
      (mob
        ? "The microphone is blocked for this page. On your phone: tap the <b>🔒 icon next to the address</b> → Permissions → Microphone → Allow → reload the page. If it still fails, check your phone's Settings → Apps → Browser → Permissions → Microphone → Allow. Typing below always works. 💜"
        : "The microphone is blocked for this page. In Chrome, click the <b>lock / mic icon in the address bar</b> → Microphone → Allow → reload the page. (Windows: Settings → Privacy → Microphone → allow desktop apps.) Typing below always works. 💜") :
      n === "NotFoundError" || n === "DevicesNotFoundError" ?
      "No microphone was found on this device. Typing below works perfectly. 💜" :
      n === "NotReadableError" ?
      "Your microphone seems busy or muted at the system level. Close other voice apps (or unmute it) and press <b>Listen again</b>. Typing below always works. 💜" :
      "The microphone couldn't start (" + n + "). Typing below always works. 💜");
    return;
  }
  startRecog();
}
function startRecog(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  try{ if (recog) recog.abort(); } catch(e){}
  recog = new SR();
  recog.lang = (navigator.language || "en-US").indexOf("en") === 0 ? navigator.language : "en-US";
  recog.interimResults = true;
  recog.continuous = true;
  let finals = "";
  voiceErr = false; voiceWanted = true; voiceRestarts = 0;
  voiceMsg("<span class='v-live'></span>Listening… speak freely. Say as much or as little as you like.");
  recog.onresult = e => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++){
      const t = e.results[i][0].transcript;
      if (e.results[i].isFinal) finals += t + " "; else interim += t;
    }
    if (voiceEdited) return; /* you own the text now. I stop writing over it */
    $("#voiceText").value = (finals + interim).trim();
  };
  recog.onerror = ev => {
    voiceErr = true; recog = null;
    if (ev.error === "no-speech")
      voiceMsg("I didn't catch any words. Check the mic isn't muted, get a bit closer, then press <b>Listen again</b>. Or type below. 💜");
    else if (ev.error === "network")
      voiceMsg("Chrome transcribes through Google's speech service and the connection hiccuped. Check your internet and press <b>Listen again</b>, or type below. 💜");
    else if (ev.error === "not-allowed" || ev.error === "service-not-allowed")
      voiceMsg("The speech service is blocked for this page. Check the mic icon in the address bar (Allow), then reload. Typing below always works. 💜");
    else if (ev.error === "language-not-supported")
      voiceMsg("This browser doesn't support that speech language. Typing below works everywhere. 💜");
    else
      voiceMsg("Listening stopped (" + ev.error + "). Your words stay below: edit or send them, or press <b>Listen again</b>.");
  };
  recog.onend = () => {
    if (voiceEdited) return;
    if (voiceWanted && recog && !voiceErr && voiceRestarts < 20){ /* Chrome ends after long pauses. Pick up seamlessly */
      voiceRestarts++;
      setTimeout(() => { if (voiceWanted && recog && !voiceErr){ try{ recog.start(); } catch(e){} } }, 300);
    } else if (voiceWanted && !voiceErr){
      voiceMsg("Paused. Edit your words if you like, then send. Only the text goes to Flora.");
    }
  };
  try{ recog.start(); } catch(e){ voiceMsg("Voice couldn't start. Typing below works just as well. 💜"); }
}
function closeVoice(){
  voiceWanted = false;
  try { if (recog) recog.abort(); } catch(e){}
  recog = null;
  $("#voiceOverlay").classList.remove("open");
  $("#modeText").setAttribute("aria-pressed","true"); $("#modeVoice").setAttribute("aria-pressed","false");
}
$("#voiceText").addEventListener("input", () => {
  if (!voiceEdited && voiceWanted && recog){
    voiceEdited = true;
    voiceMsg("You edited the text. I'll stop writing over it. It's yours now; send it when ready. 💜");
    try{ recog.stop(); } catch(e){}
  }
});
$("#voiceCancel").addEventListener("click", closeVoice);
$("#voiceOverlay").addEventListener("click", e => { if (e.target === e.currentTarget) closeVoice(); });
$("#voiceRetry").addEventListener("click", () => { closeVoice(); openVoice(); });
$("#voiceSend").addEventListener("click", () => {
  const text = $("#voiceText").value.trim();
  if (!text){ toast("Nothing to send yet. Say or type a few words first. 💜"); return; }
  closeVoice();
  go("discover");
  $("#chatInput").value = text;
  sendChat();
});

/* ---------- body explorer ---------- */
function renderBodyParts(){
  $("#partRows").innerHTML = PARTS.map(p =>
    `<button class="be-pill" data-part="${p.id}" aria-pressed="false">${p.name}<svg><use href="#i-arrow"/></svg></button>`).join("");
}
function pickPart(id){
  const p = PARTS.find(v => v.id === id); if (!p) return;
  $$(".be-pill").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.part === id)));
  $$(".be-dot").forEach(d => { const on = d.dataset.part === id;
    d.setAttribute("r", on ? "6.5" : "4.5"); d.setAttribute("opacity", on ? "1" : ".55"); });
  $("#beDesc").innerHTML = `${p.desc}<br><span style="color:var(--ink-faint);font-size:.72rem">${p.sens}</span>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-part]");
  if (b && b.classList.contains("be-pill")) pickPart(b.dataset.part);
});
$$(".be-dot").forEach(d => d.addEventListener("click", () => pickPart(d.dataset.part)));

/* ---------- history ---------- */
function renderHistory(){
  /* guests have no history at all: show the sign-in prompt, hide the data */
  const guest = !currentUser();
  $("#hsGuest").style.display = guest ? "block" : "none";
  $("#hsBody").style.display = guest ? "none" : "block";
  $("#hsTabs").style.display = guest ? "none" : "inline-flex";
  if (guest) return;
  renderCharts(); renderInsights();
  const c = weekCounts();
  const top = Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,3);
  $("#topChips").innerHTML = top.map(([m,n]) =>
    `<span class="tchip" style="background:${MOODS[m].color}">${MOODS[m].label} · ${n}×</span>`).join("")
    || `<span class="hs-empty">No check-ins yet this week.</span>`;
  $("#hsExList").innerHTML = state.exLog.length ? state.exLog.map(e =>
    `<div class="rj"><span class="rj-tile" style="background:var(--accent)"><svg style="width:22px;height:22px;color:#fff"><use href="#i-check"/></svg></span>
     <div style="min-width:0"><div class="rj-t">${e.name}</div><div class="rj-time">${fmtDate(e.ts)} · ${ago(e.ts)} · completed</div></div></div>`).join("")
    : `<div class="hs-empty">No exercises completed yet. Try one from the Exercises page. 💜</div>`;
  $("#hsJrList").innerHTML = state.journal.length ? state.journal.map(j => `
    <div class="rj" data-open="${j.id}" role="button" tabindex="0" aria-label="Open this entry">
      <img src="${entryImg(j)}" alt="">
      <div style="min-width:0;flex:1"><div class="rj-t">${j.title}${j.refl ? `<span class="rj-fl" title="Flora's reflection saved">✦</span>` : ""}</div>
      <div class="rj-s">${j.text}</div><div class="rj-time">${fmtDate(j.ts)} · ${ago(j.ts)}</div></div></div>`).join("")
    : `<div class="hs-empty">Your journal is waiting for its first entry.</div>`;
}
$$("#hsTabs button").forEach(b => b.addEventListener("click", () => activateHistTab(b.dataset.tab)));

/* ---------- learn ---------- */
function renderLearn(topic){
  const t = LEARN[topic];
  $("#lnTitle").textContent = t.t;
  $("#lnArt").src = IMG[t.img] || IMG.k0;
  $("#lnDef").innerHTML = t.d;
  $("#lnBody").innerHTML = t.body ? `
    <div class="ln-h">${t.bodyTitle || "How it might feel in your body"}</div>
    <div class="bsense-grid">${t.body.map(b => `<div class="bsense">${b}</div>`).join("")}</div>
    <div class="bsense-note">These are common body signals. Hints, not rules. Your version might be quieter or different. If one fits, it can become your early-warning word; if none do, the Body Explorer can help you look.</div>` : "";
  $("#lnEx").innerHTML = t.ex.map(x => `<li>${x}</li>`).join("");
  $("#lnRel").innerHTML = t.rel.map(r =>
    `<span class="tchip" style="background:var(--accent-soft);color:var(--accent-deep)">${r}</span>`).join("");
  $$("#lnNav button").forEach(b => b.classList.toggle("active", b.dataset.topic === topic));
}
$$("#lnNav button").forEach(b => b.addEventListener("click", () => renderLearn(b.dataset.topic)));

/* ---------- settings tabs ---------- */
$$("#stTabs button").forEach(b => b.addEventListener("click", () => {
  $$("#stTabs button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  $$(".st-panel").forEach(p => p.classList.toggle("active", p.id === "st-" + b.dataset.tab));
}));

/* ---------- account & auth ---------- */
async function hashPw(pw){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("feelora::" + pw));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2,"0")).join("");
}
function renderAccount(){
  $("#pName").textContent = state.name || "Your name";
  $("#pMail").textContent = state.email || "you@example.com";
  if (state.photo) $("#pImg").src = state.photo;
  $("#inName").value = state.name; $("#inMail").value = state.email;
  const u = currentUser();
  $("#authGuest").style.display = u ? "none" : "block";
  $("#authUser").style.display = u ? "block" : "none";
  $("#logoutBtn").style.display = u ? "flex" : "none";
  if (u) $("#acctWho").textContent = u;
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-acc]"); if (!a) return;
  if (a.dataset.acc === "info"){ const p = $("#accInfo"); p.style.display = p.style.display === "none" ? "block" : "none"; }
  if (a.dataset.acc === "pw"){ const n = $("#pwNote"); n.style.display = n.style.display === "none" ? "block" : "none"; }
});
document.addEventListener("click", e => {
  const t = e.target.closest(".auth-tab"); if (!t) return;
  $$(".auth-tab").forEach(b => b.classList.toggle("active", b === t));
  $("#authSU").style.display = t.dataset.authtab === "su" ? "block" : "none";
  $("#authLI").style.display = t.dataset.authtab === "li" ? "block" : "none";
});
$("#saveInfo").addEventListener("click", () => {
  state.name = $("#inName").value.trim(); state.email = $("#inMail").value.trim(); save(); renderAccount();
  toast(currentUser() ? "Saved to your account. 💜" : "Saved for this session. Sign up to keep it. 💜");
});
$("#photoBtn").addEventListener("click", () => $("#photoInput").click());
$("#photoInput").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { state.photo = r.result; save(); renderAccount(); toast("New photo, lovely. ✨"); };
  r.readAsDataURL(f);
});
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
$("#suGo").addEventListener("click", async () => {
  const u = $("#suUser").value.trim(), m = $("#suMail").value.trim().toLowerCase(), p = $("#suPass").value;
  if (currentUser()) return toast("You're already logged in. Log out first to create a different account.");
  if (u.length < 2) return toast("Pick a username, at least 2 characters.");
  if (!validEmail(m)) return toast("A real email is required. Example: you@gmail.com");
  if (p.length < 4) return toast("Password needs at least 4 characters.");
  if (p !== $("#suPass2").value) return toast("The two passwords don't match yet.");
  const us = readUsers();
  if (us[u]) return toast("That username is already taken. Try logging in instead.");
  if (Object.values(us).some(r => (r.email || "").toLowerCase() === m))
    return toast("An account already exists with this email. One account per email. Try logging in instead.");
  state.email = m; state.name = state.name || u;
  us[u] = { pw: await hashPw(p), email: m, state };  /* today's guest session moves into the account */
  writeUsers(us);
  try { localStorage.setItem(SKEY, u); } catch(e){}
  toast("Account created. Your history is saved from now on. 💜");
  setTimeout(() => location.reload(), 900);
});
$("#liGo").addEventListener("click", async () => {
  const id = $("#liUser").value.trim(), p = $("#liPass").value;
  if (!id) return toast("Enter your email or username first.");
  const us = readUsers();
  const key = Object.keys(us).find(k => k === id || (us[k].email || "").toLowerCase() === id.toLowerCase());
  if (!key) return toast("No account with that email or username. Sign up first?");
  if (await hashPw(p) !== us[key].pw) return toast("Wrong password. Try again.");
  try { localStorage.setItem(SKEY, key); } catch(e){}
  toast("Welcome back. Picking up where you left off. 💜");
  setTimeout(() => location.reload(), 900);
});
$("#cpGo").addEventListener("click", async () => {
  const u = currentUser(); if (!u) return toast("Guests don't have a password. Sign up first.");
  const us = readUsers(); const rec = us[u]; if (!rec) return;
  if (await hashPw($("#cpOld").value) !== rec.pw) return toast("Current password doesn't match.");
  const n = $("#cpNew").value;
  if (n.length < 4) return toast("New password needs at least 4 characters.");
  if (n !== $("#cpNew2").value) return toast("The two new passwords don't match.");
  rec.pw = await hashPw(n); writeUsers(us);
  $("#cpOld").value = $("#cpNew").value = $("#cpNew2").value = "";
  $("#pwNote").style.display = "none";
  toast("Password updated. 💜");
});
$("#logoutBtn").addEventListener("click", () => {
  try { localStorage.removeItem(SKEY); } catch(e){}
  toast("Logged out. Your history stays saved under your account for next time. &hearts;");
  setTimeout(() => location.reload(), 900);
});

/* ---------- petals ---------- */
function makePetals(){
  $$(".petal").forEach(p => p.remove());
  if (state.reduceAnim || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const chars = ["❀","✿","❁","✾"];
  for (let i = 0; i < 9; i++){
    const p = document.createElement("span");
    p.className = "petal"; p.textContent = chars[i % chars.length];
    p.style.left = (Math.random()*100) + "vw";
    p.style.color = state.theme === "calm" ? "rgba(165,149,214,.4)" : "rgba(190,160,200,.55)";
    p.style.fontSize = (11 + Math.random()*8) + "px";
    p.style.animationDuration = (10 + Math.random()*9) + "s";
    p.style.animationDelay = (-Math.random()*12) + "s";
    document.body.appendChild(p);
  }
}

/* ---------- gentle daily nudge (in-app only, once a day, no shame) ---------- */
function gentleNudge(){
  if (!state.notif) return;
  const t = dkey(new Date());
  if (state.lastNudge === t || state.moods[t]) return;
  state.lastNudge = t; save();
  setTimeout(() => toast("Gentle nudge 🌸 Have you noticed how you feel today? No pressure, “not sure” counts."), 40000);
}

/* ---------- init ---------- */
applyPrefs(); initMood(); renderCharts(); renderInsights(); renderProgress();
renderJournal(); renderExGrids(); renderBodyParts(); renderLearn("anxiety"); renderAccount(); renderQuest();
$("#jrPrompt").textContent = todayPrompt();
addMsg("Hi, I'm Flora 🌸 You can talk to me about anything. Or just say hi and take it from there.", false);
initAgent();
makePetals();
gentleNudge();
