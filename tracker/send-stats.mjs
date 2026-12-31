// يبعت ملخص اليوم اللي التطبيق جهزه — من GitHub Actions، مش من المتصفح.
// الأسرار من GitHub Secrets فقط: FIREBASE_SERVICE_ACCOUNT + TELEGRAM_BOT_TOKEN.
import admin from "firebase-admin";

const SA = process.env.FIREBASE_SERVICE_ACCOUNT;
const BOT = process.env.TELEGRAM_BOT_TOKEN;
const FORCE = process.env.FORCE === "true";
const DRY = process.env.DRY === "true";

if (!SA) { console.error("FIREBASE_SERVICE_ACCOUNT is missing"); process.exit(1); }
// ---- وضع التجربة: getChat + رسالة واحدة لشات محدد، وبعدها يقف ----
const PROBE = (process.env.PROBE_CHAT || "").trim();
if (PROBE) {
  if (!BOT) { console.error("PROBE FAIL: TELEGRAM_BOT_TOKEN is missing"); process.exit(1); }
  const api = async (m, body) => {
    const r = await fetch(`https://api.telegram.org/bot${BOT}/${m}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {})
    });
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok && j.ok === true, status: r.status, j };
  };
  const g = await api("getChat", { chat_id: PROBE });
  if (!g.ok) { console.error("PROBE getChat FAILED " + g.status + " " + (g.j.description || "")); process.exit(2); }
  console.log("PROBE getChat OK id=" + g.j.result.id + " type=" + g.j.result.type +
    " name=" + (g.j.result.first_name || "") + " @" + (g.j.result.username || "-"));
  const text = process.env.PROBE_TEXT || "";
  if (text) {
    const m = await api("sendMessage", { chat_id: PROBE, text });
    if (!m.ok) { console.error("PROBE send FAILED " + m.status + " " + (m.j.description || "")); process.exit(3); }
    console.log("PROBE sent OK message_id=" + m.j.result.message_id + " chat=" + m.j.result.chat.id);
  }
  process.exit(0);
}
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(SA)) });
const db = admin.firestore();

// ملخص على صفحة التشغيل — يتقري من غير لوجز
import { appendFileSync } from "node:fs";
const SUM = process.env.GITHUB_STEP_SUMMARY;
const lines = [];
function note(x) { lines.push(x); if (SUM) { try { appendFileSync(SUM, x + "\n"); } catch (e) {} } }
note("## tracker-stats run");
note("");

// فحص سريع: هل التوكن شغال؟ بينجح أو بيفشل، ومش بيبعت لحد
if (process.env.SELFTEST === "true") {
  if (!BOT) { console.error("SELFTEST FAIL: TELEGRAM_BOT_TOKEN is missing"); process.exit(1); }
  const r = await fetch(`https://api.telegram.org/bot${BOT}/getMe`);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) { console.error("SELFTEST FAIL: " + (j.description || r.status)); process.exit(1); }
  console.log("SELFTEST OK: bot @" + (j.result && j.result.username));
  process.exit(0);
}

function nowIn(tz) {
  let zone = tz || "Africa/Cairo";
  try { new Intl.DateTimeFormat("en", { timeZone: zone }); } catch (e) { zone = "Africa/Cairo"; }
  const p = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date());
  const g = t => p.find(x => x.type === t).value;
  return { date: `${g("year")}-${g("month")}-${g("day")}`, minutes: +g("hour") * 60 + +g("minute") };
}

async function tg(token, method, body) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const j = await res.json().catch(() => ({}));
  return { ok: res.ok && j.ok === true, status: res.status, desc: j.description || "" };
}

// ---- أوامر تليجرام: «ذاكرت» أو «تم» بتتسجل في نفس المخزن ----
// ملاحظة: البوت عليه webhook من الـ Worker، فـ getUpdates بيرجع Conflict دايمًا.
// ده ضجيج مش عطل — الـ Worker هو اللي بيستقبل ردوده. البعت هنا شغال عادي.
const STATUS = { ranAt: new Date().toISOString(), users: 0, states: 0, sent: 0, nudges: 0, eod: 0, guardian: 0, commands: [], errors: [] };

async function pollCommands() {
  try {
    const metaRef = db.collection("meta").doc("tg");
    const meta = await metaRef.get();
    const offset = meta.exists ? (meta.data().offset || 0) : 0;
    const res = await fetch(`https://api.telegram.org/bot${BOT}/getUpdates?timeout=0&offset=${offset}`);
    const j = await res.json().catch(() => ({}));
    if (!j.ok || !Array.isArray(j.result)) { STATUS.errors.push("getUpdates: " + (j.description || res.status)); return; }
    let max = offset;
    for (const u of j.result) {
      max = Math.max(max, u.update_id + 1);
      const msg = u.message || u.channel_post;
      if (!msg || !msg.text) continue;
      const chatId = String(msg.chat.id);
      const txt = String(msg.text).trim();
      const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date());
      if (/^(ذاكرت|تم|خلصت|ذاكرت النهاردة)$/.test(txt)) {
        await db.collection("telegram").doc(chatId).set({ lastTick: today, lastText: txt, updatedAt: Date.now() }, { merge: true });
        STATUS.commands.push(chatId + ":" + txt);
        await tg(BOT, "sendMessage", { chat_id: chatId, text: "تم تسجيلها ✅ — " + today });
      }
    }
    await metaRef.set({ offset: max }, { merge: true });
  } catch (e) { STATUS.errors.push("poll: " + e.message); }
}
if (BOT && !DRY) await pollCommands();

