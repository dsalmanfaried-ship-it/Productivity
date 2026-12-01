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

// ---- فيديوهات تحفيزية/إيمانية قصيرة: روابطك إنت (الأفضل) أو روابط بحث يوتيوب لمشايخ بتختارهم ----
const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
const SHEIKHS = ["د. أحمد العربي", "أحمد سمير", "سمير مصطفى", "شريف علي", "محمد الغليظ", "ياسر ممدوح", "الحويني", "أحمد السيد", "محمد أبو بكر", "قطب"];
const VERIFIED = [
  ["د. أحمد العربي – كذلك لنثبت به فؤادك", "https://www.youtube.com/shorts/ssao8w-8_Pg"],
  ["د. أحمد العربي – دعاء يذيب قساوة القلب", "https://www.youtube.com/shorts/ZFXEXTRhOTQ"],
  ["د. أحمد العربي – نفر إليك منا فاعف عنا", "https://www.youtube.com/shorts/dTiPXjPwj-4"],
  ["د. أحمد العربي – لمثل هذا فأعدوا", "https://www.youtube.com/shorts/ZRFrXCvydog"],
  ["د. أحمد العربي – ولا تكونوا كالذين نسوا الله", "https://www.youtube.com/shorts/IIQ4nBF1fGc"],
  ["الشيخ سمير مصطفى – موعظة حرامي", "https://www.youtube.com/shorts/k-zULTmg9iI"],
  ["الشيخ ياسر ممدوح – وبالوالدين إحسانًا", "https://www.youtube.com/shorts/QgnwA7MjVdk"],
  ["الشيخ ياسر ممدوح – والسماء ذات الحبك", "https://www.youtube.com/shorts/RIFU3Mlf0C8"],
  ["الشيخ ياسر ممدوح – الذين يظنون أنهم ملاقو ربهم", "https://www.youtube.com/shorts/xNufizcaMFQ"],
  ["الشيخ ياسر ممدوح – إلا لنعلم", "https://www.youtube.com/shorts/fbVNlhEfl14"],
  ["الشيخ محمد الغليظ – التوبة", "https://www.youtube.com/shorts/iweXRQi773o"],
  ["الشيخ محمد الغليظ – الطريق مش سهل", "https://www.youtube.com/shorts/Eus6Yb-nOGs"],
  ["د. محمد أبو بكر – قرة عين لا تنقطع", "https://www.youtube.com/shorts/3SUEjc-TBqA"],
  ["د. محمد أبو بكر – لا تكن صلبًا فتُكسر", "https://www.youtube.com/shorts/FC2eOymBRnk"],
  ["د. محمد أبو بكر – مقاطع شورتس", "https://www.youtube.com/@mohamedabobakrofficial/shorts"],
  ["الشيخ الحويني – الفرق بين الحياء والخجل", "https://www.youtube.com/shorts/1TSrBfOgDgg"],
  ["الشيخ الحويني – أهم آداب طالب العلم", "https://www.youtube.com/shorts/IYbAs0svry4"],
  ["الشيخ الحويني – خطر يهدد حسناتك", "https://www.youtube.com/shorts/xOwdiX7w8zw"],
  ["الشيخ الحويني – شورتس القناة الرسمية", "https://www.youtube.com/c/alhewenytube/shorts"],
  ["الشيخ شريف علي – نعمة الدين", "https://www.youtube.com/shorts/4ktQJVtwKOw"],
  ["الشيخ أحمد سمير – أشد يوم مرّ على رسول الله ﷺ", "https://www.youtube.com/watch?v=uPWvAIAbf88"],
  ["د. خالد المصلح – هل يكفي طلب المسامحة", "https://www.youtube.com/shorts/v0bVbL-EqD8"],
  ["د. خالد المصلح – من آداب الدعاء", "https://www.youtube.com/shorts/bBYlA-2UeT0"],
  ["القارئ إسلام صبحي – فتوكل على الله", "https://www.youtube.com/shorts/lbv5tsHGwBk"],
  ["القارئ إسلام صبحي – وهو الذي يقبل التوبة", "https://www.youtube.com/shorts/9MY6N-Uzorw"],
  ["القارئ إسلام صبحي – شورتس القناة الرسمية", "https://www.youtube.com/c/islam_sobhi/shorts"],
  ["الساخر الهادف – د. إبراهيم إمام", "https://www.youtube.com/channel/UC6lo-OOraLw7uX94V2XKNnA"]
];
const VIDEOS = [
  ...SHEIKHS.map(n => [n + " – مقطع قصير", yt(n + " مقطع قصير تحفيزي")]),
  ["ساخر هادف 😄", yt("ساخر هادف مقطع قصير إسلامي")],
  ["تلاوة محراب قصيرة 🕌", yt("تلاوة محراب قصيرة محمد عبادة")],
  ["تلاوة محراب قصيرة 🕌", yt("تلاوة محراب قصيرة إسلام صبحي")],
  ["تلاوة محراب قصيرة 🕌", yt("تلاوة محراب قصيرة أحمد نصر")],
  ["تلاوة محراب قصيرة 🕌", yt("تلاوة محراب قصيرة أحمد كاسب")],
  ["تلاوة محراب قصيرة 🕌", yt("تلاوة محراب قصيرة أحمد النفيس")]
];
// كل سطر: رابط لوحده، أو «الاسم | الرابط» (الاسم بيظهر في الرسالة). يوتيوب / انستا / أي رابط https
const cleanLinks = v => (Array.isArray(v) ? v : String(v || "").split(/\r?\n/))
  .map(x => String(x).trim()).filter(x => /^(?:[^|\n]{1,60}\|\s*)?https:\/\/\S{4,300}$/.test(x)).slice(0, 60);
