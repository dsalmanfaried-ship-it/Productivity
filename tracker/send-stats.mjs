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

// ما نبعتهوش قبل ٨ بالليل: الملخص بيبقى مفيد آخر اليوم
const SEND_AFTER = Number(process.env.SEND_AFTER_MIN || 20 * 60);

let sent = 0;
for (const userRef of await db.collection("users").listDocuments()) {
  const st = await userRef.collection("tracker").doc("state").get();
  if (!st.exists) continue;
  const state = st.data() || {};
  if (!state.message || !state.date) continue;

  const set = await userRef.collection("settings").doc("reminders").get();
  const cfg = set.exists ? (set.data() || {}) : {};
  if (!cfg.chatId) { console.log(`user ${userRef.id}: no chatId, skipped`); continue; }

  const now = nowIn(cfg.tz);
  const fresh = state.date === now.date;
  if (!FORCE && (!fresh || state.postedOn === state.date || now.minutes < SEND_AFTER)) continue;

  if (DRY) { console.log(`--- would send to ${userRef.id} ---\n${state.message}\n${state.messageEod ? "\n[EOD]\n" + state.messageEod : ""}`); continue; }

  const r = await tg(BOT, "sendMessage", { chat_id: cfg.chatId, text: state.message, disable_web_page_preview: true });
  if (r.ok) {
    await st.ref.set({ postedOn: state.date, postedAt: Date.now() }, { merge: true });
    sent++;
    console.log(`user ${userRef.id}: sent ok`);
  } else {
    console.warn(`user ${userRef.id}: send failed ${r.status} ${r.desc}`);
  }
}
// رسالة آخر اليوم: بتتبعت بعد ٩:٣٠ بالليل، ومش بتشتغل غير لما eodOn تبقى true
const EOD_AFTER = Number(process.env.EOD_AFTER_MIN || 21 * 60 + 30);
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
    if (!FORCE && (state.date !== now.date || state.eodPostedOn === state.date || now.minutes < EOD_AFTER)) continue;
    if (DRY) { console.log(`--- would send EOD to ${userRef.id} ---`); continue; }
    const r = await tg(BOT, "sendMessage", { chat_id: cfg.chatId, text: state.messageEod, disable_web_page_preview: true });
    if (r.ok) { await st.ref.set({ eodPostedOn: state.date, eodPostedAt: Date.now() }, { merge: true }); eodSent++; console.log(`user ${userRef.id}: eod sent`); }
    else console.warn(`user ${userRef.id}: eod failed ${r.status} ${r.desc}`);
  }
}
console.log(`done. summaries sent: ${sent}, end-of-day sent: ${eodSent}`);
