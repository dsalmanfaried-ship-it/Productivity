// يشتغل كل 5 دقايق من GitHub Actions:
// يبعت التذكيرات (تيليجرام على الرقم اللي المستخدم كتبه + Push المتصفح).
// الأسرار من GitHub Secrets فقط.
import admin from "firebase-admin";

const SA = process.env.FIREBASE_SERVICE_ACCOUNT;
const BOT = process.env.TELEGRAM_BOT_TOKEN;
const FORCE = process.env.FORCE === "true";
// واتساب مجاني عن طريق CallMeBot: لحسابك انت بس (WA_UID = رقم المستخدم بتاعك في Firebase)
const WA_PHONE = (process.env.CALLMEBOT_PHONE || "").replace(/[^\d]/g, "");
const WA_KEY = process.env.CALLMEBOT_APIKEY || "";
const WA_UID = process.env.WA_UID || "";
const WINDOW_MIN = Number(process.env.WINDOW_MIN || 40);
// رابط الموقع (اختياري، GitHub Variable اسمه APP_URL): بيضيف زرار «ابدأ جلسة» تحت رسالة تيليجرام
const APP_URL = /^https:\/\/\S+$/.test(process.env.APP_URL || "") ? process.env.APP_URL : "";
const startButton = () => {
  if (!APP_URL) return {};
  const u = new URL(APP_URL);
  u.searchParams.set("go", "focus");
  return { reply_markup: { inline_keyboard: [[{ text: "🌱 ابدأ جلسة دلوقتي", url: u.href }]] } };
};
const PARALLEL = 10; // كام مستخدم بنعالجهم في نفس الوقت
async function pool(items, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(PARALLEL, items.length) }, async () => {
    while (i < items.length) {
      const item = items[i++];
      try { await fn(item); } // خطأ عند مستخدم ما يوقفش الباقيين
      catch (e) { console.warn(`user ${item.userRef.id}: failed (${e.message})`); process.exitCode = 1; }
    }
  }));
}

if (!SA) { console.error("FIREBASE_SERVICE_ACCOUNT secret is missing"); process.exit(1); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(SA)) });
const db = admin.firestore();

