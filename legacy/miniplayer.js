/* غابتي — النافذة الصغيرة (نسخة ES5) */
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
(function () {
  "use strict";

  /* غابتي — النافذة الصغيرة (Picture-in-Picture).
     نسخة مصغّرة من شاشة التركيز: الشجرة والتايمر + تحكم في الوقت والصوت. بتفضل فوق أي نافذة تانية،
     وطول ما هي مفتوحة الشجرة مش بتموت لو خرجت من التبويب (مثلًا عشان تشغّل فيديو المذاكرة).
     بتستخدم دوال التطبيق نفسها. مستوى الصوت محتاج applyVol الموجودة في index.html. */
  var LS = "ghabaty-mini";
  // [الاسم، لون الخلفية، لون الأرقام]
  var BGS = [["شكل الموقع", "#0f3a2d", "#f4f1e4"], ["مخفي (أسود)", "#000000", "#4a4a4a"], ["مخفي (أبيض)", "#ffffff", "#c2c2c2"], ["أسود", "#000000", "#eaeaea"], ["رمادي غامق", "#1f1f1f", "#d6d6d6"], ["أخضر الغابة", "#0e2a1e", "#9be07a"], ["كحلي", "#0b1a33", "#8fb8ff"], ["بني", "#2a1a10", "#e6c9a8"], ["أبيض", "#ffffff", "#222222"], ["رمادي فاتح", "#d9d9d9", "#333333"]];
  var win = null,
    vid = null,
    cv = null,
    ticker = null;
  var mode = null; // "doc" (نافذة PiP حقيقية) | "video" (PiP فيديو: موبايل/تابلت/سفاري) | "popup" (نافذة عادية) | "inline" (عايمة جوه الصفحة: تابلت/موبايل مش بيدعم PiP)
  var panel = null;
  var muted = false,
    lastSave = 0,
    bgIdx = 0;
  var OPS = [100, 80, 60, 40, 20]; // درجات ظهور المحتوى %
  var cfg = {
    theme: 0,
    op: 100,
    anim: true
  };
  try {
    var o = JSON.parse(localStorage.getItem(LS)) || {};
    cfg.theme = Math.min(Math.max(+o.theme || 0, 0), BGS.length - 1);
    cfg.op = OPS.includes(+o.op) ? +o.op : 100;
    cfg.anim = o.anim !== false;
  } catch (e) {}
  bgIdx = cfg.theme;
  var saveCfg = function saveCfg() {
    try {
      localStorage.setItem(LS, JSON.stringify(cfg));
    } catch (e) {}
  };
  var animOn = function animOn() {
    return cfg.anim && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  };
  var say = function say(m) {
    return typeof window.toast === "function" ? window.toast(m) : console.info("[Mini]", m);
  };
  var appReady = function appReady() {
    return typeof S !== "undefined" && S && typeof fmt === "function" && typeof pauseRun === "function" && typeof resumeRun === "function";
  };
  var isOpen = function isOpen() {
    return mode !== null && (mode === "video" || !!(win && !win.closed));
  };
  // النافذة اللي جوه الصفحة مش بتحمي الشجرة (مفيش حاجة بتفضل ظاهرة لو سبت المتصفح)
  var keepsAlive = function keepsAlive() {
    return isOpen() && mode !== "inline";
  };
  var isTouch = function isTouch() {
    return matchMedia("(pointer: coarse)").matches;
  };
  var SOUNDS = [["none", "🔕", "بدون"], ["quran", "📖", "البقرة"], ["rain", "🌧️", "مطر"], ["forest", "🐦", "غابة"]];
  var canDoc = function canDoc() {
    return !!window.documentPictureInPicture;
  };
  var canVideo = function canVideo() {
    return !!(document.pictureInPictureEnabled && HTMLCanvasElement.prototype.captureStream && HTMLVideoElement.prototype.requestPictureInPicture);
  };

  // كتم الصوت من غير ما نوقف AudioContext (عشان رنّة نهاية الجلسة تفضل شغالة)
  function applyMute() {
    window.ghMuted = muted;
    try {
      applyVol();
    } catch (e) {
      try {
        au.muted = muted;
      } catch (_) {}
    }
  }
  function paint() {
    if (mode === "video") {
      drawCanvas();
      return;
    }
    if (!isOpen()) return;
    var _BGS$bgIdx = _slicedToArray(BGS[bgIdx], 3),
      bg = _BGS$bgIdx[1],
      fg = _BGS$bgIdx[2];
    var b = win.document.body;
    b.classList.toggle("site", bgIdx === 0);
    if (bgIdx === 0) {
      b.style.background = "";
      b.style.color = "";
    } else {
      b.style.background = bg;
      b.style.color = fg;
    }
    b.style.setProperty("--bg", bg);
    b.style.setProperty("--ink", fg);
    b.style.setProperty("--op", String(cfg.op / 100));
    b.classList.toggle("noanim", !animOn());
  }

  /* منطق مشترك: بيحسب الوقت ويحافظ على الشجرة لو التبويب مخفي */
  var idleText = function idleText() {
    return S.mode === "down" ? fmt(S.dur * 60000) : "00:00";
  };
  var cur = {
    text: "--:--",
    paused: true,
    state: "idle",
    p: 1,
    species: "oak"
  };
  function core() {
    if (!appReady()) return cur;
    var now = Date.now();
    var a = S.active;
    if (!a && S.rest) {
      if (document.hidden) restTick(); // تيك البريك بيتبطّأ في التبويب المخفي
      if (S.rest) {
        var _el = now - S.rest.start;
        return cur = {
          text: fmt(S.rest.dur - _el),
          paused: false,
          state: "rest",
          p: _el / S.rest.dur,
          species: S.species
        };
      }
    }
    if (!a) return cur = {
      text: idleText(),
      paused: true,
      state: "idle",
      p: 1,
      species: S.species
    };
    var el = (a.pausedAt || now) - a.start;
    var remain = a.mode === "down" ? a.dur - el : el;
    if (!a.pausedAt && document.hidden && keepsAlive()) {
      // التبويب مخفي: تيك التطبيق واقف، فإحنا اللي بنكمّل الحساب ونمنع موت الشجرة
      try {
        clearTimeout(killT);
      } catch (e) {}
      delete a.leftAt;
      a.lastSeen = now;
      if (a.mode === "down" && el >= a.dur) {
        finish(true);
        return core();
      }
      document.title = "🌱 " + fmt(remain);
      if (now - lastSave > 5000) {
        lastSave = now;
        try {
          qSave();
          save();
        } catch (e) {}
      }
    }
    return cur = {
      text: fmt(remain),
      paused: !!a.pausedAt,
      state: "run",
      p: progress(a, el),
      species: a.species
    };
  }

  /* ---------- الأوامر ---------- */
  var note = "",
    noteT = null;
  function tell(m) {
    note = m;
    clearTimeout(noteT);
    noteT = setTimeout(function () {
      note = "";
      refresh();
    }, 3500);
  }
  // بيشغّل نفس أوامر أزرار الموقع (data-act)
  function act(name, v) {
    note = "";
    var b = document.createElement("button");
    b.dataset.act = name;
    if (v !== undefined) b.dataset.v = v;
    b.style.display = "none";
    document.body.append(b);
    b.click();
    b.remove();
    refresh();
  }
  function togglePlay() {
    if (!appReady()) return;
    var a = S.active;
    if (!a) {
      if (!S.rest) {
        startRun();
        if (!S.active) tell("الصلاة قريبة، مفيش وقت كفاية لجلسة 🕌");
      }
    } else if (a.pausedAt) resumeRun();else pauseRun();
    setTimeout(refresh, 80);
  }
  function toggleMute() {
    muted = !muted;
    applyMute();
    refresh();
  }

  // تغيير المدة: قبل الجلسة بتغيّر المدة المختارة، وأثناءها بتزوّد/تنقّص الجلسة الحالية
  function changeTime(delta) {
    if (!appReady()) return;
    var a = S.active;
    if (a) {
      if (a.mode !== "down") return;
      var _el2 = (a.pausedAt || Date.now()) - a.start;
      var next = Math.min(180 * 60000, a.dur + delta * 60000);
      if (delta < 0 && (next < 5 * 60000 || next <= _el2 + 60000)) {
        tell("مينفعش تقلّل أكتر من كده");
        refresh();
        return;
      }
      a.dur = next;
      lastSec = -1;
    } else {
      if (S.autoDur || S.mode !== "down") return;
      S.dur = Math.min(180, Math.max(5, S.dur + delta));
    }
    save();
    render();
    if (S.active) tick();
    refresh();
  }
  function setMode(m) {
    if (!S.active) {
      S.mode = m;
      save();
      render();
      refresh();
    }
  }
  function setSound(kind) {
    S.sound = kind;
    save();
    if (S.active && !S.active.pausedAt) startSound(kind);
    if (!S.active) render();
    refresh();
  }
  function setVolume(v) {
    S.vol = v;
    if (muted && v > 0) muted = false;
    applyMute();
    save();
    refresh();
  }

  /* ---------- الرسم: نافذة PiP / Popup (نسخة مصغّرة من الموقع) ---------- */
  var CSS = "*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%}body{background:#0f3a2d;color:#f4f1e4;font-family:Cairo,system-ui,sans-serif;overflow:auto;user-select:none}body.site{background:radial-gradient(500px 300px at 50% -10%,#1f7a5a 0%,#0f3a2d 65%) fixed #0f3a2d}.wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 10px}.wrap>*+*{margin-top:7px}[hidden]{display:none!important}button,select{font:inherit;color:inherit;border:0;cursor:pointer;background:rgba(128,128,128,.25);border-radius:999px}button:disabled{opacity:.35;cursor:default}.stage{position:relative;width:min(56vw,calc(100vh - 310px),190px);flex:none}.stage svg{width:100%;height:100%}.ring{position:absolute;top:0;right:0;bottom:0;left:0;transform:rotate(-90deg)}.ring circle{fill:none;stroke-width:6;stroke:rgba(128,128,128,.25)}.ring .p{stroke:#9be07a;stroke-linecap:round;stroke-dasharray:578}.rest .ring .p{stroke:#ffd45e}.tree{position:absolute;top:12%;right:12%;bottom:8%;left:12%;display:flex;align-items:center;justify-content:center;font-size:20vmin}.timerow{display:flex;align-items:center;justify-content:center;width:100%;direction:ltr}.timerow>*{margin-left:10px}.timerow>*:first-child{margin-left:0}.time{font-size:38px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}.adj{width:36px;height:36px;font-weight:800;font-size:13px;flex:none}.sub{font-size:12px;opacity:.8;text-align:center;min-height:18px}.row{display:flex;align-items:center;justify-content:center;width:100%;max-width:280px}.row>*{margin-left:6px}.row>*:first-child{margin-left:0}.row button{padding:7px 10px;font-size:13px;font-weight:700}.seg button{flex:1}.seg button.on,.main{background:#9be07a;color:#12351f}.main{flex:1;font-weight:800}.snd{display:flex;flex-wrap:wrap}.snd>*{flex:0 0 calc(25.0000% - 4.50px);box-sizing:border-box;margin-bottom:6px}.snd{justify-content:space-between}.snd button{border-radius:14px;padding:5px 0 3px;display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:700;line-height:1.5;border:2px solid transparent}.snd button span{font-size:18px;line-height:1.3}.snd button.on{border-color:#9be07a;background:rgba(155,224,122,.22)}.vol{background:rgba(128,128,128,.18);border-radius:999px;padding:3px 5px 3px 12px}button:active{transform:scale(.95)}input[type=range]{flex:1;min-width:0;direction:ltr}.icon{width:34px;height:34px;flex:none;padding:0!important}.mini{display:none}/* لو صغّرت النافذة: تايمر + زرين بس */\n.wrap{opacity:1;transition:opacity .35s ease}body:hover .wrap,body:focus-within .wrap{opacity:1}.wrap{animation:mpIn .45s cubic-bezier(.2,.9,.3,1.15) both}button,select{transition:transform .15s ease,background .2s ease,border-color .2s ease}button:not(:disabled):hover{filter:brightness(1.15)}.ring .p{transition:stroke-dashoffset .6s linear}.tree{transform-origin:50% 92%}.run .tree{animation:mpSway 5s ease-in-out infinite}.rest .tree{animation:mpBob 2.6s ease-in-out infinite}.run .time{animation:mpBreathe 2s ease-in-out infinite}.snd button.on,.seg button.on{animation:mpPop .35s ease}body.noanim *,body.noanim{animation:none!important;transition:none!important}@keyframes mpIn{from{opacity:0;transform:translateY(10px) scale(.96)}to{transform:none}}@keyframes mpSway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}@keyframes mpBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes mpBreathe{0%,100%{opacity:1}50%{opacity:.82}}@keyframes mpPop{0%{transform:scale(.9)}60%{transform:scale(1.06)}100%{transform:scale(1)}}@media (max-height:360px){.stage{display:none}}@media (max-height:230px){.sub,.seg,.breaks,.extra{display:none!important}}@media (max-height:130px){.wrap{flex-direction:row;padding:0 8px}.row,.timerow .adj,.sub{display:none!important}.timerow{flex:1;width:auto}.time{font-size:26px}.mini{display:block}}\n";
  var HTML = "<div class=\"wrap\">\n  <div class=\"stage\"><svg class=\"ring\" viewBox=\"0 0 200 200\"><circle cx=\"100\" cy=\"100\" r=\"92\"/><circle class=\"p\" id=\"ring\" cx=\"100\" cy=\"100\" r=\"92\"/></svg><div class=\"tree\" id=\"tree\"></div></div>\n  <div class=\"timerow\"><button class=\"adj\" id=\"less\" title=\"نقّص ٥ دقايق\">−5</button><div class=\"time\" id=\"time\"></div><button class=\"adj\" id=\"more\" title=\"زوّد ٥ دقايق\">+5</button></div>\n  <div class=\"sub\" id=\"sub\" dir=\"rtl\"></div>\n  <div class=\"row seg\" id=\"seg\" dir=\"rtl\"><button id=\"down\">⏳ مؤقت</button><button id=\"up\">⏱️ ستوب ووتش</button></div>\n  <div class=\"row\" id=\"acts\" dir=\"rtl\"><button class=\"main\" id=\"play\"></button><button id=\"done\">خلصت ✔</button><button id=\"give\">استسلم 🥀</button><button id=\"brk\">☕ بريك</button><button id=\"endr\">إنهاء البريك</button></div>\n  <div class=\"row breaks\" id=\"breaks\" dir=\"rtl\"></div>\n  <div class=\"row extra\" id=\"yasin\" dir=\"rtl\"><button id=\"yt\">🎧 يس ⏯</button><button id=\"yn\">⏭ شيخ تاني</button></div>\n  <div class=\"row extra snd\" id=\"snd\" dir=\"rtl\"></div>\n  <div class=\"row extra vol\" dir=\"rtl\"><button class=\"icon\" id=\"mute\" title=\"كتم / تشغيل الصوت\"></button><input type=\"range\" id=\"vol\" min=\"0\" max=\"100\" step=\"5\" title=\"مستوى الصوت\"></div>\n  <button class=\"icon mini\" id=\"mute2\" title=\"كتم / تشغيل الصوت\"></button><button class=\"icon mini\" id=\"play2\" title=\"إيقاف / تشغيل\"></button>\n</div>";
  var ui = null,
    treeKey = "",
    giveArmed = 0,
    showBreaks = false;
  var set = function set(el, prop, v) {
    if (el[prop] !== v) el[prop] = v;
  };
  var treeKeyOf = function treeKeyOf(st) {
    return st.state === "rest" ? "rest" : st.species + "|" + (st.p < 0.1 ? 0 : Math.round(st.p * 50));
  };
  function refreshDom() {
    var _S$vol;
    if (!ui || !appReady()) return;
    var st = core(),
      a = S.active,
      run = st.state === "run",
      rest = st.state === "rest",
      idle = st.state === "idle";
    var timer = a ? a.mode === "down" : S.mode === "down";
    set(ui.time, "textContent", st.text);
    ui.root.classList.toggle("rest", rest);
    ui.root.classList.toggle("run", run && !st.paused);
    ui.ring.style.strokeDashoffset = idle ? 578 : rest ? 578 * st.p : 578 * (1 - st.p);
    var key = treeKeyOf(st);
    if (key !== treeKey) {
      treeKey = key;
      ui.tree.innerHTML = rest ? "☕" : treeSVG(st.species, st.p, false, "0 0 200 190");
    }
    var canAdj = !rest && timer && (run || !S.autoDur);
    for (var _i = 0, _arr = [ui.less, ui.more]; _i < _arr.length; _i++) {
      var b = _arr[_i];
      b.style.visibility = canAdj ? "visible" : "hidden";
    }
    var sub = note || (rest ? "بريك المذاكرة" : run ? st.paused ? "الجلسة واقفة (أقصى حد ٣٠ دقيقة)" : tagOf(a.tag).name : timer && S.autoDur ? "المدة لحد الصلاة −٥ دقايق" : tagOf(S.tag).name);
    set(ui.sub, "textContent", sub);
    ui.seg.hidden = !idle;
    ui.down.classList.toggle("on", S.mode === "down");
    ui.up.classList.toggle("on", S.mode === "up");
    ui.play.hidden = rest;
    var label = idle ? "ازرع 🌱" : st.paused ? "استئناف ▶" : "إيقاف ⏸";
    set(ui.play, "textContent", label);
    set(ui.play2, "textContent", st.paused ? "▶" : "⏸");
    ui.play2.hidden = rest;
    ui.done.hidden = !(run && a.mode === "up" && !st.paused);
    ui.give.hidden = !run;
    set(ui.give, "textContent", Date.now() < giveArmed ? "متأكد؟ 🥀" : "استسلم 🥀");
    ui.brk.hidden = !idle;
    ui.endr.hidden = !rest;
    ui.breaks.hidden = !(idle && showBreaks);
    ui.yasin.hidden = !(rest && S.yasin.on);
    ui.snd.hidden = rest;
    var _iterator = _createForOfIteratorHelper(ui.snd.children),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _b = _step.value;
        _b.classList.toggle("on", _b.dataset.s === S.sound);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (ui.doc.activeElement !== ui.vol) set(ui.vol, "value", String(Math.round((muted ? 0 : (_S$vol = S.vol) !== null && _S$vol !== void 0 ? _S$vol : 1) * 100)));
    set(ui.mute, "textContent", muted ? "🔇" : "🔊");
    set(ui.mute2, "textContent", muted ? "🔇" : "🔊");
  }

  /* ---------- الرسم: PiP فيديو (كانفس) ---------- */
  var treeImg = null,
    imgKey = "";
  function drawCanvas() {
    if (!cv) return;
    var W = cv.width,
      H = cv.height,
      c = cv.getContext("2d");
    var _BGS$bgIdx2 = _slicedToArray(BGS[bgIdx], 3),
      bg = _BGS$bgIdx2[1],
      fg = _BGS$bgIdx2[2];
    c.globalAlpha = 1;
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.globalAlpha = cfg.op / 100;
    c.fillStyle = fg;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.direction = "ltr";
    var withTree = bgIdx === 0 && appReady();
    if (withTree) {
      var key = treeKeyOf(cur);
      if (key !== imgKey) {
        imgKey = key;
        treeImg = null;
        if (cur.state !== "rest") {
          var img = new Image();
          img.onload = function () {
            if (imgKey === key) {
              treeImg = img;
              drawCanvas();
            }
          };
          img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(treeSVG(cur.species, cur.p, false, "0 0 200 190").replace("<svg ", '<svg width="200" height="190" '));
        }
      }
      if (cur.state === "rest") {
        c.font = "90px system-ui,sans-serif";
        c.fillText("☕", 110, H / 2);
      } else if (treeImg) c.drawImage(treeImg, 20, 50, 180, 171);
      c.lineWidth = 8;
      c.lineCap = "round";
      c.strokeStyle = "rgba(128,128,128,.3)";
      c.beginPath();
      c.arc(110, H / 2, 100, 0, Math.PI * 2);
      c.stroke();
      if (cur.state !== "idle" && cur.p > 0) {
        c.strokeStyle = cur.state === "rest" ? "#ffd45e" : "#9be07a";
        c.beginPath();
        c.arc(110, H / 2, 100, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, cur.p));
        c.stroke();
      }
      c.fillStyle = fg;
    }
    var x = withTree ? 345 : W / 2;
    c.font = "700 ".concat(withTree ? cur.text.length > 5 ? 58 : 78 : 120, "px system-ui,sans-serif");
    c.fillText(cur.text, x, H / 2 - 10);
    c.font = "34px system-ui,sans-serif";
    c.fillText((cur.state === "run" && cur.paused ? "⏸ " : "") + (muted ? "🔇" : ""), x, H - 48);
  }
  function refreshVideo() {
    core();
    drawCanvas();
    try {
      navigator.mediaSession.playbackState = cur.paused ? "paused" : "playing";
    } catch (e) {}
  }
  function refresh() {
    if (mode === "video") {
      refreshVideo();
      refreshControls();
    } else refreshDom();
  }

  /* مؤقت مش بيتبطّأ لما التبويب يتخفي (Worker) */
  function startTicker(fn) {
    stopTicker();
    var usedInterval = null;
    var fallback = function fallback() {
      if (!usedInterval) usedInterval = setInterval(fn, 500);
    };
    try {
      var u = URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),500)"], {
        type: "text/javascript"
      }));
      var w = new Worker(u);
      w.onmessage = fn;
      w.onerror = fallback;
      ticker = {
        stop: function stop() {
          try {
            w.terminate();
            URL.revokeObjectURL(u);
          } catch (e) {}
          if (usedInterval) clearInterval(usedInterval);
        }
      };
    } catch (e) {
      fallback();
      ticker = {
        stop: function stop() {
          clearInterval(usedInterval);
        }
      };
    }
  }
  function stopTicker() {
    try {
      ticker === null || ticker === void 0 || ticker.stop();
    } catch (e) {}
    ticker = null;
  }

  /* ---------- فتح النوافذ ---------- */
  function buildDomWindow(w) {
    win = w;
    var d = w.document;
    d.title = "غابتي";
    d.head.innerHTML = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800&display=swap">';
    var style = d.createElement("style");
    style.textContent = CSS;
    d.head.append(style);
    d.body.innerHTML = HTML;
    ui = {
      doc: d,
      root: d.body.firstElementChild
    };
    d.querySelectorAll("[id]").forEach(function (e) {
      return ui[e.id] = e;
    });
    treeKey = "";
    showBreaks = false;
    giveArmed = 0;
    ui.less.onclick = function () {
      return changeTime(-5);
    };
    ui.more.onclick = function () {
      return changeTime(5);
    };
    ui.down.onclick = function () {
      return setMode("down");
    };
    ui.up.onclick = function () {
      return setMode("up");
    };
    ui.play.onclick = ui.play2.onclick = togglePlay;
    ui.mute.onclick = ui.mute2.onclick = toggleMute;
    ui.done.onclick = function () {
      finish(true);
      refresh();
    };
    ui.give.onclick = function () {
      note = "";
      if (Date.now() < giveArmed) {
        giveArmed = 0;
        finish(false);
      } else giveArmed = Date.now() + 3000;
      refresh();
    };
    ui.brk.onclick = function () {
      showBreaks = !showBreaks;
      refresh();
    };
    [5, 10, 15, 20].forEach(function (m) {
      var b = d.createElement("button");
      b.textContent = m + " د";
      b.onclick = function () {
        showBreaks = false;
        act("rest", m);
      };
      ui.breaks.append(b);
    });
    ui.endr.onclick = function () {
      return act("endRest");
    };
    ui.yt.onclick = function () {
      return act("ytoggle");
    };
    ui.yn.onclick = function () {
      return act("ynext");
    };
    SOUNDS.forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 3),
        v = _ref2[0],
        icon = _ref2[1],
        name = _ref2[2];
      var b = d.createElement("button");
      b.dataset.s = v;
      b.innerHTML = "<span>" + icon + "</span>" + name;
      b.onclick = function () {
        return setSound(v);
      };
      ui.snd.append(b);
    });
    ui.vol.oninput = function () {
      return setVolume(ui.vol.value / 100);
    };
    ui.vol.onchange = function () {
      return ui.vol.blur();
    };
    paint();
    startTicker(refreshDom);
    refreshDom();
    w.addEventListener("pagehide", onClosed);
  }
  function openDoc() {
    return _openDoc.apply(this, arguments);
  }
  function _openDoc() {
    _openDoc = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var w;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return window.documentPictureInPicture.requestWindow({
              width: 300,
              height: 500
            });
          case 1:
            w = _context2.v;
            mode = "doc";
            buildDomWindow(w);
            return _context2.a(2, true);
        }
      }, _callee2);
    }));
    return _openDoc.apply(this, arguments);
  }
  var within = function within(p, ms) {
    return Promise.race([p, new Promise(function (_, no) {
      return setTimeout(function () {
        return no(new Error("timeout"));
      }, ms);
    })]);
  };
  function openVideo() {
    return _openVideo.apply(this, arguments);
  }
  function _openVideo() {
    _openVideo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var feed, ms, _t;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            cv = document.createElement("canvas");
            cv.width = 480;
            cv.height = 270;
            vid = document.createElement("video");
            vid.muted = true;
            vid.playsInline = true;
            vid.setAttribute("playsinline", "");
            // لازم يفضل جوه الشاشة (شبه مخفي) عشان بعض متصفحات التابلت تحمّله
            vid.style.cssText = "position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none";
            document.body.append(vid);
            imgKey = "";
            treeImg = null;
            core();
            drawCanvas();
            vid.srcObject = cv.captureStream(5);
            // من غير رسم مستمر الفيديو ممكن يفضل «بيحمّل» ومايبدأش
            feed = setInterval(drawCanvas, 100);
            _context3.p = 1;
            _context3.n = 2;
            return within(vid.play(), 2500);
          case 2:
            if (vid.readyState) {
              _context3.n = 3;
              break;
            }
            _context3.n = 3;
            return within(new Promise(function (ok) {
              return vid.addEventListener("loadedmetadata", ok, {
                once: true
              });
            }), 1500);
          case 3:
            _context3.n = 4;
            return within(vid.requestPictureInPicture(), 2500);
          case 4:
            _context3.n = 6;
            break;
          case 5:
            _context3.p = 5;
            _t = _context3.v;
            vid.srcObject = null;
            vid.remove();
            vid = null;
            cv = null;
            throw _t;
          case 6:
            _context3.p = 6;
            clearInterval(feed);
            return _context3.f(6);
          case 7:
            mode = "video";
            vid.addEventListener("leavepictureinpicture", onClosed, {
              once: true
            });
            try {
              ms = navigator.mediaSession;
              ms.metadata = new MediaMetadata({
                title: "غابتي",
                artist: "التايمر"
              });
              ms.setActionHandler("play", function () {
                if (!S.active || S.active.pausedAt) togglePlay();
              });
              ms.setActionHandler("pause", function () {
                if (S.active && !S.active.pausedAt) togglePlay();
              });
            } catch (e) {}
            startTicker(refreshVideo);
            refreshVideo();
            return _context3.a(2, true);
        }
      }, _callee3, null, [[1, 5, 6, 7]]);
    }));
    return _openVideo.apply(this, arguments);
  }
  function openPopup() {
    var w = window.open("", "ghabatyMini", "popup=yes,width=300,height=500,left=40,top=40");
    if (!w) throw new Error("popup-blocked");
    mode = "popup";
    buildDomWindow(w);
    return true;
  }

  // نافذة عايمة جوه الصفحة نفسها: بتشتغل على أي جهاز
  function openInline() {
    return _openInline.apply(this, arguments);
  }
  function _openInline() {
    _openInline = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var _document$getElementB3;
      var bar, title, hb, size, x, frame, small, clamp, fit, loaded;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            panel = document.createElement("div");
            panel.id = "miniPanel";
            panel.style.cssText = "position:fixed;left:12px;bottom:84px;z-index:50;display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:#143d2c;border:1px solid #3d7a56;box-shadow:0 12px 34px rgba(0,0,0,.5)";
            bar = document.createElement("div");
            bar.dir = "rtl";
            bar.style.cssText = "display:flex;align-items:center;;padding:4px 8px;cursor:move;touch-action:none;user-select:none;color:#fff;font-size:13px";
            title = document.createElement("span");
            title.textContent = "⠿ غابتي";
            title.style.flex = "1";
            hb = function hb(text, label) {
              var b = document.createElement("button");
              b.type = "button";
              b.textContent = text;
              b.setAttribute("aria-label", label);
              b.style.cssText = "width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:15px;cursor:pointer";
              return b;
            };
            size = hb("▁", "تصغير / تكبير"), x = hb("✕", "إغلاق النافذة");
            bar.append(title, size, x);
            frame = document.createElement("iframe");
            frame.title = "غابتي المصغّرة";
            frame.style.cssText = "border:0;display:block";
            small = false;
            clamp = function clamp() {
              var r = panel.getBoundingClientRect();
              panel.style.left = Math.max(0, Math.min(r.left, innerWidth - r.width)) + "px";
              panel.style.top = Math.max(0, Math.min(r.top, innerHeight - r.height)) + "px";
              panel.style.bottom = "auto";
            };
            fit = function fit() {
              frame.style.width = small ? "260px" : "92vw";
              frame.style.height = small ? "84px" : "min(500px, calc(100vh - 150px))";
            };
            size.onclick = function () {
              small = !small;
              size.textContent = small ? "▢" : "▁";
              fit();
              clamp();
            };
            x.onclick = closeMini;
            bar.onpointerdown = function (e) {
              if (e.target.closest("button")) return;
              var r = panel.getBoundingClientRect(),
                dx = e.clientX - r.left,
                dy = e.clientY - r.top;
              bar.setPointerCapture(e.pointerId);
              bar.onpointermove = function (m) {
                panel.style.left = m.clientX - dx + "px";
                panel.style.top = m.clientY - dy + "px";
                panel.style.bottom = "auto";
                clamp();
              };
              bar.onpointerup = bar.onpointercancel = function () {
                bar.onpointermove = null;
              };
            };
            fit();
            loaded = new Promise(function (ok) {
              return frame.addEventListener("load", ok, {
                once: true
              });
            });
            frame.srcdoc = '<!doctype html><html lang="ar"><head></head><body></body></html>';
            panel.append(bar, frame);
            document.body.append(panel);
            _context4.n = 1;
            return within(loaded, 3000);
          case 1:
            mode = "inline";
            buildDomWindow(frame.contentWindow);
            (_document$getElementB3 = document.getElementById("miniModal")) === null || _document$getElementB3 === void 0 || _document$getElementB3.remove();
            try {
              closeSheet();
            } catch (e) {}
            return _context4.a(2, true);
        }
      }, _callee4);
    }));
    return _openInline.apply(this, arguments);
  }
  function openMini() {
    return _openMini.apply(this, arguments);
  }
  function _openMini() {
    _openMini = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var tries, err, _i2, _tries, f, _t2;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            if (!isOpen()) {
              _context5.n = 1;
              break;
            }
            try {
              mode === "video" ? null : win.focus();
            } catch (e) {}
            return _context5.a(2);
          case 1:
            if (appReady()) {
              _context5.n = 2;
              break;
            }
            say("التطبيق لسه بيحمّل، جرّب تاني بعد ثانية.");
            return _context5.a(2);
          case 2:
            // نجهّز الصوت من ضغطة المستخدم هنا، عشان تغيير الصوت من النافذة الصغيرة يشتغل
            try {
              AC = AC || new (window.AudioContext || window.webkitAudioContext)();
              AC.resume();
            } catch (e) {}
            tries = [];
            if (canDoc()) tries.push(openDoc);
            if (canVideo()) tries.push(openVideo);
            // على التابلت/الموبايل «النافذة المنبثقة» بتفتح تاب فاضي، فبنعرضها جوه الصفحة بدالها
            if (!isTouch()) tries.push(openPopup);
            tries.push(openInline);
            err = null;
            _i2 = 0, _tries = tries;
          case 3:
            if (!(_i2 < _tries.length)) {
              _context5.n = 9;
              break;
            }
            f = _tries[_i2];
            _context5.p = 4;
            _context5.n = 5;
            return f();
          case 5:
            if (!_context5.v) {
              _context5.n = 6;
              break;
            }
            refreshModal();
            return _context5.a(2);
          case 6:
            _context5.n = 8;
            break;
          case 7:
            _context5.p = 7;
            _t2 = _context5.v;
            err = _t2;
            mode = null;
            win = null;
            panel === null || panel === void 0 || panel.remove();
            panel = null;
          case 8:
            _i2++;
            _context5.n = 3;
            break;
          case 9:
            say("مقدرناش نفتح النافذة: " + ((err === null || err === void 0 ? void 0 : err.message) || err));
          case 10:
            return _context5.a(2);
        }
      }, _callee5, null, [[4, 7]]);
    }));
    return _openMini.apply(this, arguments);
  }
  function onClosed() {
    if (!mode) return;
    stopTicker();
    panel === null || panel === void 0 || panel.remove();
    panel = null;
    if (mode === "video") {
      try {
        vid.srcObject = null;
        vid.remove();
      } catch (e) {}
      try {
        navigator.mediaSession.setActionHandler("play", null);
        navigator.mediaSession.setActionHandler("pause", null);
        navigator.mediaSession.playbackState = "none";
      } catch (e) {}
      vid = null;
      cv = null;
    }
    win = null;
    mode = null;
    ui = null;
    muted = false;
    applyMute();
    // رجوع للقواعد العادية: لو إنت برّه التبويب، مهلة الشجرة بتبدأ من دلوقتي
    if (document.hidden && typeof S !== "undefined" && S.active && !S.active.pausedAt) document.dispatchEvent(new Event("visibilitychange"));
    refreshModal();
  }
  function closeMini() {
    try {
      if (mode === "inline") onClosed();else if (mode === "video") document.exitPictureInPicture();else win === null || win === void 0 || win.close();
    } catch (e) {}
  }

  // طول ما النافذة مفتوحة، خروجك من التبويب ما يموّتش الشجرة
  document.addEventListener("visibilitychange", function (e) {
    if (keepsAlive() && document.hidden && typeof S !== "undefined" && S.active && !S.active.pausedAt) e.stopImmediatePropagation();
  }, true);
  window.addEventListener("pagehide", function () {
    if (mode !== "video") closeMini();
  });

  /* ---------------- نافذة الإعدادات داخل التطبيق ---------------- */
  var el = function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  var mbtn = function mbtn(cls, text, fn) {
    var b = el("button", cls, text);
    b.type = "button";
    b.onclick = fn;
    return b;
  };
  var card = function card(title) {
    var c = el("section", "mm-card");
    c.append(el("h3", "", title));
    return c;
  };
  var MODAL_CSS = "#miniModal{position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;font-family:Cairo,system-ui,sans-serif}#miniModalBox{background:#143f31;color:#f4f1e4;width:100%;max-width:460px;max-height:90vh;max-height:90vh;overflow:auto;border-radius:26px 26px 0 0;padding:16px 16px calc(20px + 0px);display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.1)}#miniModalBox>*+*{margin-top:12px}@media (min-width:700px){#miniModal{align-items:center}#miniModalBox{border-radius:26px}}#miniModal button{font:inherit;color:inherit;border:0;cursor:pointer}#miniModal h2,#miniModal h3,#miniModal p{margin:0}.mm-head{display:flex;align-items:center;justify-content:space-between}.mm-head>*{margin-left:10px}.mm-head>*:first-child{margin-left:0}.mm-head h2{font-size:18px}.mm-x{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1)}.mm-note{font-size:13px;line-height:1.8;color:#a9cdbb}.mm-main{padding:14px;border-radius:999px;font-weight:800;font-size:17px;background:#9be07a;color:#12351f!important;box-shadow:0 5px 0 #5da545}.mm-soft{padding:11px;border-radius:999px;font-weight:700;background:rgba(255,255,255,.1)}.mm-card{background:#1b5a45;border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:12px;display:flex;flex-direction:column}.mm-card>*+*{margin-top:10px}.mm-card h3{font-size:14px}.mm-themes{display:flex;flex-wrap:wrap}.mm-themes>*{flex:0 0 calc(20.0000% - 3.20px);box-sizing:border-box;margin-bottom:4px}.mm-themes{justify-content:space-between}.mm-theme{background:none;padding:0;display:flex;flex-direction:column;align-items:center;font-size:10.5px!important;line-height:1.4}.mm-theme>*+*{margin-top:4px}.mm-theme i{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;font-weight:800;border:2px solid rgba(255,255,255,.2)}.mm-theme.on i{border-color:#9be07a;box-shadow:0 0 0 3px rgba(155,224,122,.4)}.mm-line{display:flex;align-items:center}.mm-line>*{margin-left:8px}.mm-line>*:first-child{margin-left:0}.mm-line>*{flex:1}.mm-snd{display:flex;flex-wrap:wrap}.mm-snd>*{flex:0 0 calc(25.0000% - 6.00px);box-sizing:border-box;margin-bottom:8px}.mm-snd{justify-content:space-between}.mm-snd button{padding:8px 0;border-radius:14px;background:rgba(0,0,0,.22);font-size:12px;border:2px solid transparent}.mm-snd button.on{border-color:#9be07a;background:rgba(155,224,122,.18)}.mm-snd span{display:block;font-size:20px}#miniModal input[type=range]{direction:ltr;min-width:0}.mm-chips{display:flex;flex-wrap:wrap}.mm-chips>*{margin-left:8px}.mm-chips>*:first-child{margin-left:0}.mm-chip{padding:9px 14px;border-radius:999px;background:rgba(0,0,0,.22);font-weight:700;border:2px solid transparent!important;transition:transform .15s ease,background .2s ease}.mm-chip.on{border-color:#9be07a!important;background:rgba(155,224,122,.18)}.mm-chip:active{transform:scale(.94)}.mm-check{display:flex;align-items:center;font-size:14px;cursor:pointer}.mm-check>*{margin-left:8px}.mm-check>*:first-child{margin-left:0}\n";

  // فيديو PiP (آيباد/سفاري): مفيش أزرار جوه النافذة، فالوقت والصوت من هنا
  function videoControls() {
    var _S$vol2;
    var c = card("الوقت والصوت");
    c.id = "miniControls";
    var again = function again(fn) {
      return function () {
        fn();
        refreshModal();
      };
    };
    var time = el("div", "mm-line");
    time.append(mbtn("mm-soft", "−٥ دقايق", again(function () {
      return changeTime(-5);
    })), mbtn("mm-soft", "+٥ دقايق", again(function () {
      return changeTime(5);
    })));
    var snd = el("div", "mm-snd");
    SOUNDS.forEach(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 3),
        v = _ref4[0],
        icon = _ref4[1],
        name = _ref4[2];
      var b = mbtn(S.sound === v ? "on" : "", "", again(function () {
        return setSound(v);
      }));
      b.append(el("span", "", icon), name);
      snd.append(b);
    });
    var vl = el("div", "mm-line");
    var mu = mbtn("mm-x", muted ? "🔇" : "🔊", again(toggleMute));
    mu.style.flex = "none";
    var vol = el("input");
    vol.type = "range";
    vol.min = 0;
    vol.max = 100;
    vol.step = 5;
    vol.value = Math.round(((_S$vol2 = S.vol) !== null && _S$vol2 !== void 0 ? _S$vol2 : 1) * 100);
    vol.oninput = function () {
      return setVolume(vol.value / 100);
    };
    vl.append(mu, vol);
    c.append(time, snd, vl, el("small", "mm-note"));
    return c;
  }
  // ملاحظات الأوامر (زي «مينفعش تقلّل») تظهر في اللوحة
  function refreshControls() {
    var n = document.querySelector("#miniControls small");
    if (n && n.textContent !== note) n.textContent = note;
  }
  function refreshModal() {
    syncHeaderBtn();
    var box = document.getElementById("miniModalBox");
    if (box) fillModal(box);
  }
  function fillModal(box) {
    var top = box.scrollTop;
    box.innerHTML = "";
    var head = el("div", "mm-head");
    head.append(el("h2", "", "🪟 غابتي المصغّرة"), mbtn("mm-x", "✕", function () {
      var _document$getElementB;
      return (_document$getElementB = document.getElementById("miniModal")) === null || _document$getElementB === void 0 ? void 0 : _document$getElementB.remove();
    }));
    box.append(head, el("p", "mm-note", "الشجرة والتايمر والتحكم في الوقت والصوت في نافذة صغيرة."));
    box.append(mbtn("mm-main", isOpen() ? "النافذة مفتوحة ✔" : "افتح النافذة", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return openMini();
          case 1:
            refreshModal();
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }))));
    if (!canDoc()) box.append(el("p", "mm-note", canVideo() ? "على الجهاز ده النافذة العايمة بتعرض الشجرة والتايمر وزرار إيقاف/تشغيل بس. باقي التحكم من هنا." : isTouch() ? "المتصفح ده مش بيسمح بنافذة فوق التطبيقات، فهتظهر جوه الصفحة. عشان تذاكر من فيديو استخدم تقسيم الشاشة، لأن الخروج من المتصفح بيموّت الشجرة." : "المتصفح ده مش بيدعم النافذة اللي فوق البرامج، فهتفتح نافذة عادية."));
    if (isOpen() && mode === "video") box.append(videoControls());
    if (isOpen()) box.append(mbtn("mm-soft", "إغلاق النافذة", function () {
      closeMini();
      setTimeout(refreshModal, 100);
    }));
    var looks = card("شكل النافذة"),
      grid = el("div", "mm-themes");
    BGS.forEach(function (_ref6, i) {
      var _ref7 = _slicedToArray(_ref6, 3),
        name = _ref7[0],
        bg = _ref7[1],
        fg = _ref7[2];
      var b = mbtn("mm-theme" + (i === bgIdx ? " on" : ""), "", function () {
        bgIdx = cfg.theme = i;
        saveCfg();
        paint();
        refreshModal();
      });
      var dot = el("i", "", i === 0 ? "🌳" : "25");
      dot.style.background = bg;
      dot.style.color = fg;
      b.append(dot, name);
      grid.append(b);
    });
    looks.append(grid);
    box.append(looks);
    var vis = card("درجة الظهور والأنيميشن"),
      chips = el("div", "mm-chips");
    OPS.forEach(function (n) {
      return chips.append(mbtn("mm-chip" + (cfg.op === n ? " on" : ""), n + "%", function () {
        cfg.op = n;
        saveCfg();
        paint();
        refreshModal();
      }));
    });
    var anim = el("label", "mm-check"),
      cb = el("input");
    cb.type = "checkbox";
    cb.checked = cfg.anim;
    cb.onchange = function () {
      cfg.anim = cb.checked;
      saveCfg();
      paint();
    };
    anim.append(cb, document.createTextNode(" أنيميشن (الشجرة بتتمايل، التايمر بينبض، ظهور ناعم)"));
    vis.append(chips, anim, el("p", "mm-note", "المحتوى بيبهت للدرجة اللي تختارها وبيرجع واضح 100% أول ما تقرّب الماوس أو تلمسه. نافذة المتصفح نفسها مش بتتشفّف (قيد من المتصفح)."));
    box.append(vis);
    box.scrollTop = top;
  }
  function openModal() {
    var _document$getElementB2;
    (_document$getElementB2 = document.getElementById("miniModal")) === null || _document$getElementB2 === void 0 || _document$getElementB2.remove();
    if (!document.getElementById("miniModalCss")) {
      var st = el("style", "", MODAL_CSS);
      st.id = "miniModalCss";
      document.head.append(st);
    }
    var wrap = el("div"),
      box = el("div");
    wrap.id = "miniModal";
    wrap.dir = "rtl";
    box.id = "miniModalBox";
    wrap.append(box);
    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) wrap.remove();
    });
    document.body.append(wrap);
    if (animOn()) {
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
        transform: "translateY(24px)"
      }, {
        opacity: 1,
        transform: "none"
      }], {
        duration: 320,
        easing: "cubic-bezier(.2,.9,.3,1.1)",
        fill: "backwards"
      });
    }
    fillModal(box);
  }

  /* ---------------- زر داخل «حسابي» ---------------- */
  function addButton() {
    var accountBox = document.getElementById("acctBox");
    if (!accountBox || document.getElementById("openMiniPlayer")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.id = "openMiniPlayer";
    b.className = "big ghost";
    b.textContent = "🪟 غابتي المصغّرة";
    b.addEventListener("click", openModal);
    var closeButton = accountBox.querySelector('[data-act="close"]');
    if (closeButton) accountBox.insertBefore(b, closeButton);else accountBox.appendChild(b);
  }
  /* ---------------- زرار 🪟 في الشاشة الرئيسية (الهيدر جنب الحساب) ---------------- */
  // بيفتح نفس قايمة «غابتي المصغّرة» (فتح/إغلاق + الشكل + درجة الظهور) وبيبان له إطار أخضر لما النافذة تكون مفتوحة
  function syncHeaderBtn() {
    var b = document.getElementById("miniBtn");
    if (b) b.style.boxShadow = isOpen() ? "0 0 0 2px #9be07a" : "";
  }
  function addHeaderButton() {
    var acct = document.getElementById("acctBtn");
    if (!acct || document.getElementById("miniBtn")) return;
    var b = acct.cloneNode(false); // نفس شكل زرار الحساب
    b.id = "miniBtn";
    b.removeAttribute("data-act");
    b.textContent = "🪟";
    b.setAttribute("aria-label", "غابتي المصغّرة");
    b.addEventListener("click", openModal);
    acct.parentNode.insertBefore(b, acct);
    syncHeaderBtn();
  }
  new MutationObserver(function () {
    addButton();
    addHeaderButton();
  }).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
  addButton();
  addHeaderButton();
})();