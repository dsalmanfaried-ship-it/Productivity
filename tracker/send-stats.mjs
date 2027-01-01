// يبعت ملخص اليوم اللي التطبيق جهزه — من GitHub Actions، مش من المتصفح.
// الأسرار من GitHub Secrets فقط: FIREBASE_SERVICE_ACCOUNT + TELEGRAM_BOT_TOKEN.
import admin from "firebase-admin";
import { RAM, ramDay } from "./ramadan.mjs";

const SA = process.env.FIREBASE_SERVICE_ACCOUNT;
const BOT = process.env.TELEGRAM_BOT_TOKEN;
/* بوت د. سلمان: رسايله الشخصية (تنبيهات + ملخص + آخر اليوم) */
const USER_BOT = (process.env.BULFADIL_BOT_TOKEN || "").trim() || BOT;
/* بوت المتابعة: رسايل أولياء الأمور فقط */
const GUARD_BOT = (process.env.GUARDIAN_BOT_TOKEN || "").trim() || BOT;
const FORCE = process.env.FORCE === "true";
const DRY = process.env.DRY === "true";

if (!SA) { console.error("FIREBASE_SERVICE_ACCOUNT is missing"); process.exit(1); }
// ---- وضع التجربة: getChat + رسالة واحدة لشات محدد، وبعدها يقف ----
const PROBE = (process.env.PROBE_CHAT || "").trim();
const PROBE_BOT = (process.env.PROBE_BOT || "user").toLowerCase() === "guard" ? GUARD_BOT : USER_BOT;
if (PROBE) {
  if (!PROBE_BOT) { console.error("PROBE FAIL: bot token is missing"); process.exit(1); }
  const api = async (m, body) => {
    const r = await fetch(`https://api.telegram.org/bot${PROBE_BOT}/${m}`, {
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
  let bad = 0;
  for (const [label, token] of [["user", USER_BOT], ["guard", GUARD_BOT]]) {
    if (!token) { console.error("SELFTEST FAIL: " + label + " bot token is missing"); bad++; continue; }
    const r = await fetch(`https://api.telegram.org/bot${token}/getMe`);
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) { console.error("SELFTEST FAIL " + label + ": " + (j.description || r.status)); bad++; continue; }
    console.log("SELFTEST OK " + label + ": @" + (j.result && j.result.username) + " (" + (j.result && j.result.first_name) + ")");
    note(`- selftest ${label}: @${(j.result && j.result.username) || "?"} — ${(j.result && j.result.first_name) || "?"}`);
  }
  process.exit(bad ? 1 : 0);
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
function windowFor(dateStr, from, to, kind) {
  const str = String(dateStr) + "|" + String(kind || "");
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return from + (Math.abs(h) % Math.max(1, to - from));
}

const SEND_AFTER = Number(process.env.SEND_AFTER_MIN || 0);
const EOD_AFTER = Number(process.env.EOD_AFTER_MIN || 0);
const GUARD_AFTER = Number(process.env.GUARD_AFTER_MIN || 0);

// ---- حالة المستخدم: الحقل الجديد جوه مستند المستخدم الأول، وبعده المستند القديم ----
async function readUserState(userRef) {
  const info = { fieldExists:false, fieldKeys:[], docExists:false, docKeys:[] };
  try {
    const snap = await userRef.get();
    const d = snap && snap.exists ? (snap.data() || {}) : {};
    if (d.tracker && typeof d.tracker === "object") { info.fieldExists = true; info.fieldKeys = Object.keys(d.tracker); }
    if (d.tracker && typeof d.tracker === "object" && d.tracker.date) return { state: d.tracker, where: "field", info };
  } catch (e) { STATUS.errors.push("read: " + e.message); }
  try {
    const st = await userRef.collection("tracker").doc("state").get();
    if (st.exists) { info.docExists = true; const dd = st.data() || {}; info.docKeys = Object.keys(dd); return { state: dd, where: "doc", info }; }
  } catch (e) { STATUS.errors.push("read2: " + e.message); }
  return { state: null, where: "none", info };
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

// مكتبة القوالب: 4 عائلات × 4 نسخ = 16 شكل، كلهم في نفس الروح اللي عجبته
// سطور تحفيزية قصيرة للطالب
const PEP = [
  "مش لازم تخلص كل حاجة، لازم تبدأ 🤍",
  "25 دقيقة تركيز أحسن من 3 ساعات تصفح ⏳",
  "اليوم اللي فيه مذاكرة، نهايته بتبقى أرحم 😌",
  "اللي بيبدأ بدري، بيقفل بدري 🌅",
  "سيبك من اللي فات، اللي جاي في إيدك 💪",
  "خطوة صغيرة النهاردة أحسن من خطة كبيرة بكرة 🐢",
  "قفل الموبايل 25 دقيقة وشوف الفرق 📵",
  "المذاكرة مش كلها حماس، معظمها التزام 🌿",
  "لو تعبان، ابدأ بأسهل حاجة في المنهج 🙂",
  "مفيش حد فاضي، في ناس بتنظّم وقتها ⏰",
  "الوحدة اللي تخلصها النهاردة، بتخفّف مذاكرة بكرة 📚",
  "متقارنش نفسك بحد، قارن نفسك بنفسك امبارح 📈",
  "تعب النهاردة، راحة بكرة 🌤",
  "مفيش مذاكرة ضاعت، كله بيتحسب 🤲",
  "بدل ما تفكر كتير، ابدأ وبعدين عدّل 🚀",
  "ساعة تركيز تساوي يوم كامل وأنت مشتت 🎯",
  "الراحة جزء من الشغل، بس بعد ما تخلص ☕",
  "كل وحدة تخلصها، علّم عليها ✅",
  "أصعب حاجة هي البداية، وبعد أول 10 دقايق كل حاجة بتسهل 🔓",
  "ربنا بيبارك في الوقت لما تحسّن استخدامه 🕌",
  "الهدف مش يوم مثالي، الهدف إنك متملّش 💚",
  "إنت مش متأخر، إنت بس لسه بادئ 🌱",
  "خلّي الورد الأول، والباقي ربنا بيسهّله 🤍",
  "خدها بالحبة، ومتفرّطش في يوم واحد 🍬",
  "المذاكرة الهادية أحسن من المذاكرة الغضبانة 😌",
  "لو خلصت نص المنهج، إنت مش متأخر، إنت في النص 💪",
  "ذاكر وأنت فاهم إن ده لمصلحتك، مش عشان حد 🎯",
  "خد بريك 10 دقايق، بس متفتحش السوشيال 📵",
  "يوم صعب مش معناه إنك مش قادر، معناه إنك بتتعلم 🌿",
  "اللي فات مش هيتبدل، اللي جاي في إيدك تغيّره 🔁",
  "ابدأ بأصعب مادة وأنت فايق 🧠",
  "كل مراجعة صغيرة بتفرق في آخر السنة 📖",
  "لو مش قادر تركّز، غيّر المكان وارجع ⤴️",
  "نفسك أمانة، والمذاكرة جزء من حفظها 🤍",
  "مش كل يوم هيبقى قوي، بس كل يوم بيفرق 📊",
  "اللي بيتعب شوية دلوقتي، بيرتاح كتير بعدين 🌤",
  "اكتب اللي عليك النهاردة، وخلّصه واحد واحد 📝",
  "متسيبش حاجة للنهاية، النهاية بتبقى زحمة 🚦",
  "حتى 15 دقيقة مذاكرة، أحسن من صفر 🙌",
  "خدها خطوة خطوة، والسكة بتبان وأنت ماشي 🛤",
  "ربنا مع اللي بيجتهد، ولو تعب شوية 💚",
  "إنت أحسن من امبارح، ده كفاية للنهاردة ✨",
  "المنهج بيخلص بالتكرار مش بالحماس 🔁",
  "ما حدش بيحاول ويجيب صفر",
  "خير العلم بعد الدين الطب",
  "خد نفس عميق، وابدأ من أول سطر 📖",
  "النهاردة أحسن من امبارح، وبكرة أحسن من النهاردة 📈",
  "لو خلصت مهمة واحدة صح، إنت كسبت اليوم ✅",
  "التركيز مهارة بتتعلّم بالتكرار 🧠",
  "اللي بيخطط قبل ما يذاكر، بيوفر نص الوقت 🗒",
  "بلاش تذاكر وأنت جعان أو نعسان — نضّم الأول 💚",
  "ابدأ باللي بتكرهه، والباقي هيبقى سهل 😄",
  "المذاكرة في نفس الوقت كل يوم بتخلي المخ جاهز ⏰",
  "شيل المشتتات من على المكتب، وهتلاقي نفسك بتذاكر 📵",
  "خطة اليوم أهم من خطة الشهر 📝",
  "لو فاتك يوم، متسيبش الأسبوع يفوت 🚀",
  "ذاكر 25 دقيقة وارتاح 5 — الطريقة دي بتشتغل فعلًا ⏳",
  "اكتب اللي فاهمه في ورقة، ده امتحان لنفسك 📝",
  "لو المادة كبيرة، قسمها لأجزاء صغيرة 🧩",
  "اللي بتذاكره النهاردة، هتلاقيه في دماغك وقت الامتحان 🧠",
  "متذاكرش عشان حد، ذاكر عشان نفسك 💚",
  "خد وقتك في الفهم، والحفظ هييجي لوحده 🤍",
  "أول 10 دقايق أصعب حاجة، وبعدها الدنيا بتمشي 🚀",
  "كل يوم بتخلص فيه حاجة، بتبقى أقرب 🌟"
];

// جُمل بيتية مصرية خفيفة — رسالة مستقلة لأهل البيت
const FUN = [
  "نسيتوا تعملوا شاي ☕",
  "مش مقدّرين اللي بيذاكر 😄",
  "شوية هدوء وقلّلوا الدوشة 🤫",
  "شوية فاكهة وسناكس للدكتور 🍎",
  "كوباية قهوة وتظبط الدنيا ☕",
  "الدكتور بيذاكر والتلفزيون شغال على آخره 📺😅",
  "لو حد دخل يسأل «خلصت؟» — بلاش 😄",
  "الغدا يستنى شوية، المذاكرة أهم 🍽",
  "شوية سكينة في البيت، عشان التركيز يشتغل 🤫",
  "مين هيعمل الشاي النهاردة؟ ☕😄",
  "الشاي بيظبط المذاكرة، دي حقيقة علمية 😄",
  "حد يجيب حاجة سقعة، المخ بيسيح من الحر 🥤",
  "بلاش «قوم اعمل حاجة» النهاردة، سيبه يذاكر 😅",
  "البيت كله عارف إن النهاردة ليلة مذاكرة 🌙",
  "مفيش صوت عالي، فيه صوت الأقلام بس ✏️",
  "الدكتور قافل الباب… يعني ممنوع النداء 📵😄",
  "شوية هدوء، شوية دعاء، وشوية شاي — وخلاص ☕🤍",
  "لو سمعتوا «آه مش فاهم» — دي علامة إنه شغال 😄",
  "الأكل لوحده مش هيزاكر، لازم حد يقعد معاه 🍽😄",
  "النت بطيء والواي فاي سريع… يعني الجو مناسب 😄",
  "ممنوع الخبط على الباب، فيه امتحان جوه 🚪😄",
  "حد يبعتله حاجة حلوة، المخ محتاج سكر 🍫",
  "سيبوه لوحده شوية، ده بيذاكر مش بيلعب 🎮😄",
  "لو قعد يشتكي من المنهج، ده طبيعي… كمّلوا سكوت 🤫",
  "الشاي الأول، وبعدها الدرجات العالية ☕📈",
  "البيت النهاردة بيت مذاكرة، ممنوع الأغاني العالية 🎧😄",
  "فيه واحد في البيت شغال، مش نايم… صدقوني 😴😄",
  "حد يفتح الشباك، الجو بيتظبط بالمذاكرة 🪟",
  "المذاكرة عايزة هدوء، والهدوء عايز تعاون 🤝",
  "لو حد زار، خلّوا الزيارة قصيرة، الدكتور مشغول 🚶😄",
  "شوية مية وشوية تركيز، وبعدها النتيجة تتكلم 💧",
  "مفيش حد ينده عليه من الأوضة التانية، ابعتوا رسالة 📩😄",
  "الشاحن بتاع اللابتوب أهم من شاحن الموبايل النهاردة 🔌",
  "خفّفوا التلفزيون، الأذن بتسمع كل حاجة 👂😄",
  "حد يعمله كوباية ينسون، بيظبط التركيز 🌿",
  "الفطار بدري، عشان اليوم يطول 🍳",
  "ممنوع «يلا نخرج» النهاردة، بعد الامتحانات 🚗😄",
  "اللي بيسأل «خلصت امتى؟» — يجهّز الشاي أحسن ☕😄",
  "الدوشة بتوصل للأوضة، والتركيز بيطير 🕊😄",
  "شوية تشجيع بدل الأسئلة، وكل حاجة هتبقى تمام 💚",
  "سيبوه يقفل الباب، ده مش زعل… ده تركيز 🚪",
  "المذاكرة عايزة أكل خفيف، مش وليمة 🥗😄",
  "حد يبص على الساعة، عشان الوقت بيجري ⏰",
  "لو لقيتوه بيبص في السقف، ده بيفكر… غالبًا 😄",
  "حد يفتكر إن في حد بيذاكر في البيت ده؟ 😄",
  "الواي فاي شغال، والمذاكرة شغالة… تعاونوا 🤝",
  "شوية سكوت، فيه فصل جوه البيت 📚",
  "اللي بيجيب سناكس للدكتور، له دعوة حلوة 🤲😄",
  "بلاش نفتح مواضيع دلوقتي، الدكتور في العمق 🕳😄",
  "الشاي بالنعناع للدكتور، والباقي يذاكر 😄",
  "حد يقفل النور في الأوضة التانية، توفير طاقة 🔌😄",
  "مفيش أغاني، فيه صوت قلم على ورق ✏️",
  "الدكتور في محاضرة مع نفسه، ممنوع المقاطعة 🤫",
  "الدكتور بيذاكر، فمين اللي هيغسل المواعين؟ 😄",
  "حد يبعتله كوباية شاي من غير سكر، عشان التركيز 😄",
  "في البيت واحد بيقرا، والباقي بيتفرج عليه 😄",
  "لو سألتوه سؤال في المنهج، هيجاوب… غالبًا 😄",
  "ممنوع الخروج النهاردة، الدكتور في معركة 📚😄",
  "حد يجهّز فاكهة قبل ما يطلب 🤍🍉",
  "التلفزيون على صوت واطي، والدكتور بيسمع كل حاجة 👂😄",
  "حد يخبط قبل ما يدخل، ده مكتب مش غرفة 😄",
  "المذاكرة محتاجة هواء، افتحوا الشباك 🪟",
  "شوية دعاء للدكتور، ده أحسن من الشاي 🤲😄"
];
// أدعية وآيات قصيرة، مقسّمة بمواضيع
const DUAS = [
  // للطالب
  { cat: "study", t: "﴿رَّبِّ زِدْنِي عِلْمًا﴾" },
  { cat: "study", t: "اللهم انفعني بما علّمتني، وعلّمني ما ينفعني" },
  { cat: "study", t: "اللهم لا سهلَ إلا ما جعلته سهلًا" },
  { cat: "study", t: "اللهم إني أسألك فهمًا كفهم الأنبياء" },
  { cat: "study", t: "اللهم بارك لي في وقتي وذهني" },
  { cat: "study", t: "اللهم اجعل المذاكرة سهلة عليّ، وبارك في جهدي" },
  { cat: "study", t: "اللهم أذهب عني النسيان، وذكّرني ما نسيت" },
  { cat: "study", t: "اللهم اجعل لي همة لا تنكسر، وعزمًا لا يلين" },
  // العلم
  { cat: "knowledge", t: "﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾" },
  { cat: "knowledge", t: "﴿رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي﴾" },
  { cat: "knowledge", t: "اللهم علّمني ما ينفعني وانفعني بما علّمتني" },
  { cat: "knowledge", t: "اللهم ألهمني الصواب في الجواب" },
  { cat: "knowledge", t: "﴿وَعَلَّمَكَ مَا لَمْ تَكُن تَعْلَمُ﴾" },
  { cat: "knowledge", t: "﴿يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ﴾" },
  { cat: "knowledge", t: "اللهم اجعل العلم حجة لي لا عليّ" },
  { cat: "knowledge", t: "اللهم ارزقني علمًا نافعًا وعملًا متقبلًا" },
  // السعي والاجتهاد
  { cat: "strive", t: "﴿وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ﴾" },
  { cat: "strive", t: "﴿إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ﴾" },
  { cat: "strive", t: "اللهم أعنّي ولا تعن عليّ" },
  { cat: "strive", t: "﴿وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا﴾" },
  { cat: "strive", t: "﴿وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَى﴾" },
  { cat: "strive", t: "﴿فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ﴾" },
  { cat: "strive", t: "اللهم بارك في جهدي ولا تضيّع تعبي" },
  { cat: "strive", t: "اللهم اجعل سعيي مشكورًا" },
  // الشكر
  { cat: "gratitude", t: "﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾" },
  { cat: "gratitude", t: "الحمد لله الذي بنعمته تتم الصالحات" },
  { cat: "gratitude", t: "اللهم أعنّي على ذكرك وشكرك وحسن عبادتك" },
  { cat: "gratitude", t: "﴿وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ﴾" },
  { cat: "gratitude", t: "﴿الْحَمْدُ لِلَّهِ الَّذِي هَدَانَا لِهَذَا﴾" },
  { cat: "gratitude", t: "اللهم لك الحمد كما ينبغي لجلال وجهك" },
  { cat: "gratitude", t: "الحمد لله على نعمة العقل والوقت" },
  { cat: "gratitude", t: "اللهم اجعلني من الشاكرين" },
  // دعاء الوالد لولده
  { cat: "child", t: "﴿رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ﴾" },
  { cat: "child", t: "﴿رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ﴾" },
  { cat: "child", t: "﴿رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي﴾" },
  { cat: "child", t: "اللهم اجعله من أهل القرآن، وبارك له في علمه" },
  { cat: "child", t: "اللهم احفظه ووفّقه، واجعل دراسته باب خير له" },
  { cat: "child", t: "اللهم إني أسألك له التوفيق والسداد" },
  { cat: "child", t: "اللهم بارك له في وقته وذهنه، واجعل عمله خالصًا لوجهك" },
  { cat: "child", t: "اللهم اجعله قرة عين لي، وبارك لي فيه" },
  { cat: "child", t: "اللهم اجعله بارًّا بي، واجعله من الصالحين" },
  { cat: "child", t: "اللهم وفّقه في دراسته، وبارك له في مستقبله" },
  { cat: "child", t: "اللهم احفظه من كل سوء، واجعل طريقه سهلًا" },
  { cat: "child", t: "﴿وَأَصْلِحْ لِي فِي ذُرِّيَّتِي﴾" },
  // التوفيق
  { cat: "success", t: "اللهم وفّقني لما تحب وترضى" },
  { cat: "success", t: "اللهم إني أسألك التوفيق والسداد في أمري" },
  { cat: "success", t: "﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً﴾" },
  { cat: "success", t: "اللهم يَسِّر ولا تُعَسِّر" },
  { cat: "success", t: "اللهم سدّد خطاي ووفّقني" },
  { cat: "success", t: "اللهم اجعل لي من كل همّ فرجًا" },
  { cat: "success", t: "﴿وَعَسَى أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ﴾" },
  { cat: "success", t: "اللهم اجعل نهايتي نهاية حسنة" },
  // الثبات
  { cat: "steadfast", t: "يا مقلّب القلوب ثبّت قلبي على دينك" },
  { cat: "steadfast", t: "اللهم إني أعوذ بك من الهمّ والحزن" },
  { cat: "steadfast", t: "اللهم اجعل العمل خالصًا لوجهك الكريم" },
  { cat: "steadfast", t: "حسبي الله ونعم الوكيل" },
  { cat: "steadfast", t: "اللهم ثبّتني على الطاعة" },
  { cat: "steadfast", t: "اللهم لا تكلني إلى نفسي طرفة عين" },
  { cat: "steadfast", t: "﴿فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ﴾" },
  { cat: "steadfast", t: "اللهم اجعل قلبي مطمئنًا بذكرك" },
  // صباح
  { cat: "morning", t: "أصبحنا وأصبح الملك لله، والحمد لله" },
  { cat: "morning", t: "اللهم بك أصبحنا، وبك أمسينا، وبك نحيا" },
  { cat: "morning", t: "اللهم إني أسألك علمًا نافعًا في يومي هذا" },
  { cat: "morning", t: "اللهم اجعل يومي هذا خير أيامي" },
  // مساء
  { cat: "evening", t: "أمسينا وأمسى الملك لله، والحمد لله" },
  { cat: "evening", t: "اللهم إني أسألك خير هذه الليلة وخير ما فيها" },
  { cat: "evening", t: "اللهم اجعل ليلتي هذه راحة وسكينة" },
  { cat: "evening", t: "اللهم اجعل نومي راحة لجسدي وقلبي" },
  { cat: "knowledge", t: "اللهم اجعل العلم النافع رفيقي في طريقي" },
  { cat: "strive", t: "اللهم لا تحرمنا أجر ما عملنا" },
  { cat: "gratitude", t: "اللهم اجعلنا من عبادك الشاكرين الصابرين" },
  { cat: "child", t: "اللهم اجعله من العلماء العاملين الصالحين" },
  { cat: "success", t: "اللهم اجعل خطواتي كلها خيرًا" },
  { cat: "steadfast", t: "اللهم اجعلني ممن يستمعون القول فيتبعون أحسنه" },
  { cat: "morning", t: "اللهم إني أسألك في هذا الصباح علمًا نافعًا ورزقًا طيبًا" },
  { cat: "morning", t: "أصبحنا على فطرة الإسلام، والحمد لله" },
  { cat: "morning", t: "اللهم اجعل صباحي هذا بداية خير 🤍" },
  { cat: "morning", t: "اللهم بك أصبحنا وبك نحيا، وعليك نتوكل" },
  { cat: "morning", t: "اللهم إني أعوذ بك من الكسل وسوء الكِبَر" },
  { cat: "morning", t: "اللهم ارزقني نشاطًا في يومي وبركة في وقتي" },
  { cat: "evening", t: "اللهم إني أسألك في هذه الليلة عفوًا وعافية" },
  { cat: "evening", t: "أمسينا على كلمة التوحيد، والحمد لله" },
  { cat: "evening", t: "اللهم اجعل ليلتي هذه سكينة وطمأنينة" },
  { cat: "evening", t: "اللهم إني أعوذ بك من شر ما في هذه الليلة" },
  { cat: "evening", t: "اللهم ارزقني نومًا هادئًا وقلبًا مطمئنًا" },
  { cat: "evening", t: "اللهم اختم يومي بمغفرة ورحمة 🤍" },
  { cat: "study", t: "اللهم اجعل مذاكرتي سهلة، وفهمي حاضرًا" },
  { cat: "study", t: "اللهم ارزقني صبرًا على المذاكرة وحلاوة في الفهم" },
  { cat: "study", t: "اللهم لا تجعل تعبي يضيع، وبارك في وقتي" },
  { cat: "study", t: "اللهم افتح عليّ فتوح العارفين" },
  { cat: "strive", t: "﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾" },
  { cat: "strive", t: "اللهم اجعل تعبي في ميزان حسناتي" },
  { cat: "strive", t: "اللهم لا تضيّع عملًا صالحًا عملته" },
  { cat: "knowledge", t: "﴿وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ﴾" },
  { cat: "knowledge", t: "﴿رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا﴾" },
  { cat: "knowledge", t: "اللهم اجعل فهمي نورًا في قلبي" },
  { cat: "gratitude", t: "﴿وَمَا بِكُم مِّن نِّعْمَةٍ فَمِنَ اللَّهِ﴾" },
  { cat: "gratitude", t: "الحمد لله على كل حال، وعلى ما أعطى وما منع" },
  { cat: "gratitude", t: "اللهم اجعلني ممّن يشكرون في السرّاء والضرّاء" },
  { cat: "success", t: "﴿رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا﴾" },
  { cat: "success", t: "اللهم وفّقني لما فيه خيري في الدنيا والآخرة" },
  { cat: "success", t: "اللهم اجعل النجاح حليفي في كل خطوة" },
  { cat: "steadfast", t: "﴿وَلَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾" },
  { cat: "steadfast", t: "اللهم أفرغ على قلبي صبرًا" },
  { cat: "steadfast", t: "اللهم اجعلني ثابتًا عند الشدائد" },
  { cat: "child", t: "اللهم اجعله في حفظك ورعايتك دائمًا" },
  { cat: "child", t: "اللهم ارزقه الصحة والعافية وطول العمر على طاعتك" },
  { cat: "child", t: "اللهم اجعله من المتفوقين النافعين لدينهم وأمتهم" },
  { cat: "morning", t: "اللهم اجعل أول النهار بركة، وآخره راحة" },
  { cat: "morning", t: "اللهم ارزقني في يومي هذا خيرًا وأكفني شره" },
  { cat: "morning", t: "اللهم إني أسألك علمًا وعملًا وهدىً وتقى" },
  { cat: "morning", t: "أصبحت أستودعك يومي، فاحفظه لي 🤍" },
  { cat: "morning", t: "اللهم اجعلني في هذا اليوم من الذاكرين الشاكرين" },
  { cat: "morning", t: "اللهم يسّر لي أمري في هذا اليوم" },
  { cat: "evening", t: "اللهم اجعل آخر يومي خيرًا من أوله" },
  { cat: "evening", t: "أمسيت أستودعك ليلي، فاحفظه لي 🤍" },
  { cat: "evening", t: "اللهم إني أسألك رحمة تهدي بها قلبي" },
  { cat: "evening", t: "اللهم ارزقني ليلة هادئة وفجرًا مطمئنًا" },
  { cat: "evening", t: "اللهم اغفر لي ما فعلت في يومي هذا" },
  { cat: "evening", t: "اللهم اجعلني من المستغفرين بالأسحار" }
];

function pickVariant(n, seed) { return ((seed % n) + n) % n; }
function bar10(pct) { const f = Math.max(0, Math.min(10, Math.round(pct / 10))); return "▰".repeat(f) + "▱".repeat(10 - f); }
function barSq(pct) { const f = Math.max(0, Math.min(8, Math.round(pct / 12.5))); return "■".repeat(f) + "□".repeat(8 - f); }

// اختيار عشوائي مع منع التكرار في آخر 7 أيام — بيتسجّل في حالة المتتبع
let RECENT_DIRTY = false;
function pickFreshIdx(st, kind, indices) {
  const today = nowIn("Africa/Cairo").date;
  const store = (st._recent = st._recent || {});
  const arr = Array.isArray(store[kind]) ? store[kind].slice() : [];
  const cutoff = new Date(today + "T00:00:00+02:00").getTime() - 7 * 86400000;
  const kept = arr.filter((e) => {
    const p = String(e).split("@");
    const i = Number(p[0]);
    const t = new Date(String(p[1]) + "T00:00:00+02:00").getTime();
    return t >= cutoff && indices.indexOf(i) >= 0;
  });
  const used = new Set(kept.map((e) => Number(String(e).split("@")[0])));
  let pool = indices.filter((i) => !used.has(i));
  if (!pool.length) { pool = indices.slice(); kept.length = 0; }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  kept.push(pick + "@" + today);
  store[kind] = kept;
  RECENT_DIRTY = true;
  return pick;
}
function pickFresh(st, kind, n) { const a = []; for (let i = 0; i < n; i++) a.push(i); return pickFreshIdx(st, kind, a); }
function pickDuaFresh(st, cat) {
  const idx = DUAS.map((d, i) => (d.cat === cat ? i : -1)).filter((i) => i >= 0);
  return DUAS[pickFreshIdx(st, "dua:" + cat, idx.length ? idx : DUAS.map((d, i) => i))].t;
}
function pickCatBag(st, kind, cats) {
  const store = (st._recent = st._recent || {});
  const key = "bag:" + kind;
  let bag = Array.isArray(store[key]) ? store[key].filter((c) => cats.indexOf(c) >= 0) : [];
  if (!bag.length) bag = cats.slice();
  const pick = bag.splice(Math.floor(Math.random() * bag.length), 1)[0];
  store[key] = bag;
  RECENT_DIRTY = true;
  return pick;
}
function pickPepFresh(st) { return PEP[pickFresh(st, "pep", PEP.length)]; }
function pickFunFresh(st) { return FUN[pickFresh(st, "fun", FUN.length)]; }

// رسايل المذاكرة: 6 عائلات × 4 = 24 شكل
function composeStudyBase(st, kind, slot) {
  const d = new Date();
  const open = typeof st.open === "number" ? st.open : 0;
  const done = typeof st.doneCount === "number" ? st.doneCount : 0;
  const pct = typeof st.pct === "number" ? st.pct : 0;
  const ward = st.ward === true;
  const unit = st.currentUnit || "مفيش مادة محددة";
  const next = st.nextUnit || "";
  const ramDays = Math.max(0, Math.ceil((new Date("2027-02-08T00:00:00+02:00") - d) / 86400000));
  const wA = ward ? "🤍 الورد: تمام ✅" : "🤍 الورد: لسه ⏳";
  const wB = ward ? "🌿 الورد متغطي ✅" : "🌱 الورد مستني ⏳";
  const s = pickFresh(st, "shape:study", 24);
  const fam = Math.floor(s / 4), v = s % 4;

  if (fam === 0) {                        // شريط تقدّم
    if (v === 0) return ["📊 <b>يومك</b> 🗓", bar10(pct) + " <b>" + arNum(pct) + "%" + "</b>", "✅ خلصت " + arNum(done) + " · ⏳ فاضل " + arNum(open), wA].join("\n");
    if (v === 1) return ["🚀 <b>خط الشغل النهاردة</b>", barSq(pct) + " " + arNum(pct) + "%" + " 💪", "✅ " + arNum(done) + " خلصوا · ⏳ " + arNum(open) + " فاضلين", wB].join("\n");
    if (v === 2) return ["🎯 <b>" + arNum(pct) + "%" + "</b> من يومك خلص 🔥", bar10(pct), "⏳ فاضل " + arNum(open) + " مهمة" + (ward ? " · 🤍 والورد تمام" : " · 🤍 والورد لسه")].join("\n");
    return ["⏱ <b>وضعك دلوقتي</b> 📈", "✅ خلصت <b>" + arNum(done) + "</b> · ⏳ فاضل <b>" + arNum(open) + "</b>", bar10(pct) + " " + arNum(pct) + "%" + " ✨", wA].join("\n");
  }
  if (fam === 1) {                        // خطة مرقّمة
    const third = ward ? "مراجعة خفيفة 📖" : "الورد 🤍";
    if (v === 0) return ["🎯 <b>خطة النهاردة</b> 📋", "1. " + unit + " 📚", next ? "2. " + next + " 📝" : "", (next ? "3. " : "2. ") + third].filter(Boolean).join("\n");
    if (v === 1) return ["🏁 <b>ابدأ من هنا</b> 👇", "• " + unit + " 📚", next ? "• " + next + " 📝" : "", "• " + third].filter(Boolean).join("\n");
    if (v === 2) return ["📌 <b>اللي عليك النهاردة</b> 🗒", "1) " + unit + " 📚", next ? "2) " + next + " 📝" : "", (next ? "3) " : "2) ") + third].filter(Boolean).join("\n");
    return ["🧭 <b>ترتيب مقترح</b>", "📚 " + unit + " ← ابدأ بيها", next ? "📝 " + next + " ← بعدها" : "", "🤍 " + third + " ← واقفل بسرعة"].filter(Boolean).join("\n");
  }
  if (fam === 2) {                        // ودّي قصير
    if (v === 0) return ["☀️ صباح الفلاحة يا دكتور", "النهاردة " + arNum(open) + " مهمة 📚" + (ward ? " والورد خلص 🤍" : " والورد لسه 🤍") + "."].join("\n");
    if (v === 1) return ["🌿 يا دكتور", "فاضل " + arNum(open) + " مهمة بس ⏳، و" + (ward ? "الورد تمام 🤍" : "الورد مستنيك 🤍") + "."].join("\n");
    if (v === 2) return ["🙂 إزيك يا دكتور", "خلّي أول حاجة النهاردة " + unit + " 📚."].join("\n");
    return ["🌙 مساء الخير يا دكتور", "يومك " + arNum(pct) + "% 📊 — مش وحش خالص 👏", ward ? "🤍 الورد متغطي، فاضل بس المهام ✅" : "⏳ فاضل شوية مهام والورد 🤍"].join("\n");
  }
  if (fam === 3) {                        // ديني + دراسي
    const cairoMin = nowIn("Africa/Cairo").minutes;
    const adh = cairoMin < 12 * 60 ? "🕌 <b>أذكار الصباح</b> ☀️ — الوقت لحد الظهر" : cairoMin >= 16 * 60 ? "🕌 <b>أذكار المساء</b> 🌙 — الوقت لحد المغرب" : "🕌 <b>أذكارك</b> 🤍 — دقيقتين وخلاص";
    if (v === 0) return [adh, wA, "📚 مذاكرة: " + arNum(open) + " مهمة · " + unit].join("\n");
    if (v === 1) return [adh, "📖 وردك النهاردة: " + (ward ? "خلص ✅" : "لسه ⏳"), "🎯 " + unit + (next ? " وبعدها " + next : "") + " 📚"].join("\n");
    if (v === 2) return ["🌿 <b>قبل ما تبدأ</b> 🕌", "اقرا أذكارك الأول — " + (ward ? "ووردك تمام ✅" : "ووردك لسه ⏳"), "📚 بعدها: " + unit, "📖 ﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾"].join("\n");
    return [adh, "🔸 فاضل: " + arNum(open) + " مهمة ⏳ · " + arNum(pct) + "% من يومك 📊", "🔸 الوحدة: " + unit + " 📚"].join("\n");
  }
  if (fam === 4) {                        // حاجة واحدة بس
    if (v === 0) return ["🎯 <b>حاجة واحدة النهاردة</b>", "📚 " + unit, "⏳ 25 دقيقة وخلاص 💪", wA].join("\n");
    if (v === 1) return ["🚩 <b>ابدأ بالحاجة دي</b>", "📚 " + unit + " 📖", "✅ لما تخلصها، علّم عليها", wB].join("\n");
    if (v === 2) return ["🧩 <b>قطعة واحدة كل مرة</b>", "الوحدة: " + unit + " 📚", next ? "بعدها: " + next + " 📝" : "بعدها: راحة 10 دقايق ☕"].join("\n");
    return ["🔹 <b>أسهل حاجة تبدأ بيها</b>", "📖 " + unit, "⏳ 15 دقيقة بس، وبعدها قرر 💪"].join("\n");
  }
  // أرقام وملخص
  if (v === 0) return ["🔢 <b>ملخص سريع</b>", "✅ " + arNum(done) + " · ⏳ " + arNum(open) + " · " + arNum(pct) + "%", wA].join("\n");
  if (v === 1) return ["📈 <b>النهاردة بالأرقام</b>", "خلصت: " + arNum(done) + " ✅", "فاضل: " + arNum(open) + " ⏳", "النسبة: " + arNum(pct) + "%" + " 📊"].join("\n");
  if (v === 2) return ["🗂 <b>اللي فاضل عليك</b>", arNum(open) + " مهمة ⏳", "ابدأ بـ " + unit + " 📚", wB].join("\n");
  return ["⏳ <b>الوقت والباقي</b>", "فاضل " + arNum(open) + " مهمة · رمضان فاضل " + arNum(ramDays) + " يوم 🌙", "📚 " + unit].join("\n");
}

// حكم ونصايح قصيرة — من غير نسبة لحد
const SAY = [
  "بقدر الكدّ تُكتسب المعالي، ومن طلب العلا سهر الليالي",
  "العلم ما نفع، ليس العلم ما حُفظ",
  "القلب في سيره إلى الله كالطائر: المحبة رأسه، والخوف والرجاء جناحاه",
  "ما ضُرب العبد بعقوبة أعظم من قسوة القلب",
  "الناس إلى العلم أحوج منهم إلى الطعام والشراب",
  "افهم الأول وبعدها احفظ — الحفظ من غير فهم بيطير",
  "أي سؤال في دماغك اكتبه في الهامش واسأل عليه",
  "الرسم بالإيد بيثبّت أكتر من القراءة عشر مرات",
  "المحاضرة اللي متكتبتش، كأنها ماحصلتش",
  "راجع اللي أخدته امبارح قبل ما تبدأ الجديد",
  "مفيش سؤال ساذج، فيه سؤال متسألتوش",
  "لو مش فاهم حتة، ارجع خطوتين لورا",
  "حلّ الأسئلة القديمة، ده أسرع طريق للدرجة",
  "خد النوته بإيدك، مش بالصور",
  "المدرس بيحب اللي يسأل، مش اللي يقول فهمت",
  "لمّ الورق في ملف واحد، عشان متضيعش وقتك في التدوير",
  "حلّ امتحان السنة اللي فاتت كأنه امتحان حقيقي",
  "لو المعلومة مش داخلة، علّمها لحد تاني",
  "خد 5 دقايق تلخيص في آخر كل محاضرة",
  "اللي بيتكتب بإيدك، بيفضل معاك أطول",
  "الجهد اللي مش بتشوف نتيجته دلوقتي، بيبان بعدين",
  "المذاكرة الصغيرة كل يوم، أقوى من المذاكرة الكبيرة قبل الامتحان",
  "القليل الدائم خير من الكثير المنقطع",
  "من جدّ وجد، ومن زرع حصد",
  "العلم نور، والجهل ظلمة",
  "الوقت كالسيف إن لم تقطعه قطعك",
  "الصبر مفتاح الفرج",
  "خير الأعمال ما دام ولو كان قليلًا",
  "النجاح مجموع خطوات صغيرة متكررة",
  "اللي بيتعلم النهاردة، بيعرف بكرة",
  "التعب ساعة، والنتيجة سنين",
  "اطلب العلم من المهد إلى اللحد"
];
function pickSayFresh(st) { return "📜 " + SAY[pickFresh(st, "say", SAY.length)]; }

// إيموجي كتير ومتغيّر
const EMO = ["💬", "🔥", "💪", "🌟", "⚡", "🌿", "🎯", "🚀", "✨", "🙌", "🌱", "🫶", "🧠", "📚", "🏅", "🌤", "💚", "🕊", "🍀", "⭐", "🌈", "🤍", "👏", "🎉"];
function emoPick() { return EMO[Math.floor(Math.random() * EMO.length)]; }

// توازن دين ودنيا
const BAL = [
  "المذاكرة عبادة لو نويت بيها النفع 🤍",
  "طلب العلم طريق للجنة — قال ﷺ: «من سلك طريقًا يبتغي فيه علمًا سهّل الله له طريقًا إلى الجنة» 🕌",
  "جسمك أمانة — نام بدري وقوم بدري، والدنيا هتظبط ⏰",
  "بِرّ الوالدين عبادة — مكالمة صغيرة بتفرّح 🤍",
  "الأمانة في الشغل عبادة — اعمل اللي عليك وأحسن فيه 💪",
  "اشكر اللي معاك، واطلب المزيد 🤍",
  "اعمل لدنياك كأنك تعيش أبدًا، واعمل لآخرتك كأنك تموت غدًا 🌿",
  "صلّي الفجر، وابدأ المذاكرة قبل ما الدنيا تصحّي ☀️",
  "خد بريك تصلّي فيه، وارجع أصفى 🕌",
  "امشي 10 دقايق بين مذاكرة ومذاكرة — الدماغ بتشتغل أحسن 🚶",
  "النية الصالحة بتحوّل العادة عبادة 🤍",
  "الدنيا مزرعة الآخرة — كل جهد بيتحسب 🌱",
  "خد حق جسمك من الراحة، مش كسل — ده توازن 💚",
  "البركة في الوقت لما تطيع ربنا فيه ⏰",
  "النجاح مش بس درجة، كمان خلق 🤝",
  "ساعد حد في مذاكرة — العلم بينمو لما تشاركه 📚",
  "ادعي قبل ما تبدأ، وبعد ما تخلص اشكر 🤲",
  "المذاكرة مش بديل عن الصلاة — الصلاة الأول ⏳",
  "يومك فيه حق لربك، وحق لنفسك، وحق لأهلك 🤍",
  "الاجتهاد من غير أمانة مش نجاح 💪",
  "لو تعبت، صلّي ركعتين وارجع — القلب بيهدى 🕌",
  "قوم امشي شوية في الهوا، وارجع بدماغ صافية 🍃",
  "الرزق بيد الله، والسعي عليك — اعمل وسيب الباقي 🤲",
  "خليك صادق في كلامك، ولو على نفسك 🤝",
  "صلّي الفجر في وقتها، وشوف بركة يومك 🤍",
  "قرآن قبل المذاكرة — القلب بيهدى والعقل بيصفّى 📖",
  "ساعد أهلك في البيت، ولو حاجة صغيرة 🤍",
  "الصدق في الشغل عبادة، والكذب بيضيّع البركة 🤝",
  "خد حق عينك من النوم، مفيش نجاح من غير صحة 💚",
  "اتكلم مع أهلك كل يوم شوية، ده بر 🤍",
  "اطلب العلم النافع، وانفع بيه الناس 🌱",
  "خليك محترم في الخلاف، ده من العلم 🤝",
  "الدعاء قبل الامتحان وبعده — الاتنين عبادة 🤲",
  "يوم فيه صلاة في وقتها = يوم مبارك 🕌"
];
function pickBalFresh(st) { return BAL[pickFresh(st, "bal", BAL.length)]; }


// آخر سطر: تحفيز أو مقولة — عشوائي
function composeStudy(st, kind, slot) {
  const base = composeStudyBase(st, kind, slot);
  const r = Math.random();
  const line = r < 0.10 ? "🤲 " + pickDuaFresh(st, "study") : r < 0.46 ? emoPick() + " " + pickPepFresh(st) : r < 0.74 ? "🌿 " + pickBalFresh(st) : pickSayFresh(st);
  return base + "\n" + line + (Math.random() < 0.5 ? " " + emoPick() : "");
}

// تقييم آخر اليوم (من فورست) — 12 شكل
function stars5(pct) {
  const f = Math.max(0, Math.min(5, Math.round(pct / 20)));
  return "⭐".repeat(f) + "☆".repeat(5 - f);
}
function composeEod(st, slot) {
  const open = typeof st.open === "number" ? st.open : 0;
  const done = typeof st.doneCount === "number" ? st.doneCount : 0;
  const pct = typeof st.pct === "number" ? st.pct : 0;
  const ward = st.ward === true;
  const unit = st.currentUnit || "مذاكرة";
  const v = pickFresh(st, "shape:eod", 12);
  const dcat = pickCatBag(st, "eoddua", ["success", "steadfast", "knowledge", "gratitude", "strive"]);
  const w = ward ? "🤍 الورد: تمام ✅" : "🤍 الورد: لسه ⏳";
  if (v === 0) return ["🌙 <b>تقييم اليوم</b> 🗓", "✅ خلصت <b>" + arNum(done) + "</b> مهمة · ⏳ فاضل <b>" + arNum(open) + "</b>", w, pct >= 60 ? "👏 يوم كويس، كمّل كده 💪" : "🌱 بكرة أحسن، ابدأ بدري 🚀", "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 1) return ["⭐ <b>خلاصة النهاردة</b>", "📊 نسبة يومك: <b>" + arNum(pct) + "%" + "</b>", "📚 آخر حاجة: " + unit, ward ? "✅ الورد متغطي — تحفة 🌿" : "🤍 الورد لسه — دقيقتين وتخلصه", "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 2) return ["🏁 <b>قفلنا اليوم</b> 🔒", "✅ " + arNum(done) + " خلصوا · ⏳ " + arNum(open) + " عليهم الدور", ward ? "🌿 الورد تمام" : "🌱 الورد لسه", "🎯 أول حاجة بكرة: " + unit, "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 3) return ["📋 <b>تقرير آخر اليوم</b>", "• خلصت: " + arNum(done) + " ✅", "• فاضل: " + arNum(open) + " ⏳", "• النسبة: " + arNum(pct) + "%" + " 📈", ward ? "• الورد: تمام 🤍" : "• الورد: لسه 🤍", "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 4) return ["📊 <b>يومك في سطر</b>", bar10(pct) + " <b>" + arNum(pct) + "%" + "</b>", "✅ " + arNum(done) + " · ⏳ " + arNum(open) + " · " + (ward ? "🤍 ورد تمام" : "🤍 ورد لسه"), "📖 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 5) return ["🤲 <b>قبل ما تنام</b> 🌙", "الحمد لله على كل حال 🙏", "📊 النهاردة: " + arNum(pct) + "%" + " · ✅ " + arNum(done) + " · ⏳ " + arNum(open), ward ? "🤍 ووردك تمام، ما شاء الله ✅" : "🤍 ووردك لسه — تقدر تلحقه دلوقتي ⏳", "🌿 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 6) return ["🏅 <b>نتيجة النهاردة</b>", "التقدير: " + stars5(pct), "📚 " + unit + " 📖", ward ? "✅ الورد تم" : "⏳ الورد لسه", "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 7) return ["🌿 <b>خلصت يومك</b> 🕌", "📈 النسبة: " + arNum(pct) + "%" + " · ✅ " + arNum(done) + " · ⏳ " + arNum(open), "🎯 أول حاجة بكرة: " + unit, "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 8) return ["🌙 <b>آخر اليوم</b>", "خلصت " + arNum(done) + " · فاضل " + arNum(open) + " 📊", "التقدير: " + stars5(pct), "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 9) return ["📖 <b>آية وتقرير</b>", "﴿وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَى﴾", "" + arNum(pct) + "%" + " · ✅ " + arNum(done) + " · ⏳ " + arNum(open), "🌿 " + pickDuaFresh(st, dcat)].join("\n");
  if (v === 10) return ["🕌 <b>قبل النوم</b> 🌙", "الحمد لله على يومك 🙏", "" + arNum(pct) + "%" + " · " + (ward ? "الورد تم ✅" : "الورد لسه ⏳"), "🤲 " + pickDuaFresh(st, dcat)].join("\n");
  return ["🏁 <b>قفل اليوم</b> 🔒", barSq(pct) + " " + arNum(pct) + "%", "✅ " + arNum(done) + " · ⏳ " + arNum(open), "🎯 بكرة: " + unit, "🤲 " + pickDuaFresh(st, dcat)].join("\n");
}

// رسالة ولي الأمر (من فورست) — 12 شكل، رسمية ومحترمة، من غير سطر الورد
function composeGuardian(st, slot) {
  const pct = typeof st.pct === "number" ? st.pct : 0;
  const v = pickFresh(st, "shape:guard", 12);
  const st5 = stars5(pct);
  const late = typeof st.late === "number" ? st.late : 0;
  const sk = typeof st.streakN === "number" ? st.streakN : 0;
  const heads = [
    "🕌 <b>تقرير المتابعة اليومي</b>", "🌿 <b>متابعة يوم</b>", "📋 <b>ملخص اليوم</b>",
    "🕋 <b>تقرير لولي الأمر</b>", "📖 <b>تقرير المتابعة</b>", "🤲 <b>تقرير ثم دعاء</b>",
    "🕌 <b>تقرير اليوم لولي الأمر</b>", "✉️ <b>متابعة يوم</b>", "🕌 <b>تقرير المتابعة</b>",
    "🌿 <b>متابعة اليوم</b>", "📖 <b>تقرير مختصر</b>", "🕋 <b>متابعة يومية</b>"
  ];
  const tails = [
    "💚 جزاكم الله خيرًا على المتابعة", "💚 شكرًا لحرصكم", "🌙 تقبل الله منا ومنكم",
    "🌿 بارك الله فيكم", "💚 جزيل الشكر على متابعتكم", "🌿 نسأل الله أن يبارك فيه وفيكم",
    "💚 بارك الله فيكم على المتابعة", "🌿 جزاكم الله خيرًا", "💚 جزاكم الله خيرًا",
    "💚 شكرًا لتعاونكم", "🌿 بارك الله فيكم", "💚 تقبل الله منا ومنكم"
  ];
  return [
    heads[v] + " · " + st5,
    "📌 المتراكم: " + arNum(late) + " · 🔥 " + arNum(sk) + " يوم",
    "🤲 " + pickDuaFresh(st, "child"),
    "💬 " + pickPepFresh(st),
    tails[v]
  ].join("\n");
}

// رسالة خفيفة مستقلة لأهل البيت من فورست
function composeFun(st) { return pickFunFresh(st); }

// سطر المذاكرة من حالة المتتبع نفسها — نفس الأرقام اللي في التطبيق
function arNum(n) { return String(n).replace(/[0-9]/g, (x) => "0123456789"[+x]); }
function studyLine(st) {
  if (!st) return "";
  const bits = [];
  if (typeof st.open === "number") bits.push("مستحق النهاردة: " + arNum(st.open));
  if (typeof st.doneCount === "number") bits.push("خلصت: " + arNum(st.doneCount));
  if (st.currentUnit) bits.push("الوحدة: " + st.currentUnit);
  if (st.ward === true) bits.push("ورد النهاردة: تمام");
  else if (st.ward === false) bits.push("ورد النهاردة: لسه");
  return bits.join(" · ");
}

// مين البوت اللي بيبعت كل نوع — بيتطبع في ملخص التشغيل
try {
  for (const [label, token] of [["user", USER_BOT], ["guard", GUARD_BOT]]) {
    if (!token) { note(`- bot ${label}: (token missing)`); continue; }
    const r = await fetch(`https://api.telegram.org/bot${token}/getMe`);
    const j = await r.json().catch(() => ({}));
    note(`- bot ${label}: @${(j.result && j.result.username) || "?"} — ${(j.result && j.result.first_name) || "?"}`);
  }
} catch (e) {}

const users = await db.collection("users").listDocuments();

// مسار واحد لكل مستخدم: قائمة المستخدمين مرة، وقراءة الحالة والإعدادات مرة — بدل 4 رحلات لكل مستخدم
const NUDGES = [
  { id: "mid", marker: "midPostedOn", from: Number(process.env.MID_FROM_MIN || 13 * 60), to: Number(process.env.MID_TO_MIN || 13 * 60 + 30) },
  { id: "eve", marker: "evePostedOn", from: Number(process.env.EVE_FROM_MIN || 18 * 60), to: Number(process.env.EVE_TO_MIN || 18 * 60 + 30) }
];

const ADH = [
  { id: "adhM", marker: "adhMPostedOn", from: 6 * 60 + 15, to: 9 * 60,
    text: "أذكار الصباح — الوقت من 6 الصبح لحد الظهر.\n\nخد دقيقتين، قولها وخلاص، وبعدها ابدأ يومك. اللي فاتك منها النهاردة مش هيوقف حاجة." },
  { id: "adhE", marker: "adhEPostedOn", from: 18 * 60, to: 21 * 60,
    text: "أذكار المساء — الوقت لحد المغرب.\n\nدقيقتين قبل ما اليوم يخلص: قولها، واقفل يومك مرتاح." }
];
let nudgeSent = 0, sent = 0, eodSent = 0, guardSent = 0, adhSent = 0, funSent = 0, ramSent = 0;
/* خريطة تصحيح أرقام المتابعين — الرقم القديم بيتبدل بالصح مهما كتب التطبيق */
const GUARD_MAP = { "5667771967": "6724596934" };
function guardList(st) {
  const src = Array.isArray(st.guardians) ? st.guardians.map(String) : [];
  const out = [];
  for (const id of src) { const m = GUARD_MAP[id] || id; if (out.indexOf(m) < 0) out.push(m); }
  return out;
}

for (const userRef of users) {
  STATUS.users++;
  const { state, where, info } = await readUserState(userRef);
  if (!state) { note(`- user ${userRef.id}: no tracker state`); continue; }
  STATUS.states++;
  const cfg = await chatFor(userRef);
  const now = nowIn(cfg.tz);
  const fresh = state.date === now.date;
  note(`- user ${userRef.id}: where=${where} date=${state.date} keys=${Object.keys(state).join(",") || "-"} field=${info.fieldExists ? "y[" + info.fieldKeys.join("/") + "]" : "n"} doc=${info.docExists ? "y[" + info.docKeys.join("/") + "]" : "n"} chat=${cfg.chatId ? "y" : "n"} guard=${Array.isArray(state.guardians) ? state.guardians.length : 0} guardLast=${state.guardianReport ? (state.guardianReport.ok.length + "ok/" + state.guardianReport.failed.length + "fail@" + state.guardianReport.date) : "-"} eodOn=${state.eodOn === true ? "y" : "n"} eodAt=${state.eodPostedOn || "-"} guardAt=${state.guardPostedOn || "-"} funAt=${state.funPostedOn || "-"}`);

  if ((process.env.PREVIEW || "").trim() === "revertguard") {
    const WRONG = ["8Bfv2xCR9DN0twug4chyPLlPP5y2", "UdisxZtyZ7hSO0IFFKp0fOQYYbs2", "VZDiRyQbspXKGOPNfcVRHyyz3n13", "W1XM7jLQRFfqwJgR9kShqIRZDzf2", "b7eESSb0IqblaHr7jXSlhLF5izZ2", "hY9bgOaqMsVwYqRfYkTScAfiouh1"];
    if (WRONG.indexOf(userRef.id) >= 0) {
      const cur = Array.isArray(state.guardians) ? state.guardians.map(String) : [];
      if (cur.length === 1 && cur[0] === "6724596934") {
        await markState(userRef, where, { guardians: [] });
        note(`- REVERTGUARD ${userRef.id}: [${cur.join(",")}] -> []`);
      } else {
        note(`- REVERTGUARD ${userRef.id}: skipped (now [${cur.join(",")}])`);
      }
    }
    continue;
  }

  if ((process.env.PREVIEW || "").trim().indexOf("fixguard:") === 0) {
    const parts = (process.env.PREVIEW || "").trim().split(":");
    const oldId = parts[1], newId = parts[2], onlyUid = parts[3] || "";
    if (onlyUid && userRef.id !== onlyUid) continue;
    const before = Array.isArray(state.guardians) ? state.guardians.map(String) : [];
    const after = before.filter((x) => x !== String(oldId));
    if (after.indexOf(String(newId)) < 0) after.push(String(newId));
    await markState(userRef, where, { guardians: after });
    state.guardians = after;
    note(`- FIXGUARD ${userRef.id}: [${before.join(",")}] -> [${after.join(",")}]`);
    continue;
  }

  if ((process.env.PREVIEW || "").trim() === "dump") {
    try {
      const snap = await userRef.get();
      const d = (snap && snap.exists ? snap.data() : {}) || {};
      let f = {}; try { f = JSON.parse(d.data || "{}"); } catch (e) { f = {}; }
      const ss = Array.isArray(f.sessions) ? f.sessions : [];
      const tk = ss.filter((x) => x && String(x.id).indexOf("tk") === 0);
      const tr = d.tracker || {};
      const last = tk.length ? tk[tk.length - 1] : null;
      note(`- DUMP ${userRef.id}: docKeys=${Object.keys(d).join(",")} doneIds=${Array.isArray(tr.doneIds) ? tr.doneIds.length : "-"} pct=${tr.pct} forestSessions=${ss.length} tkSessions=${tk.length} coins=${f.coins} species=${f.species || "-"} lastTk=${last ? (last.id + "@" + new Date(last.start).toISOString() + " mins=" + last.mins + " coins=" + last.coins) : "-"}`);
    } catch (e) { note("- DUMP failed: " + e.message); }
    continue;
  }

  // معاينة: print = اطبع النسخ في اللوج من غير ما تبعت — أو study/eod/guard/all = ابعت
  const PREVRAW = (process.env.PREVIEW || "").trim();
  if (PREVRAW && PREVRAW !== "false" && cfg.chatId) {
    const PRINT = PREVRAW.indexOf("print") === 0;
    const PREV = PRINT ? (PREVRAW.slice(5).replace(/^:/, "") || "all") : PREVRAW;
    const [kindRaw, nRaw] = PREV.split(":");
    const kind = ["study", "eod", "guard", "all"].includes(kindRaw) ? kindRaw : "study";
    const n = Math.max(1, Math.min(4, Number(nRaw) || 1));
    const bodyFor = (k, i) => (k === "study" ? composeStudy(state, "preview", i) : k === "eod" ? composeEod(state, i) : composeGuardian(state, i));
    const jobs = [];
    if (PRINT) {
      const kinds = kind === "all" ? ["study", "eod", "guard"] : [kind];
      for (const k of kinds) for (let i = 0; i < 4; i++) jobs.push([k, i, bodyFor(k, i)]);
    } else if (kind === "all") { jobs.push(["study", 0, composeStudy(state, "preview", 0)], ["eod", 0, composeEod(state, 0)], ["guard", 0, composeGuardian(state, 0)]); }
    else { for (let i = 0; i < n; i++) jobs.push([kind, i, bodyFor(kind, i)]); }
    for (const [k, i, body] of jobs) {
      if (PRINT) { console.log("<<<BODY " + k + "#" + i + ">>>"); console.log(body); console.log("<<<END>>>"); continue; }
      const t = k === "study" ? USER_BOT : GUARD_BOT;
      const r = await tg(t, "sendMessage", { chat_id: cfg.chatId, text: body, disable_web_page_preview: true, parse_mode: "HTML" });
      note(r.ok ? "- PREVIEW " + k + " sent" : "- PREVIEW " + k + " FAILED: " + r.status + " " + r.desc);
      await new Promise((r2) => setTimeout(r2, 1200));
    }
    process.exit(0);
  }

  // 1) تنبيهات النص: 1 الظهر و6 المغرب — كل واحد مرة واحدة في اليوم
  for (const w of NUDGES) {
    if (!cfg.chatId || !state.nudgeText || !fresh) continue;
    if (state[w.marker] === state.date) continue;
    const nudgeAt = windowFor(now.date, w.from, w.to, "nudge:" + w.id);
    if (!FORCE && (now.minutes < nudgeAt || now.minutes > w.to)) continue;
    if (DRY) { note(`- would send ${w.id} nudge to ${cfg.chatId}`); continue; }
    const nudgeText = composeStudy(state, "nudge", w.id === "eve" ? 1 : 0);
    const r = await tg(USER_BOT, "sendMessage", { chat_id: cfg.chatId, text: nudgeText, disable_web_page_preview: true });
    if (r.ok) {
      const patch = {}; patch[w.marker] = state.date; patch[w.marker + "At"] = Date.now();
      await markState(userRef, where, patch);
      nudgeSent++; note(`- NUDGE ${w.id} (د. سلمان) sent to ${cfg.chatId}`);
    } else {
      note(`- NUDGE ${w.id} FAILED to ${cfg.chatId}: ${r.status} ${r.desc}`);
    }
  }

  // 2) الملخص اليومي: من 7 لـ 9 بالليل
  if (cfg.chatId && state.message && state.date && fresh && state.postedOn !== state.date) {
    const dailyAt = SEND_AFTER || windowFor(now.date, 19 * 60, 21 * 60, "summary");
    if (FORCE || now.minutes >= dailyAt) {
      if (DRY) { note(`- would send (dry) type=${state.chosen || "stats"} to ${cfg.chatId}`); }
      else {
        const pick = composeStudy(state, "summary", 2);
        const r = await tg(USER_BOT, "sendMessage", { chat_id: cfg.chatId, text: pick, disable_web_page_preview: true });
        if (r.ok) {
          await markState(userRef, where, { postedOn: state.date, postedType: state.chosen || "stats", postedAt: Date.now() });
          sent++; note(`- SUMMARY (د. سلمان) sent to ${cfg.chatId}`);
        } else {
          note(`- FAILED to ${cfg.chatId}: ${r.status} ${r.desc}`);
        }
      }
    }
  }

  // 3) رسالة آخر اليوم: بعد 9:15 بالليل، ومش بتشتغل غير لما eodOn تبقى true
  if (process.env.EOD_ON !== "false" && cfg.chatId && state.messageEod && state.eodOn !== false && fresh && state.eodPostedOn !== state.date) {
    const eodAt = EOD_AFTER || windowFor(now.date, 21 * 60 + 15, 22 * 60 + 30, "eod");
    if (FORCE || now.minutes >= eodAt) {
      if (DRY) { note(`- would send EOD to ${cfg.chatId}`); }
      else {
        const r = await tg(GUARD_BOT, "sendMessage", { chat_id: cfg.chatId, text: composeEod(state, 1), disable_web_page_preview: true, parse_mode: "HTML" });   /* تقييم آخر اليوم من فورست */
        if (r.ok) {
          await markState(userRef, where, { eodPostedOn: state.date, eodPostedAt: Date.now() });
          eodSent++; note(`- EOD (Forest) sent to ${cfg.chatId}`);
        } else {
          note(`- EOD FAILED to ${cfg.chatId}: ${r.status} ${r.desc}`);
        }
      }
    }
  }

  // 3.4) رسالة خفيفة لأهل البيت من فورست — رسالة مستقلة، مش جوه تقرير المتابعة
  if (state.funnyOn !== false && Array.isArray(state.guardians) && guardList(state).length
      && fresh && state.funPostedOn !== state.date) {
    const funAt = process.env.FUN_AFTER_MIN ? Number(process.env.FUN_AFTER_MIN) : windowFor(now.date, 19 * 60 + 30, 20 * 60 + 45, "fun");
    if (FORCE || now.minutes >= funAt) {
      const body = composeFun(state);
      const ok = [], failed = [];
      for (const id of guardList(state)) {
        if (DRY) { ok.push(String(id)); continue; }
        const r = await tg(GUARD_BOT, "sendMessage", { chat_id: String(id), text: body, parse_mode: "HTML" });
        if (r.ok) { ok.push(String(id)); funSent++; note(`- fun line (Forest) OK ${id}`); }
        else { failed.push(String(id)); note(`- fun line FAILED ${id}: ${r.status} ${r.desc}`); }
      }
      if (!DRY) await markState(userRef, where, { funPostedOn: state.date });
    }
  }

  // 3.5) أذكار الصباح والمساء من بوت د. سلمان — مش مربوطة بحالة المتتبع
  for (const w of ADH) {
    if (!cfg.chatId) continue;
    if (state[w.marker] === state.date && state.date) continue;
    const adhAt = windowFor(now.date, w.from, w.to, "adh:" + w.id);
    if (!FORCE && (now.minutes < adhAt || now.minutes > w.to)) continue;
    if (DRY) { note(`- would send ${w.id} adhkar to ${cfg.chatId}`); continue; }
    const adhBody = w.text + "\n\n🤲 " + pickDuaFresh(state, w.id === "adhM" ? "morning" : "evening");
    const r = await tg(USER_BOT, "sendMessage", { chat_id: cfg.chatId, text: adhBody, disable_web_page_preview: true });
    if (r.ok) { await markState(userRef, where, { [w.marker]: state.date || now.date }); adhSent++; note(`- ADH ${w.id} (د. سلمان) sent to ${cfg.chatId}`); }
    else note(`- ADH ${w.id} FAILED: ${r.status} ${r.desc}`);
  }

  // 3.7) رمضان: سحور، ورد، تنبيه، إفطار، أذكار، عشر أواخر، ليلة القدر — بيشتغل من 8 فبراير 2027
  const ramN = ramDay(now.date);
  if (ramN && state.ramadanOff !== true && cfg.chatId) {
    const RAMS = [
      { id: "suhoor", marker: "ramSuhoorOn", from: 3 * 60, to: 4 * 60 + 30, pool: RAM.suhoor },
      { id: "ward", marker: "ramWardOn", from: 9 * 60, to: 11 * 60, pool: RAM.ward },
      { id: "remind", marker: "ramRemindOn", from: 13 * 60, to: 14 * 60 + 30, pool: RAM.remind },
      { id: "iftar", marker: "ramIftarOn", from: 17 * 60, to: 17 * 60 + 50, pool: RAM.iftar },
      { id: "adhkar", marker: "ramAdhkarOn", from: 18 * 60 + 30, to: 19 * 60 + 30, pool: RAM.adhkar },
      { id: "lastTen", marker: "ramLastTenOn", from: 20 * 60 + 30, to: 21 * 60 + 30, pool: RAM.lastTen, when: () => ramN >= 21 },
      { id: "qadr", marker: "ramQadrOn", from: 21 * 60 + 30, to: 22 * 60 + 30, pool: RAM.qadr, when: () => ramN >= 21 }
    ];
    for (const w of RAMS) {
      if (w.when && !w.when()) continue;
      if (state[w.marker] === now.date) continue;
      const ramAt = windowFor(now.date, w.from, w.to, "ram:" + w.id);
      if (!FORCE && (now.minutes < ramAt || now.minutes > w.to)) continue;
      if (DRY) { note(`- would send ramadan ${w.id} to ${cfg.chatId}`); continue; }
      const idxs = w.pool.map((_, i) => i);
      const body = w.pool[pickFreshIdx(state, "ram:" + w.id, idxs)];
      const r = await tg(USER_BOT, "sendMessage", { chat_id: cfg.chatId, text: body, disable_web_page_preview: true, parse_mode: "HTML" });
      if (r.ok) { await markState(userRef, where, { [w.marker]: now.date }); ramSent++; note(`- RAMADAN ${w.id} sent to ${cfg.chatId}`); }
      else note(`- RAMADAN ${w.id} FAILED: ${r.status} ${r.desc}`);
    }
    const dayMap = { 1: 0, 15: 1, 20: 2, 30: 3 };
    if (dayMap[ramN] !== undefined && state.ramDayOn !== now.date && (FORCE || (now.minutes >= windowFor(now.date, 7 * 60, 8 * 60 + 30, "ramday") && now.minutes <= 8 * 60 + 30))) {
      if (DRY) { note(`- would send ramadan day ${ramN}`); }
      else {
        const r = await tg(USER_BOT, "sendMessage", { chat_id: cfg.chatId, text: RAM.days[dayMap[ramN]], disable_web_page_preview: true, parse_mode: "HTML" });
        if (r.ok) { await markState(userRef, where, { ramDayOn: now.date }); ramSent++; note(`- RAMADAN day ${ramN} sent to ${cfg.chatId}`); }
        else note(`- RAMADAN day FAILED: ${r.status} ${r.desc}`);
      }
    }
  }

  // 4) رسالة ولي الأمر: نسبة المذاكرة بس على شكل نجوم — كل مستقبل لوحده
  if (state.guardianOn !== false && state.guardianText && Array.isArray(state.guardians) && guardList(state).length
      && fresh && state.guardPostedOn !== state.date && (FORCE || now.minutes >= (GUARD_AFTER || windowFor(now.date, 21 * 60, 22 * 60, "guard")))) {
    const ok = [], failed = [];
    for (const id of guardList(state)) {
      if (DRY) { ok.push(String(id)); continue; }
      const r = await tg(GUARD_BOT, "sendMessage", { chat_id: String(id), text: composeGuardian(state, 2), parse_mode: "HTML" });
      if (r.ok) { ok.push(String(id)); guardSent++; note(`- guardian (Forest) OK ${id}`); }
      else { failed.push(String(id)); note(`- guardian FAILED ${id}: ${r.status} ${r.desc}`); }
    }
    if (!DRY) await markState(userRef, where, { guardPostedOn: state.date, guardianReport: { date: state.date, ok, failed } });
  }

  // حفظ آخر الاختيارات العشوائية عشان منكررهاش في نفس الأسبوع
  if (RECENT_DIRTY && state._recent) {
    try { await markState(userRef, where, { _recent: state._recent }); RECENT_DIRTY = false; } catch (e) {}
  }
}

console.log(`done. nudges: ${nudgeSent}, summaries sent: ${sent}, end-of-day sent: ${eodSent}, guardian sent: ${guardSent}, adhkar sent: ${adhSent}, fun lines sent: ${funSent}, ramadan sent: ${ramSent}`);
STATUS.sent = sent; STATUS.nudges = nudgeSent; STATUS.eod = eodSent; STATUS.guardian = guardSent; STATUS.adhkar = adhSent;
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