const MOTIV = [
  "حان وقت التركيز 🌳 افتح غابتي وابدأ جلسة جديدة.",
  "شجرتك مستنياك 🌱 جلسة تركيز قصيرة بتفرق.",
  "ابدأ بـ 25 دقيقة بس، والباقي هيسهل 💪",
  "اقفل الموبايل وركّز على مهمة واحدة 🎯",
  "كل جلسة تركيز بتكبّر غابتك 🌳",
  "مذاكرتك النهاردة بتبني نجاحك بكرة 📚",
  "لو أجّلت دلوقتي هتتعب بعدين. ابدأ دلوقتي ⏳",
  "خطوة صغيرة كل يوم، كمّل يا بطل 🌟",
  "شجرة جديدة في انتظارك 🌲 ابدأ جلسة",
  "جلسة تركيز واحدة قبل ما يخلص يومك تكفي 🌙"
];
// أحاديث صحيحة عن العلم والمذاكرة والرزق الطيب [النص، المصدر]
const HADITHS = [
  ["مَن سَلَكَ طَريقًا يَلتَمِسُ فيهِ عِلمًا سَهَّلَ اللهُ لَهُ بِهِ طَريقًا إلى الجَنَّة", "رواه مسلم"],
  ["مَن يُرِدِ اللهُ بِهِ خَيرًا يُفَقِّهْهُ في الدِّين", "متفق عليه"],
  ["طَلَبُ العِلمِ فَريضَةٌ على كُلِّ مُسلِم", "رواه ابن ماجه"],
  ["إذا ماتَ ابنُ آدَمَ انقَطَعَ عَمَلُهُ إلّا مِن ثَلاث: صَدَقَةٍ جارِيَة، أو عِلمٍ يُنتَفَعُ بِه، أو وَلَدٍ صالِحٍ يَدعو لَه", "رواه مسلم"],
  ["إنَّ اللهَ وَمَلائِكَتَهُ وأهلَ السَّماواتِ والأرضِ، حتّى النَّملَةَ في جُحرِها وحتّى الحوتَ، لَيُصَلّونَ على مُعَلِّمِ الناسِ الخَير", "رواه الترمذي"],
  ["فَضلُ العالِمِ على العابِدِ كَفَضلِ القَمَرِ لَيلَةَ البَدرِ على سائِرِ الكَواكِب", "رواه أبو داود والترمذي"],
  ["لا تَزولُ قَدَما عَبدٍ يَومَ القِيامَةِ حتّى يُسألَ عن عُمُرِهِ فيمَ أفناه، وعن عِلمِهِ ماذا عَمِلَ فيه، وعن مالِهِ مِن أينَ اكتَسَبَهُ وفيمَ أنفَقَه", "رواه الترمذي"],
  ["المُؤمِنُ القَوِيُّ خَيرٌ وأحَبُّ إلى اللهِ مِن المُؤمِنِ الضَّعيف، وفي كُلٍّ خَيرٌ. احرِصْ على ما يَنفَعُكَ واستَعِنْ باللهِ ولا تَعجَزْ", "رواه مسلم"],
  ["نِعمَتانِ مَغبونٌ فيهما كَثيرٌ مِن الناس: الصِّحَّةُ والفَراغ", "رواه البخاري"],
  ["أحَبُّ الأعمالِ إلى اللهِ أدوَمُها وإنْ قَلَّ", "متفق عليه"],
  ["اللَّهُمَّ بارِكْ لأُمَّتي في بُكورِها", "رواه أبو داود والترمذي"],
  ["إنَّ اللهَ طَيِّبٌ لا يَقبَلُ إلّا طَيِّبًا", "رواه مسلم"],
  ["ما أكَلَ أحَدٌ طَعامًا قَطُّ خَيرًا مِن أن يَأكُلَ مِن عَمَلِ يَدِه", "رواه البخاري"],
  ["اتَّقوا اللهَ وأجمِلوا في الطَّلَب، فإنَّ نَفسًا لَن تَموتَ حتّى تَستَوفِيَ رِزقَها، فخُذوا ما حَلَّ ودَعوا ما حَرُم", "رواه ابن ماجه"],
  ["لو أنَّكُم تَتَوَكَّلونَ على اللهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُم كما يَرزُقُ الطَّيرَ، تَغدو خِماصًا وتَروحُ بِطانًا", "رواه الترمذي"],
  ["اللَّهُمَّ إنّي أسأَلُكَ عِلمًا نافِعًا، ورِزقًا طَيِّبًا، وعَمَلًا مُتَقَبَّلًا", "رواه ابن ماجه"]
];
const fmtHadith = h => `📖 قال رسول الله ﷺ:\n«${h[0]}»\n— ${h[1]}`;
const pick = a => a[Math.floor(Math.random() * a.length)];
// ---- يوم الجمعة: ذاكر وإنت بتصلي على النبي ﷺ ----
const FRIDAY = [
  "النهاردة الجمعة 🕌 ذاكر وصلّ على النبي ﷺ: اللهم صلِّ وسلّم على نبينا محمد 🤍",
  "📖 قال رسول الله ﷺ:\n«إنَّ مِن أفضلِ أيّامِكُم يومَ الجمعة، فأكثِروا عليَّ مِن الصَّلاةِ فيه، فإنَّ صَلاتَكُم مَعروضَةٌ عَلَيّ»\n— رواه أبو داود",
  "📖 قال رسول الله ﷺ:\n«مَن صَلّى عَلَيَّ صَلاةً صَلّى اللهُ عَلَيهِ بِها عَشرًا»\n— رواه مسلم",
  "جلسة تركيز وإنت بتصلي على النبي ﷺ ⏳ لسانك بيصلّي وإيدك بتذاكر 🌳",
  "يوم الجمعة 🤍 اقرا سورة الكهف، وذاكر جلسة، وأكثر من الصلاة على النبي ﷺ.",
  "اللهم صلِّ وسلّم وبارك على سيدنا محمد 🌿 ابدأ جلسة ذاكر فيها وخلّي لسانك رطب بالصلاة عليه ﷺ."
];
const isFriday = tz => {
  try { return new Intl.DateTimeFormat("en-US", { timeZone: tz || "Africa/Cairo", weekday: "short" }).format(new Date()) === "Fri"; }
  catch (e) { return false; }
};

