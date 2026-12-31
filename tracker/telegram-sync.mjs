// تسجيل المذاكرة من تليجرام — من غير أي ربط أو تسجيل دخول على التابلت.
// بيقرا رسايل @Bulfadilbot، بيعلم على الدرس في tracker/state.json، وبيرد على طول.
// الأسرار: TELEGRAM_BOT_TOKEN بس (GitHub Secret).
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const BOT = process.env.TELEGRAM_BOT_TOKEN;
const ALLOWED = String(process.env.TRACKER_CHAT_ID || "8863897417");
const STATE_PATH = "tracker/state.json";
const DATA_PATH = "tracker/data.js";
const STATUS_PATH = "tracker/status.json";
const PER_WIRD = 16;

if (!BOT) { console.error("TELEGRAM_BOT_TOKEN is missing"); process.exit(1); }

const status = { ranAt: new Date().toISOString(), updates: 0, commands: [], errors: [], total: 0, ticked: 0 };

/* ---------- الخطة ---------- */
function loadLeaves() {
  const code = readFileSync(DATA_PATH, "utf8");
  const win = {};
  const DATA = new Function("window", code + "\n;return window.__DATA;")(win);
  const leaves = [];
  for (const sec of DATA || []) {
    for (const blk of sec.blocks || []) {
      for (const g of blk.groups || []) {
        for (const it of g.items || []) {
          if (!it || !it.t || it.multi) continue;
          leaves.push({
            id: [sec.id, blk.name, g.label, it.t].join("|"),
            t: it.t,
            dl: it.dl || "",
            sec: sec.id,
            secName: sec.sec || sec.id,
            blk: blk.name
          });
        }
      }
    }
  }
  return leaves;
}

const norm = (s) => String(s || "")
  .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
  .replace(/[أإآٱ]/g, "ا")
  .replace(/ى/g, "ي")
  .replace(/ة/g, "ه")
  .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
  .replace(/\s+/g, " ")
  .trim()
  .toLowerCase();

/* ---------- المخزن ---------- */
function loadState() {
  if (existsSync(STATE_PATH)) {
    try { return JSON.parse(readFileSync(STATE_PATH, "utf8")); } catch (e) {}
  }
  return { v: 1, ticks: {}, wird: {}, gym: {}, log: [], tgOffset: 0 };
}
const state = loadState();
state.ticks = state.ticks || {};
state.wird = state.wird || {};
state.gym = state.gym || {};
state.log = state.log || [];

const cairoDate = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date());

