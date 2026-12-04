/* غابتي — الإشعارات: متصفح (محلي + Push) و تيليجرام (عن طريق GitHub Actions).
   لا يغيّر تسجيل الدخول ولا مزامنة الغابة ولا التصميم. */
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, initializeFirestore, doc, getDoc, setDoc, serverTimestamp, deleteField } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getMessaging, getToken, isSupported, onMessage } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyBx-g2J7OBvYznTSo9Nb0XJCGAdNTuAjfU",
  authDomain: "ghabaty-84b32.firebaseapp.com",
  projectId: "ghabaty-84b32",
  storageBucket: "ghabaty-84b32.firebasestorage.app",
  messagingSenderId: "872681239030",
  appId: "1:872681239030:web:ed56a9cfd6994b317a57d7"
};
const VAPID_KEY = "BLBNmaVO2SvuuBrSiuO0BLpMkfbIiiwqw-6R7t9DPmArX0hWuSo38OfrvgNWxqDj70SnDwRxk7wINKrODmHl5PE";
// اسم بوت تيليجرام بتاعك من غير @ (مثال: GhabatyBot). لو سيبته فاضي، الزرار مش هيظهر.
const BOT_USERNAME_RAW = "FORESTsolybot";
const BOT_USERNAME = /^[A-Za-z0-9_]{4,32}$/.test(BOT_USERNAME_RAW) ? BOT_USERNAME_RAW : "";
// رابط الـ Worker على Cloudflare: بيربط تيليجرام فورًا (لو فاضي بيشتغل الربط القديم عن طريق Firestore).
const WORKER_URL = "https://ghabaty-bot.dsalmanfaried.workers.dev";
const LS_KEY = "ghabaty-reminders";
let pollFn = null; // بنفحص الربط تاني أول ما المستخدم يرجع للتطبيق من تيليجرام
window.addEventListener("focus", () => { pollFn && pollFn(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && pollFn) pollFn(); });
const newLinkCode = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, "0")).join("");
const GOALS = [[0, "بدون هدف"], [30, "30 دقيقة"], [60, "ساعة"], [90, "ساعة ونص"], [120, "ساعتين"], [180, "3 ساعات"], [240, "4 ساعات"], [300, "5 ساعات"], [360, "6 ساعات"], [480, "8 ساعات"], [540, "9 ساعات"], [600, "10 ساعات"], [660, "11 ساعة"], [720, "12 ساعة"], [780, "13 ساعة"], [840, "14 ساعة"], [900, "15 ساعة"], [960, "16 ساعة"]];
const PRESETS = ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"];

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
  let todayMin = 0, trees = 0, dead = 0, week = 0;
  const perDay = {};
  const back = i => { const x = new Date(today + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() - i); return x.toISOString().slice(0, 10); };
  const last7 = new Set(Array.from({ length: 7 }, (_, i) => back(i)));
  for (const s of Array.isArray(sessions) ? sessions : []) {
    if (!s || !s.start) continue;
    const d = dayOf(s.start, tz);
    if (s.ok) {
      okDays.add(d);
      if (last7.has(d)) { week += +s.mins || 0; perDay[d] = (perDay[d] || 0) + (+s.mins || 0); }
      if (d === today) { todayMin += +s.mins || 0; trees++; tagMins[s.tag] = (tagMins[s.tag] || 0) + (+s.mins || 0); }
    } else if (d === today) dead++;
  }
  let streak = 0, i = okDays.has(today) ? 0 : 1;
  while (okDays.has(back(i))) { streak++; i++; }
  const names = Object.fromEntries((Array.isArray(tagList) ? tagList : []).map(t => [t.id, t.name]));
  const tags = Object.entries(tagMins).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, m]) => [names[id] || "بدون تاج", m]);
  return { today: todayMin, trees, dead, week, streak, tags, days: Array.from({ length: 7 }, (_, i) => { const d = back(6 - i); return { d, m: perDay[d] || 0 }; }) };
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


const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

function getDb() {
  try { return initializeFirestore(app, { experimentalAutoDetectLongPolling: true }); }
  catch (e) { return getFirestore(app); }
}

let currentUser = null;
let messaging = null;
let messagingSupported = false;

function notifyUser(message) {
  if (typeof window.toast === "function") window.toast(message);
  else console.info("[Notifications]", message);
}

/* ---------------- الإشعار العائم الصغير (داخل الصفحة): درجات ظهور + أنيميشن ---------------- */
const FLOAT_LS = "ghabaty-float";
const OPACITIES = [100, 85, 65, 45, 25];
const readFloat = () => {
  try { const o = JSON.parse(localStorage.getItem(FLOAT_LS)) || {}; return { op: OPACITIES.includes(+o.op) ? +o.op : 85, anim: o.anim !== false }; }
  catch (e) { return { op: 85, anim: true }; }
};
const writeFloat = o => { try { localStorage.setItem(FLOAT_LS, JSON.stringify(o)); } catch (e) {} };
let floatEl = null;