// ---- فيديوهات تحفيزية قصيرة لمشايخ: روابط بحث يوتيوب (بتجيب أحدث المقاطع) أو روابطك إنت ----
const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
const VIDEOS = [
  ["الشيخ الشعراوي عن طلب العلم", yt("الشعراوي طلب العلم مقطع قصير")],
  ["د. عمر عبد الكافي عن المذاكرة والنجاح", yt("عمر عبد الكافي المذاكرة والنجاح مقطع قصير")],
  ["الشيخ محمد حسان عن علو الهمة", yt("محمد حسان علو الهمة وطلب العلم مقطع قصير")],
  ["د. محمد راتب النابلسي عن فضل العلم", yt("راتب النابلسي فضل طلب العلم مقطع قصير")],
  ["الشيخ نبيل العوضي عن الرزق والتوكل", yt("نبيل العوضي الرزق والتوكل مقطع قصير")]
];
const cleanLinks = v => (Array.isArray(v) ? v : String(v || "").split(/\s+/))
  .map(x => String(x).trim()).filter(x => /^https:\/\/\S{4,300}$/.test(x)).slice(0, 20);
// بيرجع {label,url}: من روابطك لو كتبت، وإلا من القايمة الافتراضية
function pickVideo(cfg) {
  const mine = cleanLinks(cfg.videoLinks);
  if (mine.length) return { label: "فيديو تحفيزي", url: pick(mine) };
  const v = pick(VIDEOS);
  return { label: v[0], url: v[1] };
}
const videoText = v => `🎬 ${v.label}\n${v.url}`;