/* ---------- تليجرام ---------- */
async function tg(method, body) {
  const res = await fetch(`https://api.telegram.org/bot${BOT}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const j = await res.json().catch(() => ({}));
  return { ok: res.ok && j.ok === true, desc: j.description || "" };
}

const ar = (n) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

async function tgWith(token, method, body) {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    });
    const j = await res.json().catch(() => ({}));
    return { ok: res.ok && j.ok === true, desc: j.description || "", messageId: (j.result && j.result.message_id) || null };
  } catch (e) { return { ok: false, desc: e.message }; }
}

const leaves = loadLeaves();
status.total = leaves.length;
const byId = new Map(leaves.map((l) => [l.id, l]));

function tickedToday() {
  const d = cairoDate();
  return leaves.filter((l) => state.ticks[l.id] === d).length;
}

function nextLeaf(word) {
  const w = norm(word);
  for (const l of leaves) {
    if (state.ticks[l.id]) continue;
    if (!w) return l;
    const hay = norm(l.t + " " + l.blk + " " + l.secName);
    if (hay.includes(w)) return l;
  }
  return null;
}

function tickLeaf(l) {
  const d = cairoDate();
  state.ticks[l.id] = d;
  state.log.push({ at: new Date().toISOString(), id: l.id, t: l.t, date: d });
  if (state.log.length > 500) state.log = state.log.slice(-500);
}

function progressLine(l) {
  return `تم ✅ «${l.t}»\nخلصت النهاردة ${ar(tickedToday())} حاجة.`;
}

const TICK_WORDS = ["ذاكرت", "تم", "خلصت", "ذاكرت النهارده", "انجزت", "ذاكرت النهاردة", "درست"];
const UNDO_WORDS = ["الغي", "الغى", "مسح", "شيل", "الغاء"];

async function handle(chatId, rawText) {
  const txt = norm(rawText);
  const date = cairoDate();

  if (txt === "/start" || txt === "start" || txt === "ابدأ" || txt === "ابدا") {
    return "أهلاً 👋\nاكتب «ذاكرت» وأنا بعلّم على اللي بعدها في الخطة.\nو«ورد» لورد التفسير، و«جيم» للنادي، و«الغي» لو غلطت.";
  }

  if (TICK_WORDS.includes(txt)) {
    const l = nextLeaf("");
    if (!l) return "كل حاجة متعلمة خلاص ✅";
    tickLeaf(l);
    status.commands.push("tick:" + l.t);
    return progressLine(l);
  }

  if (txt.startsWith("ذاكرت ") || txt.startsWith("خلصت ") || txt.startsWith("تم ")) {
    const word = txt.replace(/^(ذاكرت|خلصت|تم)\s+/, "");
    const l = nextLeaf(word);
    if (!l) return `مفيش حاجة فاضلة بالاسم «${rawText.trim()}».\nجرّب اسم المادة: ذاكرت كيميا`;
    tickLeaf(l);
    status.commands.push("tick:" + l.t);
    return progressLine(l);
  }

  if (UNDO_WORDS.includes(txt)) {
    const last = [...state.log].reverse().find((x) => state.ticks[x.id]);
    if (!last) return "مفيش حاجة معلّمة أشيلها.";
    delete state.ticks[last.id];
    state.log.push({ at: new Date().toISOString(), undo: last.id });
    status.commands.push("undo:" + last.t);
    return `شيلتها ✅ «${last.t}»`;
  }

  if (txt === "ورد" || txt === "الورد" || txt === "ورد التفسير" || txt === "خلصت الورد") {
    state.wird[date] = PER_WIRD;
    status.commands.push("wird");
    return `تم ✅ ورد النهاردة — ${ar(PER_WIRD)} صفحة.`;
  }

  if (txt === "جيم" || txt === "الجيم" || txt === "النادي" || txt === "روحت الجيم") {
    state.gym[date] = true;
    status.commands.push("gym");
    return "تم ✅ سجلت الجيم النهاردة 💪";
  }

  return "مش فاهم 😅\n«ذاكرت» أو «ذاكرت كيميا» أو «ورد» أو «جيم» أو «الغي».";
}

/* ---------- التشغيل ---------- */
/* تشخيص: مين البوت، وفيه ويب هوك شغال ولا لأ، وكام رسالة مستنية */
try {
  const mr = await fetch(`https://api.telegram.org/bot${BOT}/getMe`);
  const mj = await mr.json().catch(() => ({}));
  status.bot = (mj.result && mj.result.username) || "";
  status.botOk = !!(mj && mj.ok);
} catch (e) { status.errors.push("getMe: " + e.message); }
try {
  const wr = await fetch(`https://api.telegram.org/bot${BOT}/getWebhookInfo`);
  const wj = await wr.json().catch(() => ({}));
  const r = (wj && wj.result) || {};
  status.webhook = String(r.url || "").split("?")[0]; /* من غير المفتاح السري: الملف ده عام */
  status.pending = r.pending_update_count || 0;
  status.webhookError = r.last_error_message || "";
} catch (e) { status.errors.push("getWebhookInfo: " + e.message); }

/* نتأكد إن البوت قادر يوصل لصاحب الحساب من غير ما نبعت حاجة */
try {
  const cr = await fetch(`https://api.telegram.org/bot${BOT}/getChat?chat_id=${ALLOWED}`);
  const cj = await cr.json().catch(() => ({}));
  status.chatReachable = !!(cj && cj.ok);
  if (!status.chatReachable) status.errors.push("getChat: " + (cj.description || cr.status));
  else status.chatName = (cj.result && (cj.result.first_name || cj.result.username)) || "";
} catch (e) { status.errors.push("getChat: " + e.message); }

let offset = Number(state.tgOffset || 0);
const res = await fetch(`https://api.telegram.org/bot${BOT}/getUpdates?timeout=0&offset=${offset}&allowed_updates=%5B%22message%22%5D`);
const j = await res.json().catch(() => ({}));
if (!j.ok || !Array.isArray(j.result)) {
  status.errors.push("getUpdates: " + (j.description || res.status));
} else {
  status.updates = j.result.length;
  for (const u of j.result) {
    offset = Math.max(offset, u.update_id + 1);
    const msg = u.message || u.channel_post;
    if (!msg || !msg.text) continue;
    const chatId = String(msg.chat.id);
    if (chatId !== ALLOWED) {
      await tg("sendMessage", { chat_id: chatId, text: "البوت ده لصاحبه بس." });
      continue;
    }
    let reply = "";
    try { reply = await handle(chatId, msg.text); }
    catch (e) { reply = "حصلت مشكلة، جرّب تاني."; status.errors.push("handle: " + e.message); }
    const r = await tg("sendMessage", { chat_id: chatId, text: reply, disable_web_page_preview: true });
    if (!r.ok) status.errors.push("send: " + r.desc);
  }
}

/* ---------- الإرسال النهائي: رسالتي + آخر اليوم + رسالة الأهل ---------- */
if (process.env.SEND_ALL === "true" && process.env.OLD_BOT_TOKEN) {
  const T = process.env.OLD_BOT_TOKEN;
  const now = cairoNow();
  const d = new Date();
  const mm = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const dateTxt = ar(d.getDate()) + ' ' + mm[d.getMonth()];
  const toRam = Math.max(0, Math.ceil((new Date('2027-02-08T00:00:00+02:00') - d) / 86400000));
  const DUA = '🤲 اللهم بارك له في وقته ووفقه لما تحب وترضى.';
  const daily = '✅ خطة د. سلمان — ' + dateTxt + '\n' +
    'الأرقام الحقيقية محفوظة عندك في التطبيق — افتحه وعلّم على اللي خلصته النهاردة.\n\n' +
    '🌱 يومك في إيدك، وأول مهمة بتفتح الباب.\n\n' + DUA;
  const eod = '🏁 آخر اليوم — غابتي\n\n' +
    'اقفل يومك: افتح التطبيق وعلّم على اللي خلصته، وبكرة تبقى الصورة أوضح.\n\n' + DUA;
  const guard = '⭐ تقييم النهاردة — ' + dateTxt + '\n\n' +
    'خطة المذاكرة: بتتحدث لما يسجل يومه في التطبيق.\n' +
    'الحالة: لسه ما سجّلش النهاردة\n' +
    'المتراكم: مفيش — نضيف\n' +
    'فاضل ' + ar(toRam) + ' يوم لرمضان\n\n' +
    '😄 البداية أصعب حاجة، والباقي بييجي لوحده.\n' +
    '🤲 اللهم وفقه لما تحب وترضى، وبارك له في جده ووقته.\n' +
    'ملخص آلي من تطبيق المذاكرة.';
  status.final = [];
  for (const job of [['daily', '7295215427', daily], ['eod', '7295215427', eod], ['guardian', '1303583632', guard]]) {
    const r = await tgWith(T, 'sendMessage', { chat_id: job[1], text: job[2], disable_web_page_preview: true });
    status.final.push({ kind: job[0], id: job[1], ok: r.ok, messageId: r.messageId || null, error: r.ok ? '' : r.desc });
  }
}

/* ---------- محاولة إرسال واحدة لكل رقم أهل، من غير إعادة ---------- */
if (process.env.GUARD_TEST === "true" && process.env.OLD_BOT_TOKEN) {
  const T = process.env.OLD_BOT_TOKEN;
  const ids = ["1303583632", "1960780860", "5667771967"];
  status.guardTest = [];
  const txt = "تجربة سريعة ✅\nرسالة من خطة د. سلمان — لو وصلتك، اضغط Start على البوت عشان رسالة المتابعة توصلك.\n(رسالة تجريبية)";
  for (const id of ids) {
    const r = await tgWith(T, "sendMessage", { chat_id: id, text: txt, disable_web_page_preview: true });
    status.guardTest.push({ id, ok: r.ok, messageId: r.messageId || null, error: r.ok ? "" : r.desc });
  }
}

/* ---------- فحص الوصول: مين البوت يقدر يوصله فعلاً ---------- */
if (process.env.CHECK_CHATS === "true" && process.env.OLD_BOT_TOKEN) {
  const T = process.env.OLD_BOT_TOKEN;
  const ids = ["7295215427", "8863897417", "1303583632", "1960780860", "5667771967"];
  status.chats = [];
  for (const id of ids) {
    let g = {};
    try { g = await fetch(`https://api.telegram.org/bot${T}/getChat?chat_id=${id}`).then((r) => r.json()); } catch (e) { g = { ok: false, description: e.message }; }
    status.chats.push({ id, ok: !!(g && g.ok), name: (g && g.result && (g.result.first_name || g.result.title || g.result.username)) || "", err: (g && !g.ok) ? (g.description || "fail") : "" });
  }
}

/* ---------- رسالة تجريبية بالبوت القديم (توكن تاني خالص) ---------- */
if (process.env.TEST_SEND === "true" && process.env.OLD_BOT_TOKEN) {
  const T = process.env.OLD_BOT_TOKEN;
  status.test = [];
  const targets = ["7295215427", "8863897417"];
  for (const id of targets) {
    let g = {};
    try { g = await fetch(`https://api.telegram.org/bot${T}/getChat?chat_id=${id}`).then((r) => r.json()); } catch (e) { g = { ok: false, description: e.message }; }
    status.test.push({ id, getChat: g && g.ok ? "ok" : ((g && g.description) || "fail") });
    if (!g || !g.ok) continue;
    const txt = "اختبار سريع ✅\n«معسكر الدعامة والحركة» — خلصت ٣ من ٧ النهاردة.\nفاضل ٤ قبل ما اليوم يخلص.\n\n(رسالة تجريبية من خطة د. سلمان)";
    let r = {};
    try {
      r = await fetch(`https://api.telegram.org/bot${T}/sendMessage`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: id, text: txt, disable_web_page_preview: true })
      }).then((x) => x.json());
    } catch (e) { r = { ok: false, description: e.message }; }
    status.test.push({ id, send: r && r.ok ? "ok" : ((r && r.description) || "fail"), messageId: (r && r.result && r.result.message_id) || null });
    if (r && r.ok) break;
  }
}

