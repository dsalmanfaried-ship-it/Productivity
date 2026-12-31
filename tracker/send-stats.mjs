// يبعت ملخص اليوم اللي التطبيق جهزه — من GitHub Actions، مش من المتصفح.
// الأسرار من GitHub Secrets فقط: FIREBASE_SERVICE_ACCOUNT + TELEGRAM_BOT_TOKEN.
import admin from "firebase-admin";

const SA = process.env.FIREBASE_SERVICE_ACCOUNT;
const BOT = process.env.TELEGRAM_BOT_TOKEN;
const FORCE = process.env.FORCE === "true";
const DRY = process.env.DRY === "true";

if (!SA) { console.error("FIREBASE_SERVICE_ACCOUNT is missing"); process.exit(1); }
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
const STATUS = { ranAt: new Date().toISOString(), users: 0, states: 0, sent: 0, guardian: 0, commands: [], errors: [] };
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

// ما نبعتهوش قبل ٨ بالليل: الملخص بيبقى مفيد آخر اليوم
// وقت عشوائي ثابت في اليوم: نفس اليوم = نفس الدقيقة، ويوم جديد = دقيقة تانية
function windowFor(dateStr, from, to) {
  let h = 7;
  for (const c of String(dateStr)) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return from + (h % Math.max(1, to - from));
}
const SEND_AFTER = Number(process.env.SEND_AFTER_MIN || 0);

let sent = 0;
for (const userRef of await db.collection("users").listDocuments()) {
  STATUS.users++;
  let state = {};
  try {
    const usnap = await userRef.get();
    const ud = usnap.exists ? (usnap.data() || {}) : {};
    if (ud.tracker && typeof ud.tracker === "object") state = ud.tracker;
  } catch (e) {}
  if (!state || !state.date) {
    const st = await userRef.collection("tracker").doc("state").get();
    if (!st.exists) { note(`- user ${userRef.id}: no tracker state`); continue; }
    state = st.data() || {};
  }
  STATUS.states++;
  note(`- user ${userRef.id}: state date=${state.date} chosen=${state.chosen || "?"} posted=${state.postedOn || "-"}`);
  if (!state.message || !state.date) continue;

  const set = await userRef.collection("settings").doc("reminders").get();
  const cfg = set.exists ? (set.data() || {}) : {};
  if (!cfg.chatId) { note(`- user ${userRef.id}: no chatId in settings`); continue; }
  note(`- chatId ${cfg.chatId}`);

  const now = nowIn(cfg.tz);
  const fresh = state.date === now.date;
  const dailyAt = SEND_AFTER || windowFor(now.date, 19 * 60, 21 * 60);
  if (!FORCE && (!fresh || state.postedOn === state.date || now.minutes < dailyAt)) continue;

  if (DRY) { note(`- would send (dry) type=${state.chosen || "stats"} to ${cfg.chatId}`); console.log(`--- would send to ${userRef.id} ---\n${state.message}`); continue; }

  // النوع المختار لليوم: الإحصائيات أو آخر اليوم أو أي نوع تاني جهزه التطبيق
  const pick = state.chosen && state.msgs && state.msgs[state.chosen] ? state.msgs[state.chosen] : state.message;
  const r = await tg(BOT, "sendMessage", { chat_id: cfg.chatId, text: pick, disable_web_page_preview: true });
  if (r.ok) {
    await st.ref.set({ postedOn: state.date, postedType: state.chosen || "stats", postedAt: Date.now() }, { merge: true });
    sent++;
    console.log(`user ${userRef.id}: sent ok`); note(`- SENT to ${cfg.chatId}`);
  } else {
    console.warn(`user ${userRef.id}: send failed ${r.status} ${r.desc}`); note(`- FAILED to ${cfg.chatId}: ${r.status} ${r.desc}`);
  }
}
// رسالة آخر اليوم: بتتبعت بعد ٩:٣٠ بالليل، ومش بتشتغل غير لما eodOn تبقى true
const EOD_AFTER = Number(process.env.EOD_AFTER_MIN || 0);
let eodSent = 0;
if (process.env.EOD_ON !== "false") {
  for (const userRef of await db.collection("users").listDocuments()) {
    const st = await userRef.collection("tracker").doc("state").get();
    if (!st.exists) continue;
    const state = st.data() || {};
    if (!state.messageEod || state.eodOn !== true) continue;
    const set = await userRef.collection("settings").doc("reminders").get();
    const cfg = set.exists ? (set.data() || {}) : {};
    if (!cfg.chatId) continue;
    const now = nowIn(cfg.tz);
    const eodAt = EOD_AFTER || windowFor(now.date, 21 * 60 + 15, 22 * 60 + 30);
    if (!FORCE && (state.date !== now.date || state.eodPostedOn === state.date || now.minutes < eodAt)) continue;
    if (DRY) { console.log(`--- would send EOD to ${userRef.id} ---`); continue; }
    const r = await tg(BOT, "sendMessage", { chat_id: cfg.chatId, text: state.messageEod, disable_web_page_preview: true });
    if (r.ok) { await st.ref.set({ eodPostedOn: state.date, eodPostedAt: Date.now() }, { merge: true }); eodSent++; console.log(`user ${userRef.id}: eod sent`); note(`- EOD sent to ${cfg.chatId}`); }
    else console.warn(`user ${userRef.id}: eod failed ${r.status} ${r.desc}`);
  }
}
// رسالة ولي الأمر: نسبة المذاكرة بس على شكل نجوم — كل مستقبل لوحده، والفشل مبيوقفش الباقي
const GUARD_AFTER = Number(process.env.GUARD_AFTER_MIN || 21 * 60);
let guardSent = 0;
for (const userRef of await db.collection("users").listDocuments()) {
  const st = await userRef.collection("tracker").doc("state").get();
  if (!st.exists) continue;
  const state = st.data() || {};
  if (state.guardianOn === false) continue;
  if (!state.guardianText || !Array.isArray(state.guardians) || !state.guardians.length) continue;
  const now = nowIn("Africa/Cairo");
  if (!FORCE && (state.date !== now.date || state.guardPostedOn === state.date || now.minutes < GUARD_AFTER)) continue;

  const ok = [], failed = [];
  for (const id of state.guardians) {
    if (DRY) { ok.push(String(id)); continue; }
    const r = await tg(BOT, "sendMessage", { chat_id: String(id), text: state.guardianText });
    if (r.ok) { ok.push(String(id)); guardSent++; note(`- guardian OK ${id}`); }
    else { failed.push(String(id)); console.warn(`guardian ${id}: ${r.status} ${r.desc}`); note(`- guardian FAILED ${id}: ${r.status} ${r.desc}`); }
  }
  if (!DRY) await st.ref.set({ guardPostedOn: state.date, guardianReport: { date: state.date, ok, failed } }, { merge: true });
  console.log(`user ${userRef.id}: guardian ok=${ok.length} failed=${failed.length}`);
}
console.log(`done. summaries sent: ${sent}, end-of-day sent: ${eodSent}, guardian sent: ${guardSent}`);
STATUS.sent = sent; STATUS.eod = eodSent; STATUS.guardian = guardSent;
try {
  const { writeFileSync } = await import("node:fs");
  writeFileSync("tracker/status.json", JSON.stringify(STATUS, null, 2));
} catch (e) {}
note("");
note("```json");
note(JSON.stringify(STATUS));
note("```");
note("");
note(`**totals**: summaries ${sent}, end-of-day ${eodSent}, guardian ${guardSent}`);