// cfg.msgKind: mix (افتراضي) | hadith | motivation
function pickMessage(cfg) {
  if (cfg.randomMsg === false && cfg.message) return cfg.message;
  if (cfg.friday !== false && isFriday(cfg.tz)) return pick(FRIDAY);
  const k = cfg.msgKind;
  if (k === "hadith") return fmtHadith(pick(HADITHS));
  if (k === "motivation") return pick(MOTIV);
  return Math.random() < 0.5 ? fmtHadith(pick(HADITHS)) : pick(MOTIV);
}
const hadithOnly = () => fmtHadith(pick(HADITHS));
const toMin = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
const fmtMin = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
// مواعيد بصيغة HH:MM بس (أي قيمة غلط بتتشال)
const cleanTimes = a => (Array.isArray(a) ? a : []).map(String).filter(t => /^([01]\d|2[0-3]):[0-5]\d$/.test(t));
function nowIn(tz) {
  let zone = tz || "Africa/Cairo";
  try { new Intl.DateTimeFormat("en", { timeZone: zone }); } catch (e) { zone = "Africa/Cairo"; }
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date());
  const g = t => parts.find(p => p.type === t).value;
  return { date: `${g("year")}-${g("month")}-${g("day")}`, minutes: +g("hour") * 60 + +g("minute") };
}
function hashSeed(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^= h >>> 16) >>> 0;
}
function rng(seed) {
  let a = hashSeed(seed);
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// نفس الدالة في الموقع وفي السكربت: مواعيد اليوم العشوائية ثابتة لنفس اليوم والمستخدم
function randomTimes(seed, count, startMin, endMin) {
  if (!(endMin > startMin)) { startMin = 540; endMin = 1320; } // فترة غلط: نرجع للافتراضي 9ص-10م
  const r = rng(seed), slot = (endMin - startMin) / count, out = [];
  for (let i = 0; i < count; i++) {
    const a = startMin + Math.floor(slot * i), b = startMin + Math.floor(slot * (i + 1)) - 1;
    out.push(fmtMin(a + Math.floor(r() * Math.max(1, b - a + 1))));
  }
  return out;
}
function todayTimes(cfg, uid) {
  if (cfg.mode === "random") {
    const n = nowIn(cfg.tz);
    const count = Math.min(Math.max(+cfg.count || 3, 1), 8);
    return randomTimes(n.date + "|" + uid, count, toMin(cfg.winStart || "09:00"), toMin(cfg.winEnd || "22:00"));
  }
  return cleanTimes(cfg.times);
}


// ---- إحصائيات المذاكرة (نفس الدالة في الموقع وفي السكربت) ----
const fmtDur = m => {
  m = Math.max(0, Math.round(m));
  const h = Math.floor(m / 60), r = m % 60;
  return h ? (r ? `${h} س ${r} د` : `${h} س`) : `${r} د`;
};
function dayOf(ms, tz) {
  let zone = tz || "Africa/Cairo";
  try { new Intl.DateTimeFormat("en", { timeZone: zone }); } catch (e) { zone = "Africa/Cairo"; }
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(ms));
  const g = t => p.find(x => x.type === t).value;
  return `${g("year")}-${g("month")}-${g("day")}`;
}
function statsFrom(sessions, tz, tagList) {
  const today = dayOf(Date.now(), tz);
  const okDays = new Set(), tagMins = {};
  let todayMin = 0, trees = 0, dead = 0, week = 0;
  const back = i => { const x = new Date(today + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() - i); return x.toISOString().slice(0, 10); };
  const last7 = new Set(Array.from({ length: 7 }, (_, i) => back(i)));
  for (const s of Array.isArray(sessions) ? sessions : []) {
    if (!s || !s.start) continue;
    const d = dayOf(s.start, tz);
    if (s.ok) {
      okDays.add(d);
      if (last7.has(d)) week += +s.mins || 0;
      if (d === today) { todayMin += +s.mins || 0; trees++; tagMins[s.tag] = (tagMins[s.tag] || 0) + (+s.mins || 0); }
    } else if (d === today) dead++;
  }
  let streak = 0, i = okDays.has(today) ? 0 : 1;
  while (okDays.has(back(i))) { streak++; i++; }
  const names = Object.fromEntries((Array.isArray(tagList) ? tagList : []).map(t => [t.id, t.name]));
  const tags = Object.entries(tagMins).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, m]) => [names[id] || "بدون تاج", m]);
  return { today: todayMin, trees, dead, week, streak, tags };
}
function goalHeadline(st, goalMin) {
  const p = st.today / goalMin;
  if (p >= 1) return "🎉 حققت هدفك النهاردة، برافو!";
  if (p >= 0.75) return "🔥 قربت جداً، شوية كمان وتخلّص هدفك!";
  if (p >= 0.5) return "💪 عدّيت نص الهدف، كمّل!";
  if (p > 0) return "🌱 بدايتك حلوة، كمّل على نفس الوتيرة.";
  return "⏳ لسه ما بدأتش النهاردة، جلسة واحدة تكسر الجمود.";
}
function statsText(st, goalMin) {
  const L = ["📊 إحصائيات النهاردة"];
  if (goalMin > 0) {
    const pct = Math.min(100, Math.round(st.today / goalMin * 100));
    const filled = Math.round(pct / 10);
    L.push(`🎯 عملت ${fmtDur(st.today)} من ${fmtDur(goalMin)} (${pct}%)`, `${"🟩".repeat(filled)}${"⬜".repeat(10 - filled)}`);
    if (st.today < goalMin) {
      const rem = goalMin - st.today;
      L.push(`⏳ فاضل: ${fmtDur(rem)} (≈ ${Math.max(1, Math.ceil(rem / 25))} جلسة × 25 د)`);
    }
    L.push(goalHeadline(st, goalMin));
  } else L.push(`⏱ ذاكرت: ${fmtDur(st.today)}`);
  L.push(`🌳 ${st.trees} شجرة` + (st.dead ? `   🥀 ${st.dead} ماتت` : ""));
  for (const [n, m] of st.tags) L.push(`• ${n}: ${fmtDur(m)}`);
  L.push(`🗓 آخر 7 أيام: ${fmtDur(st.week)}`);
  if (st.streak) L.push(`🔥 ${st.streak} يوم ورا بعض`);
  return L.join("\n");
}
function statsShort(st, goalMin) {
  if (!(goalMin > 0)) return `ذاكرت النهاردة ${fmtDur(st.today)}`;
  const pct = Math.min(100, Math.round(st.today / goalMin * 100));
  return `ذاكرت ${fmtDur(st.today)} من ${fmtDur(goalMin)} (${pct}%)` + (st.today >= goalMin ? " ✅" : ` · فاضل ${fmtDur(goalMin - st.today)}`);
}