// بيرجع {label,url}: من روابطك لو كتبت، وإلا من القايمة الافتراضية
function pickVideo(cfg) {
  const mine = cleanLinks(cfg.videoLinks);
  if (mine.length) {
    const line = pick(mine), i = line.indexOf("|");
    return i > 0 && !/^https:/.test(line)
      ? { label: line.slice(0, i).trim(), url: line.slice(i + 1).trim() }
      : { label: "فيديو تحفيزي", url: line };
  }
  const v = Math.random() < 0.7 ? pick(VERIFIED) : pick(VIDEOS);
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
  return Array.isArray(cfg.times) ? cfg.times : [];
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
function statsText(st, goalMin) {
  const L = ["📊 إحصائيات النهاردة", `⏱ ذاكرت: ${fmtDur(st.today)}`];
  if (goalMin > 0) {
    const pct = Math.min(100, Math.round(st.today / goalMin * 100));
    const filled = Math.round(pct / 10);
    L.push(`🎯 الهدف: ${fmtDur(goalMin)}`, `${"🟩".repeat(filled)}${"⬜".repeat(10 - filled)} ${pct}%`);
    L.push(st.today >= goalMin ? "🎉 حققت هدفك النهاردة، برافو!" : `⏳ فاضل: ${fmtDur(goalMin - st.today)}`);
  }
  L.push(`🌳 ${st.trees} شجرة` + (st.dead ? `   🥀 ${st.dead} ماتت` : ""));
  for (const [n, m] of st.tags) L.push(`• ${n}: ${fmtDur(m)}`);
  L.push(`🗓 آخر 7 أيام: ${fmtDur(st.week)}`);
  if (st.streak) L.push(`🔥 ${st.streak} يوم ورا بعض`);
  return L.join("\n");
}
function statsShort(st, goalMin) {
  return goalMin > 0
    ? `ذاكرت ${fmtDur(st.today)} من ${fmtDur(goalMin)} (${Math.min(100, Math.round(st.today / goalMin * 100))}%)`
    : `ذاكرت النهاردة ${fmtDur(st.today)}`;
}

// توكن البوت: بتاع المستخدم لو كتبه في الإعدادات، وإلا بوت غابتي (GitHub Secret)
const TOKEN_OK = /^\d{6,12}:[A-Za-z0-9_-]{30,60}$/;
const tokenOf = cfg => (TOKEN_OK.test(String(cfg.botToken || "")) ? cfg.botToken : BOT);
async function tg(method, body, token = BOT) {
  if (!token) return { ok: false };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}),
      signal: AbortSignal.timeout(15000)
    });
    const json = await res.json();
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
  const r = await admin.messaging().sendEachForMulticast({
    tokens,
    data: { title, body, url: url || "./", tag: "ghabaty-reminder" },
    webpush: { headers: { Urgency: "high", TTL: "3600" } }
  });
  const dead = new Set();
  r.responses.forEach((x, i) => {
    const c = x.error?.code;
    if (c === "messaging/registration-token-not-registered" || c === "messaging/invalid-registration-token") dead.add(tokens[i]);
  });
  await Promise.all(snap.docs.filter(d => dead.has(d.get("token") || d.id)).map(d => d.ref.delete()));
  return r.successCount > 0;
}

