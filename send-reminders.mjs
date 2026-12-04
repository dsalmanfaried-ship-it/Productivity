// يشتغل كل 5 دقايق من GitHub Actions:
// يبعت التذكيرات (تيليجرام على الرقم اللي المستخدم كتبه + Push المتصفح).
// الأسرار من GitHub Secrets فقط.
import admin from "firebase-admin";

const SA = process.env.FIREBASE_SERVICE_ACCOUNT;
const BOT = process.env.TELEGRAM_BOT_TOKEN;
const FORCE = process.env.FORCE === "true";
// اختبار الملخص الأسبوعي: بيبعته دلوقتي لكل المستخدمين المفعّلين من غير ما يستنى الجمعة (ومن غير ما يسجّل إنه اتبعت)
const WEEKLY_TEST = process.env.WEEKLY_TEST === "true";
// واتساب مجاني عن طريق CallMeBot: لحسابك انت بس (WA_UID = رقم المستخدم بتاعك في Firebase)
const WA_PHONE = (process.env.CALLMEBOT_PHONE || "").replace(/[^\d]/g, "");
const WA_KEY = process.env.CALLMEBOT_APIKEY || "";
const WA_UID = process.env.WA_UID || "";
const WINDOW_MIN = Number(process.env.WINDOW_MIN || 40);
const APP_URL = process.env.APP_URL || "https://dsalmanfaried-ship-it.github.io/Productivity/";
// أزرار تحت رسالة تيليجرام: فتح التطبيق + الفيديو لو موجود
const kb = v => ({ inline_keyboard: [[{ text: "🌳 افتح غابتي وابدأ جلسة", url: APP_URL }], ...(v ? [[{ text: "🎬 " + v.label, url: v.url }]] : [])] });
// تشغيل بالتوازي (6 مستخدمين مرة واحدة) بدل واحد ورا التاني
const pool = async (items, fn, n = 6) => { let i = 0; await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const it = items[i++]; try { await fn(it); } catch (e) { console.warn("user error:", e.message); } } })); };

if (!SA) { console.error("FIREBASE_SERVICE_ACCOUNT secret is missing"); process.exit(1); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(SA)) });
const db = admin.firestore();