// توكن البوت: بتاع المستخدم لو كتبه في الإعدادات، وإلا بوت غابتي (GitHub Secret)
const TOKEN_OK = /^\d{6,12}:[A-Za-z0-9_-]{30,60}$/;
const tokenOf = cfg => (TOKEN_OK.test(String(cfg.botToken || "")) ? cfg.botToken : BOT);
const TG_MAX = 4000; // حد تيليجرام 4096 حرف للرسالة
async function tg(method, body, token = BOT, retry = true) {
  if (!token) return { ok: false };
  if (method === "sendMessage" && typeof body?.text === "string" && body.text.length > TG_MAX) body = { ...body, text: body.text.slice(0, TG_MAX - 1) + "…" };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}),
      signal: AbortSignal.timeout(15000)
    });
    const json = await res.json();
    const wait = json.parameters?.retry_after;
    if (!json.ok && json.error_code === 429 && retry && wait <= 10) {
      await new Promise(ok => setTimeout(ok, wait * 1000));
      return tg(method, body, token, false);
    }
    if (!json.ok) console.warn(`Telegram ${method} failed:`, json.description);
    return json;
  } catch (e) { console.warn(`Telegram ${method} error:`, e.message); return { ok: false }; }
}

async function sendWhatsApp(text) {
  try {
    const url = `https://api.callmebot.com/whatsapp.php?phone=${WA_PHONE}&apikey=${encodeURIComponent(WA_KEY)}&text=${encodeURIComponent(text)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    const t = await res.text();
    if (!res.ok) console.warn("WhatsApp (CallMeBot) failed:", res.status, t.slice(0, 200));
    return res.ok;
  } catch (e) { console.warn("WhatsApp error:", e.message); return false; }
}

async function sendPush(userRef, title, body, url) {
  const snap = await userRef.collection("fcmTokens").get();
  const tokens = snap.docs.map(d => d.get("token") || d.id);
  if (!tokens.length) return false;
  const dead = new Set();
  let success = 0;
  // FCM بيقبل 500 توكن في الطلب الواحد
  for (let i = 0; i < tokens.length; i += 500) {
    const part = tokens.slice(i, i + 500);
    const r = await admin.messaging().sendEachForMulticast({
      tokens: part,
      data: { title, body, url: url || "./", tag: "ghabaty-reminder" },
      webpush: { headers: { Urgency: "high", TTL: "3600" } }
    });
    success += r.successCount;
    r.responses.forEach((x, j) => {
      const c = x.error?.code;
      if (c === "messaging/registration-token-not-registered" || c === "messaging/invalid-registration-token") dead.add(part[j]);
    });
  }
  await Promise.all(snap.docs.filter(d => dead.has(d.get("token") || d.id)).map(d => d.ref.delete()));
  return success > 0;
}

// الجلسات متخزنة في users/{uid}.data كنص JSON (بتتزامن من الموقع)
// بنقرا مستند المستخدم مرة واحدة بس في التشغيلة (التذكير والتهنئة بيستخدموا نفس القراءة)
const statsCache = new Map();
async function loadStats(userRef, cfg) {
  const key = userRef.id + "|" + (cfg.tz || "");
  if (!statsCache.has(key)) {
    statsCache.set(key, (async () => {
      try {
        const snap = await userRef.get();
        const raw = snap.exists ? snap.get("data") : null;
        if (!raw) return null;
        const d = JSON.parse(raw);
        return statsFrom(d.sessions, cfg.tz, d.tags);
      } catch (e) { console.warn(`user ${userRef.id}: stats unavailable (${e.message})`); return null; }
    })());
  }
  return statsCache.get(key);
}

// ---- ردود البوت: أي حد يكلّم البوت يستلم رقمه (Chat ID)، و/start CODE بيربط حسابه تلقائي، و/stop بيوقف التذكيرات ----
// <handleUpdates>
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const LINK_RE = /^[A-Za-z0-9_-]{12,64}$/;
async function handleUpdates(updates, entries, send, del) {
  const replied = new Set();
  for (const u of updates) {
    const m = u && u.message;
    if (!m || !m.chat || m.chat.type !== "private" || typeof m.text !== "string") continue;
    const id = String(m.chat.id);
    const [cmdRaw, argRaw] = m.text.trim().split(/\s+/, 2);
    const cmd = (cmdRaw || "").toLowerCase().replace(/@\w+$/, "");
    const arg = argRaw || "";
    const mine = entries.filter(e => String(e.cfg.chatId || "") === id);
    let text;

    if (cmd === "/stop") {
      for (const e of mine) { await e.ref.set({ chatId: del() }, { merge: true }); delete e.cfg.chatId; }
      text = mine.length
        ? "تمام ✅ وقّفت التذكيرات على التليجرام. تقدر ترجّعها في أي وقت من غابتي ← حسابي ← إعدادات الإشعارات."
        : "مفيش تذكيرات شغالة على الحساب ده.";
    } else if (cmd === "/start" && LINK_RE.test(arg) && entries.some(e => e.cfg.linkCode === arg)) {
      const e = entries.find(x => x.cfg.linkCode === arg);
      await e.ref.set({ chatId: id, linkCode: del() }, { merge: true });
      e.cfg.chatId = id; delete e.cfg.linkCode;
      text = "اتربط حسابك في غابتي ✅\nهتوصلك التذكيرات هنا في المواعيد اللي اخترتها.\n\nرقمك (Chat ID): <code>" + esc(id) + "</code>\nلإيقاف التذكيرات ابعت /stop";
    } else if (mine.length) {
      text = "حسابك مربوط بغابتي ✅ هتوصلك التذكيرات هنا.\nرقمك (Chat ID): <code>" + esc(id) + "</code>\nلإيقاف التذكيرات ابعت /stop";
    } else {
      text = "أهلاً بيك في غابتي 🌳\nرقمك (Chat ID): <code>" + esc(id) + "</code>\n\nانسخ الرقم (دوس عليه) والصقه في غابتي ← حسابي ← إعدادات الإشعارات ← رقم تيليجرام، واضغط حفظ. بعدها التذكيرات هتوصلك هنا في المواعيد اللي تختارها.";
    }
    if (replied.has(id)) continue;
    replied.add(id);
    await send({ chat_id: id, text, parse_mode: "HTML" });
  }
}
// </handleUpdates>

async function pollTelegram(entries) {
  if (!BOT) return;
  const wh = await tg("getWebhookInfo");
  if (wh.ok && wh.result && wh.result.url) {
    console.log("telegram: webhook active -> " + wh.result.url + (wh.result.last_error_message ? " | LAST ERROR: " + wh.result.last_error_message : ""));
    return;
  }
  console.warn("telegram: مفيش webhook متسجّل! الربط الفوري عن طريق الـ Worker مش هيشتغل. افتح <worker-url>/setup مرة واحدة.");
  const r = await tg("getUpdates", { timeout: 0, limit: 100, allowed_updates: ["message"] });
  if (!r.ok) {
    if (r.error_code === 409) console.warn("Telegram: البوت عليه webhook شغال. امسحه بـ deleteWebhook عشان البوت يرد.");
    return;
  }
  const updates = r.result || [];
  if (!updates.length) return;
  try {
    await handleUpdates(updates, entries, b => tg("sendMessage", b), () => admin.firestore.FieldValue.delete());
  } catch (e) { console.warn("telegram updates error:", e.message); }
  // تأكيد استلام التحديثات عشان ما تتكررش
  await tg("getUpdates", { offset: Math.max(...updates.map(x => x.update_id)) + 1, limit: 1, timeout: 0 });
  console.log(`telegram: handled ${updates.length} update(s)`);
}

// ---- تحميل إعدادات كل المستخدمين ----
const entries = [];
const userRefs = await db.collection("users").listDocuments();
// قراءة كل الإعدادات في طلبات مجمّعة بدل طلب لكل مستخدم
for (let i = 0; i < userRefs.length; i += 300) {
  const part = userRefs.slice(i, i + 300);
  const refs = part.map(u => u.collection("settings").doc("reminders"));
  const snaps = await db.getAll(...refs);
  snaps.forEach((snap, j) => { if (snap.exists) entries.push({ userRef: part[j], ref: refs[j], cfg: snap.data() }); });
}

await pollTelegram(entries);

// أكتر من حساب غابتي مربوطين بنفس رقم تيليجرام (ونفس البوت)؟ رسالة واحدة بس:
// بنختار الحساب المفعّل اللي إعداداته اتحدّثت آخر مرة، وهو اللي مواعيده بتحكم تيليجرام.
// باقي الحسابات بتكمّل Push عادي.
const tgKey = cfg => (cfg.chatId ? `${tokenOf(cfg) === BOT ? "global" : tokenOf(cfg)}|${String(cfg.chatId).trim()}` : "");
const stampOf = cfg => (cfg.updatedAt && cfg.updatedAt.toMillis ? cfg.updatedAt.toMillis() : 0);
const primary = new Map();
for (const e of entries) {
  const k = tgKey(e.cfg);
  if (!k || e.cfg.enabled === false) continue;
  const cur = primary.get(k);
  if (!cur || stampOf(e.cfg) > stampOf(cur.cfg)) primary.set(k, e);
}

// ---- إرسال التذكيرات ----
let sent = 0;
await pool(entries, async entry => {
  const { userRef, ref, cfg } = entry;
  const times = todayTimes(cfg, userRef.id);
  if (!FORCE && (!cfg.enabled || !times.length)) return;

  const now = nowIn(cfg.tz);
  const keep = Object.fromEntries(Object.entries(cfg.sent || {}).filter(([k]) => k.startsWith(now.date)));
  const due = FORCE ? ["test"] : times.filter(t => {
    const diff = now.minutes - toMin(t);
    return diff >= 0 && diff <= WINDOW_MIN && !keep[`${now.date}_${t}`];
  });
  if (!due.length) return;

  const title = "غابتي 🌳";
  const body = pickMessage(cfg);
  const goal = cfg.goalMin === undefined ? 120 : Math.min(960, Math.max(0, +cfg.goalMin || 0));
  const st = cfg.stats === false ? null : await loadStats(userRef, cfg);
  const k = tgKey(cfg);
  const canTg = !!k && (primary.get(k) === entry || (FORCE && !primary.has(k)));
  if (k && !canTg) console.log(`user ${userRef.id}: telegram skipped (نفس الـ Chat ID مربوط بحساب تاني هو اللي بيبعت)`);
  // فيديو تحفيزي عشوائي: بعد كل فيديو بنحدد يوم الفيديو الجاي عشوائي بعد 3 لـ 8 أيام (cfg.video === false = مطفي)
  const addDays = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
  const videoDue = FORCE || (cfg.video !== false && (!cfg.nextVideoDay || now.date >= cfg.nextVideoDay));
  const video = videoDue ? pickVideo(cfg) : null;
  const pushBase = st ? `${body}\n${statsShort(st, goal)}` : body;
  const pushBody = video ? `${pushBase}\n🎬 ${video.label}` : pushBase;
  const fullBase = st ? `${title}\n${body}\n\n${statsText(st, goal)}` : `${title}\n${body}`;
  const fullText = video ? `${fullBase}\n\n${videoText(video)}` : fullBase;
  const results = await Promise.allSettled([
    canTg ? tg("sendMessage", { chat_id: cfg.chatId, text: fullText, ...startButton() }, tokenOf(cfg)).then(async r => {
      if (!r.ok) {
        console.warn(`user ${userRef.id}: telegram send failed -> ${r.description || "no response (TELEGRAM_BOT_TOKEN missing?)"}`);
        // المستخدم عمل Block للبوت أو الشات اتحذف: نشيل الرقم عشان ما نكرّرش الفشل
        if (r.error_code === 403 || r.error_code === 400 && /chat not found/i.test(r.description || ""))
          await ref.set({ chatId: admin.firestore.FieldValue.delete() }, { merge: true });
      }
      return r.ok === true;
    }) : false,
    sendPush(userRef, title, pushBody, video ? video.url : "./?go=focus"),
    (WA_PHONE && WA_KEY && WA_UID && userRef.id === WA_UID) ? sendWhatsApp(fullText) : false
  ]);
  // لو تيليجرام اتخطّى لأن حساب تاني بيبعت لنفس الرقم، نعتبر الدور متعالج (عشان ما نفضلش نحاول)
  const ok = results.some(r => r.status === "fulfilled" && r.value === true) || (!!k && !canTg);
  results.forEach(r => r.status === "rejected" && console.warn("send error:", r.reason?.message || r.reason));

  if (ok && !FORCE) {
    for (const t of due) keep[`${now.date}_${t}`] = true;
    const upd = { sent: keep };
    if (video) upd.nextVideoDay = addDays(now.date, 3 + Math.floor(Math.random() * 6));
    if (st && goal > 0 && st.today >= goal) upd.goalDoneDay = now.date; // التذكير نفسه فيه التهنئة، فما نبعتهاش تاني النهاردة
    Object.assign(cfg, upd); // عشان فحص الهدف تحت ما يبعتش تهنئة تانية في نفس التشغيلة
    await ref.update(upd); // update بيستبدل الحقل كله، فمفاتيح الأيام القديمة بتتمسح
  }
  if (ok) sent++;
  console.log(`user ${userRef.id}: mode=${cfg.mode || "fixed"} today=${times.join(",")} due=${due.join(",")} ok=${ok}`);
});
// ---- تهنئة تحقيق الهدف: مرة واحدة في اليوم، أول ما الهدف يتحقق (من غير ما تستنى ميعاد تذكير) ----
// تقفلها بـ goalCelebrate: false في إعدادات المستخدم (users/{uid}/settings/reminders)
const goalDoneText = (st, goalMin) =>
  `غابتي 🌳\n🎉 مبروك! حققت هدف النهاردة\n🎯 عملت ${fmtDur(st.today)} من ${fmtDur(goalMin)}\n🌳 ${st.trees} شجرة` + (st.streak ? `\n🔥 ${st.streak} يوم ورا بعض` : "");
let celebrated = 0;
if (!FORCE) await pool(entries, async entry => {
  const { userRef, ref, cfg } = entry;
  if (!cfg.enabled || cfg.stats === false || cfg.goalCelebrate === false) return;
  const goal = cfg.goalMin === undefined ? 120 : Math.min(960, Math.max(0, +cfg.goalMin || 0));
  if (!(goal > 0)) return;
  const today = nowIn(cfg.tz).date;
  if (cfg.goalDoneDay === today) return;
  const st = await loadStats(userRef, cfg);
  if (!st || st.today < goal) return;
  const k = tgKey(cfg);
  const canTg = !!k && primary.get(k) === entry;
  const text = goalDoneText(st, goal);
  const res = await Promise.allSettled([
    canTg ? tg("sendMessage", { chat_id: cfg.chatId, text }, tokenOf(cfg)) : false,
    sendPush(userRef, "غابتي 🌳", `🎉 حققت هدف النهاردة! ${fmtDur(st.today)} من ${fmtDur(goal)}`)
  ]);
  res.forEach(r => r.status === "rejected" && console.warn("goal send error:", r.reason?.message || r.reason));
  await ref.update({ goalDoneDay: today }); // مرة واحدة بس في اليوم حتى لو الإرسال فشل
  celebrated++;
  console.log(`user ${userRef.id}: goal reached -> celebration sent`);
});
console.log(`done. users notified: ${sent}, goal celebrations: ${celebrated}`);
