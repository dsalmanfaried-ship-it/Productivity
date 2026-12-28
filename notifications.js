/* غابتي — الإشعارات (نسخة ES5) */
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["botToken"];
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
(function () {
  "use strict";

  /* ---- legacy: Firebase ESM غير متاح على WebView قديم، فبنستخدم بدائل آمنة ----
     الإشعارات المحلية والإعدادات المحفوظة بتفضل شغالة، وPush/تيليجرام/مزامنة الحساب
     محتاجين وحدات JS حديثة فمش بيشتغلوا هنا (زي أي متصفح قديم). */
  function initializeApp() {
    return {};
  }
  function getApps() {
    return [];
  }
  function getAuth() {
    return {};
  }
  function onAuthStateChanged(auth, cb) {
    try {
      cb(null);
    } catch (e) {}
  }
  function getFirestore() {
    throw new Error('firebase-unavailable');
  }
  function initializeFirestore() {
    throw new Error('firebase-unavailable');
  }
  function doc() {
    throw new Error('firebase-unavailable');
  }
  function getDoc() {
    return Promise.reject(new Error('firebase-unavailable'));
  }
  function setDoc() {
    return Promise.reject(new Error('firebase-unavailable'));
  }
  function deleteField() {
    throw new Error('firebase-unavailable');
  }
  function serverTimestamp() {
    return null;
  }
  function getMessaging() {
    throw new Error('firebase-unavailable');
  }
  function getToken() {
    return Promise.reject(new Error('firebase-unavailable'));
  }
  function isSupported() {
    return Promise.resolve(false);
  }
  function onMessage() {}
  /* غابتي — الإشعارات: متصفح (محلي + Push) و تيليجرام (عن طريق GitHub Actions).
     لا يغيّر تسجيل الدخول ولا مزامنة الغابة ولا التصميم. */

  var firebaseConfig = {
    apiKey: "AIzaSyBx-g2J7OBvYznTSo9Nb0XJCGAdNTuAjfU",
    authDomain: "ghabaty-84b32.firebaseapp.com",
    projectId: "ghabaty-84b32",
    storageBucket: "ghabaty-84b32.firebasestorage.app",
    messagingSenderId: "872681239030",
    appId: "1:872681239030:web:ed56a9cfd6994b317a57d7"
  };
  var VAPID_KEY = "BLBNmaVO2SvuuBrSiuO0BLpMkfbIiiwqw-6R7t9DPmArX0hWuSo38OfrvgNWxqDj70SnDwRxk7wINKrODmHl5PE";
  // اسم بوت تيليجرام بتاعك من غير @ (مثال: GhabatyBot). لو سيبته فاضي، الزرار مش هيظهر.
  var BOT_USERNAME_RAW = "FORESTsolybot";
  var BOT_USERNAME = /^[A-Za-z0-9_]{4,32}$/.test(BOT_USERNAME_RAW) ? BOT_USERNAME_RAW : "";
  // رابط الـ Worker على Cloudflare: بيربط تيليجرام فورًا (لو فاضي بيشتغل الربط القديم عن طريق Firestore).
  var WORKER_URL = "https://ghabaty-bot.dsalmanfaried.workers.dev";
  var LS_KEY = "ghabaty-reminders";
  var pollFn = null; // بنفحص الربط تاني أول ما المستخدم يرجع للتطبيق من تيليجرام
  window.addEventListener("focus", function () {
    pollFn && pollFn();
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && pollFn) pollFn();
  });
  var newLinkCode = function newLinkCode() {
    return Array.from(crypto.getRandomValues(new Uint8Array(12)), function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  };
  var GOALS = [[0, "بدون هدف"], [30, "30 دقيقة"], [60, "ساعة"], [90, "ساعة ونص"], [120, "ساعتين"], [180, "3 ساعات"], [240, "4 ساعات"], [300, "5 ساعات"], [360, "6 ساعات"], [480, "8 ساعات"], [540, "9 ساعات"], [600, "10 ساعات"], [660, "11 ساعة"], [720, "12 ساعة"], [780, "13 ساعة"], [840, "14 ساعة"], [900, "15 ساعة"], [960, "16 ساعة"]];
  var PRESETS = ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"];
  var MOTIV = ["حان وقت التركيز 🌳 افتح غابتي وابدأ جلسة جديدة.", "شجرتك مستنياك 🌱 جلسة تركيز قصيرة بتفرق.", "ابدأ بـ 25 دقيقة بس، والباقي هيسهل 💪", "اقفل الموبايل وركّز على مهمة واحدة 🎯", "كل جلسة تركيز بتكبّر غابتك 🌳", "مذاكرتك النهاردة بتبني نجاحك بكرة 📚", "لو أجّلت دلوقتي هتتعب بعدين. ابدأ دلوقتي ⏳", "خطوة صغيرة كل يوم، كمّل يا بطل 🌟", "شجرة جديدة في انتظارك 🌲 ابدأ جلسة", "جلسة تركيز واحدة قبل ما يخلص يومك تكفي 🌙"];
  // أحاديث صحيحة عن العلم والمذاكرة والرزق الطيب [النص، المصدر]
  var HADITHS = [["مَن سَلَكَ طَريقًا يَلتَمِسُ فيهِ عِلمًا سَهَّلَ اللهُ لَهُ بِهِ طَريقًا إلى الجَنَّة", "رواه مسلم"], ["مَن يُرِدِ اللهُ بِهِ خَيرًا يُفَقِّهْهُ في الدِّين", "متفق عليه"], ["طَلَبُ العِلمِ فَريضَةٌ على كُلِّ مُسلِم", "رواه ابن ماجه"], ["إذا ماتَ ابنُ آدَمَ انقَطَعَ عَمَلُهُ إلّا مِن ثَلاث: صَدَقَةٍ جارِيَة، أو عِلمٍ يُنتَفَعُ بِه، أو وَلَدٍ صالِحٍ يَدعو لَه", "رواه مسلم"], ["إنَّ اللهَ وَمَلائِكَتَهُ وأهلَ السَّماواتِ والأرضِ، حتّى النَّملَةَ في جُحرِها وحتّى الحوتَ، لَيُصَلّونَ على مُعَلِّمِ الناسِ الخَير", "رواه الترمذي"], ["فَضلُ العالِمِ على العابِدِ كَفَضلِ القَمَرِ لَيلَةَ البَدرِ على سائِرِ الكَواكِب", "رواه أبو داود والترمذي"], ["لا تَزولُ قَدَما عَبدٍ يَومَ القِيامَةِ حتّى يُسألَ عن عُمُرِهِ فيمَ أفناه، وعن عِلمِهِ ماذا عَمِلَ فيه، وعن مالِهِ مِن أينَ اكتَسَبَهُ وفيمَ أنفَقَه", "رواه الترمذي"], ["المُؤمِنُ القَوِيُّ خَيرٌ وأحَبُّ إلى اللهِ مِن المُؤمِنِ الضَّعيف، وفي كُلٍّ خَيرٌ. احرِصْ على ما يَنفَعُكَ واستَعِنْ باللهِ ولا تَعجَزْ", "رواه مسلم"], ["نِعمَتانِ مَغبونٌ فيهما كَثيرٌ مِن الناس: الصِّحَّةُ والفَراغ", "رواه البخاري"], ["أحَبُّ الأعمالِ إلى اللهِ أدوَمُها وإنْ قَلَّ", "متفق عليه"], ["اللَّهُمَّ بارِكْ لأُمَّتي في بُكورِها", "رواه أبو داود والترمذي"], ["إنَّ اللهَ طَيِّبٌ لا يَقبَلُ إلّا طَيِّبًا", "رواه مسلم"], ["ما أكَلَ أحَدٌ طَعامًا قَطُّ خَيرًا مِن أن يَأكُلَ مِن عَمَلِ يَدِه", "رواه البخاري"], ["اتَّقوا اللهَ وأجمِلوا في الطَّلَب، فإنَّ نَفسًا لَن تَموتَ حتّى تَستَوفِيَ رِزقَها، فخُذوا ما حَلَّ ودَعوا ما حَرُم", "رواه ابن ماجه"], ["لو أنَّكُم تَتَوَكَّلونَ على اللهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُم كما يَرزُقُ الطَّيرَ، تَغدو خِماصًا وتَروحُ بِطانًا", "رواه الترمذي"], ["اللَّهُمَّ إنّي أسأَلُكَ عِلمًا نافِعًا، ورِزقًا طَيِّبًا، وعَمَلًا مُتَقَبَّلًا", "رواه ابن ماجه"]];
  var fmtHadith = function fmtHadith(h) {
    return "📖 قال رسول الله ﷺ:\n«".concat(h[0], "»\n— ").concat(h[1]);
  };
  var pick = function pick(a) {
    return a[Math.floor(Math.random() * a.length)];
  };
  // ---- يوم الجمعة: ذاكر وإنت بتصلي على النبي ﷺ ----
  var FRIDAY = ["النهاردة الجمعة 🕌 ذاكر وصلّ على النبي ﷺ: اللهم صلِّ وسلّم على نبينا محمد 🤍", "📖 قال رسول الله ﷺ:\n«إنَّ مِن أفضلِ أيّامِكُم يومَ الجمعة، فأكثِروا عليَّ مِن الصَّلاةِ فيه، فإنَّ صَلاتَكُم مَعروضَةٌ عَلَيّ»\n— رواه أبو داود", "📖 قال رسول الله ﷺ:\n«مَن صَلّى عَلَيَّ صَلاةً صَلّى اللهُ عَلَيهِ بِها عَشرًا»\n— رواه مسلم", "جلسة تركيز وإنت بتصلي على النبي ﷺ ⏳ لسانك بيصلّي وإيدك بتذاكر 🌳", "يوم الجمعة 🤍 اقرا سورة الكهف، وذاكر جلسة، وأكثر من الصلاة على النبي ﷺ.", "اللهم صلِّ وسلّم وبارك على سيدنا محمد 🌿 ابدأ جلسة ذاكر فيها وخلّي لسانك رطب بالصلاة عليه ﷺ."];
  var isFriday = function isFriday(tz) {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: tz || "Africa/Cairo",
        weekday: "short"
      }).format(new Date()) === "Fri";
    } catch (e) {
      return false;
    }
  };

  // ---- فيديوهات: من videos.json (نفس القايمة اللي بيستخدمها GitHub Actions) أو روابطك إنت ----
  var cleanLinks = function cleanLinks(v) {
    return (Array.isArray(v) ? v : String(v || "").split(/\s+/)).map(function (x) {
      return String(x).trim();
    }).filter(function (x) {
      return /^https:\/\/\S{4,300}$/.test(x);
    }).slice(0, 20);
  };
  var catalogP = null;
  var loadCatalog = function loadCatalog() {
    return catalogP || (catalogP = fetch("../videos.json", {
      cache: "no-cache"
    }).then(function (r) {
      return r.ok ? r.json() : null;
    }).catch(function () {
      return null;
    }));
  };
  // بيرجع {label,who,url} أو null. (الفحص التلقائي وسحب أحدث فيديوهات القنوات بيحصل في GitHub Actions بس)
  function pickVideo(_x) {
    return _pickVideo.apply(this, arguments);
  }
  function _pickVideo() {
    _pickVideo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(cfg) {
      var mine, c, fixed, v, chans, ch;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            mine = cleanLinks(cfg.videoLinks);
            if (!mine.length) {
              _context.n = 1;
              break;
            }
            return _context.a(2, {
              label: "فيديو تحفيزي",
              who: "",
              url: pick(mine)
            });
          case 1:
            _context.n = 2;
            return loadCatalog();
          case 2:
            c = _context.v;
            fixed = c && Array.isArray(c.videos) ? c.videos.filter(function (v) {
              return /^[\w-]{11}$/.test(v.id || "");
            }) : [];
            if (!fixed.length) {
              _context.n = 3;
              break;
            }
            v = pick(fixed);
            return _context.a(2, {
              label: v.title || "فيديو",
              who: v.who || "",
              url: "https://www.youtube.com/watch?v=" + v.id
            });
          case 3:
            chans = c && Array.isArray(c.channels) ? c.channels.filter(function (x) {
              return /^UC[\w-]{22}$/.test(x.id || "");
            }) : [];
            if (!chans.length) {
              _context.n = 4;
              break;
            }
            ch = pick(chans);
            return _context.a(2, {
              label: "أحدث فيديوهات " + ch.name,
              who: "",
              url: "https://www.youtube.com/channel/" + ch.id + "/videos"
            });
          case 4:
            return _context.a(2, null);
        }
      }, _callee);
    }));
    return _pickVideo.apply(this, arguments);
  }
  var videoText = function videoText(v) {
    return "🎬 ".concat(v.label) + (v.who ? "\n🎙 ".concat(v.who) : "") + "\n".concat(v.url);
  };

  // cfg.msgKind: mix (افتراضي) | hadith | motivation
  function pickMessage(cfg) {
    if (cfg.randomMsg === false && cfg.message) return cfg.message;
    if (cfg.friday !== false && isFriday(cfg.tz)) return pick(FRIDAY);
    var k = cfg.msgKind;
    if (k === "hadith") return fmtHadith(pick(HADITHS));
    if (k === "motivation") return pick(MOTIV);
    return Math.random() < 0.5 ? fmtHadith(pick(HADITHS)) : pick(MOTIV);
  }
  var hadithOnly = function hadithOnly() {
    return fmtHadith(pick(HADITHS));
  };
  var toMin = function toMin(t) {
    var _String$split$map = String(t).split(":").map(Number),
      _String$split$map2 = _slicedToArray(_String$split$map, 2),
      h = _String$split$map2[0],
      m = _String$split$map2[1];
    return h * 60 + (m || 0);
  };
  var fmtMin = function fmtMin(m) {
    return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  };
  function nowIn(tz) {
    var zone = tz || "Africa/Cairo";
    try {
      new Intl.DateTimeFormat("en", {
        timeZone: zone
      });
    } catch (e) {
      zone = "Africa/Cairo";
    }
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    var g = function g(t) {
      return parts.find(function (p) {
        return p.type === t;
      }).value;
    };
    return {
      date: "".concat(g("year"), "-").concat(g("month"), "-").concat(g("day")),
      minutes: +g("hour") * 60 + +g("minute")
    };
  }
  function hashSeed(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = h << 13 | h >>> 19;
    }
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return (h ^= h >>> 16) >>> 0;
  }
  function rng(seed) {
    var a = hashSeed(seed);
    return function () {
      a |= 0;
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  // نفس الدالة في الموقع وفي السكربت: مواعيد اليوم العشوائية ثابتة لنفس اليوم والمستخدم
  function randomTimes(seed, count, startMin, endMin) {
    if (!(endMin > startMin)) {
      startMin = 540;
      endMin = 1320;
    } // فترة غلط: نرجع للافتراضي 9ص-10م
    var r = rng(seed),
      slot = (endMin - startMin) / count,
      out = [];
    for (var i = 0; i < count; i++) {
      var a = startMin + Math.floor(slot * i),
        b = startMin + Math.floor(slot * (i + 1)) - 1;
      out.push(fmtMin(a + Math.floor(r() * Math.max(1, b - a + 1))));
    }
    return out;
  }
  function todayTimes(cfg, uid) {
    if (cfg.mode === "random") {
      var n = nowIn(cfg.tz);
      var count = Math.min(Math.max(+cfg.count || 3, 1), 8);
      return randomTimes(n.date + "|" + uid, count, toMin(cfg.winStart || "09:00"), toMin(cfg.winEnd || "22:00"));
    }
    return Array.isArray(cfg.times) ? cfg.times : [];
  }

  // ---- إحصائيات المذاكرة (نفس الدالة في الموقع وفي السكربت) ----
  var fmtDur = function fmtDur(m) {
    m = Math.max(0, Math.round(m));
    var h = Math.floor(m / 60),
      r = m % 60;
    return h ? r ? "".concat(h, " س ").concat(r, " د") : "".concat(h, " س") : "".concat(r, " د");
  };
  function dayOf(ms, tz) {
    var zone = tz || "Africa/Cairo";
    try {
      new Intl.DateTimeFormat("en", {
        timeZone: zone
      });
    } catch (e) {
      zone = "Africa/Cairo";
    }
    var p = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date(ms));
    var g = function g(t) {
      return p.find(function (x) {
        return x.type === t;
      }).value;
    };
    return "".concat(g("year"), "-").concat(g("month"), "-").concat(g("day"));
  }
  function statsFrom(sessions, tz, tagList) {
    var today = dayOf(Date.now(), tz);
    var okDays = new Set(),
      tagMins = {};
    var todayMin = 0,
      trees = 0,
      dead = 0,
      week = 0;
    var perDay = {};
    var back = function back(i) {
      var x = new Date(today + "T00:00:00Z");
      x.setUTCDate(x.getUTCDate() - i);
      return x.toISOString().slice(0, 10);
    };
    var last7 = new Set(Array.from({
      length: 7
    }, function (_, i) {
      return back(i);
    }));
    var _iterator = _createForOfIteratorHelper(Array.isArray(sessions) ? sessions : []),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var s = _step.value;
        if (!s || !s.start) continue;
        var d = dayOf(s.start, tz);
        if (s.ok) {
          okDays.add(d);
          if (last7.has(d)) {
            week += +s.mins || 0;
            perDay[d] = (perDay[d] || 0) + (+s.mins || 0);
          }
          if (d === today) {
            todayMin += +s.mins || 0;
            trees++;
            tagMins[s.tag] = (tagMins[s.tag] || 0) + (+s.mins || 0);
          }
        } else if (d === today) dead++;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    var streak = 0,
      i = okDays.has(today) ? 0 : 1;
    while (okDays.has(back(i))) {
      streak++;
      i++;
    }
    var names = Object.fromEntries((Array.isArray(tagList) ? tagList : []).map(function (t) {
      return [t.id, t.name];
    }));
    var tags = Object.entries(tagMins).sort(function (a, b) {
      return b[1] - a[1];
    }).slice(0, 3).map(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        id = _ref2[0],
        m = _ref2[1];
      return [names[id] || "بدون تاج", m];
    });
    return {
      today: todayMin,
      trees: trees,
      dead: dead,
      week: week,
      streak: streak,
      tags: tags,
      days: Array.from({
        length: 7
      }, function (_, i) {
        var d = back(6 - i);
        return {
          d: d,
          m: perDay[d] || 0
        };
      })
    };
  }
  function goalHeadline(st, goalMin) {
    var p = st.today / goalMin;
    if (p >= 1) return "🎉 حققت هدفك النهاردة، برافو!";
    if (p >= 0.75) return "🔥 قربت جداً، شوية كمان وتخلّص هدفك!";
    if (p >= 0.5) return "💪 عدّيت نص الهدف، كمّل!";
    if (p > 0) return "🌱 بدايتك حلوة، كمّل على نفس الوتيرة.";
    return "🌱 شجرتك بتقولك: «ركّز وإلا هدبل!»";
  }
  var WD = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var BARS = "▁▂▃▄▅▆▇█";
  // أعمدة آخر 7 أيام (من الأقدم للأحدث) + أعلى يوم: سطرين بس، زي شاشة إحصائيات Forest
  function weekLine(st) {
    var mx = _callSpread(Math.max, Math, [0].concat(_toConsumableArray(st.days.map(function (x) {
      return x.m;
    }))));
    if (!mx) return "";
    var bars = st.days.map(function (x) {
      return x.m > 0 ? BARS[Math.max(1, Math.ceil(x.m / mx * 7))] : BARS[0];
    }).join("");
    var top = st.days.find(function (x) {
      return x.m === mx;
    });
    return "📈 ".concat(bars, "\n⭐ أعلى يوم: ").concat(WD[new Date(top.d + "T00:00:00Z").getUTCDay()], " (").concat(fmtDur(mx), ")");
  }
  function statsText(st, goalMin) {
    var L = ["📊 إحصائيات النهاردة"];
    if (goalMin > 0) {
      var pct = Math.min(100, Math.round(st.today / goalMin * 100));
      var filled = Math.round(pct / 10);
      L.push("🎯 عملت ".concat(fmtDur(st.today), " من ").concat(fmtDur(goalMin), " (").concat(pct, "%)"), "".concat("🟩".repeat(filled)).concat("⬜".repeat(10 - filled)));
      if (st.today < goalMin) {
        var rem = goalMin - st.today;
        L.push("⏳ فاضل: ".concat(fmtDur(rem), " (≈ ").concat(Math.max(1, Math.ceil(rem / 25)), " جلسة × 25 د)"));
      }
      L.push(goalHeadline(st, goalMin));
    } else L.push("⏱ ذاكرت: ".concat(fmtDur(st.today)));
    var garden = "🌳".repeat(Math.min(st.trees, 12)) + "🥀".repeat(Math.min(st.dead, 6)); // غابة النهاردة
    L.push((garden ? garden + "  " : "🌳 ") + "".concat(st.trees, " شجرة") + (st.dead ? " · 🥀 ".concat(st.dead, " ماتت") : ""));
    if (st.dead) L.push("🥀 «شجرة ماتت.. ازرع غيرها وكمّل!»");
    var _iterator2 = _createForOfIteratorHelper(st.tags),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var _step2$value = _slicedToArray(_step2.value, 2),
          n = _step2$value[0],
          m = _step2$value[1];
        L.push("• ".concat(n, ": ").concat(fmtDur(m)));
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    L.push("🗓 آخر 7 أيام: ".concat(fmtDur(st.week)));
    var wl = weekLine(st);
    if (wl) L.push(wl);
    if (st.streak) L.push("🔥 ".concat(st.streak, " يوم ورا بعض"));
    return L.join("\n");
  }
  function statsShort(st, goalMin) {
    if (!(goalMin > 0)) return "ذاكرت النهاردة ".concat(fmtDur(st.today));
    var pct = Math.min(100, Math.round(st.today / goalMin * 100));
    return "ذاكرت ".concat(fmtDur(st.today), " من ").concat(fmtDur(goalMin), " (").concat(pct, "%)") + (st.today >= goalMin ? " ✅" : " · فاضل ".concat(fmtDur(goalMin - st.today)));
  }
  var app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  var auth = getAuth(app);
  function getDb() {
    try {
      return initializeFirestore(app, {
        experimentalAutoDetectLongPolling: true
      });
    } catch (e) {
      return getFirestore(app);
    }
  }
  var currentUser = null;
  var messaging = null;
  var messagingSupported = false;
  function notifyUser(message) {
    if (typeof window.toast === "function") window.toast(message);else console.info("[Notifications]", message);
  }

  /* ---------------- الإشعار العائم الصغير (داخل الصفحة): درجات ظهور + أنيميشن ---------------- */
  var FLOAT_LS = "ghabaty-float";
  var OPACITIES = [100, 85, 65, 45, 25];
  var readFloat = function readFloat() {
    try {
      var o = JSON.parse(localStorage.getItem(FLOAT_LS)) || {};
      return {
        op: OPACITIES.includes(+o.op) ? +o.op : 85,
        anim: o.anim !== false
      };
    } catch (e) {
      return {
        op: 85,
        anim: true
      };
    }
  };
  var writeFloat = function writeFloat(o) {
    try {
      localStorage.setItem(FLOAT_LS, JSON.stringify(o));
    } catch (e) {}
  };
  var floatEl = null;
  function showFloat(title, body) {
    var _readFloat = readFloat(),
      op = _readFloat.op,
      animOn = _readFloat.anim;
    var anim = animOn && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    var level = op / 100,
      W = "78vw",
      CLOSED = "translateX(" + W + ")";
    if (floatEl) {
      floatEl.remove();
      floatEl = null;
    }
    // مثبّت على حافة الشاشة اليمين تحت الهيدر (مش فوق العملات والسحابة): مخفي ولا بيبان غير لسانه 🌳
    var el = document.createElement("div");
    el.dir = "ltr";
    el.setAttribute("role", "status");
    el.style.cssText = "position:fixed;z-index:100000;right:0;top:120px;display:flex;align-items:flex-start;font:inherit;" + "opacity:" + level + ";transform:" + CLOSED + ";transition:" + (anim ? "transform .38s cubic-bezier(.2,.9,.3,1.1),opacity .25s" : "none");
    var tab = document.createElement("button");
    tab.type = "button";
    tab.textContent = "🌳";
    tab.setAttribute("aria-label", "إشعار غابتي");
    tab.style.cssText = "flex:none;width:34px;height:46px;margin-top:6px;padding:0;border:1px solid #3d7a56;border-right:0;border-radius:14px 0 0 14px;" + "background:#143d2c;color:#fff;font-size:20px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)";
    var card = document.createElement("div");
    card.dir = "rtl";
    card.style.cssText = "position:relative;width:" + W + ";box-sizing:border-box;padding:12px 14px 14px;border-radius:16px 0 0 16px;background:#143d2c;color:#fff;" + "border:1px solid #3d7a56;border-right:0;box-shadow:0 8px 28px rgba(0,0,0,.35);overflow:hidden;cursor:pointer";
    var row = document.createElement("div");
    row.style.cssText = "display:flex;;align-items:flex-start";
    var ico = document.createElement("div");
    ico.textContent = "🌳";
    ico.style.cssText = "font-size:26px;line-height:1;flex:none";
    var txt = document.createElement("div");
    txt.style.cssText = "flex:1;min-width:0;line-height:1.6;white-space:pre-line;word-break:break-word";
    var h = document.createElement("div");
    h.style.fontWeight = "700";
    h.textContent = title;
    var b = document.createElement("div");
    b.style.cssText = "font-size:14px;opacity:.92";
    b.textContent = body;
    txt.append(h, b);
    var x = document.createElement("button");
    x.type = "button";
    x.textContent = "✕";
    x.setAttribute("aria-label", "إغلاق");
    x.style.cssText = "flex:none;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;opacity:.7;padding:0 2px";
    row.append(ico, txt, x);
    var bar = document.createElement("div");
    bar.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:3px;background:#9be07a;transform-origin:right center";
    card.append(row, bar);
    el.append(tab, card);
    document.body.appendChild(el);
    floatEl = el;
    var LIFE = 7000,
      IDLE = 25000;
    var barAnim = null,
      timer = 0,
      idle = 0,
      open = false;
    var dismiss = function dismiss() {
      clearTimeout(timer);
      clearTimeout(idle);
      if (floatEl === el) floatEl = null;
      el.style.opacity = "0";
      setTimeout(function () {
        return el.remove();
      }, anim ? 260 : 0);
    };
    // يفتح الكارت لمدة قصيرة وبعدين يرجع يستخبى جنب الشاشة (اللسان يفضل شوية لو حبيت ترجعله)
    var _setOpen = function setOpen(v) {
      open = v;
      clearTimeout(timer);
      clearTimeout(idle);
      el.style.transform = v ? "none" : CLOSED;
      if (v) {
        if (barAnim) barAnim.cancel();
        if (anim) {
          barAnim = bar.animate([{
            transform: "scaleX(1)"
          }, {
            transform: "scaleX(0)"
          }], {
            duration: LIFE,
            easing: "linear",
            fill: "forwards"
          });
          barAnim.onfinish = function () {
            return _setOpen(false);
          };
        } else {
          bar.style.display = "none";
          timer = setTimeout(function () {
            return _setOpen(false);
          }, LIFE);
        }
      } else idle = setTimeout(dismiss, IDLE);
    };
    el.getBoundingClientRect(); // يثبّت الوضع المخفي قبل ما ينزلق
    _setOpen(true);
    if (anim) ico.animate([{
      transform: "rotate(-18deg) scale(.6)"
    }, {
      transform: "rotate(10deg) scale(1.15)"
    }, {
      transform: "none"
    }], {
      duration: 650,
      delay: 250,
      easing: "ease-out",
      fill: "backwards"
    });
    // الماوس فوق الإشعار: يبقى واضح 100% والعدّاد يقف
    el.addEventListener("pointerenter", function () {
      el.style.opacity = "1";
      if (open) {
        barAnim && barAnim.pause();
        clearTimeout(timer);
      }
    });
    el.addEventListener("pointerleave", function () {
      el.style.opacity = String(level);
      if (open) {
        if (barAnim) barAnim.play();else timer = setTimeout(function () {
          return _setOpen(false);
        }, 3000);
      }
    });
    tab.addEventListener("click", function () {
      return _setOpen(!open);
    });
    card.addEventListener("click", function () {
      return _setOpen(false);
    });
    x.addEventListener("click", function (e) {
      e.stopPropagation();
      dismiss();
    });
  }

  /* ---------------- إشعارات المتصفح المحلية ---------------- */
  // لو الموقع مفتوح قدامك: بنعرض الإشعار العائم. لو مخفي: إشعار النظام. opts.force = الاتنين (للتجربة).
  function showLocal(_x2, _x3) {
    return _showLocal.apply(this, arguments);
  }
  function _showLocal() {
    _showLocal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(title, body) {
      var opts,
        granted,
        _navigator$serviceWor,
        reg,
        _args2 = arguments,
        _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            opts = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : {};
            granted = "Notification" in window && Notification.permission === "granted";
            if (!document.hidden) showFloat(title, body);
            if (granted) {
              _context2.n = 1;
              break;
            }
            if (document.hidden) notifyUser(title + ": " + body);
            return _context2.a(2);
          case 1:
            if (!(!document.hidden && !opts.force)) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2);
          case 2:
            _context2.p = 2;
            _context2.n = 3;
            return (_navigator$serviceWor = navigator.serviceWorker) === null || _navigator$serviceWor === void 0 ? void 0 : _navigator$serviceWor.getRegistration();
          case 3:
            reg = _context2.v;
            if (!reg) {
              _context2.n = 5;
              break;
            }
            _context2.n = 4;
            return reg.showNotification(title, {
              body: body,
              icon: "./icon-192.png",
              badge: "./icon-192.png",
              lang: "ar",
              dir: "rtl",
              tag: "ghabaty-local",
              renotify: true,
              vibrate: [120, 60, 120],
              data: {
                url: "./"
              }
            });
          case 4:
            return _context2.a(2);
          case 5:
            _context2.n = 7;
            break;
          case 6:
            _context2.p = 6;
            _t2 = _context2.v;
          case 7:
            try {
              new Notification(title, {
                body: body,
                lang: "ar",
                dir: "rtl"
              });
            } catch (e) {
              if (document.hidden) notifyUser(title + ": " + body);
            }
          case 8:
            return _context2.a(2);
        }
      }, _callee2, null, [[2, 6]]);
    }));
    return _showLocal.apply(this, arguments);
  } // أندرويد لا يدعم new Notification؛ نستبدل دالة التطبيق بنسخة تعمل عبر الـ Service Worker.
  if (typeof window.notify === "function") {
    window.notify = function (title, body) {
      if ("Notification" in window && Notification.permission === "granted") showLocal(title, body);
      if (document.hidden) document.title = "🕌 " + title;
    };
  }

  /* ---------------- الإعدادات المحلية ---------------- */
  var toLatinDigits = function toLatinDigits(s) {
    return String(s || "").replace(/[٠-٩]/g, function (d) {
      return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
    });
  };
  function readLocalCfg() {
    try {
      return JSON.parse(localStorage.getItem(LS_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function writeLocalCfg(cfg) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(cfg));
    } catch (e) {}
  }
  var settingsRef = function settingsRef() {
    return doc(getDb(), "users", currentUser.uid, "settings", "reminders");
  };
  function localBody(cfg) {
    var extra = "";
    try {
      if (cfg.stats !== false && typeof S !== "undefined" && S && Array.isArray(S.sessions)) extra = "\n" + statsShort(statsFrom(S.sessions, cfg.tz, S.tags), Math.min(960, Math.max(0, +cfg.goalMin || 0)));
    } catch (e) {/* بدون إحصائيات */}
    return pickMessage(cfg) + extra;
  }

  // منبّه محلي: يشتغل والموقع مفتوح. بيتوقف لو Push مفعّل عشان ميتكررش الإشعار.
  setInterval(function () {
    var cfg = readLocalCfg();
    if (!cfg.uid || cfg.enabled === false || cfg.pushOn || !("Notification" in window) || Notification.permission !== "granted") return;
    var times = todayTimes(cfg, cfg.uid);
    if (!times.length) return;
    var n = nowIn(cfg.tz);
    var hhmm = fmtMin(n.minutes);
    var key = n.date + "_" + hhmm;
    if (times.includes(hhmm) && cfg.lastLocal !== key) {
      writeLocalCfg(_objectSpread(_objectSpread({}, cfg), {}, {
        lastLocal: key
      }));
      showLocal("غابتي 🌳", localBody(cfg));
    }
  }, 20000);

  /* ---------------- Firebase Messaging (Push والموقع مقفول) ---------------- */
  function prepareMessaging() {
    return _prepareMessaging.apply(this, arguments);
  }
  function _prepareMessaging() {
    _prepareMessaging = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            _context3.p = 0;
            _context3.n = 1;
            return isSupported();
          case 1:
            messagingSupported = _context3.v;
            if (messagingSupported) {
              messaging = getMessaging(app);
              onMessage(messaging, function (payload) {
                var _payload$notification, _payload$data, _payload$notification2, _payload$data2;
                var title = (payload === null || payload === void 0 || (_payload$notification = payload.notification) === null || _payload$notification === void 0 ? void 0 : _payload$notification.title) || (payload === null || payload === void 0 || (_payload$data = payload.data) === null || _payload$data === void 0 ? void 0 : _payload$data.title) || "غابتي 🌳";
                var body = (payload === null || payload === void 0 || (_payload$notification2 = payload.notification) === null || _payload$notification2 === void 0 ? void 0 : _payload$notification2.body) || (payload === null || payload === void 0 || (_payload$data2 = payload.data) === null || _payload$data2 === void 0 ? void 0 : _payload$data2.body) || MOTIV[0];
                showLocal(title, body);
              });
            }
            _context3.n = 3;
            break;
          case 2:
            _context3.p = 2;
            _t3 = _context3.v;
            console.warn("[Notifications] FCM is unavailable in this browser.", _t3);
            messagingSupported = false;
          case 3:
            return _context3.a(2);
        }
      }, _callee3, null, [[0, 2]]);
    }));
    return _prepareMessaging.apply(this, arguments);
  }
  var messagingReady = prepareMessaging();
  function explainError(error) {
    var code = String((error === null || error === void 0 ? void 0 : error.code) || "");
    var raw = String((error === null || error === void 0 ? void 0 : error.message) || "");
    if (code.includes("permission-blocked")) return "إذن الإشعارات متبلوك. فعّله من إعدادات الموقع ثم حدّث الصفحة.";
    if (code.includes("token-subscribe-failed") || /401|403|API key|registration/i.test(raw)) return "فشل اشتراك Push [" + (code || "subscribe") + "]. لو بتستخدم Brave فعّل «Use Google services for push messaging» من brave://settings/privacy.";
    if (code.includes("failed-service-worker-registration") || code.includes("sw-registration")) return "فشل تسجيل sw.js. اتأكد إن الملف جنب index.html والموقع على https.";
    if (code.includes("unsupported-browser")) return "المتصفح ده مش بيدعم Push.";
    if (code.includes("permission-denied") || /Missing or insufficient permissions/i.test(raw)) return "قواعد Firestore رفضت الحفظ. انشر القواعد الجديدة من firestore-rules.txt.";
    return (code ? "[" + code + "] " : "") + (raw || "حصلت مشكلة.");
  }
  function obtainToken(_x4) {
    return _obtainToken.apply(this, arguments);
  }
  function _obtainToken() {
    _obtainToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(registration) {
      var opts, sub, _t4;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            opts = {
              vapidKey: VAPID_KEY,
              serviceWorkerRegistration: registration
            };
            _context4.p = 1;
            _context4.n = 2;
            return getToken(messaging, opts);
          case 2:
            return _context4.a(2, _context4.v);
          case 3:
            _context4.p = 3;
            _t4 = _context4.v;
            _context4.n = 4;
            return registration.pushManager.getSubscription();
          case 4:
            sub = _context4.v;
            if (!sub) {
              _context4.n = 7;
              break;
            }
            _context4.n = 5;
            return sub.unsubscribe();
          case 5:
            _context4.n = 6;
            return getToken(messaging, opts);
          case 6:
            return _context4.a(2, _context4.v);
          case 7:
            throw _t4;
          case 8:
            return _context4.a(2);
        }
      }, _callee4, null, [[1, 3]]);
    }));
    return _obtainToken.apply(this, arguments);
  }
  function enablePush() {
    return _enablePush.apply(this, arguments);
  }
  function _enablePush() {
    _enablePush = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var registration, token;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _context5.n = 1;
            return messagingReady;
          case 1:
            if (currentUser) {
              _context5.n = 2;
              break;
            }
            throw new Error("سجّل الدخول بحساب جوجل أولًا.");
          case 2:
            if (!(!messagingSupported || !messaging)) {
              _context5.n = 3;
              break;
            }
            throw new Error("Push غير مدعوم في هذا المتصفح.");
          case 3:
            if ("serviceWorker" in navigator) {
              _context5.n = 4;
              break;
            }
            throw new Error("المتصفح لا يدعم Service Worker.");
          case 4:
            _context5.n = 5;
            return navigator.serviceWorker.register("./sw.js");
          case 5:
            registration = _context5.v;
            _context5.n = 6;
            return navigator.serviceWorker.ready;
          case 6:
            _context5.n = 7;
            return obtainToken(registration);
          case 7:
            token = _context5.v;
            if (token) {
              _context5.n = 8;
              break;
            }
            throw new Error("لم يتم إنشاء رمز الإشعارات.");
          case 8:
            _context5.n = 9;
            return setDoc(doc(getDb(), "users", currentUser.uid, "fcmTokens", token), {
              token: token,
              platform: "web",
              updatedAt: serverTimestamp()
            }, {
              merge: true
            });
          case 9:
            writeLocalCfg(_objectSpread(_objectSpread({}, readLocalCfg()), {}, {
              pushOn: true
            }));
          case 10:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return _enablePush.apply(this, arguments);
  }
  /* ---------------- نافذة الإعدادات ---------------- */
  function closeModal() {
    var _document$getElementB;
    (_document$getElementB = document.getElementById("ntfModal")) === null || _document$getElementB === void 0 || _document$getElementB.remove();
  }
  var to24 = function to24(h, p, isEnd) {
    var base = h % 12 + (p === "pm" ? 12 : 0);
    return isEnd && base === 0 ? "24:00" : String(base).padStart(2, "0") + ":00";
  };
  var from24 = function from24(t) {
    var h = Math.floor(toMin(t) / 60) % 24;
    return {
      h: h % 12 || 12,
      p: h >= 12 ? "pm" : "am"
    };
  };
  var fmt12 = function fmt12(t) {
    var m = toMin(t),
      h = Math.floor(m / 60) % 24;
    return (h % 12 || 12) + ":" + String(m % 60).padStart(2, "0") + " " + (h >= 12 ? "م" : "ص");
  };
  function openModal() {
    return _openModal.apply(this, arguments);
  }
  function _openModal() {
    _openModal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
      var cfg, snap, st, initialChat, fl, linkCode, fresh, botHref, wrap, box, field, btn, h12, picker, $, chip, render, s0, e0, syncWindow, TOK_RE, tgMsg, tgApi, needTok, needChat, sendTg, pollT, polls, busy, workerCheck, onLinked, tryLink, stopPoll, startPoll, botLink, chk, _t11;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.p = _context16.n) {
          case 0:
            render = function _render() {
              $("#mRandom").textContent = "🎲 عشوائي تلقائي";
              $("#mFixed").textContent = "⏰ مواعيد محددة";
              $("#mRandom").style.background = st.mode === "random" ? "#9be07a" : "#2f6b4a";
              $("#mRandom").style.color = st.mode === "random" ? "#0e2a1e" : "#fff";
              $("#mFixed").style.background = st.mode === "fixed" ? "#9be07a" : "#2f6b4a";
              $("#mFixed").style.color = st.mode === "fixed" ? "#0e2a1e" : "#fff";
              $("#secRandom").style.display = st.mode === "random" ? "flex" : "none";
              $("#secFixed").style.display = st.mode === "fixed" ? "flex" : "none";
              $("#countChips").innerHTML = [1, 2, 3, 4, 5].map(function (n) {
                return chip(n, st.count === n, "data-n=\"".concat(n, "\""));
              }).join("");
              var all = _toConsumableArray(new Set([].concat(_toConsumableArray(PRESETS), _toConsumableArray(st.times)))).sort();
              $("#timeChips").innerHTML = all.map(function (t) {
                return chip(fmt12(t), st.times.has(t), "data-t=\"".concat(t, "\""));
              }).join("");
              var preview = todayTimes({
                mode: "random",
                count: st.count,
                winStart: st.winStart,
                winEnd: st.winEnd,
                tz: cfg.tz || Intl.DateTimeFormat().resolvedOptions().timeZone
              }, currentUser.uid);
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
              $("#opChips").innerHTML = OPACITIES.map(function (n) {
                return chip(n + "%", fl.op === n, "data-op=\"".concat(n, "\""));
              }).join("");
              $("#floatAnim").checked = fl.anim;
            };
            closeModal();
            if (currentUser) {
              _context16.n = 1;
              break;
            }
            notifyUser("سجّل الدخول بحساب جوجل أولًا.");
            return _context16.a(2);
          case 1:
            cfg = readLocalCfg();
            _context16.p = 2;
            _context16.n = 3;
            return getDoc(settingsRef());
          case 3:
            snap = _context16.v;
            if (snap.exists()) cfg = _objectSpread(_objectSpread({}, cfg), snap.data());
            _context16.n = 5;
            break;
          case 4:
            _context16.p = 4;
            _t11 = _context16.v;
            console.warn("[Notifications] settings read failed", _t11);
          case 5:
            st = {
              mode: cfg.mode === "fixed" ? "fixed" : "random",
              count: Math.min(Math.max(+cfg.count || 3, 1), 5),
              winStart: cfg.winStart || "09:00",
              winEnd: cfg.winEnd || "22:00",
              times: new Set(Array.isArray(cfg.times) ? cfg.times : ["08:00", "20:00"]),
              randomMsg: cfg.randomMsg !== false,
              goalMin: cfg.goalMin === undefined ? 120 : Math.min(960, Math.max(0, +cfg.goalMin || 0)),
              enabled: cfg.enabled !== false,
              msgKind: ["mix", "hadith", "motivation"].includes(cfg.msgKind) ? cfg.msgKind : "mix",
              stats: cfg.stats !== false,
              hadithEvery: cfg.hadithEvery === undefined ? 3 : Math.max(0, +cfg.hadithEvery || 0),
              botToken: cfg.botToken ? String(cfg.botToken) : "",
              friday: cfg.friday !== false,
              video: cfg.video !== false,
              videoLinks: cleanLinks(cfg.videoLinks).join("\n"),
              chatId: cfg.chatId ? String(cfg.chatId) : ""
            };
            initialChat = st.chatId;
            fl = readFloat(); // كود ربط سري: البوت بيستخدمه لما المستخدم يدوس Start عشان يربط الحساب تلقائي
            linkCode = WORKER_URL ? newLinkCode() : cfg.linkCode || "";
            fresh = !WORKER_URL && BOT_USERNAME && !linkCode;
            if (fresh) linkCode = newLinkCode();
            botHref = function botHref() {
              return "https://t.me/" + BOT_USERNAME + (linkCode ? "?start=" + linkCode : "");
            };
            if (fresh) {
              setDoc(settingsRef(), {
                linkCode: linkCode
              }, {
                merge: true
              }).catch(function (e) {
                console.warn("[Notifications] link code save failed", e);
                linkCode = "";
                var a = document.getElementById("ntfBot");
                if (a) a.href = botHref();
              });
            }
            wrap = document.createElement("div");
            wrap.id = "ntfModal";
            wrap.dir = "rtl";
            wrap.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit";
            box = document.createElement("div");
            box.style.cssText = "background:#143d2c;color:#fff;border:1px solid #3d7a56;border-radius:18px;padding:18px;width:100%;max-width:420px;max-height:92vh;overflow:auto;display:flex;flex-direction:column;";
            field = "width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #3d7a56;background:#0e2a1e;color:#fff;font:inherit";
            btn = "padding:12px;border-radius:12px;border:0;font:inherit;font-weight:700;cursor:pointer";
            h12 = Array.from({
              length: 12
            }, function (_, i) {
              return "<option value=\"".concat(i + 1, "\">").concat(i + 1, "</option>");
            }).join("");
            picker = function picker(id) {
              return "<div style=\"display:flex;\">\n      <select id=\"".concat(id, "H\" style=\"").concat(field, ";flex:1\">").concat(h12, "</select>\n      <select id=\"").concat(id, "P\" style=\"").concat(field, ";flex:1\"><option value=\"am\">ص</option><option value=\"pm\">م</option></select></div>");
            };
            box.innerHTML = "\n    <h2 style=\"margin:0\">🔔 إعدادات الإشعارات</h2>\n    <label style=\"display:flex;;align-items:center;font-weight:700\">\n      <input id=\"enOn\" type=\"checkbox\"> تفعيل التذكيرات\n    </label>\n    <div style=\"display:flex;\">\n      <button id=\"mRandom\" style=\"".concat(btn, ";flex:1\"></button>\n      <button id=\"mFixed\" style=\"").concat(btn, ";flex:1\"></button>\n    </div>\n\n    <div id=\"secRandom\" style=\"display:flex;flex-direction:column;\">\n      <div>عدد التذكيرات في اليوم</div>\n      <div id=\"countChips\" style=\"display:flex;;flex-wrap:wrap\"></div>\n      <div style=\"display:flex;\">\n        <label style=\"flex:1\">من").concat(picker("s"), "</label>\n        <label style=\"flex:1\">إلى").concat(picker("e"), "</label>\n      </div>\n      <small id=\"todayList\" style=\"opacity:.85\"></small>\n    </div>\n\n    <div id=\"secFixed\" style=\"display:flex;flex-direction:column;\">\n      <div>اختار المواعيد (اضغط للتفعيل)</div>\n      <div id=\"timeChips\" style=\"display:flex;;flex-wrap:wrap\"></div>\n      <div style=\"display:flex;\">\n        <input id=\"customTime\" type=\"time\" style=\"").concat(field, ";flex:1\">\n        <button id=\"addTime\" style=\"").concat(btn, ";background:#2f6b4a;color:#fff\">➕ إضافة</button>\n      </div>\n    </div>\n\n    <label style=\"display:flex;;align-items:center\">\n      <input id=\"randMsg\" type=\"checkbox\"> رسالة مختلفة كل مرة (عشوائي)\n    </label>\n    <input id=\"ntfMsg\" style=\"").concat(field, "\" placeholder=\"اكتب نص التذكير\">\n    <label>نوع الرسائل\n      <select id=\"kindSel\" style=\"").concat(field, "\">\n        <option value=\"mix\">🎲 مزيج: أحاديث وتحفيز</option>\n        <option value=\"hadith\">📖 أحاديث عن العلم والرزق الطيب</option>\n        <option value=\"motivation\">💪 تحفيز بس</option>\n      </select>\n    </label>\n    <label style=\"display:flex;;align-items:center\">\n      <input id=\"statsOn\" type=\"checkbox\"> ملخص مذاكرتي النهاردة مع كل تذكير\n    </label>\n    <label style=\"display:flex;;align-items:center\">\n      <input id=\"friOn\" type=\"checkbox\"> يوم الجمعة: ذاكر وصلّ على النبي ﷺ\n    </label>\n    <label style=\"display:flex;;align-items:center\">\n      <input id=\"vidOn\" type=\"checkbox\"> 🎬 فيديو تحفيزي قصير لمشايخ، بيجيلك عشوائي كل كام يوم\n    </label>\n    <label>روابط فيديوهات تحبها (اختياري، رابط في كل سطر، https بس)\n      <textarea id=\"vidLinks\" rows=\"3\" style=\"").concat(field, ";direction:ltr;resize:vertical\" placeholder=\"https://youtube.com/shorts/...\"></textarea>\n    </label>\n    <small style=\"opacity:.75;line-height:1.6\">لو سيبتها فاضية بيبعتلك روابط بحث يوتيوب لمقاطع قصيرة للشعراوي وعمر عبد الكافي ومحمد حسان وراتب النابلسي ونبيل العوضي.</small>\n    <div style=\"display:flex;;align-items:center\">\n      <span style=\"flex:1\">حديث عن العلم لما أفتح التطبيق كل</span>\n      <select id=\"hdSel\" style=\"").concat(field, ";width:auto\">\n        <option value=\"0\">مطفي</option><option value=\"1\">يوم</option><option value=\"2\">يومين</option>\n        <option value=\"3\">3 أيام</option><option value=\"7\">أسبوع</option>\n      </select>\n    </div>\n\n    <label>🎯 هدف المذاكرة اليومي (بيظهر في التذكير مع إحصائياتك)\n      <select id=\"goalSel\" style=\"").concat(field, "\">").concat(GOALS.map(function (_ref3) {
              var _ref4 = _slicedToArray(_ref3, 2),
                m = _ref4[0],
                l = _ref4[1];
              return "<option value=\"".concat(m, "\">").concat(l, "</option>");
            }).join(""), "</select>\n    </label>\n\n    <hr style=\"width:100%;border:0;border-top:1px solid #3d7a56\">\n    <div style=\"font-weight:700\">🪟 الإشعار العائم الصغير</div>\n    <div>درجة الظهور</div>\n    <div id=\"opChips\" style=\"display:flex;;flex-wrap:wrap\"></div>\n    <label style=\"display:flex;;align-items:center\">\n      <input id=\"floatAnim\" type=\"checkbox\"> أنيميشن الظهور والاختفاء\n    </label>\n    <button id=\"floatTry\" style=\"").concat(btn, ";background:transparent;color:#fff;border:1px solid #3d7a56\">👀 جرّب الإشعار العائم</button>\n\n    <hr style=\"width:100%;border:0;border-top:1px solid #3d7a56\">\n    <div style=\"font-weight:700\">✈️ تذكيرات تيليجرام</div>\n    ").concat(BOT_USERNAME ? "\n    <a id=\"ntfBot\" href=\"".concat(botHref(), "\" target=\"_blank\" rel=\"noopener\" style=\"").concat(btn, ";background:#2f6b4a;color:#fff;text-align:center;text-decoration:none;display:block\">🤖 افتح البوت واضغط Start</a>\n    <small style=\"opacity:.85\">دوس Start في البوت وارجع هنا، حسابك هيتربط لوحده. وتقدر كمان تنسخ الرقم من البوت وتلصقه تحت.</small>\n    <button id=\"ntfCheck\" style=\"").concat(btn, ";background:transparent;color:#fff;border:1px solid #3d7a56\">🔄 تحقق من الربط</button>") : "<small style=\"opacity:.85\">ابعت أي رسالة للبوت وهيرد عليك برقمك (Chat ID)، والصقه تحت.</small>", "\n    <label>رقم تيليجرام (Chat ID)\n      <input id=\"ntfChat\" inputmode=\"numeric\" style=\"").concat(field, "\" placeholder=\"مثال: 123456789\">\n    </label>\n    <label>توكن البوت (اختياري، لو فاضي بيستخدم بوت غابتي)\n      <input id=\"ntfTok\" type=\"password\" autocomplete=\"off\" spellcheck=\"false\" style=\"").concat(field, ";direction:ltr\" placeholder=\"123456789:AA...\">\n    </label>\n    <div style=\"display:flex;;flex-wrap:wrap\">\n      <button id=\"ntfGetId\" style=\"").concat(btn, ";flex:1;background:transparent;color:#fff;border:1px solid #3d7a56\">🔍 هات الـ Chat ID</button>\n      <button id=\"ntfTgTest\" style=\"").concat(btn, ";flex:1;background:#e8b84a;color:#2b2000\">📨 إرسال تجربة</button>\n      <button id=\"ntfHadithNow\" style=\"").concat(btn, ";flex:1;background:transparent;color:#fff;border:1px solid #3d7a56\">🌿 ابعت حديث دلوقتي</button>\n      <button id=\"ntfVideoNow\" style=\"").concat(btn, ";flex:1;background:transparent;color:#fff;border:1px solid #3d7a56\">🎬 ابعت فيديو دلوقتي</button>\n    </div>\n    <small id=\"ntfTgMsg\" style=\"min-height:18px;opacity:.9\"></small>\n    <small style=\"opacity:.75;line-height:1.6\">لو أكتر من حساب غابتي مربوطين بنفس الرقم، بيوصلك تذكير تيليجرام واحد بس (من الحساب اللي حفظت إعداداته آخر مرة). التوكن بيتحفظ في حسابك إنت بس، ماتبعتوش لحد.</small>\n\n    <button id=\"ntfSave\" style=\"").concat(btn, ";background:#9be07a;color:#0e2a1e\">💾 حفظ</button>\n    <button id=\"ntfBrowser\" style=\"").concat(btn, ";background:#2f6b4a;color:#fff\">🔔 تفعيل إشعارات المتصفح</button>\n    <button id=\"ntfTest\" style=\"").concat(btn, ";background:#2f6b4a;color:#fff\">🧪 جرّب إشعار دلوقتي</button>\n    <button id=\"ntfClose\" style=\"").concat(btn, ";background:transparent;color:#fff;border:1px solid #3d7a56\">إغلاق</button>");
            wrap.appendChild(box);
            wrap.addEventListener("click", function (e) {
              if (e.target === wrap) closeModal();
            });
            document.body.appendChild(wrap);
            if (fl.anim && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
              wrap.animate([{
                opacity: 0
              }, {
                opacity: 1
              }], {
                duration: 200,
                fill: "backwards"
              });
              box.animate([{
                opacity: 0,
                transform: "translateY(18px) scale(.97)"
              }, {
                opacity: 1,
                transform: "none"
              }], {
                duration: 300,
                easing: "cubic-bezier(.2,.9,.3,1.1)",
                fill: "backwards"
              });
            }
            $ = function $(id) {
              return box.querySelector(id);
            };
            chip = function chip(label, on, attrs) {
              return "<button ".concat(attrs, " style=\"padding:8px 12px;border-radius:999px;font:inherit;cursor:pointer;border:1px solid #3d7a56;").concat(on ? "background:#9be07a;color:#0e2a1e" : "background:transparent;color:#fff", "\">").concat(label, "</button>");
            };
            $("#ntfMsg").value = cfg.message || "";
            render();
            $("#mRandom").onclick = function () {
              st.mode = "random";
              render();
            };
            $("#mFixed").onclick = function () {
              st.mode = "fixed";
              render();
            };
            s0 = from24(st.winStart), e0 = from24(st.winEnd);
            $("#sH").value = s0.h;
            $("#sP").value = s0.p;
            $("#eH").value = e0.h;
            $("#eP").value = e0.p;
            syncWindow = function syncWindow() {
              st.winStart = to24(+$("#sH").value, $("#sP").value, false);
              st.winEnd = to24(+$("#eH").value, $("#eP").value, true);
              render();
            };
            ["#sH", "#sP", "#eH", "#eP"].forEach(function (id) {
              $(id).onchange = syncWindow;
            });
            $("#goalSel").value = String(st.goalMin);
            if ($("#goalSel").value !== String(st.goalMin)) {
              $("#goalSel").insertAdjacentHTML("beforeend", "<option value=\"".concat(st.goalMin, "\">").concat(fmtDur(st.goalMin), "</option>"));
              $("#goalSel").value = String(st.goalMin);
            }
            $("#goalSel").onchange = function (e) {
              st.goalMin = +e.target.value;
            };
            $("#randMsg").onchange = function (e) {
              st.randomMsg = e.target.checked;
              render();
            };
            $("#enOn").onchange = function (e) {
              st.enabled = e.target.checked;
            };
            $("#kindSel").onchange = function (e) {
              st.msgKind = e.target.value;
            };
            $("#friOn").onchange = function (e) {
              st.friday = e.target.checked;
            };
            $("#vidOn").onchange = function (e) {
              st.video = e.target.checked;
            };
            $("#vidLinks").oninput = function (e) {
              st.videoLinks = e.target.value;
            };
            $("#statsOn").onchange = function (e) {
              st.stats = e.target.checked;
            };
            $("#hdSel").onchange = function (e) {
              st.hadithEvery = +e.target.value;
            };
            $("#ntfTok").oninput = function (e) {
              st.botToken = e.target.value.trim();
            };

            /* ---- تيليجرام مباشرة من المتصفح بتوكن البوت (زي شاشة SOLyFit) ---- */
            TOK_RE = /^\d{6,12}:[A-Za-z0-9_-]{30,60}$/;
            tgMsg = function tgMsg(m) {
              $("#ntfTgMsg").textContent = m;
            };
            tgApi = /*#__PURE__*/function () {
              var _tgApi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(method, body) {
                var r;
                return _regenerator().w(function (_context6) {
                  while (1) switch (_context6.n) {
                    case 0:
                      _context6.n = 1;
                      return fetch("https://api.telegram.org/bot".concat(st.botToken, "/").concat(method), {
                        method: "POST",
                        headers: {
                          "content-type": "application/json"
                        },
                        body: JSON.stringify(body || {})
                      });
                    case 1:
                      r = _context6.v;
                      return _context6.a(2, r.json());
                  }
                }, _callee6);
              }));
              function tgApi(_x5, _x6) {
                return _tgApi.apply(this, arguments);
              }
              return tgApi;
            }();
            needTok = function needTok() {
              if (!TOK_RE.test(st.botToken)) {
                tgMsg("اكتب توكن البوت الأول (من @BotFather).");
                return true;
              }
              return false;
            };
            needChat = function needChat() {
              if (!/^-?\d{5,20}$/.test(st.chatId)) {
                tgMsg("اكتب الـ Chat ID أو دوس «هات الـ Chat ID» بعد ما تكلّم البوت.");
                return true;
              }
              return false;
            };
            $("#ntfGetId").onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
              var r, m, _t5;
              return _regenerator().w(function (_context7) {
                while (1) switch (_context7.p = _context7.n) {
                  case 0:
                    if (!needTok()) {
                      _context7.n = 1;
                      break;
                    }
                    return _context7.a(2);
                  case 1:
                    tgMsg("⏳ بدوّر على رسالتك للبوت...");
                    _context7.p = 2;
                    _context7.n = 3;
                    return tgApi("getUpdates", {
                      limit: 100,
                      timeout: 0,
                      allowed_updates: ["message"]
                    });
                  case 3:
                    r = _context7.v;
                    if (r.ok) {
                      _context7.n = 4;
                      break;
                    }
                    tgMsg(r.error_code === 409 ? "البوت ده عليه webhook شغال، فمينفعش أقرأ منه. استخدم زرار «افتح البوت واضغط Start» وهيتربط لوحده." : "تيليجرام رفض: " + (r.description || "توكن غلط؟"));
                    return _context7.a(2);
                  case 4:
                    m = _toConsumableArray(r.result || []).reverse().map(function (u) {
                      return u.message;
                    }).find(function (x) {
                      return x && x.chat && x.chat.type === "private";
                    });
                    if (m) {
                      _context7.n = 5;
                      break;
                    }
                    tgMsg("مفيش رسائل. ابعت /start للبوت من تيليجرام وجرّب تاني.");
                    return _context7.a(2);
                  case 5:
                    st.chatId = String(m.chat.id);
                    $("#ntfChat").value = st.chatId;
                    tgMsg("✅ لقيت الـ Chat ID: " + st.chatId + " (دوس حفظ)");
                    _context7.n = 7;
                    break;
                  case 6:
                    _context7.p = 6;
                    _t5 = _context7.v;
                    tgMsg("مشكلة في الشبكة. جرّب تاني.");
                  case 7:
                    return _context7.a(2);
                }
              }, _callee7, null, [[2, 6]]);
            }));
            sendTg = /*#__PURE__*/function () {
              var _sendTg = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(text, okMsg) {
                var r, _t6;
                return _regenerator().w(function (_context8) {
                  while (1) switch (_context8.p = _context8.n) {
                    case 0:
                      if (!(needTok() || needChat())) {
                        _context8.n = 1;
                        break;
                      }
                      return _context8.a(2);
                    case 1:
                      tgMsg("⏳ جاري الإرسال...");
                      _context8.p = 2;
                      _context8.n = 3;
                      return tgApi("sendMessage", {
                        chat_id: st.chatId,
                        text: text
                      });
                    case 3:
                      r = _context8.v;
                      tgMsg(r.ok ? okMsg : "تيليجرام رفض: " + (r.description || "تأكد من التوكن والـ Chat ID، وإنك دوست Start في البوت."));
                      _context8.n = 5;
                      break;
                    case 4:
                      _context8.p = 4;
                      _t6 = _context8.v;
                      tgMsg("مشكلة في الشبكة. جرّب تاني.");
                    case 5:
                      return _context8.a(2);
                  }
                }, _callee8, null, [[2, 4]]);
              }));
              function sendTg(_x7, _x8) {
                return _sendTg.apply(this, arguments);
              }
              return sendTg;
            }();
            $("#ntfTgTest").onclick = function () {
              var extra = "";
              try {
                if (st.stats && typeof S !== "undefined" && S && Array.isArray(S.sessions)) extra = "\n\n" + statsText(statsFrom(S.sessions, readLocalCfg().tz, S.tags), Math.min(960, Math.max(0, +st.goalMin || 0)));
              } catch (e) {/* بدون إحصائيات */}
              sendTg("غابتي 🌳\nتجربة ✅ التذكيرات هتوصلك هنا بإذن الله." + extra, "✅ اتبعتت");
            };
            $("#ntfVideoNow").onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
              var v;
              return _regenerator().w(function (_context9) {
                while (1) switch (_context9.n) {
                  case 0:
                    _context9.n = 1;
                    return pickVideo({
                      videoLinks: cleanLinks(st.videoLinks)
                    });
                  case 1:
                    v = _context9.v;
                    if (v) {
                      _context9.n = 2;
                      break;
                    }
                    tgMsg("مفيش فيديو متاح دلوقتي. اتأكد إن videos.json مرفوع جنب index.html وجرّب تاني.");
                    return _context9.a(2);
                  case 2:
                    sendTg("🌿 " + videoText(v), "✅ اتبعت الفيديو");
                  case 3:
                    return _context9.a(2);
                }
              }, _callee9);
            }));
            $("#ntfHadithNow").onclick = function () {
              return sendTg("🌿 " + hadithOnly(), "✅ اتبعت الحديث");
            };
            $("#opChips").onclick = function (e) {
              var n = e.target.closest("[data-op]");
              if (!n) return;
              fl.op = +n.dataset.op;
              writeFloat(fl);
              render();
              showFloat("غابتي 🌳", "درجة الظهور " + fl.op + "%");
            };
            $("#floatAnim").onchange = function (e) {
              fl.anim = e.target.checked;
              writeFloat(fl);
            };
            $("#floatTry").onclick = function () {
              return showFloat("غابتي 🌳", "ده شكل الإشعار العائم بالإعدادات اللي اخترتها ✨");
            };
            $("#countChips").onclick = function (e) {
              var n = e.target.closest("[data-n]");
              if (n) {
                st.count = +n.dataset.n;
                render();
              }
            };
            $("#timeChips").onclick = function (e) {
              var _e$target$closest;
              var t = (_e$target$closest = e.target.closest("[data-t]")) === null || _e$target$closest === void 0 ? void 0 : _e$target$closest.dataset.t;
              if (!t) return;
              st.times.has(t) ? st.times.delete(t) : st.times.add(t);
              render();
            };
            $("#addTime").onclick = function () {
              var v = $("#customTime").value;
              if (v) {
                st.times.add(v);
                $("#customTime").value = "";
                render();
              }
            };
            $("#ntfChat").oninput = function (e) {
              st.chatId = toLatinDigits(e.target.value).trim();
            };
            $("#ntfClose").onclick = closeModal;
            $("#ntfTest").onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.n) {
                  case 0:
                    if ("Notification" in window) {
                      _context0.n = 1;
                      break;
                    }
                    notifyUser("المتصفح لا يدعم إشعارات الويب.");
                    return _context0.a(2);
                  case 1:
                    if (!(Notification.permission !== "granted")) {
                      _context0.n = 2;
                      break;
                    }
                    _context0.n = 2;
                    return Notification.requestPermission();
                  case 2:
                    if (!(Notification.permission !== "granted")) {
                      _context0.n = 3;
                      break;
                    }
                    notifyUser("إذن الإشعارات مرفوض. فعّله من إعدادات الموقع.");
                    return _context0.a(2);
                  case 3:
                    _context0.n = 4;
                    return showLocal("غابتي 🌳", localBody(_objectSpread(_objectSpread({}, readLocalCfg()), {}, {
                      randomMsg: true
                    })), {
                      force: true
                    });
                  case 4:
                    return _context0.a(2);
                }
              }, _callee0);
            }));
            /* ربط فوري عن طريق الـ Worker: بنسأله كل 3 ثواني (لحد 3 دقايق) هل الكود اتربط */
            pollT = null, polls = 0, busy = false;
            workerCheck = /*#__PURE__*/function () {
              var _workerCheck = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
                var r, j;
                return _regenerator().w(function (_context1) {
                  while (1) switch (_context1.n) {
                    case 0:
                      _context1.n = 1;
                      return fetch(WORKER_URL + "/check?token=" + encodeURIComponent(linkCode), {
                        cache: "no-store",
                        signal: AbortSignal.timeout(6000)
                      });
                    case 1:
                      r = _context1.v;
                      _context1.n = 2;
                      return r.json();
                    case 2:
                      j = _context1.v;
                      return _context1.a(2, j && j.chat_id ? String(j.chat_id) : "");
                  }
                }, _callee1);
              }));
              function workerCheck() {
                return _workerCheck.apply(this, arguments);
              }
              return workerCheck;
            }();
            onLinked = /*#__PURE__*/function () {
              var _onLinked = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(id) {
                return _regenerator().w(function (_context10) {
                  while (1) switch (_context10.n) {
                    case 0:
                      st.chatId = initialChat = id;
                      $("#ntfChat").value = id;
                      notifyUser("اتربط حسابك بتيليجرام ✔");
                      _context10.n = 1;
                      return $("#ntfSave").onclick({
                        currentTarget: $("#ntfSave")
                      });
                    case 1:
                      return _context10.a(2);
                  }
                }, _callee10);
              }));
              function onLinked(_x9) {
                return _onLinked.apply(this, arguments);
              }
              return onLinked;
            }();
            tryLink = /*#__PURE__*/function () {
              var _tryLink = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
                var id, _t7;
                return _regenerator().w(function (_context11) {
                  while (1) switch (_context11.p = _context11.n) {
                    case 0:
                      if (!(!document.getElementById("ntfModal") || busy)) {
                        _context11.n = 1;
                        break;
                      }
                      return _context11.a(2, false);
                    case 1:
                      busy = true;
                      _context11.p = 2;
                      _context11.n = 3;
                      return workerCheck();
                    case 3:
                      id = _context11.v;
                      if (!id) {
                        _context11.n = 5;
                        break;
                      }
                      _context11.n = 4;
                      return onLinked(id);
                    case 4:
                      return _context11.a(2, true);
                    case 5:
                      _context11.n = 7;
                      break;
                    case 6:
                      _context11.p = 6;
                      _t7 = _context11.v;
                    case 7:
                      _context11.p = 7;
                      busy = false;
                      return _context11.f(7);
                    case 8:
                      return _context11.a(2, false);
                  }
                }, _callee11, null, [[2, 6, 7, 8]]);
              }));
              function tryLink() {
                return _tryLink.apply(this, arguments);
              }
              return tryLink;
            }();
            stopPoll = function stopPoll() {
              clearInterval(pollT);
              pollT = null;
              if (pollFn === tryLink) pollFn = null;
            };
            startPoll = function startPoll() {
              stopPoll();
              polls = 0;
              pollFn = tryLink;
              // أول 30 ثانية كل ثانية ونص، وبعدها كل 3 ثواني (لحد ~3 دقايق)
              var _tick = /*#__PURE__*/function () {
                var _tick2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
                  var _t8;
                  return _regenerator().w(function (_context12) {
                    while (1) switch (_context12.n) {
                      case 0:
                        _t8 = !document.getElementById("ntfModal") || ++polls > 70;
                        if (_t8) {
                          _context12.n = 2;
                          break;
                        }
                        _context12.n = 1;
                        return tryLink();
                      case 1:
                        _t8 = _context12.v;
                      case 2:
                        if (!_t8) {
                          _context12.n = 3;
                          break;
                        }
                        return _context12.a(2, stopPoll());
                      case 3:
                        if (pollT !== null) pollT = setTimeout(_tick, polls < 20 ? 1500 : 3000);
                      case 4:
                        return _context12.a(2);
                    }
                  }, _callee12);
                }));
                function tick() {
                  return _tick2.apply(this, arguments);
                }
                return tick;
              }();
              pollT = setTimeout(_tick, 800);
            };
            botLink = $("#ntfBot");
            if (botLink && WORKER_URL) botLink.addEventListener("click", startPoll);
            chk = $("#ntfCheck");
            if (chk) chk.onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
              var id, _snap, c, _t9;
              return _regenerator().w(function (_context13) {
                while (1) switch (_context13.p = _context13.n) {
                  case 0:
                    _context13.p = 0;
                    if (!WORKER_URL) {
                      _context13.n = 3;
                      break;
                    }
                    _context13.n = 1;
                    return workerCheck().catch(function () {
                      return "";
                    });
                  case 1:
                    id = _context13.v;
                    if (!id) {
                      _context13.n = 3;
                      break;
                    }
                    _context13.n = 2;
                    return onLinked(id);
                  case 2:
                    return _context13.a(2);
                  case 3:
                    _context13.n = 4;
                    return getDoc(settingsRef());
                  case 4:
                    _snap = _context13.v;
                    c = _snap.exists() ? _snap.data().chatId : "";
                    if (c) {
                      st.chatId = initialChat = String(c);
                      $("#ntfChat").value = st.chatId;
                      notifyUser("اتربط حسابك بتيليجرام ✔");
                    } else notifyUser("لسه ما اتربطش. دوس Start في البوت وجرّب بعد كام دقيقة.");
                    _context13.n = 6;
                    break;
                  case 5:
                    _context13.p = 5;
                    _t9 = _context13.v;
                    notifyUser(explainError(_t9));
                  case 6:
                    return _context13.a(2);
                }
              }, _callee13, null, [[0, 5]]);
            }));
            $("#ntfSave").onclick = /*#__PURE__*/function () {
              var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(ev) {
                var b, times, message, tz, data, _t, localData, _t0;
                return _regenerator().w(function (_context14) {
                  while (1) switch (_context14.p = _context14.n) {
                    case 0:
                      b = ev.currentTarget;
                      if (!(st.chatId && !/^-?\d{5,20}$/.test(st.chatId))) {
                        _context14.n = 1;
                        break;
                      }
                      notifyUser("Chat ID لازم يكون أرقام فقط.");
                      return _context14.a(2);
                    case 1:
                      if (!(st.mode === "random" && toMin(st.winEnd) - toMin(st.winStart) < st.count * 30)) {
                        _context14.n = 2;
                        break;
                      }
                      notifyUser("الفترة قصيرة على العدد ده. وسّع الفترة أو قلّل عدد التذكيرات.");
                      return _context14.a(2);
                    case 2:
                      times = _toConsumableArray(st.times).sort();
                      if (!(st.mode === "fixed" && !times.length)) {
                        _context14.n = 3;
                        break;
                      }
                      notifyUser("اختار موعد واحد على الأقل.");
                      return _context14.a(2);
                    case 3:
                      message = $("#ntfMsg").value.trim().slice(0, 300);
                      if (!(!st.randomMsg && !message)) {
                        _context14.n = 4;
                        break;
                      }
                      notifyUser("اكتب نص التذكير أو فعّل الرسالة العشوائية.");
                      return _context14.a(2);
                    case 4:
                      b.disabled = true;
                      _context14.p = 5;
                      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Cairo";
                      data = {
                        mode: st.mode,
                        count: st.count,
                        winStart: st.winStart,
                        winEnd: st.winEnd,
                        times: times,
                        randomMsg: st.randomMsg,
                        message: message,
                        goalMin: st.goalMin,
                        tz: tz,
                        msgKind: st.msgKind,
                        stats: st.stats,
                        hadithEvery: st.hadithEvery,
                        friday: st.friday,
                        video: st.video,
                        videoLinks: cleanLinks(st.videoLinks),
                        enabled: st.enabled,
                        updatedAt: serverTimestamp()
                      }; // ما نمسحش رقم اتربط تلقائي من البوت وإحنا فاتحين النافذة، إلا لو المستخدم مسحه بإيده
                      if (st.chatId || initialChat) data.chatId = st.chatId;
                      if (!(st.botToken && !TOK_RE.test(st.botToken))) {
                        _context14.n = 6;
                        break;
                      }
                      notifyUser("توكن البوت شكله غلط. اتأكد إنك نسخته كامل من @BotFather.");
                      b.disabled = false;
                      return _context14.a(2);
                    case 6:
                      data.botToken = st.botToken || deleteField();
                      _context14.n = 7;
                      return setDoc(settingsRef(), data, {
                        merge: true
                      });
                    case 7:
                      _t = data.botToken, localData = _objectWithoutProperties(data, _excluded); // التوكن ما بيتخزنش في المتصفح، بس في حسابك
                      writeLocalCfg(_objectSpread(_objectSpread(_objectSpread({}, readLocalCfg()), localData), {}, {
                        updatedAt: undefined,
                        uid: currentUser.uid
                      }));
                      notifyUser("اتحفظت الإعدادات ✔");
                      closeModal();
                      _context14.n = 9;
                      break;
                    case 8:
                      _context14.p = 8;
                      _t0 = _context14.v;
                      console.error("[Notifications] save failed", _t0);
                      notifyUser(explainError(_t0));
                    case 9:
                      b.disabled = false;
                    case 10:
                      return _context14.a(2);
                  }
                }, _callee14, null, [[5, 8]]);
              }));
              return function (_x0) {
                return _ref9.apply(this, arguments);
              };
            }();
            $("#ntfBrowser").onclick = /*#__PURE__*/function () {
              var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(ev) {
                var b, old, perm, _t1, _t10;
                return _regenerator().w(function (_context15) {
                  while (1) switch (_context15.p = _context15.n) {
                    case 0:
                      b = ev.currentTarget;
                      old = b.textContent;
                      b.disabled = true;
                      b.textContent = "⏳ جاري التفعيل...";
                      _context15.p = 1;
                      if ("Notification" in window) {
                        _context15.n = 2;
                        break;
                      }
                      throw new Error("المتصفح لا يدعم إشعارات الويب.");
                    case 2:
                      _context15.n = 3;
                      return Notification.requestPermission();
                    case 3:
                      perm = _context15.v;
                      if (!(perm !== "granted")) {
                        _context15.n = 4;
                        break;
                      }
                      throw new Error("إذن الإشعارات مرفوض. فعّله من إعدادات الموقع.");
                    case 4:
                      _context15.n = 5;
                      return showLocal("غابتي 🌳", "إشعارات المتصفح شغالة ✔", {
                        force: true
                      });
                    case 5:
                      _context15.p = 5;
                      _context15.n = 6;
                      return enablePush();
                    case 6:
                      notifyUser("تم تفعيل Push ✔ هتوصلك التذكيرات حتى والموقع مقفول.");
                      b.textContent = "✅ إشعارات المتصفح مفعّلة";
                      _context15.n = 8;
                      break;
                    case 7:
                      _context15.p = 7;
                      _t1 = _context15.v;
                      console.error("[Notifications] push failed", _t1);
                      notifyUser("الإشعارات المحلية شغالة (والموقع مفتوح). Push: " + explainError(_t1));
                      b.textContent = old;
                    case 8:
                      _context15.n = 10;
                      break;
                    case 9:
                      _context15.p = 9;
                      _t10 = _context15.v;
                      notifyUser(explainError(_t10));
                      b.textContent = old;
                    case 10:
                      b.disabled = false;
                    case 11:
                      return _context15.a(2);
                  }
                }, _callee15, null, [[5, 7], [1, 9]]);
              }));
              return function (_x1) {
                return _ref0.apply(this, arguments);
              };
            }();
          case 6:
            return _context16.a(2);
        }
      }, _callee16, null, [[2, 4]]);
    }));
    return _openModal.apply(this, arguments);
  }
  /* ---------------- زر داخل «حسابي» ---------------- */
  function addButton() {
    if (!currentUser) return;
    var accountBox = document.getElementById("acctBox");
    if (!accountBox || document.getElementById("openNtfSettings")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.id = "openNtfSettings";
    button.className = "big ghost";
    button.textContent = "🔔 إعدادات الإشعارات";
    button.addEventListener("click", openModal);
    var closeButton = accountBox.querySelector('[data-act="close"]');
    if (closeButton) accountBox.insertBefore(button, closeButton);else accountBox.appendChild(button);
  }

  // حديث عن العلم لما تفتح التطبيق كل كام يوم (حسب اختيارك)، في الإشعار العائم
  var HD_LS = "ghabaty-hadith-last";
  function maybeHadith() {
    try {
      var cfg = readLocalCfg();
      var every = Math.max(0, +cfg.hadithEvery || 0);
      if (!every || cfg.enabled === false || document.hidden) return;
      var last = +localStorage.getItem(HD_LS) || 0;
      if (Date.now() - last < every * 86400000 - 3600000) return;
      localStorage.setItem(HD_LS, String(Date.now()));
      showFloat("🌿 من هدي النبي ﷺ", hadithOnly().replace(/^📖 /, ""));
    } catch (e) {}
  }
  onAuthStateChanged(auth, function (user) {
    currentUser = user || null;
    if (currentUser) setTimeout(maybeHadith, 3500);
    if (!currentUser) {
      var _document$getElementB2;
      (_document$getElementB2 = document.getElementById("openNtfSettings")) === null || _document$getElementB2 === void 0 || _document$getElementB2.remove();
      closeModal();
    } else addButton();
  });
  new MutationObserver(addButton).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();