function showFloat(title, body) {
  const { op, anim: animOn } = readFloat();
  const anim = animOn && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const level = op / 100;
  if (floatEl) { floatEl.remove(); floatEl = null; }
  const el = document.createElement("div");
  el.dir = "rtl";
  el.setAttribute("role", "status");
  el.style.cssText = "position:fixed;z-index:100000;top:max(12px,env(safe-area-inset-top));left:0;right:0;margin:0 auto;" +
    "width:min(92vw,340px);box-sizing:border-box;padding:12px 14px 14px;border-radius:16px;background:#143d2c;color:#fff;" +
    "border:1px solid #3d7a56;box-shadow:0 8px 28px rgba(0,0,0,.35);font:inherit;cursor:pointer;overflow:hidden;opacity:" + level;
  const row = document.createElement("div");
  row.style.cssText = "display:flex;gap:10px;align-items:flex-start";
  const ico = document.createElement("div");
  ico.textContent = "🌳";
  ico.style.cssText = "font-size:26px;line-height:1;flex:none";
  const txt = document.createElement("div");
  txt.style.cssText = "flex:1;min-width:0;line-height:1.6;white-space:pre-line;word-break:break-word";
  const h = document.createElement("div");
  h.style.fontWeight = "700";
  h.textContent = title;
  const b = document.createElement("div");
  b.style.cssText = "font-size:14px;opacity:.92";
  b.textContent = body;
  txt.append(h, b);
  const x = document.createElement("button");
  x.type = "button";
  x.textContent = "✕";
  x.setAttribute("aria-label", "إغلاق");
  x.style.cssText = "flex:none;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;opacity:.7;padding:0 2px";
  row.append(ico, txt, x);
  const bar = document.createElement("div");
  bar.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:3px;background:#9be07a;transform-origin:right center";
  el.append(row, bar);
  document.body.appendChild(el);
  floatEl = el;

  const LIFE = 7000;
  let barAnim = null, timer = 0, closing = false;
  const hide = () => {
    if (closing) return;
    closing = true;
    clearTimeout(timer);
    if (floatEl === el) floatEl = null;
    if (anim) {
      const a = el.animate([{ opacity: level, transform: "none" }, { opacity: 0, transform: "translateY(-16px) scale(.97)" }],
        { duration: 260, easing: "ease-in", fill: "forwards" });
      a.onfinish = () => el.remove();
    } else el.remove();
  };
  if (anim) {
    el.animate([{ opacity: 0, transform: "translateY(-28px) scale(.94)" }, { opacity: level, transform: "none" }],
      { duration: 420, easing: "cubic-bezier(.2,.9,.3,1.25)", fill: "backwards" });
    ico.animate([{ transform: "rotate(-18deg) scale(.6)" }, { transform: "rotate(10deg) scale(1.15)" }, { transform: "none" }],
      { duration: 650, delay: 150, easing: "ease-out", fill: "backwards" });
    barAnim = bar.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: LIFE, easing: "linear", fill: "forwards" });
    barAnim.onfinish = hide;
  } else {
    bar.style.display = "none";
    timer = setTimeout(hide, LIFE);
  }
  // الماوس فوق الإشعار: يبقى واضح 100% والعدّاد يقف
  el.addEventListener("pointerenter", () => { el.style.opacity = "1"; barAnim && barAnim.pause(); clearTimeout(timer); });
  el.addEventListener("pointerleave", () => {
    el.style.opacity = String(level);
    if (barAnim) barAnim.play(); else if (!closing) timer = setTimeout(hide, 3000);
  });
  el.addEventListener("click", hide);
  x.addEventListener("click", e => { e.stopPropagation(); hide(); });
}

/* ---------------- إشعارات المتصفح المحلية ---------------- */
// لو الموقع مفتوح قدامك: بنعرض الإشعار العائم. لو مخفي: إشعار النظام. opts.force = الاتنين (للتجربة).
async function showLocal(title, body, opts = {}) {
  const granted = "Notification" in window && Notification.permission === "granted";
  if (!document.hidden) showFloat(title, body);
  if (!granted) { if (document.hidden) notifyUser(title + ": " + body); return; }
  if (!document.hidden && !opts.force) return;
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) {
      await reg.showNotification(title, {
        body, icon: "./icon-192.png", badge: "./icon-192.png",
        lang: "ar", dir: "rtl", tag: "ghabaty-local", renotify: true, vibrate: [120, 60, 120], data: { url: "./" }
      });
      return;
    }
  } catch (e) { /* نكمل بالطريقة التالية */ }
  try { new Notification(title, { body, lang: "ar", dir: "rtl" }); }
  catch (e) { if (document.hidden) notifyUser(title + ": " + body); }
}

// أندرويد لا يدعم new Notification؛ نستبدل دالة التطبيق بنسخة تعمل عبر الـ Service Worker.
if (typeof window.notify === "function") {
  window.notify = (title, body) => {
    if ("Notification" in window && Notification.permission === "granted") showLocal(title, body);
    if (document.hidden) document.title = "🕌 " + title;
  };
}

/* ---------------- الإعدادات المحلية ---------------- */
const toLatinDigits = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
function readLocalCfg() { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; } }
function writeLocalCfg(cfg) { try { localStorage.setItem(LS_KEY, JSON.stringify(cfg)); } catch (e) {} }
const settingsRef = () => doc(getDb(), "users", currentUser.uid, "settings", "reminders");

function localBody(cfg) {
  let extra = "";
  try {
    if (cfg.stats !== false && typeof S !== "undefined" && S && Array.isArray(S.sessions))
      extra = "\n" + statsShort(statsFrom(S.sessions, cfg.tz, S.tags), Math.min(960, Math.max(0, +cfg.goalMin || 0)));
  } catch (e) { /* بدون إحصائيات */ }
  return pickMessage(cfg) + extra;
}