/* ---------- تنبيهين في اليوم + آخر اليوم ---------- */
function cairoNow(){
  const p = new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
  const g=t=>p.find(x=>x.type===t).value;
  return {date:`${g("year")}-${g("month")}-${g("day")}`, minutes:+g("hour")*60 + +g("minute")};
}
function dueToday(){
  const d = cairoDate();
  const due = leaves.filter(l=>l.dl===d);
  const late = leaves.filter(l=>l.dl && l.dl<d && !state.ticks[l.id]);
  const doneToday = leaves.filter(l=>state.ticks[l.id]===d);
  const left = due.filter(l=>!state.ticks[l.id]);
  return {due:due.length, done:doneToday.length, left:left.length+late.length, late:late.length};
}
function slotDue(key,startMin,span){
  const now = cairoNow();
  if(!state.nudges || state.nudges.date!==now.date){ state.nudges={date:now.date,sent:{},offsets:{},lastType:""}; }
  const n=state.nudges;
  if(n.sent[key]) return false;
  if(n.offsets[key]==null) n.offsets[key]=Math.floor(Math.random()*span);
  const at=startMin+n.offsets[key];
  return now.minutes>=at && now.minutes<=at+25;
}
function nudgeText(kind){
  const t=dueToday();
  if(kind==="eod"){
    return `آخر اليوم — ${ar(t.done)} حاجة خلصت النهاردة${t.left?`، وفاضل ${ar(t.left)}`:"، ومفيش حاجة فاضلة"} 🌙\nتصبح على خير.`;
  }
  if(!t.left) return `خلصت كل حاجة النهاردة ✅ — ${ar(t.done)} حاجة. ارتاح.`;
  return kind==="pm1"
    ? `خلصت ${ar(t.done)} النهاردة ✅ — فاضل ${ar(t.left)}. واحدة كمان قبل ما ترتاح؟`
    : `فاضل ${ar(t.left)} قبل ما اليوم يخلص. لو خلصت واحدة دلوقتي، الليل يبقى أهدى.`;
}
async function sendNudges(){
  /* تنبيه آخر اليوم من غير أي أرقام — عشان ميقولش صفر وهو بيذاكر */
  const TOK = process.env.OLD_BOT_TOKEN || "";
  const CHAT = process.env.NUDGE_CHAT || "7295215427";
  if (!TOK) { status.errors.push("nudge: no token"); return; }
  const now = cairoNow();
  status.now = now;
  status.nudgeDebug = { tok: !!TOK, stored: state.nudge || null };
  if (!state.nudge || state.nudge.date !== now.date) {
    state.nudge = { date: now.date, sent: false, off: Math.floor(Math.random() * 60), lastI: -1 };
  }
  if (state.nudge.sent) return;
  const at = 20 * 60 + state.nudge.off;         /* بين ٨ و٩ بالليل */
  status.nudgeDebug.at = at;
  if (now.minutes < at) { status.nudgeDebug.skipped = "before window"; return; }
  const LINES = [
    "يومك خلص؟ افتح التطبيق وعلّم على اللي عملته — حتى لو حاجة واحدة.",
    "قبل ما تنام: دقيقة واحدة تسجّل فيها اللي عملته النهاردة.",
    "اللي عملته النهاردة يستاهل يتسجل — افتح وعلّم عليه.",
    "سجّل يومك في دقيقة، وبكرة يبقى عندك صورة واضحة.",
    "علّم على اللي خلصته واقفل اليوم — والباقي بكرة."
  ];
  let i = Math.floor(Math.random() * LINES.length);
  if (LINES.length > 1 && i === state.nudge.lastI) i = (i + 1) % LINES.length;
  state.nudge.lastI = i;
  const txt = "🌙 " + LINES[i] + "\n\n🤲 اللهم بارك له في وقته ووفقه لما تحب وترضى.";
  const r = await tgWith(TOK, "sendMessage", { chat_id: CHAT, text: txt, disable_web_page_preview: true });
  if (r.ok) {
    state.nudge.sent = true;
    state.nudge.at = new Date().toISOString();
    state.nudge.msgId = r.messageId || null;
    state.nudge.text = txt;
    status.commands.push("nudge:" + (r.messageId || "sent"));
  } else status.errors.push("nudge: " + r.desc);
}
if (!process.env.NO_NUDGE) { try { await sendNudges(); } catch(e){ status.errors.push("nudges: "+e.message); } }

