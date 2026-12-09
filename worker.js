// Worker غابتي: ربط تيليجرام تلقائي فقط.
// إرسال التذكيرات بيتم من GitHub Actions (send-reminders.mjs).
// اختياري:
//   - D1 binding باسم DB: الربط بيظهر فورًا (KV لوحده ممكن يتأخر لحوالي دقيقة).
//   - Cron Trigger + Secret اسمه GH_TOKEN + متغير GH_REPO (owner/repo): الـ Worker بيشغّل التذكيرات في معادها.
//   - متغير APP_URL (رابط الموقع): زرار «افتح غابتي» في البوت.
// اختياري: لو ضفت Secret اسمه WEBHOOK_SECRET في Cloudflare، الـ Worker بيرفض أي طلب مش جاي من تيليجرام.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS"
};
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { ...cors, "content-type": "application/json", "cache-control": "no-store" } });
const tg = (env, m, b) =>
  fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${m}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(b || {})
  });
const TOKEN_RE = /^[A-Za-z0-9_-]{8,64}$/;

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
const pick = a => a[Math.floor(Math.random() * a.length)];
const hadithText = () => { const h = pick(HADITHS); return `📖 قال رسول الله ﷺ:\n«${h[0]}»\n— ${h[1]}`; };
const appButton = env => /^https:\/\//.test(env.APP_URL || "") ? [[{ text: "🌳 افتح غابتي", url: env.APP_URL }]] : [];
const menu = env => [[{ text: "📖 حديث", callback_data: "hadith" }, { text: "💪 تحفيز", callback_data: "motiv" }], ...appButton(env)];

// تخزين كود الربط: KV دايمًا، و D1 (لو متربط) عشان الظهور يبقى فوري.
// KV بيفتكر «مفيش» لحد 30 ثانية في المكان اللي سأل فيه، وده سبب تأخير الربط، و D1 مفيهوش الكاش ده.
const D1_TABLE = "CREATE TABLE IF NOT EXISTS links (token TEXT PRIMARY KEY, chat_id TEXT NOT NULL, exp INTEGER NOT NULL)";
async function saveLink(env, token, id) {
  const jobs = [env.KV.put("link:" + token, id, { expirationTtl: 3600 })];
  if (env.DB) jobs.push(
    env.DB.batch([
      env.DB.prepare(D1_TABLE),
      env.DB.prepare("DELETE FROM links WHERE exp < ?").bind(Date.now()),
      env.DB.prepare("INSERT OR REPLACE INTO links (token, chat_id, exp) VALUES (?, ?, ?)").bind(token, id, Date.now() + 3600000)
    ]).catch(e => console.warn("D1 save failed", e.message))
  );
  await Promise.all(jobs);
}
async function kvGet(env, key) {
  try { return await env.KV.get(key, { cacheTtl: 30 }); } // 30 ثانية هو أقل حد
  catch (e) { return env.KV.get(key); }
}
async function readLink(env, token) {
  if (env.DB) {
    try {
      const row = await env.DB.prepare("SELECT chat_id FROM links WHERE token = ? AND exp > ?").bind(token, Date.now()).first();
      if (row) return row.chat_id;
    } catch (e) { /* الجدول لسه ما اتعملش */ }
  }
  return kvGet(env, "link:" + token);
}
// الرد جوه رد الويب هوك نفسه: أسرع، من غير طلب تاني لتيليجرام
const reply = (method, body) => json({ method, ...body });