// منبّه محلي: يشتغل والموقع مفتوح. بيتوقف لو Push مفعّل عشان ميتكررش الإشعار.
setInterval(() => {
  const cfg = readLocalCfg();
  if (!cfg.uid || cfg.enabled === false || cfg.pushOn || !("Notification" in window) || Notification.permission !== "granted") return;
  const times = todayTimes(cfg, cfg.uid);
  if (!times.length) return;
  const n = nowIn(cfg.tz);
  const hhmm = fmtMin(n.minutes);
  const key = n.date + "_" + hhmm;
  if (times.includes(hhmm) && cfg.lastLocal !== key) {
    writeLocalCfg({ ...cfg, lastLocal: key });
    showLocal("غابتي 🌳", localBody(cfg));
  }
}, 20000);

/* ---------------- Firebase Messaging (Push والموقع مقفول) ---------------- */
async function prepareMessaging() {
  try {
    messagingSupported = await isSupported();
    if (messagingSupported) {
      messaging = getMessaging(app);
      onMessage(messaging, payload => {
        const title = payload?.notification?.title || payload?.data?.title || "غابتي 🌳";
        const body = payload?.notification?.body || payload?.data?.body || MOTIV[0];
        showLocal(title, body);
      });
    }
  } catch (error) {
    console.warn("[Notifications] FCM is unavailable in this browser.", error);
    messagingSupported = false;
  }
}
const messagingReady = prepareMessaging();

function explainError(error) {
  const code = String(error?.code || "");
  const raw = String(error?.message || "");
  if (code.includes("permission-blocked")) return "إذن الإشعارات متبلوك. فعّله من إعدادات الموقع ثم حدّث الصفحة.";
  if (code.includes("token-subscribe-failed") || /401|403|API key|registration/i.test(raw))
    return "فشل اشتراك Push [" + (code || "subscribe") + "]. لو بتستخدم Brave فعّل «Use Google services for push messaging» من brave://settings/privacy.";
  if (code.includes("failed-service-worker-registration") || code.includes("sw-registration"))
    return "فشل تسجيل sw.js. اتأكد إن الملف جنب index.html والموقع على https.";
  if (code.includes("unsupported-browser")) return "المتصفح ده مش بيدعم Push.";
  if (code.includes("permission-denied") || /Missing or insufficient permissions/i.test(raw))
    return "قواعد Firestore رفضت الحفظ. انشر القواعد الجديدة من firestore-rules.txt.";
  return (code ? "[" + code + "] " : "") + (raw || "حصلت مشكلة.");
}

async function obtainToken(registration) {
  const opts = { vapidKey: VAPID_KEY, serviceWorkerRegistration: registration };
  try {
    return await getToken(messaging, opts);
  } catch (first) {
    const sub = await registration.pushManager.getSubscription();
    if (sub) {
      await sub.unsubscribe();
      return await getToken(messaging, opts);
    }
    throw first;
  }
}

async function enablePush() {
  await messagingReady;
  if (!currentUser) throw new Error("سجّل الدخول بحساب جوجل أولًا.");
  if (!messagingSupported || !messaging) throw new Error("Push غير مدعوم في هذا المتصفح.");
  if (!("serviceWorker" in navigator)) throw new Error("المتصفح لا يدعم Service Worker.");
  const registration = await navigator.serviceWorker.register("./sw.js");
  await navigator.serviceWorker.ready;
  const token = await obtainToken(registration);
  if (!token) throw new Error("لم يتم إنشاء رمز الإشعارات.");
  await setDoc(doc(getDb(), "users", currentUser.uid, "fcmTokens", token),
    { token, platform: "web", updatedAt: serverTimestamp() }, { merge: true });
  writeLocalCfg({ ...readLocalCfg(), pushOn: true });
}

/* ---------------- نافذة الإعدادات ---------------- */
function closeModal() {
  document.getElementById("ntfModal")?.remove();
}

const to24 = (h, p, isEnd) => {
  const base = (h % 12) + (p === "pm" ? 12 : 0);
  return isEnd && base === 0 ? "24:00" : String(base).padStart(2, "0") + ":00";
};
const from24 = t => { const h = Math.floor(toMin(t) / 60) % 24; return { h: (h % 12) || 12, p: h >= 12 ? "pm" : "am" }; };
const fmt12 = t => {
  const m = toMin(t), h = Math.floor(m / 60) % 24;
  return ((h % 12) || 12) + ":" + String(m % 60).padStart(2, "0") + " " + (h >= 12 ? "م" : "ص");
};