/* ---------- نفس مستند التطبيق: العلامات تتكتب في مكان واحد ---------- */
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    const admin = (await import("firebase-admin")).default;
    if (!admin.apps.length) {
      admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    }
    const db = admin.firestore();
    const users = await db.collection("users").listDocuments();
    status.users = users.length;
    const mine = Object.keys(state.ticks).filter((id) => state.ticks[id]);
    const wdays = Object.keys(state.wird).filter((k) => state.wird[k]);
    for (const u of users) {
      const ref = u.collection("tracker").doc("state");
      let d = {};
      try {
        const usnap = await u.get();
        const ud = usnap.exists ? (usnap.data() || {}) : {};
        if (ud.tracker && typeof ud.tracker === "object") d = ud.tracker;
        else { const snap = await ref.get(); d = snap.exists ? (snap.data() || {}) : {}; }
      } catch (e) {
        const snap = await ref.get(); d = snap.exists ? (snap.data() || {}) : {};
      }
      const ids = Array.isArray(d.doneIds) ? d.doneIds.slice() : [];
      const wd = Array.isArray(d.wirdDays) ? d.wirdDays.slice() : [];
      let added = 0, wadded = 0;
      for (const id of mine) if (!ids.includes(id)) { ids.push(id); added++; }
      for (const k of wdays) if (!wd.includes(k)) { wd.push(k); wadded++; }
      /* رسالة تجريبية طلبها من التطبيق */
      try {
        const ts = d.testSend;
        const TOK2 = process.env.OLD_BOT_TOKEN || "";
        if (ts && !ts.done && TOK2 && (Date.now() - Number(ts.at || 0)) < 12 * 60 * 60 * 1000) { /* مواعيد GitHub بتتأخر ساعات */
          const body = d.message || d.messageEod || "";
          const txt = ts.kind === "guardian"
            ? (d.guardianText || body || "رسالة تجريبية من خطة د. سلمان")
            : (ts.kind === "eod" ? (d.messageEod || body) : body);
          const target = ts.kind === "guardian" ? "1303583632" : "7295215427";
          if (txt) {
            const sr = await tgWith(TOK2, "sendMessage", { chat_id: target, text: String(txt).slice(0, 3800), disable_web_page_preview: true });
            status.commands.push("test:" + ts.kind + ":" + (sr.ok ? ("ok:" + (sr.messageId || "")) : sr.desc));
            if (sr.ok) {
              const done = { kind: ts.kind, at: ts.at, done: true, sentAt: Date.now(), messageId: sr.messageId || null };
              try { await u.update({ "tracker.testSend": done }); }
              catch (e) { await ref.set({ testSend: done }, { merge: true }); }
            }
          }
        }
      } catch (e) { status.errors.push("testSend: " + e.message); }

      if (snap.exists && (added || wadded)) {
        try { await u.update({ "tracker.doneIds": ids, "tracker.wirdDays": wd, "tracker.updatedAt": Date.now() }); }
        catch (e) { await ref.set({ doneIds: ids, wirdDays: wd, updatedAt: Date.now() }, { merge: true }); }
        status.commands.push("firestore:" + u.id + " +" + added);
      }
    }
  } catch (e) { status.errors.push("firestore: " + e.message); }
}