// وقت عشوائي ثابت في اليوم: نفس اليوم = نفس الدقيقة، ويوم جديد = دقيقة تانية
function windowFor(dateStr, from, to) {
  let h = 7;
  for (const c of String(dateStr)) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return from + (h % Math.max(1, to - from));
}

const SEND_AFTER = Number(process.env.SEND_AFTER_MIN || 0);
const EOD_AFTER = Number(process.env.EOD_AFTER_MIN || 0);
const GUARD_AFTER = Number(process.env.GUARD_AFTER_MIN || 21 * 60);

// ---- حالة المستخدم: الحقل الجديد جوه مستند المستخدم الأول، وبعده المستند القديم ----
async function readUserState(userRef) {
  try {
    const snap = await userRef.get();
    const d = snap && snap.exists ? (snap.data() || {}) : {};
    if (d.tracker && typeof d.tracker === "object" && d.tracker.date) return { state: d.tracker, where: "field" };
  } catch (e) { STATUS.errors.push("read: " + e.message); }
  try {
    const st = await userRef.collection("tracker").doc("state").get();
    if (st.exists) return { state: st.data() || {}, where: "doc" };
  } catch (e) { STATUS.errors.push("read2: " + e.message); }
  return { state: null, where: "none" };
}

// العلامة بتتكتب في نفس المكان اللي قريت منه — عشان مفيش بعت مكرر
async function markState(userRef, where, patch) {
  try {
    if (where === "field") { await userRef.set({ tracker: patch }, { merge: true }); return; }
    await userRef.collection("tracker").doc("state").set(patch, { merge: true });
  } catch (e) { STATUS.errors.push("mark: " + e.message); }
}

async function chatFor(userRef) {
  try {
    const set = await userRef.collection("settings").doc("reminders").get();
    return set.exists ? (set.data() || {}) : {};
  } catch (e) { return {}; }
}

const users = await db.collection("users").listDocuments();

// ---- ١) تنبيهات النص: ١ الظهر و٦ المغرب — كل واحد مرة واحدة بس في اليوم ----
const NUDGES = [
  { id: "mid", marker: "midPostedOn", from: Number(process.env.MID_FROM_MIN || 13 * 60), to: Number(process.env.MID_TO_MIN || 13 * 60 + 30) },
  { id: "eve", marker: "evePostedOn", from: Number(process.env.EVE_FROM_MIN || 18 * 60), to: Number(process.env.EVE_TO_MIN || 18 * 60 + 30) }
];
let nudgeSent = 0;
for (const w of NUDGES) {
  for (const userRef of users) {
    const { state, where } = await readUserState(userRef);
    if (!state) continue;
    const cfg = await chatFor(userRef);
    if (!cfg.chatId) continue;
    const now = nowIn(cfg.tz);
    if (state.date !== now.date) continue;               // مفيش رقم من يوم تاني
    if (state[w.marker] === state.date) continue;         // اتبعت خلاص النهاردة
    if (!state.nudgeText) continue;                       // التطبيق لسه بيجهز نص التنبيه
    if (!FORCE && (now.minutes < w.from || now.minutes > w.to)) continue;
    if (DRY) { note(`- would send ${w.id} nudge to ${cfg.chatId}`); console.log(`--- would send ${w.id} ---\n${state.nudgeText}`); continue; }
    const r = await tg(BOT, "sendMessage", { chat_id: cfg.chatId, text: state.nudgeText, disable_web_page_preview: true });
    if (r.ok) {
      const patch = {}; patch[w.marker] = state.date; patch[w.marker + "At"] = Date.now();
      await markState(userRef, where, patch);
      nudgeSent++; note(`- NUDGE ${w.id} sent to ${cfg.chatId}`); console.log(`user ${userRef.id}: nudge ${w.id} ok`);
    } else {
      console.warn(`nudge ${w.id} failed ${r.status} ${r.desc}`);
      note(`- NUDGE ${w.id} FAILED to ${cfg.chatId}: ${r.status} ${r.desc}`);
    }
  }
}