export default {
  // Cron Trigger: يشغّل GitHub Actions في معاده (جدولة GitHub نفسها ممكن تتأخر)
  async scheduled(event, env) {
    if (!env.GH_TOKEN || !env.GH_REPO) return;
    const r = await fetch(`https://api.github.com/repos/${env.GH_REPO}/actions/workflows/reminders.yml/dispatches`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.GH_TOKEN}`,
        accept: "application/vnd.github+json",
        "user-agent": "ghabaty-bot"
      },
      body: JSON.stringify({ ref: env.GH_REF || "main" })
    });
    if (!r.ok) {
      const hint = r.status === 404 ? " (اتأكد من GH_REPO ومن إن التوكن عليه صلاحية Actions: Read and write، ومن اسم الملف reminders.yml)"
        : r.status === 422 ? " (الفرع في GH_REF مش موجود: لو الفرع الرئيسي اسمه master حط GH_REF=master)" : "";
      throw new Error(`GitHub dispatch failed: ${r.status} ${(await r.text()).slice(0, 200)}${hint}`);
    }
  },

  async fetch(req, env, ctx) {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    const u = new URL(req.url);

    // لازم الـ KV يكون متربط (Settings > Bindings > KV namespace باسم KV)
    if (!env.KV && (u.pathname === "/webhook" || u.pathname === "/check" || u.pathname === "/info"))
      return json({ ok: false, error: "KV binding named KV is missing in Cloudflare" }, 500);

    // تيليجرام بيبعت هنا لما حد يكلّم البوت أو يضغط Start
    if (u.pathname === "/webhook") {
      if (env.WEBHOOK_SECRET && req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET)
        return json({ ok: false }, 401);
      let upd;
      try { upd = await req.json(); } catch (e) { return json({ ok: true }); }
      const q = upd && upd.callback_query;
      if (q && q.message && q.message.chat.type === "private") {
        // نوقف علامة التحميل على الزرار في الخلفية، ونرد على طول
        const ack = tg(env, "answerCallbackQuery", { callback_query_id: q.id }).catch(() => {});
        ctx && ctx.waitUntil ? ctx.waitUntil(ack) : await ack;
        const text = q.data === "motiv" ? pick(MOTIV) : hadithText();
        return reply("sendMessage", { chat_id: q.message.chat.id, text, reply_markup: { inline_keyboard: menu(env) } });
      }
      const m = upd && upd.message;
      if (m && m.chat && m.chat.type === "private" && typeof m.text === "string") {
        const id = String(m.chat.id);
        const [cmdRaw, argRaw] = m.text.trim().split(/\s+/, 2);
        const cmd = (cmdRaw || "").toLowerCase().replace(/@\w+$/, "");
        const token = argRaw || "";
        const copy = [{ text: "📋 انسخ الرقم", copy_text: { text: id } }];
        let text, rows = [copy, ...menu(env)];
        if (cmd === "/hadith") {
          text = hadithText(); rows = menu(env);
        } else if (cmd === "/motivate") {
          text = pick(MOTIV); rows = menu(env);
        } else if (cmd === "/stop") {
          text = "لإيقاف التذكيرات: افتح غابتي ← حسابي ← إعدادات الإشعارات ← «فك الربط»، واضغط حفظ.";
          rows = appButton(env);
        } else if (cmd === "/start" && TOKEN_RE.test(token)) {
          await saveLink(env, token, id);
          text = `تم ربط حسابك في غابتي ✅\nارجع للتطبيق، هيتربط لوحده.\n\nرقمك (Chat ID): <code>${id}</code>`;
        } else {
          text = `أهلاً بيك في غابتي 🌳\nرقمك (Chat ID): <code>${id}</code>\n\nدوس على الرقم أو على زرار النسخ تحت، والصقه في غابتي ← حسابي ← إعدادات الإشعارات ← رقم تيليجرام، وبعدين احفظ.`;
        }
        return reply("sendMessage", { chat_id: id, text, parse_mode: "HTML", reply_markup: { inline_keyboard: rows } });
      }
      return json({ ok: true });
    }

    // التطبيق بيسأل: الكود ده اتربط ولا لأ؟
    if (u.pathname === "/check") {
      const t = u.searchParams.get("token");
      const id = t && TOKEN_RE.test(t) ? await readLink(env, t) : null;
      return json({ chat_id: id });
    }

    // يوزر البوت (عشان زرار "افتح البوت")
    if (u.pathname === "/info") {
      let name = await kvGet(env, "bot-username");
      if (!name) {
        const r = await (await tg(env, "getMe")).json().catch(() => ({}));
        if (r.ok) { name = r.result.username; await env.KV.put("bot-username", name, { expirationTtl: 86400 }); }
      }
      return json({ username: name || null });
    }

    // حالة الويب هوك (للفحص) — لو ضفت WEBHOOK_SECRET لازم تفتحها بـ ?key=السر
    if (u.pathname === "/status" || u.pathname === "/setup") {
      if (!env.BOT_TOKEN) return json({ ok: false, error: "BOT_TOKEN secret is missing in Cloudflare" }, 500);
      if (!env.KV) return json({ ok: false, error: "KV binding named KV is missing in Cloudflare" }, 500);
      if (env.WEBHOOK_SECRET && u.searchParams.get("key") !== env.WEBHOOK_SECRET) return json({ ok: false, error: "add ?key=WEBHOOK_SECRET" }, 401);
    }
    if (u.pathname === "/status") {
      const r = await (await tg(env, "getWebhookInfo")).json();
      const i = r.result || r;
      return json({ url: i.url, pending: i.pending_update_count, last_error: i.last_error_message, error_code: r.error_code, retry_after: r.parameters?.retry_after });
    }

    // ربط الويب هوك من جديد (افتحه مرة واحدة بس)
    if (u.pathname === "/setup") {
      // drop_pending_updates بس لو فتحت /setup?reset=1 (من غيرها أي حد يفتح الرابط مش هيمسح رسائل مستنية)
      const body = { url: u.origin + "/webhook", allowed_updates: ["message", "callback_query"] };
      if (u.searchParams.get("reset") === "1") body.drop_pending_updates = true;
      if (env.WEBHOOK_SECRET) body.secret_token = env.WEBHOOK_SECRET;
      const r = await (await tg(env, "setWebhook", body)).json();
      await tg(env, "setMyCommands", { commands: [
        { command: "hadith", description: "📖 حديث عن العلم والرزق" },
        { command: "motivate", description: "💪 جملة تحفيز" },
        { command: "stop", description: "إيقاف التذكيرات" }
      ] });
      if (!env.WEBHOOK_SECRET) r.warning = "ضيف Secret اسمه WEBHOOK_SECRET في Cloudflare عشان /setup و/status و/webhook يتحموا";
      return json(r);
    }

    return json({ ok: true });
  }
};