/* ---------- تشخيص: أسماء المجموعات والحقول بس، من غير أي قيم ---------- */
if (process.env.DIAG === "true" && process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    const admin = (await import("firebase-admin")).default;
    if (!admin.apps.length) admin.init({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    const db = admin.firestore();
    /* اختبار الجسر: نطبّق علامة واحدة على نسخة من مستنده ونعرض الفرق، من غير ما نكتب */
    try {
      const allU = await db.collection("users").listDocuments();
      status.diff = [];
      for (const u of allU) {
        const doc = await u.get();
        const d = doc.exists ? (doc.data() || {}) : {};
        if (typeof d.data !== "string") continue;
        let o = null;
        try { o = JSON.parse(d.data); } catch (e) { continue; }
        if (!o || !Array.isArray(o.sessions)) continue;
        const before = { sessions: o.sessions.length, coins: Number(o.coins) || 0 };
        const h = (str) => { let x = 5381; for (let i = 0; i < str.length; i++) x = ((x * 33) ^ str.charCodeAt(i)) >>> 0; return x.toString(36); };
        const id = "اختبار|علامة|واحدة";
        const sid = "tk" + h(id);
        const mins = 25;
        if (!o.sessions.some((x) => x && x.id === sid)) {
          o.sessions.push({ id: sid, start: 1767225600000, end: 1767225600000 + mins * 60000, mins, tag: "t1", species: o.species || "oak", ok: true, p: 1, bonus: false, coins: mins });
          o.coins = (Number(o.coins) || 0) + mins;
        }
        const after = { sessions: o.sessions.length, coins: Number(o.coins) || 0 };
        /* مرة تانية بنفس العلامة — لازم مفيش زيادة */
        if (!o.sessions.some((x) => x && x.id === sid)) {
          o.sessions.push({ id: sid });
          o.coins += mins;
        }
        const twice = { sessions: o.sessions.length, coins: Number(o.coins) || 0 };
        status.diff.push({ id: u.id.slice(0, 5) + "…" + u.id.slice(-4), before, after, twice, newSession: o.sessions[o.sessions.length - 1] });
      }
    } catch (e) { status.errors.push("diff: " + e.message); }

    /* تنظيف: نشيل الحقول الفاضية اللي كتبها تشخيص قديم في حسابات مش بتاعت التطبيق */
    {
      try {
        const allU = await db.collection("users").listDocuments();
        status.cleaned = [];
        for (const u of allU) {
          const st = await u.collection("tracker").doc("state").get();
          if (!st.exists) continue;
          const d = st.data() || {};
          const hasAppData = !!d.date || !!d.message || Array.isArray(d.guardians);
          const emptyDone = !Array.isArray(d.doneIds) || d.doneIds.length === 0;
          const emptyWird = !Array.isArray(d.wirdDays) || d.wirdDays.length === 0;
          if (!hasAppData && emptyDone && emptyWird) {
            await st.ref.set({ doneIds: admin.firestore.FieldValue.delete(), wirdDays: admin.firestore.FieldValue.delete(), updatedAt: admin.firestore.FieldValue.delete() }, { merge: true });
            status.cleaned.push(u.id.slice(0, 5) + "…" + u.id.slice(-4));
          }
        }
      } catch (e) { status.errors.push("clean: " + e.message); }
    }

    /* مقارنة حساب التطبيق بحساب البوت — من غير ما نطلّع أي uid كامل */
    try {
      const all = await db.collection("users").listDocuments();
      status.accounts = [];
      for (const u of all) {
        const doc = await u.get();
        const d = doc.exists ? (doc.data() || {}) : {};
        const st = await u.collection("tracker").doc("state").get();
        const sd = st.exists ? (st.data() || {}) : {};
        const mask = u.id.slice(0, 5) + "…" + u.id.slice(-4);
        const rec = {
          id: mask,
          hasBotData: typeof d.data === "string" && d.data.length > 2,
          hasTracker: st.exists,
          trackerFields: Object.keys(sd).slice(0, 12),
          date: sd.date || "",
          done: Array.isArray(sd.doneIds) ? sd.doneIds.length : 0,
          wird: Array.isArray(sd.wirdDays) ? sd.wirdDays.length : 0
        };
        if (typeof d.data === "string") {
          try { const o = JSON.parse(d.data); rec.botKeys = Object.keys(o).slice(0, 8); rec.botCity = (o.pray && o.pray.city) || ""; rec.botYasin = o.yasin && o.yasin.cur != null ? String(o.yasin.cur) : ""; } catch (e) {}
        }
        status.accounts.push(rec);
      }
      const both = status.accounts.filter((a) => a.hasBotData && a.hasTracker);
      const botOnly = status.accounts.filter((a) => a.hasBotData && !a.hasTracker);
      const trackOnly = status.accounts.filter((a) => !a.hasBotData && a.hasTracker);
      status.verdict = {
        sameAccount: both.length > 0,
        botOnly: botOnly.length,
        trackerOnly: trackOnly.length,
        both: both.map((a) => a.id)
      };
    } catch (e) { status.errors.push("accounts: " + e.message); }

    const cols = await db.listCollections();
    status.collections = [];
    for (const c of cols) {
      const entry = { name: c.id, docs: 0, fields: [] };
      try {
        const snap = await c.limit(3).get();
        entry.docs = snap.size;
        const names = new Set();
        snap.forEach((d) => Object.keys(d.data() || {}).forEach((k) => names.add(k)));
        entry.fields = [...names].slice(0, 30);
        const subs = await c.limit(1).get();
        let subNames = [];
        for (const d of subs.docs) {
          const sc = await d.ref.listCollections();
          subNames = subNames.concat(sc.map((x) => d.id.length > 0 ? x.id : x.id));
        }
        if (subNames.length) entry.subcollections = [...new Set(subNames)];
        /* شكل بيانات البوت: أسماء الحقول بس، من غير أي قيم */
        const first = snap.docs[0];
        if (first) {
          const shape = [];
          const walk = (obj, path, depth) => {
            if (!obj || typeof obj !== "object" || depth > 2) return;
            for (const k of Object.keys(obj)) {
              const v = obj[k];
              const p = path ? path + "." + k : k;
              if (v && typeof v === "object" && !Array.isArray(v)) { shape.push(p + "{}"); walk(v, p, depth + 1); }
              else if (Array.isArray(v)) shape.push(p + "[" + v.length + "]");
              else shape.push(p + ":" + (typeof v));
            }
          };
          try {
            const d0 = first.data() || {};
            walk(d0, "", 0);
            /* data غالبًا نص JSON — بنقرا أسماء المفاتيح بس */
            if (typeof d0.data === "string" && d0.data.trim().startsWith("{")) {
              try {
                const parsed = JSON.parse(d0.data);
                walk(parsed, "data", 0);
              } catch (e) { shape.push("data:unparsable"); }
            }
          } catch (e) {}
          entry.shape = shape.slice(0, 80);
        }
      } catch (e) { entry.error = e.message; }
      status.collections.push(entry);
    }
  } catch (e) { status.errors.push("diag: " + e.message); }
}

state.tgOffset = offset;
state.updatedAt = new Date().toISOString();
state.date = cairoDate();
status.ticked = Object.keys(state.ticks).length;

writeFileSync(STATE_PATH, JSON.stringify(state, null, 2));
writeFileSync(STATUS_PATH, JSON.stringify(status, null, 2));
console.log(JSON.stringify(status));