// ---- ٢) الملخص اليومي: من ٧ لـ ٩ بالليل ----
let sent = 0;
for (const userRef of users) {
  STATUS.users++;
  const { state, where } = await readUserState(userRef);
  if (!state) { note(`- user ${userRef.id}: no tracker state`); continue; }
  STATUS.states++;
  note(`- user ${userRef.id}: state date=${state.date} chosen=${state.chosen || "?"} posted=${state.postedOn || "-"}`);
  if (!state.message || !state.date) continue;

  const cfg = await chatFor(userRef);
  if (!cfg.chatId) { note(`- user ${userRef.id}: no chatId in settings`); continue; }
  note(`- chatId ${cfg.chatId}`);

  const now = nowIn(cfg.tz);
  const fresh = state.date === now.date;
  const dailyAt = SEND_AFTER || windowFor(now.date, 19 * 60, 21 * 60);
  if (!fresh) continue;                                  // مفيش رقم من يوم تاني
  if (state.postedOn === state.date) continue;           // مفيش بعت مرتين في نفس اليوم، حتى بـ force
  if (!FORCE && now.minutes < dailyAt) continue;

  if (DRY) { note(`- would send (dry) type=${state.chosen || "stats"} to ${cfg.chatId}`); console.log(`--- would send to ${userRef.id} ---\n${state.message}`); continue; }

  // النوع المختار لليوم: الإحصائيات أو آخر اليوم أو أي نوع تاني جهزه التطبيق
  const pick = state.chosen && state.msgs && state.msgs[state.chosen] ? state.msgs[state.chosen] : state.message;
  const r = await tg(BOT, "sendMessage", { chat_id: cfg.chatId, text: pick, disable_web_page_preview: true });
  if (r.ok) {
    await markState(userRef, where, { postedOn: state.date, postedType: state.chosen || "stats", postedAt: Date.now() });
    sent++;
    console.log(`user ${userRef.id}: sent ok`);
    note(`- SENT to ${cfg.chatId}`);
  } else {
    console.warn(`user ${userRef.id}: send failed ${r.status} ${r.desc}`);
    note(`- FAILED to ${cfg.chatId}: ${r.status} ${r.desc}`);
  }
}

// ---- ٣) رسالة آخر اليوم: بعد ٩:١٥ بالليل، ومش بتشتغل غير لما eodOn تبقى true ----
let eodSent = 0;
if (process.env.EOD_ON !== "false") {
  for (const userRef of users) {
    const { state, where } = await readUserState(userRef);
    if (!state) continue;
    if (!state.messageEod || state.eodOn !== true) continue;
    const cfg = await chatFor(userRef);
    if (!cfg.chatId) continue;
    const now = nowIn(cfg.tz);
    const eodAt = EOD_AFTER || windowFor(now.date, 21 * 60 + 15, 22 * 60 + 30);
    if (state.date !== now.date) continue;
    if (state.eodPostedOn === state.date) continue;
    if (!FORCE && now.minutes < eodAt) continue;
    if (DRY) { console.log(`--- would send EOD to ${userRef.id} ---`); continue; }
    const r = await tg(BOT, "sendMessage", { chat_id: cfg.chatId, text: state.messageEod, disable_web_page_preview: true });
    if (r.ok) {
      await markState(userRef, where, { eodPostedOn: state.date, eodPostedAt: Date.now() });
      eodSent++;
      console.log(`user ${userRef.id}: eod sent`);
      note(`- EOD sent to ${cfg.chatId}`);
    } else {
      console.warn(`user ${userRef.id}: eod failed ${r.status} ${r.desc}`);
      note(`- EOD FAILED to ${cfg.chatId}: ${r.status} ${r.desc}`);
    }
  }
}

// ---- ٤) رسالة ولي الأمر: نسبة المذاكرة بس على شكل نجوم — كل مستقبل لوحده، والفشل مبيوقفش الباقي ----
let guardSent = 0;
for (const userRef of users) {
  const { state, where } = await readUserState(userRef);
  if (!state) continue;
  if (state.guardianOn === false) continue;
  if (!state.guardianText || !Array.isArray(state.guardians) || !state.guardians.length) continue;
  const now = nowIn("Africa/Cairo");
  if (state.date !== now.date) continue;
  if (state.guardPostedOn === state.date) continue;
  if (!FORCE && now.minutes < GUARD_AFTER) continue;

  const ok = [], failed = [];
  for (const id of state.guardians) {
    if (DRY) { ok.push(String(id)); continue; }
    const r = await tg(BOT, "sendMessage", { chat_id: String(id), text: state.guardianText });
    if (r.ok) { ok.push(String(id)); guardSent++; note(`- guardian OK ${id}`); }
    else { failed.push(String(id)); console.warn(`guardian ${id}: ${r.status} ${r.desc}`); note(`- guardian FAILED ${id}: ${r.status} ${r.desc}`); }
  }
  if (!DRY) await markState(userRef, where, { guardPostedOn: state.date, guardianReport: { date: state.date, ok, failed } });
  console.log(`user ${userRef.id}: guardian ok=${ok.length} failed=${failed.length}`);
}

console.log(`done. nudges: ${nudgeSent}, summaries sent: ${sent}, end-of-day sent: ${eodSent}, guardian sent: ${guardSent}`);
STATUS.sent = sent; STATUS.nudges = nudgeSent; STATUS.eod = eodSent; STATUS.guardian = guardSent;
try {
  const { writeFileSync } = await import("node:fs");
  writeFileSync("tracker/status.json", JSON.stringify(STATUS, null, 2));
} catch (e) {}
note("");
note("```json");
note(JSON.stringify(STATUS));
note("```");
note("");
note(`**totals**: nudges ${nudgeSent}, summaries ${sent}, end-of-day ${eodSent}, guardian ${guardSent}`);