async function openModal() {
  closeModal();
  if (!currentUser) { notifyUser("سجّل الدخول بحساب جوجل أولًا."); return; }

  let cfg = readLocalCfg();
  try {
    const snap = await getDoc(settingsRef());
    if (snap.exists()) cfg = { ...cfg, ...snap.data() };
  } catch (e) { console.warn("[Notifications] settings read failed", e); }

  const st = {
    mode: cfg.mode === "fixed" ? "fixed" : "random",
    count: Math.min(Math.max(+cfg.count || 3, 1), 5),
    winStart: cfg.winStart || "09:00",
    winEnd: cfg.winEnd || "22:00",
    times: new Set(Array.isArray(cfg.times) ? cfg.times : ["08:00", "20:00"]),
    randomMsg: cfg.randomMsg !== false,
    goalMin: cfg.goalMin === undefined ? 240 : Math.min(960, Math.max(0, +cfg.goalMin || 0)),
    enabled: cfg.enabled !== false,
    msgKind: ["mix", "hadith", "motivation", "study"].includes(cfg.msgKind) ? cfg.msgKind : "mix",
    stats: cfg.stats !== false,
    hadithEvery: cfg.hadithEvery === undefined ? 3 : Math.max(0, +cfg.hadithEvery || 0),
    botToken: cfg.botToken ? String(cfg.botToken) : "",
    friday: cfg.friday !== false,
    video: cfg.video !== false,
    videoLinks: cleanLinks(cfg.videoLinks).join("\n"),
    chatId: cfg.chatId ? String(cfg.chatId) : ""
  };
  let initialChat = st.chatId;
  const fl = readFloat();
  // كود ربط سري: البوت بيستخدمه لما المستخدم يدوس Start عشان يربط الحساب تلقائي
  let linkCode = WORKER_URL ? newLinkCode() : (cfg.linkCode || "");
  const fresh = !WORKER_URL && BOT_USERNAME && !linkCode;
  if (fresh) linkCode = newLinkCode();
  const botHref = () => "https://t.me/" + BOT_USERNAME + (linkCode ? "?start=" + linkCode : "");
  if (fresh) {
    setDoc(settingsRef(), { linkCode }, { merge: true }).catch(e => {
      console.warn("[Notifications] link code save failed", e);
      linkCode = "";
      const a = document.getElementById("ntfBot");
      if (a) a.href = botHref();
    });
  }

  const wrap = document.createElement("div");
  wrap.id = "ntfModal";
  wrap.dir = "rtl";
  wrap.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit";
  const box = document.createElement("div");
  box.style.cssText = "background:#143d2c;color:#fff;border:1px solid #3d7a56;border-radius:18px;padding:18px;width:100%;max-width:420px;max-height:92vh;overflow:auto;display:flex;flex-direction:column;gap:10px";
  const field = "width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #3d7a56;background:#0e2a1e;color:#fff;font:inherit";
  const btn = "padding:12px;border-radius:12px;border:0;font:inherit;font-weight:700;cursor:pointer";
  const h12 = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("");
  const picker = id => `<div style="display:flex;gap:6px">
      <select id="${id}H" style="${field};flex:1">${h12}</select>
      <select id="${id}P" style="${field};flex:1"><option value="am">ص</option><option value="pm">م</option></select></div>`;

  box.innerHTML = `
    <h2 style="margin:0">🔔 إعدادات الإشعارات</h2>
    <label style="display:flex;gap:8px;align-items:center;font-weight:700">
      <input id="enOn" type="checkbox"> تفعيل التذكيرات
    </label>
    <div style="display:flex;gap:8px">
      <button id="mRandom" style="${btn};flex:1"></button>
      <button id="mFixed" style="${btn};flex:1"></button>
    </div>

    <div id="secRandom" style="display:flex;flex-direction:column;gap:8px">
      <div>عدد التذكيرات في اليوم</div>
      <div id="countChips" style="display:flex;gap:6px;flex-wrap:wrap"></div>
      <div style="display:flex;gap:8px">
        <label style="flex:1">من${picker("s")}</label>
        <label style="flex:1">إلى${picker("e")}</label>
      </div>
      <small id="todayList" style="opacity:.85"></small>
    </div>

    <div id="secFixed" style="display:flex;flex-direction:column;gap:8px">
      <div>اختار المواعيد (اضغط للتفعيل)</div>
      <div id="timeChips" style="display:flex;gap:6px;flex-wrap:wrap"></div>
      <div style="display:flex;gap:8px">
        <input id="customTime" type="time" style="${field};flex:1">
        <button id="addTime" style="${btn};background:#2f6b4a;color:#fff">➕ إضافة</button>
      </div>
    </div>

    <label style="display:flex;gap:8px;align-items:center">
      <input id="randMsg" type="checkbox"> رسالة مختلفة كل مرة (عشوائي)
    </label>
    <input id="ntfMsg" style="${field}" placeholder="اكتب نص التذكير">
    <label>نوع الرسائل
      <select id="kindSel" style="${field}">
        <option value="mix">🎲 مزيج: إيمانيات وتحفيز ونصايح مذاكرة</option>
        <option value="hadith">📖 إيمانيات: أحاديث وآيات وأدعية</option>
        <option value="motivation">💪 تحفيز بس</option>
        <option value="study">📚 نصايح مذاكرة (أحياء وكيمياء وفيزياء)</option>
      </select>
    </label>
    <label style="display:flex;gap:8px;align-items:center">
      <input id="statsOn" type="checkbox"> ملخص مذاكرتي النهاردة مع كل تذكير
    </label>
    <label style="display:flex;gap:8px;align-items:center">
      <input id="friOn" type="checkbox"> يوم الجمعة: ذاكر وصلّ على النبي ﷺ
    </label>
    <label style="display:flex;gap:8px;align-items:center">
      <input id="vidOn" type="checkbox"> 🎬 فيديو تحفيزي قصير لمشايخ، بيجيلك عشوائي كل كام يوم
    </label>
    <label>روابط فيديوهات تحبها (اختياري، رابط في كل سطر، https بس)
      <textarea id="vidLinks" rows="3" style="${field};direction:ltr;resize:vertical" placeholder="https://youtube.com/shorts/..."></textarea>
    </label>
    <small style="opacity:.75;line-height:1.6">لو سيبتها فاضية بيبعتلك روابط بحث يوتيوب لمقاطع قصيرة للشعراوي وعمر عبد الكافي ومحمد حسان وراتب النابلسي ونبيل العوضي.</small>
    <div style="display:flex;gap:8px;align-items:center">
      <span style="flex:1">حديث عن العلم لما أفتح التطبيق كل</span>
      <select id="hdSel" style="${field};width:auto">
        <option value="0">مطفي</option><option value="1">يوم</option><option value="2">يومين</option>
        <option value="3">3 أيام</option><option value="7">أسبوع</option>
      </select>
    </div>

    <label>🎯 هدف المذاكرة اليومي (بيظهر في التذكير مع إحصائياتك)
      <select id="goalSel" style="${field}">${GOALS.map(([m, l]) => `<option value="${m}">${l}</option>`).join("")}</select>
    </label>

    <hr style="width:100%;border:0;border-top:1px solid #3d7a56">
    <div style="font-weight:700">🪟 الإشعار العائم الصغير</div>
    <div>درجة الظهور</div>
    <div id="opChips" style="display:flex;gap:6px;flex-wrap:wrap"></div>
    <label style="display:flex;gap:8px;align-items:center">
      <input id="floatAnim" type="checkbox"> أنيميشن الظهور والاختفاء
    </label>
    <button id="floatTry" style="${btn};background:transparent;color:#fff;border:1px solid #3d7a56">👀 جرّب الإشعار العائم</button>

    <hr style="width:100%;border:0;border-top:1px solid #3d7a56">
    <div style="font-weight:700">✈️ تذكيرات تيليجرام</div>
    ${BOT_USERNAME ? `
    <a id="ntfBot" href="${botHref()}" target="_blank" rel="noopener" style="${btn};background:#2f6b4a;color:#fff;text-align:center;text-decoration:none;display:block">🤖 افتح البوت واضغط Start</a>
    <small style="opacity:.85">دوس Start في البوت وارجع هنا، حسابك هيتربط لوحده. وتقدر كمان تنسخ الرقم من البوت وتلصقه تحت.</small>
    <button id="ntfCheck" style="${btn};background:transparent;color:#fff;border:1px solid #3d7a56">🔄 تحقق من الربط</button>`
    : `<small style="opacity:.85">ابعت أي رسالة للبوت وهيرد عليك برقمك (Chat ID)، والصقه تحت.</small>`}
    <label>رقم تيليجرام (Chat ID)
      <input id="ntfChat" inputmode="numeric" style="${field}" placeholder="مثال: 123456789">
    </label>
    <label>توكن البوت (اختياري، لو فاضي بيستخدم بوت غابتي)
      <input id="ntfTok" type="password" autocomplete="off" spellcheck="false" style="${field};direction:ltr" placeholder="123456789:AA...">
    </label>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button id="ntfGetId" style="${btn};flex:1;background:transparent;color:#fff;border:1px solid #3d7a56">🔍 هات الـ Chat ID</button>
      <button id="ntfTgTest" style="${btn};flex:1;background:#e8b84a;color:#2b2000">📨 إرسال تجربة</button>
      <button id="ntfHadithNow" style="${btn};flex:1;background:transparent;color:#fff;border:1px solid #3d7a56">🌿 ابعت حديث دلوقتي</button>
      <button id="ntfVideoNow" style="${btn};flex:1;background:transparent;color:#fff;border:1px solid #3d7a56">🎬 ابعت فيديو دلوقتي</button>
    </div>
    <small id="ntfTgMsg" style="min-height:18px;opacity:.9"></small>
    <small style="opacity:.75;line-height:1.6">لو أكتر من حساب غابتي مربوطين بنفس الرقم، بيوصلك تذكير تيليجرام واحد بس (من الحساب اللي حفظت إعداداته آخر مرة). التوكن بيتحفظ في حسابك إنت بس، ماتبعتوش لحد.</small>

    <button id="ntfSave" style="${btn};background:#9be07a;color:#0e2a1e">💾 حفظ</button>
    <button id="ntfBrowser" style="${btn};background:#2f6b4a;color:#fff">🔔 تفعيل إشعارات المتصفح</button>
    <button id="ntfTest" style="${btn};background:#2f6b4a;color:#fff">🧪 جرّب إشعار دلوقتي</button>
    <button id="ntfClose" style="${btn};background:transparent;color:#fff;border:1px solid #3d7a56">إغلاق</button>`;
  wrap.appendChild(box);
  wrap.addEventListener("click", e => { if (e.target === wrap) closeModal(); });
  document.body.appendChild(wrap);
  if (fl.anim && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    wrap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "backwards" });
    box.animate([{ opacity: 0, transform: "translateY(18px) scale(.97)" }, { opacity: 1, transform: "none" }],
      { duration: 300, easing: "cubic-bezier(.2,.9,.3,1.1)", fill: "backwards" });
  }

  const $ = id => box.querySelector(id);
  const chip = (label, on, attrs) =>
    `<button ${attrs} style="padding:8px 12px;border-radius:999px;font:inherit;cursor:pointer;border:1px solid #3d7a56;${on ? "background:#9be07a;color:#0e2a1e" : "background:transparent;color:#fff"}">${label}</button>`;

  function render() {
    $("#mRandom").textContent = "🎲 عشوائي تلقائي";
    $("#mFixed").textContent = "⏰ مواعيد محددة";
    $("#mRandom").style.background = st.mode === "random" ? "#9be07a" : "#2f6b4a";
    $("#mRandom").style.color = st.mode === "random" ? "#0e2a1e" : "#fff";
    $("#mFixed").style.background = st.mode === "fixed" ? "#9be07a" : "#2f6b4a";
    $("#mFixed").style.color = st.mode === "fixed" ? "#0e2a1e" : "#fff";
    $("#secRandom").style.display = st.mode === "random" ? "flex" : "none";
    $("#secFixed").style.display = st.mode === "fixed" ? "flex" : "none";

    $("#countChips").innerHTML = [1, 2, 3, 4, 5].map(n => chip(n, st.count === n, `data-n="${n}"`)).join("");
    const all = [...new Set([...PRESETS, ...st.times])].sort();
    $("#timeChips").innerHTML = all.map(t => chip(fmt12(t), st.times.has(t), `data-t="${t}"`)).join("");

    const preview = todayTimes({ mode: "random", count: st.count, winStart: st.winStart, winEnd: st.winEnd, tz: cfg.tz || Intl.DateTimeFormat().resolvedOptions().timeZone }, currentUser.uid);
    $("#todayList").textContent = "مواعيد النهاردة: " + preview.map(fmt12).join("، ") + " (بتتغير كل يوم)";

    $("#ntfMsg").style.display = st.randomMsg ? "none" : "block";
    $("#randMsg").checked = st.randomMsg;

    $("#ntfChat").value = st.chatId;

    $("#enOn").checked = st.enabled;
    $("#kindSel").value = st.msgKind;
    $("#friOn").checked = st.friday;
    $("#vidOn").checked = st.video;
    if (document.activeElement !== $("#vidLinks")) $("#vidLinks").value = st.videoLinks;
    $("#statsOn").checked = st.stats;
    $("#hdSel").value = String(st.hadithEvery);
    if ($("#hdSel").value !== String(st.hadithEvery)) $("#hdSel").value = "3";
    if (document.activeElement !== $("#ntfTok")) $("#ntfTok").value = st.botToken;
    $("#opChips").innerHTML = OPACITIES.map(n => chip(n + "%", fl.op === n, `data-op="${n}"`)).join("");
    $("#floatAnim").checked = fl.anim;
  }
  $("#ntfMsg").value = cfg.message || "";
  render();

  $("#mRandom").onclick = () => { st.mode = "random"; render(); };
  $("#mFixed").onclick = () => { st.mode = "fixed"; render(); };
  const s0 = from24(st.winStart), e0 = from24(st.winEnd);
  $("#sH").value = s0.h; $("#sP").value = s0.p; $("#eH").value = e0.h; $("#eP").value = e0.p;
  const syncWindow = () => {
    st.winStart = to24(+$("#sH").value, $("#sP").value, false);
    st.winEnd = to24(+$("#eH").value, $("#eP").value, true);
    render();
  };
  ["#sH", "#sP", "#eH", "#eP"].forEach(id => { $(id).onchange = syncWindow; });
  $("#goalSel").value = String(st.goalMin);
  if ($("#goalSel").value !== String(st.goalMin)) {
    $("#goalSel").insertAdjacentHTML("beforeend", `<option value="${st.goalMin}">${fmtDur(st.goalMin)}</option>`);
    $("#goalSel").value = String(st.goalMin);
  }
  $("#goalSel").onchange = e => { st.goalMin = +e.target.value; };
  $("#randMsg").onchange = e => { st.randomMsg = e.target.checked; render(); };
  $("#enOn").onchange = e => { st.enabled = e.target.checked; };
  $("#kindSel").onchange = e => { st.msgKind = e.target.value; };
  $("#friOn").onchange = e => { st.friday = e.target.checked; };
  $("#vidOn").onchange = e => { st.video = e.target.checked; };
  $("#vidLinks").oninput = e => { st.videoLinks = e.target.value; };
  $("#statsOn").onchange = e => { st.stats = e.target.checked; };
  $("#hdSel").onchange = e => { st.hadithEvery = +e.target.value; };
  $("#ntfTok").oninput = e => { st.botToken = e.target.value.trim(); };

  /* ---- تيليجرام مباشرة من المتصفح بتوكن البوت (زي شاشة SOLyFit) ---- */
  const TOK_RE = /^\d{6,12}:[A-Za-z0-9_-]{30,60}$/;
  const tgMsg = m => { $("#ntfTgMsg").textContent = m; };
  const tgApi = async (method, body) => {
    const r = await fetch(`https://api.telegram.org/bot${st.botToken}/${method}`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {})
    });
    return r.json();
  };
  const needTok = () => {
    if (!TOK_RE.test(st.botToken)) { tgMsg("اكتب توكن البوت الأول (من @BotFather)."); return true; }
    return false;
  };
  const needChat = () => {
    if (!/^-?\d{5,20}$/.test(st.chatId)) { tgMsg("اكتب الـ Chat ID أو دوس «هات الـ Chat ID» بعد ما تكلّم البوت."); return true; }
    return false;
  };
  $("#ntfGetId").onclick = async () => {
    if (needTok()) return;
    tgMsg("⏳ بدوّر على رسالتك للبوت...");
    try {
      const r = await tgApi("getUpdates", { limit: 100, timeout: 0, allowed_updates: ["message"] });
      if (!r.ok) {
        tgMsg(r.error_code === 409
          ? "البوت ده عليه webhook شغال، فمينفعش أقرأ منه. استخدم زرار «افتح البوت واضغط Start» وهيتربط لوحده."
          : "تيليجرام رفض: " + (r.description || "توكن غلط؟"));
        return;
      }
      const m = [...(r.result || [])].reverse().map(u => u.message).find(x => x && x.chat && x.chat.type === "private");
      if (!m) { tgMsg("مفيش رسائل. ابعت /start للبوت من تيليجرام وجرّب تاني."); return; }
      st.chatId = String(m.chat.id);
      $("#ntfChat").value = st.chatId;
      tgMsg("✅ لقيت الـ Chat ID: " + st.chatId + " (دوس حفظ)");
    } catch (e) { tgMsg("مشكلة في الشبكة. جرّب تاني."); }
  };
  const sendTg = async (text, okMsg) => {
    if (needTok() || needChat()) return;
    tgMsg("⏳ جاري الإرسال...");
    try {
      const r = await tgApi("sendMessage", { chat_id: st.chatId, text });
      tgMsg(r.ok ? okMsg : "تيليجرام رفض: " + (r.description || "تأكد من التوكن والـ Chat ID، وإنك دوست Start في البوت."));
    } catch (e) { tgMsg("مشكلة في الشبكة. جرّب تاني."); }
  };
  $("#ntfTgTest").onclick = () => {
    let extra = "";
    try {
      if (st.stats && typeof S !== "undefined" && S && Array.isArray(S.sessions))
        extra = "\n\n" + statsCompact(statsFrom(S.sessions, readLocalCfg().tz, S.tags), Math.min(960, Math.max(0, +st.goalMin || 0)));
    } catch (e) { /* بدون إحصائيات */ }
    sendTg("غابتي 🌳\nتجربة ✅ الربط شغال، والتذكيرات هتوصلك هنا بإذن الله في المواعيد اللي اخترتها." + extra, "✅ اتبعتت");
  };
  $("#ntfVideoNow").onclick = () => sendTg("🌿 " + videoText(pickVideo({ videoLinks: cleanLinks(st.videoLinks) })), "✅ اتبعت الفيديو");
  $("#ntfHadithNow").onclick = () => sendTg("🌿 " + hadithOnly(), "✅ اتبعت الحديث");
  $("#opChips").onclick = e => {
    const n = e.target.closest("[data-op]");
    if (!n) return;
    fl.op = +n.dataset.op; writeFloat(fl); render(); showFloat("غابتي 🌳", "درجة الظهور " + fl.op + "%");
  };
  $("#floatAnim").onchange = e => { fl.anim = e.target.checked; writeFloat(fl); };
  $("#floatTry").onclick = () => showFloat("غابتي 🌳", "ده شكل الإشعار العائم بالإعدادات اللي اخترتها ✨");
  $("#countChips").onclick = e => { const n = e.target.closest("[data-n]"); if (n) { st.count = +n.dataset.n; render(); } };
  $("#timeChips").onclick = e => {
    const t = e.target.closest("[data-t]")?.dataset.t;
    if (!t) return;
    st.times.has(t) ? st.times.delete(t) : st.times.add(t);
    render();
  };
  $("#addTime").onclick = () => {
    const v = $("#customTime").value;
    if (v) { st.times.add(v); $("#customTime").value = ""; render(); }
  };
  $("#ntfChat").oninput = e => { st.chatId = toLatinDigits(e.target.value).trim(); };
  $("#ntfClose").onclick = closeModal;
  $("#ntfTest").onclick = async () => {
    if (!("Notification" in window)) { notifyUser("المتصفح لا يدعم إشعارات الويب."); return; }
    if (Notification.permission !== "granted") await Notification.requestPermission();
    if (Notification.permission !== "granted") { notifyUser("إذن الإشعارات مرفوض. فعّله من إعدادات الموقع."); return; }
    await showLocal("غابتي 🌳", localBody({ ...readLocalCfg(), randomMsg: true }), { force: true });
  };
  /* ربط فوري عن طريق الـ Worker: بنسأله كل 3 ثواني (لحد 3 دقايق) هل الكود اتربط */
  let pollT = null, polls = 0, busy = false;
  const workerCheck = async () => {
    const r = await fetch(WORKER_URL + "/check?token=" + encodeURIComponent(linkCode), { cache: "no-store", signal: AbortSignal.timeout(6000) });
    const j = await r.json();
    return j && j.chat_id ? String(j.chat_id) : "";
  };
  const onLinked = async id => {
    st.chatId = initialChat = id;
    $("#ntfChat").value = id;
    notifyUser("اتربط حسابك بتيليجرام ✔");
    await $("#ntfSave").onclick({ currentTarget: $("#ntfSave") }); // يحفظ الإعدادات على طول
  };
  const tryLink = async () => {
    if (!document.getElementById("ntfModal") || busy) return false;
    busy = true;
    try { const id = await workerCheck(); if (id) { await onLinked(id); return true; } }
    catch (e) { /* الشبكة وحشة: هنحاول تاني */ }
    finally { busy = false; }
    return false;
  };
  const stopPoll = () => { clearInterval(pollT); pollT = null; if (pollFn === tryLink) pollFn = null; };
  const startPoll = () => {
    stopPoll(); polls = 0; pollFn = tryLink;
    // أول 30 ثانية كل ثانية ونص، وبعدها كل 3 ثواني (لحد ~3 دقايق)
    const tick = async () => {
      if (!document.getElementById("ntfModal") || ++polls > 70 || await tryLink()) return stopPoll();
      if (pollT !== null) pollT = setTimeout(tick, polls < 20 ? 1500 : 3000);
    };
    pollT = setTimeout(tick, 800);
  };
  const botLink = $("#ntfBot");
  if (botLink && WORKER_URL) botLink.addEventListener("click", startPoll);

  const chk = $("#ntfCheck");
  if (chk) chk.onclick = async () => {
    try {
      if (WORKER_URL) {
        const id = await workerCheck().catch(() => "");
        if (id) { await onLinked(id); return; }
      }
      const snap = await getDoc(settingsRef());
      const c = snap.exists() ? snap.data().chatId : "";
      if (c) {
        st.chatId = initialChat = String(c);
        $("#ntfChat").value = st.chatId;
        notifyUser("اتربط حسابك بتيليجرام ✔");
      } else notifyUser("لسه ما اتربطش. دوس Start في البوت وجرّب بعد كام دقيقة.");
    } catch (e) { notifyUser(explainError(e)); }
  };

  $("#ntfSave").onclick = async ev => {
    const b = ev.currentTarget;
    if (st.chatId && !/^-?\d{5,20}$/.test(st.chatId)) { notifyUser("Chat ID لازم يكون أرقام فقط."); return; }
    if (st.mode === "random" && toMin(st.winEnd) - toMin(st.winStart) < st.count * 30) {
      notifyUser("الفترة قصيرة على العدد ده. وسّع الفترة أو قلّل عدد التذكيرات."); return;
    }
    const times = [...st.times].sort();
    if (st.mode === "fixed" && !times.length) { notifyUser("اختار موعد واحد على الأقل."); return; }
    const message = $("#ntfMsg").value.trim().slice(0, 300);
    if (!st.randomMsg && !message) { notifyUser("اكتب نص التذكير أو فعّل الرسالة العشوائية."); return; }
    b.disabled = true;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Cairo";
      const data = {
        mode: st.mode, count: st.count, winStart: st.winStart, winEnd: st.winEnd,
        times, randomMsg: st.randomMsg, message, goalMin: st.goalMin, tz,
        msgKind: st.msgKind, stats: st.stats, hadithEvery: st.hadithEvery,
        friday: st.friday, video: st.video, videoLinks: cleanLinks(st.videoLinks),
        enabled: st.enabled, updatedAt: serverTimestamp()
      };
      // ما نمسحش رقم اتربط تلقائي من البوت وإحنا فاتحين النافذة، إلا لو المستخدم مسحه بإيده
      if (st.chatId || initialChat) data.chatId = st.chatId;
      if (st.botToken && !TOK_RE.test(st.botToken)) { notifyUser("توكن البوت شكله غلط. اتأكد إنك نسخته كامل من @BotFather."); b.disabled = false; return; }
      data.botToken = st.botToken || deleteField();
      await setDoc(settingsRef(), data, { merge: true });
      const { botToken: _t, ...localData } = data; // التوكن ما بيتخزنش في المتصفح، بس في حسابك
      writeLocalCfg({ ...readLocalCfg(), ...localData, updatedAt: undefined, uid: currentUser.uid });
      notifyUser("اتحفظت الإعدادات ✔");
      closeModal();
    } catch (e) {
      console.error("[Notifications] save failed", e);
      notifyUser(explainError(e));
    }
    b.disabled = false;
  };

  $("#ntfBrowser").onclick = async ev => {
    const b = ev.currentTarget;
    const old = b.textContent;
    b.disabled = true;
    b.textContent = "⏳ جاري التفعيل...";
    try {
      if (!("Notification" in window)) throw new Error("المتصفح لا يدعم إشعارات الويب.");
      const perm = await Notification.requestPermission();
      if (perm !== "granted") throw new Error("إذن الإشعارات مرفوض. فعّله من إعدادات الموقع.");
      await showLocal("غابتي 🌳", "إشعارات المتصفح شغالة ✔", { force: true });
      try {
        await enablePush();
        notifyUser("تم تفعيل Push ✔ هتوصلك التذكيرات حتى والموقع مقفول.");
        b.textContent = "✅ إشعارات المتصفح مفعّلة";
      } catch (e) {
        console.error("[Notifications] push failed", e);
        notifyUser("الإشعارات المحلية شغالة (والموقع مفتوح). Push: " + explainError(e));
        b.textContent = old;
      }
    } catch (e) {
      notifyUser(explainError(e));
      b.textContent = old;
    }
    b.disabled = false;
  };
}