// الجلسات متخزنة في users/{uid}.data كنص JSON (بتتزامن من الموقع)
async function loadStats(userRef, cfg) {
  try {
    const snap = await userRef.get();
    const raw = snap.exists ? snap.get("data") : null;
    if (!raw) return null;
    const d = JSON.parse(raw);
    return statsFrom(d.sessions, cfg.tz, d.tags);
  } catch (e) { console.warn(`user ${userRef.id}: stats unavailable (${e.message})`); return null; }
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
for (const userRef of await db.collection("users").listDocuments()) {
  const ref = userRef.collection("settings").doc("reminders");
  const snap = await ref.get();
  if (snap.exists) entries.push({ userRef, ref, cfg: snap.data() });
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
for (const entry of entries) {
  const { userRef, ref, cfg } = entry;
  const times = todayTimes(cfg, userRef.id);
  if (!FORCE && (!cfg.enabled || !times.length)) { console.log(`user ${userRef.id}: skipped (${!cfg.enabled ? "التذكيرات مطفية" : "مفيش مواعيد"})`); continue; }

  const now = nowIn(cfg.tz);
  const keep = Object.fromEntries(Object.entries(cfg.sent || {}).filter(([k]) => k.startsWith(now.date)));
  const due = FORCE ? ["test"] : times.filter(t => {
    const diff = now.minutes - toMin(t);
    return diff >= 0 && diff <= WINDOW_MIN && !keep[`${now.date}_${t}`];
  });
  if (!due.length) { console.log(`user ${userRef.id}: nothing due now (today=${times.join(",")} chatId=${cfg.chatId ? "yes" : "NO"})`); continue; }

  const title = "غابتي 🌳";
  const body = pickMessage(cfg);
  const goal = cfg.goalMin === undefined ? 120 : Math.min(960, Math.max(0, +cfg.goalMin || 0));
  const st = cfg.stats === false ? null : await loadStats(userRef, cfg);
  const k = tgKey(cfg);
  const canTg = !!k && (primary.get(k) === entry || (FORCE && !primary.has(k)));
  if (k && !canTg) console.log(`user ${userRef.id}: telegram skipped (نفس الـ Chat ID مربوط بحساب تاني هو اللي بيبعت)`);
  // فيديو تحفيزي عشوائي: بعد كل فيديو بنحدد يوم الفيديو الجاي عشوائي بعد 4 لـ 10 أيام (cfg.video === false = مطفي)
  const addDays = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
  const videoDue = FORCE || (cfg.video !== false && (!cfg.nextVideoDay || now.date >= cfg.nextVideoDay));
  const video = videoDue ? pickVideo(cfg) : null;
  const pushBase = st ? `${body}\n${statsShort(st, goal)}` : body;
  const pushBody = video ? `${pushBase}\n🎬 ${video.label}` : pushBase;
  const fullBase = st ? `${title}\n${body}\n\n${statsText(st, goal)}` : `${title}\n${body}`;
  const fullText = video ? `${fullBase}\n\n${videoText(video)}` : fullBase;
  const results = await Promise.allSettled([
    canTg ? tg("sendMessage", { chat_id: cfg.chatId, text: fullText }, tokenOf(cfg)).then(async r => {
      if (!r.ok) {
        console.warn(`user ${userRef.id}: telegram send failed -> ${r.description || "no response (TELEGRAM_BOT_TOKEN missing?)"}`);
        const d = r.description || "";
        if (/can't initiate conversation/i.test(d)) {
          // المستخدم لسه ما داس Start على البوت ده (مثلاً جاب الرقم من بوت تاني): نسيب الرقم ونحاول تاني بعد ما يدوس Start
          console.warn(`user ${userRef.id}: لازم تدوس Start في بوت غابتي نفسه (مش بوت تاني) عشان التذكيرات توصل`);
        } else if (r.error_code === 403 || r.error_code === 400 && /chat not found/i.test(d)) {
          // المستخدم عمل Block للبوت أو الشات اتحذف: نشيل الرقم عشان ما نكرّرش الفشل
          await ref.set({ chatId: admin.firestore.FieldValue.delete() }, { merge: true });
        }
      }
      return r.ok === true;
    }) : false,
    sendPush(userRef, title, pushBody, video ? video.url : undefined),
    (WA_PHONE && WA_KEY && WA_UID && userRef.id === WA_UID) ? sendWhatsApp(fullText) : false
  ]);
  // لو تيليجرام اتخطّى لأن حساب تاني بيبعت لنفس الرقم، نعتبر الدور متعالج (عشان ما نفضلش نحاول)
  const ok = results.some(r => r.status === "fulfilled" && r.value === true) || (!!k && !canTg);
  results.forEach(r => r.status === "rejected" && console.warn("send error:", r.reason?.message || r.reason));

  if (ok && !FORCE) {
    for (const t of due) keep[`${now.date}_${t}`] = true;
    await ref.update(video && !FORCE ? { sent: keep, nextVideoDay: addDays(now.date, 4 + Math.floor(Math.random() * 7)) } : { sent: keep }); // update بيستبدل الحقل كله، فمفاتيح الأيام القديمة بتتمسح
  }
  if (ok) sent++;
  console.log(`user ${userRef.id}: mode=${cfg.mode || "fixed"} today=${times.join(",")} due=${due.join(",")} ok=${ok}`);
}
console.log(`done. users notified: ${sent}`);