const MOTIV = [
  "حان وقت التركيز 🌳 افتح غابتي وابدأ جلسة جديدة.",
  "الثانوية العامة ماراثون مش سبرنت 🏃 جلسة النهاردة بتفرق في المجموع.",
  "ابدأ بـ 25 دقيقة بس، والباقي هيسهل 💪",
  "اقفل الموبايل وركّز في مادة واحدة 🎯",
  "كل جلسة بتكبّر غابتك وبتقرّبك من كليتك 🌳",
  "التأجيل بيكبّر المنهج. ابدأ بجلسة صغيرة دلوقتي ⏳",
  "اللي بيتعب النهاردة هيفرح يوم النتيجة بإذن الله 🤍",
  "مش لازم تبقى مثالي، لازم تبقى مستمر 🌟",
  "شجرة جديدة في انتظارك 🌲 ابدأ جلسة",
  "تعبك مش هيضيع، وأهلك مستنيين يفرحوا بيك 🤍",
  "قارن نفسك بنفسك إمبارح، مش بحد تاني 📈"
];
// رسائل مرتبطة بوقت اليوم (بتوقيت المستخدم)
const MOTIV_AM = [
  "صباح الخير ☀️ ابدأ بأصعب مادة عندك وإنت صافي الذهن.",
  "الصبح بركة 🌿 جلسة تركيز دلوقتي تفتح لك يومك.",
  "يوم جديد وغابة جديدة 🌱 ابدأ بـ «رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي» وازرع أول شجرة."
];
const MOTIV_PM = [
  "جلسة كمان وتقفل يومك بإنجاز ✨",
  "راجع الأسئلة اللي غلطت فيها النهاردة قبل ما تنام 📝",
  "ذاكرت كفاية؟ النوم 7 ساعات بيثبّت المعلومة في دماغك 😴🌙",
  "جلسة تركيز واحدة قبل ما يخلص يومك تكفي 🌙"
];
const motivFor = cfg => {
  let h = 12;
  try { h = Math.floor(nowIn(cfg && cfg.tz).minutes / 60); } catch (e) {}
  const pool = h >= 5 && h < 12 ? MOTIV.concat(MOTIV_AM) : h >= 18 || h < 3 ? MOTIV.concat(MOTIV_PM) : MOTIV;
  return pick(pool);
};
// آيات [النص، السورة والآية]
const AYAT = [
  ["وَقُل رَّبِّ زِدْنِي عِلْمًا", "سورة طه: 114"],
  ["يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ", "سورة المجادلة: 11"],
  ["فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا", "سورة الشرح: 5-6"],
  ["وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ", "سورة النجم: 39"],
  ["إِنَّا لَا نُضِيعُ أَجْرَ مَنْ أَحْسَنَ عَمَلًا", "سورة الكهف: 30"],
  ["وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", "سورة الطلاق: 3"],
  ["فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ", "سورة آل عمران: 159"],
  ["إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ", "سورة فاطر: 28"],
  ["وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ", "سورة الأنبياء: 30"],
  ["وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ", "سورة الذاريات: 21"],
  ["وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ", "سورة هود: 115"],
  ["لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", "سورة البقرة: 286"],
  ["وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ", "سورة آل عمران: 139"],
  ["وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ", "سورة الطلاق: 2-3"]
];
// أدعية للمذاكرة والامتحان [النص، المصدر، المقدمة]
const DUAS = [
  ["رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي", "سورة طه: 25-28", "دعاء سيدنا موسى عليه السلام، ردّده قبل المذاكرة والامتحان:"],
  ["اللَّهُمَّ لا سَهلَ إلّا ما جَعَلتَهُ سَهلًا، وأنتَ تَجعَلُ الحَزَنَ إذا شِئتَ سَهلًا", "رواه ابن حبان", "دعاء مأثور تقوله وإنت بتذاكر:"],
  ["اللَّهُمَّ انفَعني بما عَلَّمتَني، وعَلِّمني ما يَنفَعُني، وزِدني عِلمًا", "رواه الترمذي وابن ماجه", "من دعاء النبي ﷺ:"]
];
// نصايح مذاكرة لطالب ثالثة ثانوي علمي علوم
const TIPS = [
  "🧬 أحياء: ارسم الرسم التوضيحي بإيدك من غير ما تبص عليه وسمّي الأجزاء. اللي بتعرف ترسمه مش بتنساه.",
  "⚗️ كيمياء: وازن المعادلات وحل المسائل بالقلم. الفهم بييجي من الحل مش من القراءة بس.",
  "⚡ فيزياء: اكتب القانون وحدّد الوحدات قبل ما تعوّض، وراجع الوحدة في الآخر.",
  "🌍 جيولوجيا: اعمل جدول صغير يربط كل صخر أو معدن بخواصه وتكوينه، وراجع الخرائط والأشكال.",
  "📝 حل أسئلة السنين اللي فاتت ونماذج الوزارة بالوقت، ده أقرب حاجة لشكل الامتحان.",
  "🔁 راجع اللي ذاكرته إمبارح في 10 دقايق قبل ما تبدأ الجديد. التكرار هو سر الحفظ.",
  "🧠 بعد ما تخلص الدرس اقفل الكتاب وقول اللي فهمته بصوت عالي. لو وقفت يبقى فيه جزء ناقص.",
  "📚 الكتاب المدرسي الأول. أغلب الامتحان بييجي منه، والملخصات بعده.",
  "💧 اشرب مية وخد بريك 5 دقايق بعد كل جلسة، الدماغ بتشتغل أحسن كده.",
  "🧪 ما تحفظش التفاعلات والقوانين بس. افهم ليه بتحصل وهتفتكرها.",
  "🛑 غلطت في سؤال؟ سجّله في كشكول الأخطاء وارجعله قبل الامتحان.",
  "🔤 لغة عربية وإنجليزي: 15 دقيقة يوميًا بتفرق في المجموع، متسيبهمش للآخر."
];
const fmtAya = a => `🌙 قال الله تعالى:\n﴿${a[0]}﴾\n— ${a[1]}`;
const shortOf = a => { const f = a.filter(x => x[0].length <= 140); return f.length ? f : a; };
const faithMsg = short => { const r = Math.random(), H = short ? shortOf(HADITHS) : HADITHS; return r < 0.5 ? fmtHadith(pick(H)) : r < 0.85 ? fmtAya(pick(short ? shortOf(AYAT) : AYAT)) : fmtHadith(pick(DUAS)); };
// أحاديث صحيحة عن العلم والمذاكرة والرزق الطيب [النص، المصدر]
const HADITHS = [
  ["مَن سَلَكَ طَريقًا يَلتَمِسُ فيهِ عِلمًا سَهَّلَ اللهُ لَهُ بِهِ طَريقًا إلى الجَنَّة", "رواه مسلم"],
  ["مَن يُرِدِ اللهُ بِهِ خَيرًا يُفَقِّهْهُ في الدِّين", "متفق عليه"],
  ["طَلَبُ العِلمِ فَريضَةٌ على كُلِّ مُسلِم", "رواه ابن ماجه"],
  ["إذا ماتَ الإنسانُ انقَطَعَ عنهُ عَمَلُهُ إلّا مِن ثَلاثَة: إلّا مِن صَدَقَةٍ جارِيَة، أو عِلمٍ يُنتَفَعُ بِه، أو وَلَدٍ صالِحٍ يَدعو لَه", "رواه مسلم"],
  ["إنَّ اللهَ وَمَلائِكَتَهُ وأهلَ السَّماواتِ والأرَضين، حتّى النَّملَةَ في جُحرِها وحتّى الحوتَ، لَيُصَلّونَ على مُعَلِّمِ الناسِ الخَير", "رواه الترمذي"],
  ["فَضلُ العالِمِ على العابِدِ كَفَضلِ القَمَرِ لَيلَةَ البَدرِ على سائِرِ الكَواكِب", "رواه أبو داود والترمذي"],
  ["لا تَزولُ قَدَما عَبدٍ يَومَ القِيامَةِ حتّى يُسألَ عن عُمُرِهِ فيمَ أفناه، وعن عِلمِهِ فيمَ فَعَل، وعن مالِهِ مِن أينَ اكتَسَبَهُ وفيمَ أنفَقَه، وعن جِسمِهِ فيمَ أبلاه", "رواه الترمذي"],
  ["المُؤمِنُ القَوِيُّ خَيرٌ وأحَبُّ إلى اللهِ مِن المُؤمِنِ الضَّعيف، وفي كُلٍّ خَيرٌ. احرِصْ على ما يَنفَعُكَ واستَعِنْ باللهِ ولا تَعجَزْ", "رواه مسلم"],
  ["نِعمَتانِ مَغبونٌ فيهما كَثيرٌ مِن الناس: الصِّحَّةُ والفَراغ", "رواه البخاري"],
  ["أحَبُّ الأعمالِ إلى اللهِ أدوَمُها وإنْ قَلَّ", "متفق عليه"],
  ["اللَّهُمَّ بارِكْ لأُمَّتي في بُكورِها", "رواه أبو داود والترمذي"],
  ["إنَّ اللهَ طَيِّبٌ لا يَقبَلُ إلّا طَيِّبًا", "رواه مسلم"],
  ["ما أكَلَ أحَدٌ طَعامًا قَطُّ خَيرًا مِن أن يَأكُلَ مِن عَمَلِ يَدِه", "رواه البخاري"],
  ["اتَّقوا اللهَ وأجمِلوا في الطَّلَب، فإنَّ نَفسًا لَن تَموتَ حتّى تَستَوفِيَ رِزقَها، فخُذوا ما حَلَّ ودَعوا ما حَرُم", "رواه ابن ماجه"],
  ["لو أنَّكُم تَتَوَكَّلونَ على اللهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُم كما يَرزُقُ الطَّيرَ، تَغدو خِماصًا وتَروحُ بِطانًا", "رواه الترمذي"],
  ["اللَّهُمَّ إنّي أسأَلُكَ عِلمًا نافِعًا، ورِزقًا طَيِّبًا، وعَمَلًا مُتَقَبَّلًا", "رواه ابن ماجه", "كانَ النبيُّ ﷺ يقولُ إذا صَلّى الصُّبح:"],
  ["مَن يَتَصَبَّرْ يُصَبِّرْهُ اللهُ، وما أُعطِيَ أحَدٌ عَطاءً خَيرًا وأوسَعَ مِن الصَّبر", "متفق عليه"],
  ["عَجَبًا لأمرِ المُؤمِنِ إنَّ أمرَهُ كُلَّهُ خَيرٌ، وليسَ ذاكَ لأحَدٍ إلّا للمُؤمِن: إن أصابَتهُ سَرّاءُ شَكَرَ فكانَ خَيرًا لَه، وإن أصابَتهُ ضَرّاءُ صَبَرَ فكانَ خَيرًا لَه", "رواه مسلم"],
  ["لا حَسَدَ إلّا في اثنَتَين: رَجُلٌ آتاهُ اللهُ مالًا فسَلَّطَهُ على هَلَكَتِهِ في الحَقّ، ورَجُلٌ آتاهُ اللهُ الحِكمَةَ فهوَ يَقضي بِها ويُعَلِّمُها", "متفق عليه"],
  ["اغتَنِم خَمسًا قَبلَ خَمس: شَبابَكَ قَبلَ هَرَمِك، وصِحَّتَكَ قَبلَ سَقَمِك، وغِناكَ قَبلَ فَقرِك، وفَراغَكَ قَبلَ شُغلِك، وحَياتَكَ قَبلَ مَوتِك", "رواه الحاكم والبيهقي"]
];
const fmtHadith = h => `📖 ${h[2] || "قال رسول الله ﷺ:"}\n«${h[0]}»\n— ${h[1]}`;
const pick = a => a[Math.floor(Math.random() * a.length)];
// ---- يوم الجمعة: ذاكر وإنت بتصلي على النبي ﷺ ----
const FRIDAY = [
  "النهاردة الجمعة 🕌 ذاكر وصلّ على النبي ﷺ: اللهم صلِّ وسلّم على نبينا محمد 🤍",
  "📖 قال رسول الله ﷺ:\n«إنَّ مِن أفضلِ أيّامِكُم يومَ الجمعة، فأكثِروا عليَّ مِن الصَّلاةِ فيه، فإنَّ صَلاتَكُم مَعروضَةٌ عَلَيّ»\n— رواه أبو داود",
  "📖 قال رسول الله ﷺ:\n«مَن صَلّى عَلَيَّ صَلاةً صَلّى اللهُ عَلَيهِ بِها عَشرًا»\n— رواه مسلم",
  "جلسة تركيز وإنت بتصلي على النبي ﷺ ⏳ لسانك بيصلّي وإيدك بتذاكر 🌳",
  "يوم الجمعة 🤍 اقرا سورة الكهف، وذاكر جلسة، وأكثر من الصلاة على النبي ﷺ.",
  "اللهم صلِّ وسلّم وبارك على سيدنا محمد 🌿 ابدأ جلسة ذاكر فيها وخلّي لسانك رطب بالصلاة عليه ﷺ.",
  "الجمعة 🕌 خد ساعة راحة بعد الصلاة وارجع كمّل بنفس جديد، وأكثر من الصلاة على النبي ﷺ.",
  "قبل ما تذاكر النهاردة: اقرا سورة الكهف، وادعي «رَبِّ زِدْنِي عِلْمًا» 🤍"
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
  ["الشيخ نبيل العوضي عن الرزق والتوكل", yt("نبيل العوضي الرزق والتوكل مقطع قصير")],
  ["نصائح لمذاكرة الثانوية العامة وتنظيم الوقت", yt("نصائح مذاكرة الثانوية العامة تنظيم الوقت مقطع قصير")],
  ["دعاء قبل المذاكرة والامتحان", yt("دعاء قبل المذاكرة والامتحان")]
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

// cfg.msgKind: mix (افتراضي) | hadith (إيمانيات: أحاديث وآيات وأدعية) | motivation | study (نصايح مذاكرة)
function pickMessage(cfg) {
  if (cfg.randomMsg === false && cfg.message) return cfg.message;
  if (cfg.friday !== false && isFriday(cfg.tz)) return pick(FRIDAY);
  const k = cfg.msgKind;
  if (k === "hadith") return faithMsg(false);
  if (k === "motivation") return motivFor(cfg);
  if (k === "study") return pick(TIPS);
  // التذكير العادي: نصيحة عملية أكتر، وإيمانيات قصيرة بس (الطويلة في اختيار «إيمانيات»)
  const r = Math.random();
  return r < 0.4 ? pick(TIPS) : r < 0.7 ? faithMsg(true) : motivFor(cfg);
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
  let todayMin = 0, trees = 0, dead = 0, week = 0, prevWeek = 0, weekTrees = 0, weekDead = 0;
  const perDay = {}, weekTagMins = {};
  const back = i => { const x = new Date(today + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() - i); return x.toISOString().slice(0, 10); };
  const last7 = new Set(Array.from({ length: 7 }, (_, i) => back(i)));
  const prev7 = new Set(Array.from({ length: 7 }, (_, i) => back(7 + i)));
  for (const s of Array.isArray(sessions) ? sessions : []) {
    if (!s || !s.start) continue;
    const d = dayOf(s.start, tz);
    if (s.ok) {
      okDays.add(d);
      if (last7.has(d)) { week += +s.mins || 0; weekTrees++; perDay[d] = (perDay[d] || 0) + (+s.mins || 0); weekTagMins[s.tag] = (weekTagMins[s.tag] || 0) + (+s.mins || 0); }
      else if (prev7.has(d)) prevWeek += +s.mins || 0;
      if (d === today) { todayMin += +s.mins || 0; trees++; tagMins[s.tag] = (tagMins[s.tag] || 0) + (+s.mins || 0); }
    } else { if (d === today) dead++; if (last7.has(d)) weekDead++; }
  }
  let streak = 0, i = okDays.has(today) ? 0 : 1;
  while (okDays.has(back(i))) { streak++; i++; }
  const names = Object.fromEntries((Array.isArray(tagList) ? tagList : []).map(t => [t.id, t.name]));
  const tags = Object.entries(tagMins).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, m]) => [names[id] || "بدون تاج", m]);
  const weekTags = Object.entries(weekTagMins).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, m]) => [names[id] || "بدون تاج", m]);
  return { today: todayMin, trees, dead, week, prevWeek, weekTrees, weekDead, weekTags, streak, tags, days: Array.from({ length: 7 }, (_, i) => { const d = back(6 - i); return { d, m: perDay[d] || 0 }; }) };
}
function goalHeadline(st, goalMin) {
  const p = st.today / goalMin;
  if (p >= 1) return "🎉 حققت هدفك النهاردة، برافو!";
  if (p >= 0.75) return "🔥 قربت جداً، شوية كمان وتخلّص هدفك!";
  if (p >= 0.5) return "💪 عدّيت نص الهدف، كمّل!";
  if (p > 0) return "🌱 بدايتك حلوة، كمّل على نفس الوتيرة.";
  return "🌱 شجرتك بتقولك: «ركّز وإلا هدبل!»";
}
const dayCount = n => (n === 1 ? "يوم واحد" : n === 2 ? "يومين" : n >= 3 && n <= 10 ? `${n} أيام` : `${n} يوم`);
const sessCount = n => (n === 1 ? "جلسة" : n === 2 ? "جلستين" : n >= 3 && n <= 10 ? `${n} جلسات` : `${n} جلسة`);
const treeCount = n => (n === 0 ? "لسه ولا شجرة" : n === 1 ? "شجرة واحدة" : n === 2 ? "شجرتين" : n >= 3 && n <= 10 ? `${n} أشجار` : `${n} شجرة`);
const WD = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const BARS = "▁▂▃▄▅▆▇█";
// أعمدة آخر 7 أيام (من الأقدم للأحدث) + أعلى يوم: سطرين بس، زي شاشة إحصائيات Forest
function weekLine(st) {
  const mx = Math.max(0, ...st.days.map(x => x.m));
  if (!mx) return "";
  const bars = st.days.map(x => (x.m > 0 ? BARS[Math.max(1, Math.ceil(x.m / mx * 7))] : BARS[0])).join("");
  const top = st.days.find(x => x.m === mx);
  return `📈 ${bars}\n⭐ أعلى يوم: ${WD[new Date(top.d + "T00:00:00Z").getUTCDay()]} (${fmtDur(mx)})`;
}
function statsText(st, goalMin) {
  const L = ["📊 إحصائيات النهاردة"];
  if (goalMin > 0) {
    const pct = Math.min(100, Math.round(st.today / goalMin * 100));
    const filled = Math.round(pct / 10);
    L.push(`🎯 عملت ${fmtDur(st.today)} من ${fmtDur(goalMin)} (${pct}%)`, `${"🟩".repeat(filled)}${"⬜".repeat(10 - filled)}`);
    if (st.today < goalMin) {
      const rem = goalMin - st.today;
      L.push(`⏳ فاضل: ${fmtDur(rem)} (≈ ${sessCount(Math.max(1, Math.ceil(rem / 25)))} × 25 د)`);
    }
    L.push(goalHeadline(st, goalMin));
  } else L.push(`⏱ ذاكرت: ${fmtDur(st.today)}`);
  const garden = "🌳".repeat(Math.min(st.trees, 12)) + "🥀".repeat(Math.min(st.dead, 6)); // غابة النهاردة
  L.push((garden ? garden + "  " : "🌳 ") + treeCount(st.trees) + (st.dead ? ` · 🥀 ${st.dead} ماتت` : ""));
  if (st.dead && st.today > 0) L.push("🥀 فيه شجرة ماتت.. ازرع غيرها وكمّل!"); // لو لسه ما ذاكرتش، السطر اللي فوق بيقولها
  for (const [n, m] of st.tags) L.push(`• ${n}: ${fmtDur(m)}`);
  L.push(`🗓 آخر 7 أيام: ${fmtDur(st.week)}`);
  const wl = weekLine(st); if (wl) L.push(wl);
  if (st.streak) L.push(st.today > 0 ? `🔥 ${dayCount(st.streak)} ورا بعض` : `🔥 ${dayCount(st.streak)} ورا بعض، جلسة النهاردة بتحافظ عليهم`);
  return L.join("\n");
}
function statsCompact(st, goalMin) {
  const L = [];
  if (goalMin > 0) {
    const pct = Math.min(100, Math.round(st.today / goalMin * 100));
    const filled = Math.round(pct / 10);
    L.push(`🎯 ${fmtDur(st.today)} من ${fmtDur(goalMin)} (${pct}%) ${"🟩".repeat(filled)}${"⬜".repeat(10 - filled)}`);
    if (st.today < goalMin) L.push(`⏳ فاضل ${fmtDur(goalMin - st.today)} (≈ ${sessCount(Math.max(1, Math.ceil((goalMin - st.today) / 25)))})`);
  } else L.push(`⏱ ذاكرت ${fmtDur(st.today)}`);
  const bits = [];
  if (st.trees) bits.push(`🌳 ${st.trees}`);
  if (st.dead) bits.push(`🥀 ${st.dead}`);
  if (st.streak) bits.push(`🔥 ${dayCount(st.streak)}`);
  if (bits.length) L.push(bits.join("  ·  "));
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
const statsCache = new Map(); // نفس المستخدم بيتقرا مرة واحدة بس في التشغيلة (التذكير + التهنئة)
const loadStats = (userRef, cfg) => { if (!statsCache.has(userRef.id)) statsCache.set(userRef.id, loadStatsRaw(userRef, cfg)); return statsCache.get(userRef.id); };
async function loadStatsRaw(userRef, cfg) {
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
    } else if (cmd === "/hadith") {
      text = esc(hadithOnly());
    } else if (cmd === "/aya") {
      text = esc(fmtAya(pick(AYAT)));
    } else if (cmd === "/dua") {
      text = esc(fmtHadith(pick(DUAS)));
    } else if (cmd === "/tip") {
      text = esc(pick(TIPS));
    } else if (cmd === "/help") {
      text = "أوامر بوت غابتي 🌳\n/hadith ← حديث عن العلم والمذاكرة\n/aya ← آية\n/dua ← دعاء للمذاكرة والامتحان\n/tip ← نصيحة مذاكرة\n/stop ← إيقاف التذكيرات\n\nلربط حسابك: غابتي ← حسابي ← إعدادات الإشعارات ← ربط تيليجرام.";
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
// طلب واحد لكل الإعدادات بدل طلب لكل مستخدم
for (const d of (await db.collectionGroup("settings").get()).docs) {
  if (d.id !== "reminders" || d.ref.parent.parent?.parent?.id !== "users") continue;
  entries.push({ userRef: d.ref.parent.parent, ref: d.ref, cfg: d.data() });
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
  const goal = cfg.goalMin === undefined ? 240 : Math.min(960, Math.max(0, +cfg.goalMin || 0));
  const st = cfg.stats === false ? null : await loadStats(userRef, cfg);
  // الهدف اتحقق؟ مفيش داعي نزعجك بتذكير (التهنئة اتبعتت لوحدها). تقفلها بـ skipWhenDone: false
  if (!FORCE && st && goal > 0 && st.today >= goal && cfg.skipWhenDone !== false) {
    for (const t of due) keep[`${now.date}_${t}`] = true;
    await ref.update({ sent: keep });
    console.log(`user ${userRef.id}: goal already reached -> reminder skipped`);
    return;
  }
  const k = tgKey(cfg);
  const canTg = !!k && (primary.get(k) === entry || (FORCE && !primary.has(k)));
  if (k && !canTg) console.log(`user ${userRef.id}: telegram skipped (نفس الـ Chat ID مربوط بحساب تاني هو اللي بيبعت)`);
  // فيديو تحفيزي عشوائي: بعد كل فيديو بنحدد يوم الفيديو الجاي عشوائي بعد 3 لـ 8 أيام (cfg.video === false = مطفي)
  const addDays = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
  const videoDue = FORCE || (cfg.video !== false && (!cfg.nextVideoDay || now.date >= cfg.nextVideoDay));
  const video = videoDue ? pickVideo(cfg) : null;
  const pushBase = st ? `${body}\n${statsShort(st, goal)}` : body;
  const pushBody = pushBase;
  const fullBase = st ? `${title}\n${body}\n\n${statsCompact(st, goal)}` : `${title}\n${body}`;
  const fullText = fullBase; // الفيديو في الزرار تحت الرسالة بس، من غير ما نزحم النص
  const results = await Promise.allSettled([
    canTg ? tg("sendMessage", { chat_id: cfg.chatId, text: fullText, reply_markup: kb(video) }, tokenOf(cfg)).then(async r => {
      if (!r.ok) {
        console.warn(`user ${userRef.id}: telegram send failed -> ${r.description || "no response (TELEGRAM_BOT_TOKEN missing?)"}`);
        // المستخدم عمل Block للبوت أو الشات اتحذف: نشيل الرقم عشان ما نكرّرش الفشل
        if (r.error_code === 403 || r.error_code === 400 && /chat not found/i.test(r.description || ""))
          await ref.set({ chatId: admin.firestore.FieldValue.delete() }, { merge: true });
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
    const upd = { sent: keep };
    if (video) upd.nextVideoDay = addDays(now.date, 3 + Math.floor(Math.random() * 6));
    if (st && goal > 0 && st.today >= goal) upd.goalDoneDay = now.date; // التذكير نفسه فيه التهنئة، فما نبعتهاش تاني النهاردة
    await ref.update(upd); // update بيستبدل الحقل كله، فمفاتيح الأيام القديمة بتتمسح
  }
  if (ok) sent++;
  console.log(`user ${userRef.id}: mode=${cfg.mode || "fixed"} today=${times.join(",")} due=${due.join(",")} ok=${ok}`);
});
// ---- تهنئة تحقيق الهدف: مرة واحدة في اليوم، أول ما الهدف يتحقق (من غير ما تستنى ميعاد تذكير) ----
// تقفلها بـ goalCelebrate: false في إعدادات المستخدم (users/{uid}/settings/reminders)
const goalDoneText = (st, goalMin) =>
  `غابتي 🌳\n🎉 ما شاء الله، حققت هدف النهاردة (${fmtDur(st.today)} من ${fmtDur(goalMin)})` + (st.streak ? `\n🔥 ${dayCount(st.streak)} ورا بعض` : "") + "\n☕ خد بريكك 🤍";
let celebrated = 0;
if (!FORCE) await pool(entries, async entry => {
  const { userRef, ref, cfg } = entry;
  if (!cfg.enabled || cfg.stats === false || cfg.goalCelebrate === false) return;
  const goal = cfg.goalMin === undefined ? 240 : Math.min(960, Math.max(0, +cfg.goalMin || 0));
  if (!(goal > 0)) return;
  const today = nowIn(cfg.tz).date;
  if (cfg.goalDoneDay === today) return;
  const st = await loadStats(userRef, cfg);
  if (!st || st.today < goal) return;
  const k = tgKey(cfg);
  const canTg = !!k && primary.get(k) === entry;
  const text = goalDoneText(st, goal);
  const res = await Promise.allSettled([
    canTg ? tg("sendMessage", { chat_id: cfg.chatId, text, reply_markup: kb() }, tokenOf(cfg)) : false,
    sendPush(userRef, "غابتي 🌳", `🎉 حققت هدف النهاردة! ${fmtDur(st.today)} من ${fmtDur(goal)}`)
  ]);
  res.forEach(r => r.status === "rejected" && console.warn("goal send error:", r.reason?.message || r.reason));
  await ref.update({ goalDoneDay: today }); // مرة واحدة بس في اليوم حتى لو الإرسال فشل
  celebrated++;
  console.log(`user ${userRef.id}: goal reached -> celebration sent`);
});
// ---- ملخص الأسبوع: مرة كل جمعة بعد 8 م (بتوقيت المستخدم) بيقارن بالأسبوع اللي فات ----
// الأسبوع = آخر 7 أيام (من السبت للجمعة). تقفله بـ weekly: false في إعدادات المستخدم (users/{uid}/settings/reminders)
const daysWord = n => (n === 0 ? "ولا يوم" : n === 1 ? "يوم واحد" : n === 2 ? "يومين" : `${n} أيام`);
function weeklyText(st, goal) {
  const L = ["غابتي 🌳", "🗓 ملخص أسبوعك", `⏱ ذاكرت ${fmtDur(st.week)} (متوسط ${fmtDur(st.week / 7)} في اليوم)`];
  const wl = weekLine(st); if (wl) L.push(wl);
  let pct = null;
  if (st.prevWeek > 0) {
    pct = Math.round((st.week - st.prevWeek) / st.prevWeek * 100);
    L.push(pct > 0 ? `↗️ أحسن من الأسبوع اللي فات بـ ${pct}%` : pct < 0 ? `↘️ أقل من الأسبوع اللي فات بـ ${-pct}%` : "⚖️ زي الأسبوع اللي فات بالظبط");
  }
  if (goal > 0) L.push(`🎯 حققت هدفك في ${daysWord(st.days.filter(x => x.m >= goal).length)} من 7`);
  L.push(`🌳 ${treeCount(st.weekTrees)}` + (st.weekDead ? ` · 🥀 ${st.weekDead} ماتت` : ""));
  for (const [n, m] of st.weekTags) L.push(`• ${n}: ${fmtDur(m)}`);
  if (st.streak) L.push(`🔥 ${dayCount(st.streak)} ورا بعض`);
  if (st.week > 0) L.push("📝 هدف الأسبوع الجاي: حل نموذج امتحان كامل بالوقت في مادة واحدة على الأقل.");
  L.push(st.week === 0 ? "🌱 الأسبوع الجاي فرصة جديدة، ابدأ بجلسة واحدة." : pct !== null && pct < 0 ? "💪 أسبوع جديد، خطوة صغيرة كل يوم بتفرق." : "🚀 كمّل على نفس الإيقاع!");
  return L.join("\n");
}
let weeklySent = 0;
if (!FORCE || WEEKLY_TEST) await pool(entries, async entry => {
  const { userRef, ref, cfg } = entry;
  if (!cfg.enabled || cfg.stats === false || cfg.weekly === false) return;
  const n = nowIn(cfg.tz);
  if (!WEEKLY_TEST) {
    if (new Date(n.date + "T00:00:00Z").getUTCDay() !== 5 || n.minutes < 20 * 60) return; // الجمعة بعد 8 م
    if (cfg.weeklyDoneDay === n.date) return;
  }
  const st = await loadStats(userRef, cfg);
  if (!st || (!st.week && !st.prevWeek)) return; // مفيش نشاط في آخر أسبوعين: ما نزعجوش
  const goal = cfg.goalMin === undefined ? 240 : Math.min(960, Math.max(0, +cfg.goalMin || 0));
  const k = tgKey(cfg);
  const canTg = !!k && (primary.get(k) === entry || (WEEKLY_TEST && !primary.has(k)));
  const text = weeklyText(st, goal);
  const delta = st.prevWeek > 0 ? ` (${st.week >= st.prevWeek ? "+" : "-"}${Math.abs(Math.round((st.week - st.prevWeek) / st.prevWeek * 100))}%)` : "";
  const res = await Promise.allSettled([
    canTg ? tg("sendMessage", { chat_id: cfg.chatId, text, reply_markup: kb() }, tokenOf(cfg)) : false,
    sendPush(userRef, "غابتي 🌳", `🗓 ملخص أسبوعك: ${fmtDur(st.week)}${delta}`)
  ]);
  res.forEach(r => r.status === "rejected" && console.warn("weekly send error:", r.reason?.message || r.reason));
  if (!WEEKLY_TEST) await ref.update({ weeklyDoneDay: n.date }); // مرة واحدة بس في الجمعة حتى لو الإرسال فشل
  weeklySent++;
  console.log(`user ${userRef.id}: weekly summary sent`);
});
console.log(`done. users notified: ${sent}, goal celebrations: ${celebrated}, weekly summaries: ${weeklySent}`);