/* ---------------- زر داخل «حسابي» ---------------- */
function addButton() {
  if (!currentUser) return;
  const accountBox = document.getElementById("acctBox");
  if (!accountBox || document.getElementById("openNtfSettings")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.id = "openNtfSettings";
  button.className = "big ghost";
  button.textContent = "🔔 إعدادات الإشعارات";
  button.addEventListener("click", openModal);
  const closeButton = accountBox.querySelector('[data-act="close"]');
  if (closeButton) accountBox.insertBefore(button, closeButton);
  else accountBox.appendChild(button);
}

// حديث عن العلم لما تفتح التطبيق كل كام يوم (حسب اختيارك)، في الإشعار العائم
const HD_LS = "ghabaty-hadith-last";
function maybeHadith() {
  try {
    const cfg = readLocalCfg();
    const every = Math.max(0, +cfg.hadithEvery || 0);
    if (!every || cfg.enabled === false || document.hidden) return;
    const last = +localStorage.getItem(HD_LS) || 0;
    if (Date.now() - last < every * 86400000 - 3600000) return;
    localStorage.setItem(HD_LS, String(Date.now()));
    showFloat("🌿 من هدي النبي ﷺ", hadithOnly().replace(/^📖 /, ""));
  } catch (e) {}
}

onAuthStateChanged(auth, user => {
  currentUser = user || null;
  if (currentUser) setTimeout(maybeHadith, 3500);
  if (!currentUser) {
    document.getElementById("openNtfSettings")?.remove();
    closeModal();
  } else addButton();
});

new MutationObserver(addButton).observe(document.documentElement, { childList: true, subtree: true });

// شاشة الإحصائيات على طريقة Forest (ملف مستقل: لو مش موجود أو اتأخر، باقي التطبيق بيكمّل عادي)
import("./stats.js").catch(e => console.warn("[Stats] stats.js not loaded", e));
