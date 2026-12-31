/* غابتي — نسخة ES5 للمتصفحات القديمة (Chrome 44) */
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _createForOfIteratorHelper(e, t) { var _n2 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n2) { if (Array.isArray(e) || (_n2 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n2 && (e = _n2); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n2 = _n2.call(e); }, n: function n() { u = !0; var r = _n2.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n2.return; if (null != r && (r = r.call(_n2), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ---------- helpers & state ---------- */
var $ = function $(s) {
  return document.querySelector(s);
};
var esc = function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c];
  });
};
var KEY = 'forest-web-v1';
var def = function def() {
  return {
    sessions: [],
    tags: [{
      id: 't1',
      name: 'دراسة',
      color: '#56ccf2'
    }, {
      id: 't2',
      name: 'شغل',
      color: '#f2994a'
    }, {
      id: 't3',
      name: 'قراءة',
      color: '#bb6bd9'
    }, {
      id: 't4',
      name: 'رياضة',
      color: '#6fcf97'
    }],
    coins: 0,
    unlocked: ['oak'],
    species: 'oak',
    dur: 25,
    mode: 'down',
    tag: 't1',
    sound: 'none',
    grace: 10,
    active: null,
    qr: 'islam',
    qpos: {},
    pray: {
      city: 'cairo',
      method: 'egypt',
      auto: 'pause',
      lat: 30.0444,
      lng: 31.2357
    },
    pnotified: '',
    ppre: '',
    autoDl: 'wifi',
    yasin: {
      on: false,
      cur: null,
      t: 0,
      last: -1,
      auto: true,
      pick: -1
    }
  };
};
var S;
try {
  S = Object.assign(def(), JSON.parse(localStorage.getItem(KEY)) || {});
} catch (e) {
  S = def();
}
var save = function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
  try {
    window.fbPush && window.fbPush();
  } catch (e) {}
};
var COLORS = ['#e57373', '#f2994a', '#f2c94c', '#6fcf97', '#56ccf2', '#9b8cf2', '#bb6bd9', '#b0b0b0'];
var SP = {
  oak: {
    name: 'بر الوالدين',
    price: 0,
    kind: 'round',
    trunk: '#7a5230',
    c1: '#43a047',
    c2: '#2e7d32'
  },
  pine: {
    name: 'النهوض بالأمة',
    price: 60,
    kind: 'cone',
    trunk: '#6b4a2b',
    c1: '#2e8b57',
    c2: '#1f6a40'
  },
  cherry: {
    name: 'مصدر رزق طيب',
    price: 120,
    kind: 'round',
    trunk: '#6e4a3a',
    c1: '#f7b1ca',
    c2: '#e88bb0',
    petals: 1
  },
  palm: {
    name: 'زواج مبكر',
    price: 200,
    kind: 'palm',
    trunk: '#a07a45',
    c1: '#4caf50',
    c2: '#2e8b3a'
  },
  cactus: {
    name: 'عفّة',
    price: 300,
    kind: 'cactus',
    trunk: '#4f9d5d',
    c1: '#58a866',
    c2: '#3b7f49'
  },
  bamboo: {
    name: 'تحسين صورة المسلم',
    price: 450,
    kind: 'bamboo',
    trunk: '#9ccc4f',
    c1: '#6aa832',
    c2: '#4d8a22'
  }
};
S.unlocked = S.unlocked.filter(function (k) {
  return SP[k];
});
if (!S.unlocked.includes('oak')) S.unlocked.push('oak');
if (!SP[S.species]) S.species = 'oak';
S.sessions.forEach(function (x) {
  if (!SP[x.species]) x.species = 'oak';
});
var tab = 'focus',
  period = 'week',
  off = 0,
  newColor = COLORS[4],
  tickT = null,
  killT = null,
  pauseT = null,
  lastSec = -1;

/* ---------- tree drawing ---------- */
function shape(s, tr, c1, c2, dead) {
  var k = s.kind;
  if (k === 'round') {
    var o = "<rect x=\"93\" y=\"100\" width=\"14\" height=\"72\" rx=\"4\" fill=\"".concat(tr, "\"/>");
    if (dead) return o + "<path d=\"M100 122 L70 92 M100 112 L130 86 M100 100 L100 66\" stroke=\"".concat(tr, "\" stroke-width=\"6\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"70\" cy=\"92\" r=\"5\" fill=\"").concat(c2, "\"/><circle cx=\"130\" cy=\"86\" r=\"5\" fill=\"").concat(c2, "\"/>");
    o += "<circle cx=\"72\" cy=\"104\" r=\"28\" fill=\"".concat(c2, "\"/><circle cx=\"128\" cy=\"104\" r=\"28\" fill=\"").concat(c2, "\"/><circle cx=\"100\" cy=\"82\" r=\"40\" fill=\"").concat(c1, "\"/><circle cx=\"82\" cy=\"64\" r=\"21\" fill=\"").concat(c1, "\"/><circle cx=\"118\" cy=\"62\" r=\"20\" fill=\"").concat(c1, "\"/><circle cx=\"88\" cy=\"72\" r=\"11\" fill=\"#fff\" opacity=\".12\"/>");
    if (s.petals) o += [[78, 84], [118, 76], [100, 58], [134, 104], [66, 108], [100, 100]].map(function (p) {
      return "<circle cx=\"".concat(p[0], "\" cy=\"").concat(p[1], "\" r=\"4\" fill=\"#fff\" opacity=\".85\"/>");
    }).join('');
    return o;
  }
  if (k === 'cone') return "<rect x=\"95\" y=\"140\" width=\"10\" height=\"32\" rx=\"3\" fill=\"".concat(tr, "\"/><polygon points=\"100,95 44,152 156,152\" fill=\"").concat(c1, "\"/><polygon points=\"100,66 52,126 148,126\" fill=\"").concat(c2, "\"/><polygon points=\"100,34 60,96 140,96\" fill=\"").concat(c1, "\"/>");
  if (k === 'palm') {
    var _o = "<path d=\"M97 172 Q108 122 100 72\" stroke=\"".concat(tr, "\" stroke-width=\"12\" fill=\"none\" stroke-linecap=\"round\"/>");
    _o += [-85, -55, -25, 25, 55, 85].map(function (a) {
      return "<path d=\"M100 70 Q88 40 100 14 Q112 40 100 70Z\" fill=\"".concat(Math.abs(a) > 60 ? c2 : c1, "\" transform=\"rotate(").concat(a, " 100 70)\"/>");
    }).join('');
    return _o + "<circle cx=\"94\" cy=\"76\" r=\"5\" fill=\"#6b4a2b\"/><circle cx=\"106\" cy=\"78\" r=\"5\" fill=\"#6b4a2b\"/>";
  }
  if (k === 'cactus') return "<rect x=\"62\" y=\"100\" width=\"14\" height=\"40\" rx=\"7\" fill=\"".concat(c2, "\"/><rect x=\"62\" y=\"126\" width=\"34\" height=\"14\" rx=\"7\" fill=\"").concat(c2, "\"/><rect x=\"124\" y=\"82\" width=\"14\" height=\"38\" rx=\"7\" fill=\"").concat(c2, "\"/><rect x=\"104\" y=\"106\" width=\"34\" height=\"14\" rx=\"7\" fill=\"").concat(c2, "\"/><rect x=\"86\" y=\"58\" width=\"28\" height=\"114\" rx=\"14\" fill=\"").concat(c1, "\"/><path d=\"M100 62 V170\" stroke=\"").concat(c2, "\" stroke-width=\"2\" opacity=\".6\"/><circle cx=\"100\" cy=\"56\" r=\"7\" fill=\"").concat(dead ? '#a59a80' : '#ff7fa8', "\"/>");
  if (k === 'bamboo') {
    var st = [[78, 110], [100, 138], [122, 96]];
    var _o2 = '';
    st.forEach(function (a) {
      var x = a[0],
        h = a[1];
      _o2 += "<rect x=\"".concat(x - 5, "\" y=\"").concat(172 - h, "\" width=\"10\" height=\"").concat(h, "\" rx=\"4\" fill=\"").concat(tr, "\"/>");
      for (var y = 172 - h + 18; y < 168; y += 26) _o2 += "<rect x=\"".concat(x - 6, "\" y=\"").concat(y, "\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"").concat(c2, "\"/>");
      _o2 += "<ellipse cx=\"".concat(x + 14, "\" cy=\"").concat(172 - h + 20, "\" rx=\"13\" ry=\"5\" fill=\"").concat(c1, "\" transform=\"rotate(-25 ").concat(x + 14, " ").concat(172 - h + 20, ")\"/><ellipse cx=\"").concat(x - 14, "\" cy=\"").concat(172 - h + 40, "\" rx=\"13\" ry=\"5\" fill=\"").concat(c2, "\" transform=\"rotate(25 ").concat(x - 14, " ").concat(172 - h + 40, ")\"/>");
    });
    return _o2;
  }
  return '';
}
function treeSVG(key, p, dead, vb) {
  var s = SP[key] || SP.oak;
  var tr = s.trunk,
    c1 = s.c1,
    c2 = s.c2;
  if (dead) {
    tr = '#6b5a47';
    c1 = '#a59a80';
    c2 = '#8a7f66';
  }
  var ground = "<ellipse cx=\"100\" cy=\"175\" rx=\"60\" ry=\"10\" fill=\"".concat(dead ? '#7b6b52' : '#7a5a37', "\"/><ellipse cx=\"100\" cy=\"172\" rx=\"54\" ry=\"7\" fill=\"").concat(dead ? '#8f8264' : '#5fa84f', "\"/>");
  var body;
  if (p < 0.1 && !dead) body = "<path d=\"M100 172 L100 150\" stroke=\"#5fb760\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"89\" cy=\"148\" rx=\"11\" ry=\"6\" fill=\"#6fcf6f\" transform=\"rotate(-25 89 148)\"/><ellipse cx=\"111\" cy=\"146\" rx=\"11\" ry=\"6\" fill=\"#58b85a\" transform=\"rotate(25 111 146)\"/>";else {
    var k = 0.3 + 0.7 * Math.max(p, dead ? 0.3 : 0.1);
    if (!vb && !dead) body = "<g class=\"tg\" style=\"transform-origin:0 0;transform:translate(100px,172px) scale(".concat(k.toFixed(3), ") translate(-100px,-172px);transition:transform 1s linear\"><g class=\"tsw\"><g class=\"tsy\">").concat(shape(s, tr, c1, c2, dead), "</g></g></g>");else body = "<g transform=\"".concat(dead ? 'rotate(6 100 172) ' : '', "translate(100 172) scale(").concat(k.toFixed(3), ") translate(-100 -172)\">").concat(shape(s, tr, c1, c2, dead), "</g>");
  }
  return "<svg viewBox=\"".concat(vb || '0 0 200 190', "\" xmlns=\"http://www.w3.org/2000/svg\">").concat(ground).concat(body, "</svg>");
}

/* ---------- time helpers ---------- */
var dayKey = function dayKey(t) {
  var d = new Date(t);
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
};
var fmt = function fmt(ms) {
  var s = Math.max(0, Math.ceil(ms / 1000));
  var h = Math.floor(s / 3600),
    m = Math.floor(s % 3600 / 60),
    x = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(x).padStart(2, '0');
};
var fmtMin = function fmtMin(m) {
  return m >= 60 ? Math.floor(m / 60) + ' س ' + (m % 60 ? m % 60 + ' د' : '') : m + ' د';
};
var tagOf = function tagOf(id) {
  return S.tags.find(function (t) {
    return t.id === id;
  }) || {
    name: 'بدون تاج',
    color: '#8d8d8d'
  };
};
var okS = function okS() {
  return S.sessions.filter(function (x) {
    return x.ok;
  });
};
function toast(m) {
  var t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  $('#toast').appendChild(t);
  setTimeout(function () {
    return t.remove();
  }, 2800);
}

/* ---------- sound ---------- */
var AC = null,
  SN = null,
  SG = null;
/* مستوى صوت الخلفية (٠ لـ ١) – النافذة الصغيرة بتتحكم فيه */
var sndVol = function sndVol() {
  var _S$vol;
  return window.ghMuted ? 0 : Math.min(1, Math.max(0, (_S$vol = S.vol) !== null && _S$vol !== void 0 ? _S$vol : 1));
};
function applyVol() {
  var v = sndVol();
  try {
    au.volume = v;
    au.muted = !!window.ghMuted;
    yu.volume = v;
    yu.muted = !!window.ghMuted;
  } catch (e) {}
  if (SG) SG.gain.value = v;
}

/* ---------- offline audio store (IndexedDB blobs) ---------- */
var OFFK = new Set(),
  OFFU = {};
var ODB = null,
  offBusy = false;
function oOpen() {
  if (ODB) return Promise.resolve(true);
  return new Promise(function (res) {
    try {
      var r = indexedDB.open('forest-offline', 1);
      r.onupgradeneeded = function () {
        return r.result.createObjectStore('a', {
          keyPath: 'url'
        });
      };
      r.onsuccess = function () {
        ODB = r.result;
        res(true);
      };
      r.onerror = function () {
        return res(false);
      };
      r.onblocked = function () {
        return res(false);
      };
    } catch (e) {
      res(false);
    }
  });
}
function oKeys() {
  return oOpen().then(function (ok) {
    return new Promise(function (res) {
      if (!ok) return res();
      try {
        var r = ODB.transaction('a', 'readonly').objectStore('a').getAllKeys();
        r.onsuccess = function () {
          r.result.forEach(function (k) {
            return OFFK.add(k);
          });
          res();
        };
        r.onerror = function () {
          return res();
        };
      } catch (e) {
        res();
      }
    });
  });
}
function oPut(url, blob) {
  return new Promise(function (res, rej) {
    try {
      var t = ODB.transaction('a', 'readwrite');
      t.objectStore('a').put({
        url: url,
        blob: blob
      });
      t.oncomplete = function () {
        OFFK.add(url);
        res();
      };
      t.onerror = function () {
        return rej(t.error);
      };
      t.onabort = function () {
        return rej(t.error);
      };
    } catch (e) {
      rej(e);
    }
  });
}
function oGet(url) {
  return new Promise(function (res) {
    try {
      var r = ODB.transaction('a', 'readonly').objectStore('a').get(url);
      r.onsuccess = function () {
        return res(r.result ? r.result.blob : null);
      };
      r.onerror = function () {
        return res(null);
      };
    } catch (e) {
      res(null);
    }
  });
}
function oClear() {
  return new Promise(function (res) {
    try {
      var t = ODB.transaction('a', 'readwrite');
      t.objectStore('a').clear();
      t.oncomplete = function () {
        OFFK.clear();
        Object.values(OFFU).forEach(function (u) {
          return URL.revokeObjectURL(u);
        });
        for (var k in OFFU) delete OFFU[k];
        res();
      };
      t.onerror = function () {
        return res();
      };
    } catch (e) {
      res();
    }
  });
}
var ALT = {};
var altUrl = function altUrl(u) {
  return u.replace(/^\.\.\/audio\//, '../');
};
function resolveUrl(u) {
  if (OFFU[u]) return Promise.resolve(OFFU[u]);
  if (!OFFK.has(u)) return Promise.resolve(ALT[u] ? altUrl(u) : u);
  return oGet(u).then(function (b) {
    return b ? OFFU[u] = URL.createObjectURL(b) : ALT[u] ? altUrl(u) : u;
  });
}
var offReady = oKeys();
var OFFG = {
  bq: {
    n: 'سورة البقرة (إسلام عثمان + أحمد كاسب)',
    mb: 58,
    urls: function urls() {
      return BI.map(function (x) {
        return x.url;
      });
    }
  },
  ys: {
    n: 'سورة يس (١١ شيخ)',
    mb: 100,
    urls: function urls() {
      return YASIN.map(function (x) {
        return x.url;
      });
    }
  }
};
function offSheet() {
  var row = function row(k) {
    var g = OFFG[k],
      u = g.urls(),
      n = u.filter(function (x) {
        return OFFK.has(x);
      }).length;
    return "<div class=\"row\" style=\"cursor:default\"><span style=\"flex:1\">".concat(g.n, "<br><small class=\"muted\">حوالي ").concat(g.mb, " ميجا • ").concat(n === u.length ? '✔ منزّلة' : n + ' من ' + u.length, "</small></span>").concat(n === u.length ? '' : "<button class=\"sm\" data-act=\"offDl\" data-v=\"".concat(k, "\">تنزيل</button>"), "</div>");
  };
  sheet("<h2>📥 تنزيل للاستخدام بدون إنترنت</h2><p class=\"muted\">التلاوات بتتخزن على جهازك وبتشتغل من غير نت. (المواقيت والمؤقت والغابة والإحصائيات شغالين بدون نت أصلًا.)</p>".concat(row('bq')).concat(row('ys'), "<div class=\"row\" data-act=\"autoDl\">⚙️ تنزيل تلقائي: ").concat(AMODE[S.autoDl || 'wifi'], "</div><p class=\"muted\" style=\"margin:0 0 6px\">بينزّل الملفات الناقصة لوحده في الخلفية ويعيد المحاولة لو النت قطع. \"على الواي فاي بس\" بيمنع التنزيل على باقة الموبايل (لو المتصفح بيبلّغ بنوع الشبكة).</p><div id=\"offp\" class=\"muted\" style=\"margin:8px 0;min-height:20px\"></div><button class=\"big\" data-act=\"offDl\" data-v=\"all\">تنزيل الكل (حوالي ١٥٨ ميجا)</button><button class=\"big ghost\" data-act=\"offClear\">حذف التنزيلات</button><button class=\"big ghost\" data-act=\"close\">إغلاق</button>"));
}
function checkFiles() {
  return _checkFiles.apply(this, arguments);
}
function _checkFiles() {
  _checkFiles = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var all, ok, miss, odd, _iterator3, _step3, f, good, _i2, _arr2, u, r, L, _t2, _t3;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          try {
            YBAD.clear();
            localStorage.removeItem('forest-ybad');
          } catch (e) {}
          sheet('<h2>🔍 فحص ملفات الصوت</h2><p class="muted" id="chk">⏳ بفحص الملفات…</p>');
          all = [].concat(_toConsumableArray(BI.map(function (x) {
            return {
              u: x.url,
              n: 'البقرة – ' + RN[x.reciter] + ' – ' + x.name
            };
          })), _toConsumableArray(YASIN.map(function (x) {
            return {
              u: x.url,
              n: 'يس – ' + x.name,
              sz: x.sz
            };
          })));
          ok = 0;
          miss = [], odd = [];
          _iterator3 = _createForOfIteratorHelper(all);
          _context.p = 1;
          _iterator3.s();
        case 2:
          if ((_step3 = _iterator3.n()).done) {
            _context.n = 11;
            break;
          }
          f = _step3.value;
          good = false;
          _i2 = 0, _arr2 = [f.u, altUrl(f.u)];
        case 3:
          if (!(_i2 < _arr2.length)) {
            _context.n = 9;
            break;
          }
          u = _arr2[_i2];
          _context.p = 4;
          _context.n = 5;
          return fetch(u, {
            method: 'HEAD'
          });
        case 5:
          r = _context.v;
          if (!r.ok) {
            _context.n = 6;
            break;
          }
          good = true;
          L = +r.headers.get('content-length') || 0;
          if (f.sz && L && Math.abs(L - f.sz) > 2000) odd.push({
            n: f.n,
            L: L,
            sz: f.sz
          });
          if (u !== f.u) ALT[f.u] = 1;
          return _context.a(3, 9);
        case 6:
          _context.n = 8;
          break;
        case 7:
          _context.p = 7;
          _t2 = _context.v;
        case 8:
          _i2++;
          _context.n = 3;
          break;
        case 9:
          good ? ok++ : miss.push(f);
        case 10:
          _context.n = 2;
          break;
        case 11:
          _context.n = 13;
          break;
        case 12:
          _context.p = 12;
          _t3 = _context.v;
          _iterator3.e(_t3);
        case 13:
          _context.p = 13;
          _iterator3.f();
          return _context.f(13);
        case 14:
          sheet("<h2>🔍 نتيجة فحص ملفات الصوت</h2><p style=\"font-size:18px;font-weight:700;color:".concat(miss.length || odd.length ? 'var(--red)' : 'var(--leaf)', "\">").concat(miss.length || odd.length ? '❌' : '✔', " ").concat(ok, " من ").concat(all.length, " ملف موجود</p>").concat(odd.length ? "<p class=\"muted\">ملفات موجودة بس حجمها مختلف (غالبًا اترفعت ناقصة – ارفعها تاني):</p>".concat(odd.map(function (o) {
            return "<div class=\"row\" style=\"cursor:default\"><span style=\"flex:1\">".concat(esc(o.n), "<br><small class=\"muted\">على الموقع ").concat((o.L / 1048576).toFixed(1), " ميجا – المفروض ").concat((o.sz / 1048576).toFixed(1), " ميجا</small></span></div>");
          }).join('')) : '', "\n ").concat(miss.length ? "<p class=\"muted\">الملفات الناقصة (ارفعها جنب index.html في المستودع):</p>".concat(miss.map(function (f) {
            return "<div class=\"row\" style=\"cursor:default\"><span style=\"flex:1\">".concat(esc(f.n), "<br><small class=\"muted\" style=\"direction:ltr;display:block;text-align:left\">").concat(esc(altUrl(f.u)), "</small></span></div>");
          }).join('')) : odd.length ? '' : '<p class="muted">كل الملفات موجودة وبتشتغل.</p>', "\n <button class=\"big ghost\" data-act=\"close\">إغلاق</button>"));
        case 15:
          return _context.a(2);
      }
    }, _callee, null, [[4, 7], [1, 12, 13, 14]]);
  }));
  return _checkFiles.apply(this, arguments);
}
var offRound = 0,
  offTimer = null;
var mbf = function mbf(n) {
  return (n / 1048576).toFixed(1);
};
var AMODE = {
  off: 'مقفول',
  wifi: 'على الواي فاي بس',
  always: 'دايمًا'
};
/* تنزيل ملف واحد: مهلة لو الشبكة وقفت، إعادة محاولة، ومسار بديل، وتأكد إن الحجم كامل */
function fetchBlob(_x, _x2) {
  return _fetchBlob.apply(this, arguments);
}
function _fetchBlob() {
  _fetchBlob = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(u, onP) {
    var last, _loop2, _ret, _a;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _loop2 = /*#__PURE__*/_regenerator().m(function _loop2(_a) {
            var _loop3, _ret2, _i3, _arr3;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  _loop3 = /*#__PURE__*/_regenerator().m(function _loop3() {
                    var x, ac, tm, kick, r, total, rd, parts, got, o, b, _t4;
                    return _regenerator().w(function (_context2) {
                      while (1) switch (_context2.p = _context2.n) {
                        case 0:
                          x = _arr3[_i3];
                          ac = new AbortController();
                          kick = function kick() {
                            clearTimeout(tm);
                            tm = setTimeout(function () {
                              return ac.abort();
                            }, 30000);
                          };
                          _context2.p = 1;
                          kick();
                          _context2.n = 2;
                          return fetch(x, {
                            signal: ac.signal
                          });
                        case 2:
                          r = _context2.v;
                          if (r.ok) {
                            _context2.n = 3;
                            break;
                          }
                          throw new Error('HTTP ' + r.status);
                        case 3:
                          total = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length') || 0;
                          if (!(r.body && r.body.getReader)) {
                            _context2.n = 10;
                            break;
                          }
                          rd = r.body.getReader(), parts = [];
                          got = 0;
                        case 4:
                          _context2.n = 5;
                          return rd.read();
                        case 5:
                          o = _context2.v;
                          if (!o.done) {
                            _context2.n = 6;
                            break;
                          }
                          return _context2.a(3, 8);
                        case 6:
                          parts.push(o.value);
                          got += o.value.length;
                          kick();
                          onP && onP(got, total);
                        case 7:
                          _context2.n = 4;
                          break;
                        case 8:
                          clearTimeout(tm);
                          if (!(total && got < total)) {
                            _context2.n = 9;
                            break;
                          }
                          throw new Error('ملف ناقص');
                        case 9:
                          return _context2.a(2, {
                            v: {
                              v: new Blob(parts, {
                                type: 'audio/mpeg'
                              })
                            }
                          });
                        case 10:
                          _context2.n = 11;
                          return r.blob();
                        case 11:
                          b = _context2.v;
                          clearTimeout(tm);
                          if (!(total && b.size < total)) {
                            _context2.n = 12;
                            break;
                          }
                          throw new Error('ملف ناقص');
                        case 12:
                          return _context2.a(2, {
                            v: {
                              v: b
                            }
                          });
                        case 13:
                          _context2.p = 13;
                          _t4 = _context2.v;
                          clearTimeout(tm);
                          last = _t4;
                          if (!(navigator.onLine === false)) {
                            _context2.n = 14;
                            break;
                          }
                          throw _t4;
                        case 14:
                          return _context2.a(2);
                      }
                    }, _loop3, null, [[1, 13]]);
                  });
                  _i3 = 0, _arr3 = u.startsWith('../audio/') ? [u, altUrl(u)] : [u];
                case 1:
                  if (!(_i3 < _arr3.length)) {
                    _context3.n = 4;
                    break;
                  }
                  return _context3.d(_regeneratorValues(_loop3()), 2);
                case 2:
                  _ret2 = _context3.v;
                  if (!_ret2) {
                    _context3.n = 3;
                    break;
                  }
                  return _context3.a(2, _ret2.v);
                case 3:
                  _i3++;
                  _context3.n = 1;
                  break;
                case 4:
                  _context3.n = 5;
                  return new Promise(function (r) {
                    return setTimeout(r, 1500 * (_a + 1));
                  });
                case 5:
                  return _context3.a(2);
              }
            }, _loop2);
          });
          _a = 0;
        case 1:
          if (!(_a < 3)) {
            _context4.n = 4;
            break;
          }
          return _context4.d(_regeneratorValues(_loop2(_a)), 2);
        case 2:
          _ret = _context4.v;
          if (!_ret) {
            _context4.n = 3;
            break;
          }
          return _context4.a(2, _ret.v);
        case 3:
          _a++;
          _context4.n = 1;
          break;
        case 4:
          throw last;
        case 5:
          return _context4.a(2);
      }
    }, _callee2);
  }));
  return _fetchBlob.apply(this, arguments);
}
function autoOk() {
  var m = S.autoDl || 'wifi';
  if (m === 'off' || navigator.onLine === false) return false;
  if (m === 'always') return true;
  var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (c) {
    if (c.saveData || c.type === 'cellular') return false;
    if (!c.type && /^(slow-2g|2g|3g)$/.test(c.effectiveType || '')) return false;
  }
  return true;
}
function autoDlMaybe() {
  if (offBusy || !autoOk()) return;
  if (['bq', 'ys'].some(function (k) {
    return OFFG[k].urls().some(function (u) {
      return !OFFK.has(u);
    });
  })) offDownload('all', true);
}
function offDownload(_x3, _x4) {
  return _offDownload.apply(this, arguments);
}
function _offDownload() {
  _offDownload = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(which, auto) {
    var keys, urls, e, need, done, fail, setP, _loop4, i, retry, _t6;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          if (!offBusy) {
            _context6.n = 1;
            break;
          }
          if (!auto) toast('التنزيل شغّال دلوقتي ⏳');
          return _context6.a(2);
        case 1:
          if (!(navigator.onLine === false)) {
            _context6.n = 2;
            break;
          }
          if (!auto) toast('مفيش نت دلوقتي – هننزّل أول ما يرجع');
          return _context6.a(2);
        case 2:
          keys = which === 'all' ? S.yasin.on ? ['ys', 'bq'] : ['bq', 'ys'] : [which];
          urls = [];
          keys.forEach(function (k) {
            var _urls;
            return _callSpread((_urls = urls).push, _urls, _toConsumableArray(OFFG[k].urls()));
          });
          urls = _toConsumableArray(new Set(urls)).filter(function (u) {
            return !OFFK.has(u);
          });
          if (urls.length) {
            _context6.n = 3;
            break;
          }
          if (!auto) toast('كل حاجة منزّلة ✔');
          return _context6.a(2);
        case 3:
          _context6.n = 4;
          return oOpen();
        case 4:
          if (_context6.v) {
            _context6.n = 5;
            break;
          }
          if (!auto) toast('المتصفح مش بيسمح بالتخزين هنا');
          return _context6.a(2);
        case 5:
          _context6.p = 5;
          _context6.n = 6;
          return navigator.storage.estimate();
        case 6:
          e = _context6.v;
          need = keys.reduce(function (a, k) {
            return a + (OFFG[k].urls().some(function (x) {
              return !OFFK.has(x);
            }) ? OFFG[k].mb : 0);
          }, 0) * 1048576;
          if (!(e && e.quota && e.quota - (e.usage || 0) < need)) {
            _context6.n = 7;
            break;
          }
          if (!auto) toast('مساحة التخزين على الجهاز مش كفاية للتنزيل 💾');
          return _context6.a(2);
        case 7:
          _context6.n = 9;
          break;
        case 8:
          _context6.p = 8;
          _t6 = _context6.v;
        case 9:
          try {
            navigator.storage && navigator.storage.persist && navigator.storage.persist();
          } catch (e) {}
          offBusy = true;
          done = 0, fail = 0;
          setP = function setP(t) {
            var p = $('#offp');
            if (p) p.textContent = t;
          };
          _loop4 = /*#__PURE__*/_regenerator().m(function _loop4() {
            var pre, b, _t5;
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.p = _context5.n) {
                case 0:
                  pre = '⏳ بنزّل ' + (i + 1) + ' من ' + urls.length;
                  setP(pre + '…');
                  _context5.p = 1;
                  _context5.n = 2;
                  return fetchBlob(urls[i], function (g, t) {
                    return setP(pre + (t ? ' • ' + Math.round(g / t * 100) + '%' : ' • ' + mbf(g) + ' ميجا'));
                  });
                case 2:
                  b = _context5.v;
                  _context5.n = 3;
                  return oPut(urls[i], b);
                case 3:
                  done++;
                  _context5.n = 5;
                  break;
                case 4:
                  _context5.p = 4;
                  _t5 = _context5.v;
                  fail++;
                  if (!(navigator.onLine === false)) {
                    _context5.n = 5;
                    break;
                  }
                  fail += urls.length - i - 1;
                  return _context5.a(2, 1);
                case 5:
                  return _context5.a(2);
              }
            }, _loop4, null, [[1, 4]]);
          });
          i = 0;
        case 10:
          if (!(i < urls.length)) {
            _context6.n = 13;
            break;
          }
          return _context6.d(_regeneratorValues(_loop4()), 11);
        case 11:
          if (!_context6.v) {
            _context6.n = 12;
            break;
          }
          return _context6.a(3, 13);
        case 12:
          i++;
          _context6.n = 10;
          break;
        case 13:
          offBusy = false;
          if (!fail) {
            offRound = 0;
            toast(auto ? 'اتنزّلت التلاوات تلقائي ✔ بتشتغل بدون نت' : 'اتنزّلت ✔ دلوقتي بتشتغل بدون نت');
          } else {
            retry = autoOk() && offRound < 4;
            if (!auto || done) toast((done ? 'نزلت ' + done + ' وفاضل ' + fail + ' – ' : 'فشل التنزيل – ') + (retry ? 'هنعيد المحاولة لوحدنا 🔄' : 'اتأكد من النت وجرّب تاني'));
            if (retry) {
              clearTimeout(offTimer);
              offTimer = setTimeout(autoDlMaybe, 30000 * Math.pow(2, offRound++));
            }
          }
          if ($('#offp')) offSheet();
        case 14:
          return _context6.a(2);
      }
    }, _callee3, null, [[5, 8]]);
  }));
  return _offDownload.apply(this, arguments);
}
/* ---------- Quran audio (user-supplied files) ---------- */
var RN = {
  islam: 'إسلام عثمان',
  kasab: 'أحمد كاسب'
};
var RL = {
  islam: 'https://way2quran.com/ar/reciters/islam-othman?recitationSlug=hafs-an-asim',
  kasab: 'https://midad.com/recitation/271360'
};
function stallGuard(el, isOn, retry, skip) {
  var t = null,
    n = 0;
  var clr = function clr() {
    clearTimeout(t);
    t = null;
  };
  var arm = function arm() {
    if (t || !isOn()) return;
    t = setTimeout(function () {
      t = null;
      if (!isOn() || el.readyState >= 3) return;
      if (n++ < 1) retry();else {
        n = 0;
        skip();
      }
    }, 20000);
  };
  ['waiting', 'stalled', 'loadstart'].forEach(function (e) {
    return el.addEventListener(e, arm);
  });
  ['playing', 'canplay'].forEach(function (e) {
    return el.addEventListener(e, function () {
      clr();
      n = 0;
    });
  });
  el.addEventListener('pause', clr);
}
var au = new Audio();
au.preload = 'auto';
var qTok = 0,
  qFails = 0;
var BI = [{
  id: 'b-islam-1',
  reciter: 'islam',
  name: 'سورة البقرة – الجزء 1',
  url: '../audio/islam-0.mp3',
  builtin: true
}, {
  id: 'b-islam-2',
  reciter: 'islam',
  name: 'سورة البقرة – الجزء 2',
  url: '../audio/islam-1.mp3',
  builtin: true
}, {
  id: 'b-islam-3',
  reciter: 'islam',
  name: 'سورة البقرة – الجزء 3',
  url: '../audio/islam-2.mp3',
  builtin: true
}, {
  id: 'b-kasab-1',
  reciter: 'kasab',
  name: 'سورة البقرة – الجزء 1',
  url: '../audio/kasab-0.mp3',
  builtin: true
}, {
  id: 'b-kasab-2',
  reciter: 'kasab',
  name: 'سورة البقرة – الجزء 2',
  url: '../audio/kasab-1.mp3',
  builtin: true
}, {
  id: 'b-kasab-3',
  reciter: 'kasab',
  name: 'سورة البقرة – الجزء 3',
  url: '../audio/kasab-2.mp3',
  builtin: true
}];
var Q = {
  files: [].concat(BI),
  db: null
};
var qi = 0,
  qList = [],
  qOn = false;
function qSort() {
  Q.files.sort(function (a, b) {
    return a.name.localeCompare(b.name, undefined, {
      numeric: true
    });
  });
}
function qOpen() {
  return new Promise(function (res) {
    try {
      var r = indexedDB.open('forest-audio', 1);
      r.onupgradeneeded = function () {
        return r.result.createObjectStore('f', {
          keyPath: 'id'
        });
      };
      r.onsuccess = function () {
        Q.db = r.result;
        res(true);
      };
      r.onerror = function () {
        return res(false);
      };
      r.onblocked = function () {
        return res(false);
      };
    } catch (e) {
      res(false);
    }
  });
}
function qLoad() {
  return qOpen().then(function (ok) {
    return new Promise(function (res) {
      if (!ok) return res();
      try {
        var r = Q.db.transaction('f', 'readonly').objectStore('f').getAll();
        r.onsuccess = function () {
          Q.files = [].concat(_toConsumableArray(BI), _toConsumableArray(r.result.map(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              url: URL.createObjectURL(f.blob)
            });
          })));
          qSort();
          res();
        };
        r.onerror = function () {
          return res();
        };
      } catch (e) {
        res();
      }
    });
  });
}
function qAdd(r, list) {
  _toConsumableArray(list).forEach(function (f, i) {
    var rec = {
      id: r + '-' + Date.now() + '-' + i,
      reciter: r,
      name: f.name,
      blob: f
    };
    Q.files.push(_objectSpread(_objectSpread({}, rec), {}, {
      url: URL.createObjectURL(f)
    }));
    try {
      Q.db && Q.db.transaction('f', 'readwrite').objectStore('f').put(rec);
    } catch (e) {}
  });
  qSort();
  return Promise.resolve();
}
function qDel(id) {
  var f = Q.files.find(function (x) {
    return x.id === id;
  });
  if (!f || f.builtin) return;
  if (f) URL.revokeObjectURL(f.url);
  Q.files = Q.files.filter(function (x) {
    return x.id !== id;
  });
  try {
    Q.db && Q.db.transaction('f', 'readwrite').objectStore('f').delete(id);
  } catch (e) {}
}
function qFiles() {
  return S.qr === 'both' ? [].concat(_toConsumableArray(Q.files.filter(function (f) {
    return f.reciter === 'islam';
  })), _toConsumableArray(Q.files.filter(function (f) {
    return f.reciter === 'kasab';
  }))) : Q.files.filter(function (f) {
    return f.reciter === S.qr;
  });
}
function qPlay(t) {
  var tok = ++qTok;
  resolveUrl(qList[qi].url).then(function (src) {
    if (!qOn || tok !== qTok) return;
    au.src = src;
    au.addEventListener('loadedmetadata', function () {
      if (tok !== qTok) return;
      if (t) {
        try {
          au.currentTime = t;
        } catch (e) {}
      }
      au.play().catch(function () {});
    }, {
      once: true
    });
    au.load();
  });
}
function qStart() {
  qList = qFiles();
  if (!qList.length) {
    toast('ارفع ملفات التلاوة الأول من إعدادات الصوت 📖');
    return false;
  }
  var pos = S.qpos && S.qpos[S.qr] || {
    idx: 0,
    t: 0
  };
  qi = Math.min(pos.idx || 0, qList.length - 1);
  qOn = true;
  qPlay(pos.t || 0);
  return true;
}
au.onended = function () {
  if (!qOn) return;
  qi = (qi + 1) % qList.length;
  qPlay(0);
};
au.onerror = function () {
  if (!qOn) return;
  var u = qList[qi] && qList[qi].url;
  if (u && u.startsWith('../audio/') && !ALT[u] && !au.src.startsWith('blob:')) {
    ALT[u] = 1;
    au.src = altUrl(u);
    au.addEventListener('loadedmetadata', function () {
      return au.play().catch(function () {});
    }, {
      once: true
    });
    au.load();
    return;
  }
  qFails++;
  if (qList.length > 1 && qFails < qList.length) {
    toast('تعذّر تشغيل الجزء – بنكمّل اللي بعده ⏭');
    qi = (qi + 1) % qList.length;
    qPlay(0);
    return;
  }
  if (navigator.onLine === false && u && !OFFK.has(u)) {
    toast('مفيش نت والتلاوة دي مش منزّلة 📥');
    return;
  }
  toast('الملف ' + (u || '') + ' مش موجود في الموقع – جرّب "فحص ملفات الصوت" من الإعدادات 🔍');
};
au.addEventListener('playing', function () {
  qFails = 0;
});
stallGuard(au, function () {
  return qOn;
}, function () {
  toast('النت بطيء… بنعيد المحاولة 🔄');
  qPlay(au.currentTime || 0);
}, function () {
  toast('التحميل واقف – بنكمّل اللي بعده ⏭');
  qi = (qi + 1) % qList.length;
  qPlay(0);
});
function qSave() {
  if (!qOn) return;
  S.qpos = S.qpos || {};
  S.qpos[S.qr] = {
    idx: qi,
    t: au.currentTime || 0
  };
}
function qStop() {
  if (qOn) {
    qSave();
    qOn = false;
    save();
  }
  au.pause();
}
var qReady = qLoad();
function startSound(kind) {
  stopSound();
  applyVol();
  if (kind === 'none') return;
  if (kind === 'quran') {
    qStart();
    return;
  }
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume && AC.resume();
    SG = AC.createGain();
    SG.gain.value = sndVol();
    SG.connect(AC.destination);
    var n = AC.sampleRate * 2,
      buf = AC.createBuffer(1, n, AC.sampleRate),
      d = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < n; i++) {
      var w = Math.random() * 2 - 1;
      if (kind === 'rain') d[i] = w;else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
    var src = AC.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    var f = AC.createBiquadFilter();
    f.type = kind === 'rain' ? 'bandpass' : 'lowpass';
    f.frequency.value = kind === 'rain' ? 3200 : 420;
    var g = AC.createGain();
    g.gain.value = kind === 'rain' ? 0.12 : 0.25;
    src.connect(f);
    f.connect(g);
    g.connect(SG);
    src.start();
    var bi = null;
    if (kind === 'forest') bi = setInterval(function () {
      try {
        var o = AC.createOscillator(),
          og = AC.createGain(),
          t = AC.currentTime,
          b = 2200 + Math.random() * 1800;
        o.frequency.setValueAtTime(b, t);
        o.frequency.exponentialRampToValueAtTime(b * 1.4, t + .12);
        og.gain.setValueAtTime(0, t);
        og.gain.linearRampToValueAtTime(.05, t + .03);
        og.gain.linearRampToValueAtTime(0, t + .2);
        o.connect(og);
        og.connect(SG);
        o.start(t);
        o.stop(t + .22);
      } catch (e) {}
    }, 2600);
    SN = {
      src: src,
      bi: bi
    };
  } catch (e) {}
}
function stopSound() {
  qStop();
  if (SN) {
    try {
      SN.src.stop();
    } catch (e) {}
    if (SN.bi) clearInterval(SN.bi);
    SN = null;
  }
}
function chime(ok) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var notes = ok ? [523, 659, 784] : [330, 262];
    notes.forEach(function (f, i) {
      var o = AC.createOscillator(),
        g = AC.createGain(),
        t = AC.currentTime + i * .18;
      o.frequency.value = f;
      g.gain.setValueAtTime(.15, t);
      g.gain.exponentialRampToValueAtTime(.001, t + .5);
      o.connect(g);
      g.connect(AC.destination);
      o.start(t);
      o.stop(t + .5);
    });
  } catch (e) {}
}

/* ---------- prayer times (astronomical, offline) ---------- */
var CITIES = {
  cairo: ['القاهرة', 30.0444, 31.2357, 'Africa/Cairo'],
  alex: ['الإسكندرية', 31.2001, 29.9187, 'Africa/Cairo'],
  giza: ['الجيزة', 30.0131, 31.2089, 'Africa/Cairo'],
  mansoura: ['المنصورة', 31.0409, 31.3785, 'Africa/Cairo'],
  tanta: ['طنطا', 30.7865, 31.0004, 'Africa/Cairo'],
  zagazig: ['الزقازيق', 30.5877, 31.502, 'Africa/Cairo'],
  portsaid: ['بورسعيد', 31.2653, 32.3019, 'Africa/Cairo'],
  assiut: ['أسيوط', 27.1783, 31.1859, 'Africa/Cairo'],
  luxor: ['الأقصر', 25.6872, 32.6396, 'Africa/Cairo'],
  aswan: ['أسوان', 24.0889, 32.8998, 'Africa/Cairo'],
  makkah: ['مكة المكرمة', 21.3891, 39.8579, 'Asia/Riyadh'],
  madinah: ['المدينة المنورة', 24.4672, 39.6111, 'Asia/Riyadh'],
  riyadh: ['الرياض', 24.7136, 46.6753, 'Asia/Riyadh'],
  dubai: ['دبي', 25.2048, 55.2708, 'Asia/Dubai'],
  kuwait: ['الكويت', 29.3759, 47.9774, 'Asia/Kuwait'],
  doha: ['الدوحة', 25.2854, 51.531, 'Asia/Qatar'],
  amman: ['عمّان', 31.9454, 35.9284, 'Asia/Amman'],
  casa: ['الدار البيضاء', 33.5731, -7.5898, 'Africa/Casablanca'],
  custom: ['موقع مخصص (إحداثيات)', 0, 0, '']
};
var PMETH = {
  egypt: {
    n: 'الهيئة المصرية العامة للمساحة',
    f: 19.5,
    i: 17.5
  },
  uq: {
    n: 'أم القرى',
    f: 18.5,
    i: '90'
  },
  mwl: {
    n: 'رابطة العالم الإسلامي',
    f: 18,
    i: 17
  }
};
var PN = {
  fajr: 'الفجر',
  duha: 'الضحى',
  witr: 'الوتر',
  sunrise: 'الشروق',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء'
};
var PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
var brk = function brk() {
  return PRAYERS;
};
var RAD = Math.PI / 180,
  dsin = function dsin(x) {
    return Math.sin(x * RAD);
  },
  dcos = function dcos(x) {
    return Math.cos(x * RAD);
  },
  dtan = function dtan(x) {
    return Math.tan(x * RAD);
  },
  dasin = function dasin(x) {
    return Math.asin(x) / RAD;
  },
  dacos = function dacos(x) {
    return Math.acos(x) / RAD;
  },
  datan2 = function datan2(y, x) {
    return Math.atan2(y, x) / RAD;
  },
  dacot = function dacot(x) {
    return Math.atan(1 / x) / RAD;
  };
var fixA = function fixA(a) {
    return a - 360 * Math.floor(a / 360);
  },
  fixH = function fixH(h) {
    return h - 24 * Math.floor(h / 24);
  };
function julian(y, m, d) {
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  var A = Math.floor(y / 100),
    B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}
function sunPos(jd) {
  var D = jd - 2451545,
    g = fixA(357.529 + 0.98560028 * D),
    q = fixA(280.459 + 0.98564736 * D),
    L = fixA(q + 1.915 * dsin(g) + 0.02 * dsin(2 * g)),
    e = 23.439 - 0.00000036 * D,
    RA = datan2(dcos(e) * dsin(L), dcos(L)) / 15;
  return {
    decl: dasin(dsin(e) * dsin(L)),
    eqt: q / 15 - fixH(RA)
  };
}
function pCalc(y, m, d, lat, lng, mk) {
  var jd = julian(y, m, d) - lng / 360,
    M = PMETH[mk] || PMETH.egypt;
  var mid = function mid(t) {
    return fixH(12 - sunPos(jd + t).eqt);
  };
  var ang = function ang(a, t, ccw) {
    var dec = sunPos(jd + t).decl;
    var v = dacos((-dsin(a) - dsin(dec) * dsin(lat)) / (dcos(dec) * dcos(lat))) / 15;
    return mid(t) + (ccw ? -v : v);
  };
  var asrT = function asrT(t) {
    var dec = sunPos(jd + t).decl;
    return ang(-dacot(1 + dtan(Math.abs(lat - dec))), t, false);
  };
  var h = {
    fajr: ang(M.f, 5 / 24, true),
    sunrise: ang(0.833, 6 / 24, true),
    dhuhr: mid(12 / 24),
    asr: asrT(13 / 24),
    maghrib: ang(0.833, 18 / 24, false)
  };
  h.isha = M.i === '90' ? h.maghrib + 1.5 : ang(M.i, 18 / 24, false);
  h.duha = h.sunrise + 0.25;
  h.duhaE = h.dhuhr - 10 / 60;
  var o = {};
  for (var k in h) o[k] = Math.round((Date.UTC(y, m - 1, d) + (h[k] - lng / 15) * 3600000) / 60000) * 60000;
  return o;
}
function pLoc() {
  var c = S.pray.city;
  if (c === 'custom') return {
    lat: +S.pray.lat || 0,
    lng: +S.pray.lng || 0,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone
  };
  var x = CITIES[c] || CITIES.cairo;
  return {
    lat: x[1],
    lng: x[2],
    tz: x[3]
  };
}
function pDay(tz, ms) {
  var p = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  }).formatToParts(ms);
  var g = function g(t) {
    return +p.find(function (x) {
      return x.type === t;
    }).value;
  };
  return {
    y: g('year'),
    m: g('month'),
    d: g('day')
  };
}
var PC = {};
function pTimes(ms) {
  var L = pLoc(),
    D = pDay(L.tz, ms),
    key = D.y + '-' + D.m + '-' + D.d,
    ck = key + '|' + L.lat + '|' + L.lng + '|' + S.pray.method;
  return PC[ck] || (PC[ck] = {
    key: key,
    t: pCalc(D.y, D.m, D.d, L.lat, L.lng, S.pray.method)
  });
}
var witrOn = function witrOn() {
  return S.pray.witr !== false;
};
function witrAt(T, N) {
  var w = S.pray.witrAt || 'after';
  var t;
  if (w === 'last3') t = T.isha + (N.fajr - T.isha) * 2 / 3;else if (w === 'before') t = N.fajr - 30 * 60000;else t = T.isha + 15 * 60000;
  return Math.round(t / 60000) * 60000;
}
function pEvents() {
  var now = Date.now(),
    out = [];
  for (var _i = 0, _arr = [-1, 0, 1]; _i < _arr.length; _i++) {
    var d = _arr[_i];
    var T = pTimes(now + d * 864e5),
      N = pTimes(now + (d + 1) * 864e5);
    var _iterator = _createForOfIteratorHelper(brk()),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var k = _step.value;
        out.push({
          k: k,
          t: T.t[k],
          key: T.key + k
        });
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (witrOn()) out.push({
      k: 'witr',
      t: witrAt(T.t, N.t),
      key: T.key + 'witr'
    });
  }
  return out.filter(function (e) {
    return !isNaN(e.t);
  }).sort(function (a, b) {
    return a.t - b.t;
  });
}
var pToday = function pToday() {
  return pTimes(Date.now());
};
function pNext() {
  var now = Date.now(),
    e = pEvents().find(function (x) {
      return x.t > now;
    });
  return {
    k: e.k,
    t: e.t
  };
}
var pFmt = function pFmt(ms, tz) {
  return isNaN(ms) ? '—' : new Intl.DateTimeFormat('ar-EG', {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(ms);
};
var fmtHM = function fmtHM(ms) {
  var m = Math.max(0, Math.round(ms / 60000));
  return (m >= 60 ? Math.floor(m / 60) + ' س ' : '') + m % 60 + ' د';
};
function duhaNow(ms) {
  var T = pTimes(ms).t;
  return S.pray.duha !== false && !isNaN(T.duha) && !isNaN(T.duhaE) && ms >= T.duha && ms < T.duhaE;
}
function inMorning(ms) {
  var T = pTimes(ms).t;
  return !isNaN(T.fajr) && !isNaN(T.dhuhr) && ms >= T.fajr && ms < T.dhuhr;
}
function autoMins() {
  var n = pNext();
  return {
    m: Math.min(180, Math.floor((n.t - Date.now()) / 60000) - 5),
    n: n
  };
}
function syncAuto() {
  if (!S.autoDur || S.active) return;
  var r = autoMins(),
    ok = r.m >= 5;
  if (ok) S.dur = r.m;
  var tm = $('#tm'),
    tx = $('#autoTxt');
  if (tm && S.mode === 'down') tm.textContent = ok ? fmt(S.dur * 60000) : '—';
  if (tx) tx.textContent = ok ? 'المدة ' + S.dur + ' دقيقة – بتخلص قبل ' + PN[r.n.k] + ' بـ ٥ دقايق' : PN[r.n.k] + ' قريبة – مفيش وقت كفاية لجلسة (٥ دقايق على الأقل)';
}
function updateNp() {
  try {
    var el = $('#np');
    if (el) {
      var n = pNext(),
        L = pLoc();
      el.textContent = '🕌 ' + PN[n.k] + ' ' + pFmt(n.t, L.tz) + ' • بعد ' + fmtHM(n.t - Date.now());
    }
    var b = $('#bn');
    if (b) b.textContent = inMorning(Date.now()) ? '☀️ بونص الصبح ×2 شغّال – السولي كوين بتاعك هيتضاعف' : '';
    syncAuto();
  } catch (e) {}
}
var FADL = {
  fajr: {
    t: 'ركعتا سنة الفجر خير من الدنيا وما فيها، ومن صلّى الصبح في جماعة فكأنما صلّى الليل كله.',
    s: 'مسلم'
  },
  witr: {
    t: 'الوتر وقته من بعد صلاة العشاء لحد طلوع الفجر، وأقله ركعة، واجعلوا آخر صلاتكم بالليل وترًا.',
    s: 'أبو داود والترمذي، ومتفق عليه'
  },
  duha: {
    t: 'ركعتا الضحى تجزئان عن الصدقة اللي على كل مفصل في جسمك كل يوم.',
    s: 'مسلم'
  },
  dhuhr: {
    t: 'الصلوات الخمس بتمحو الخطايا، زي نهر قدام بيت حد بيغتسل منه كل يوم خمس مرات فلا يبقى من الدرن شيء.',
    s: 'متفق عليه'
  },
  asr: {
    t: 'من صلّى البردين (الفجر والعصر) دخل الجنة، ومن فاتته العصر فكأنه خسر أهله وماله.',
    s: 'متفق عليه'
  },
  maghrib: {
    t: 'الصلوات الخمس والجمعة إلى الجمعة مكفّرات لما بينهن ما دامت الكبائر مجتنَبة.',
    s: 'مسلم'
  },
  isha: {
    t: 'من صلّى العشاء في جماعة فكأنما قام نصف الليل.',
    s: 'مسلم'
  }
};
var TABKIR = [{
  t: 'لو يعلم الناس ما في التبكير إلى الصلاة (التهجير) لاستبقوا إليه.',
  s: 'متفق عليه'
}, {
  t: 'أحب الأعمال إلى الله الصلاة في وقتها، وبعدها بر الوالدين.',
  s: 'متفق عليه'
}, {
  t: 'من ذهب إلى المسجد في الصباح أو المساء أعدّ الله له نُزلًا في الجنة كلما ذهب.',
  s: 'متفق عليه'
}];
var tabkirTip = function tabkirTip(k) {
  return TABKIR[(new Date().getDate() + Math.max(0, brk().indexOf(k))) % TABKIR.length];
};
function banner(t, b, src, tip) {
  document.querySelectorAll('.banner').forEach(function (x) {
    return x.remove();
  });
  var d = document.createElement('div');
  d.className = 'banner';
  d.innerHTML = "<button class=\"bx\" aria-label=\"إغلاق\">✕</button><b>".concat(esc(t), "</b><p>").concat(esc(b)).concat(src ? " <small>(".concat(esc(src), ")</small>") : '', "</p>").concat(tip ? "<p class=\"tip\">⏰ التبكير: ".concat(esc(tip.t), " <small>(").concat(esc(tip.s), ")</small></p>") : '');
  d.querySelector('.bx').onclick = function () {
    return d.remove();
  };
  $('#toast').appendChild(d);
  setTimeout(function () {
    return d.remove();
  }, 45000);
}
function notify(title, body) {
  try {
    if (window.Notification && Notification.permission === 'granted') new Notification(title, {
      body: body,
      lang: 'ar',
      dir: 'rtl'
    });
  } catch (e) {}
  if (document.hidden) document.title = '🕌 ' + title;
}
var preMin = function preMin() {
  return S.pray.pre === undefined ? 10 : S.pray.pre;
};
function remind(k, pre) {
  var nm = PN[k],
    tip = tabkirTip(k);
  var w = k === 'duha' || k === 'witr' ? 'وقت' : 'أذان';
  chime(true);
  notify('قرّب ' + w + ' ' + nm, 'باقي ' + pre + ' دقايق – جهّز نفسك وبكّر للصلاة 🕌');
  if (S.active && !S.active.pausedAt) toast('قرّب ' + w + ' ' + nm + ' – باقي ' + pre + ' دقايق 🕌');else banner('قرّب ' + w + ' ' + nm + ' 🕌', 'باقي ' + pre + ' دقايق. جهّز نفسك للوضوء وبكّر للصلاة.', '', tip);
}
function onAdhan(k) {
  var nm = PN[k],
    ttl = k === 'duha' ? 'بريك الصبح – صلاة الضحى ☀️' : k === 'witr' ? 'بريك الوتر 🌙 – صلّي ركعة أو أكتر' : 'حان وقت صلاة ' + nm + ' 🕌',
    f = FADL[k],
    tip = tabkirTip(k);
  chime(true);
  notify(ttl, f.t);
  var a = S.active;
  var body = "<p class=\"muted\">".concat(f.t, " <small>(").concat(f.s, ")</small></p><p class=\"muted\" style=\"color:var(--leaf)\">⏰ ").concat(tip.t, " <small>(").concat(tip.s, ")</small></p>");
  if (!a || a.pausedAt || S.pray.auto === 'off') {
    banner(ttl, f.t, f.s, tip);
    return;
  }
  if (S.pray.auto === 'pause') {
    pauseRun();
    sheet("<h2 style=\"font-size:20px\">".concat(ttl, "</h2><p class=\"muted\">وقفت الجلسة والشجرة في أمان. صلّي وارجع دوس استئناف (الحد الأقصى ٣٠ دقيقة).</p>").concat(body, "<button class=\"big\" data-act=\"close\">تمام، رايح أصلّي</button><button class=\"big ghost\" data-act=\"resume\">كمّل التركيز دلوقتي</button>"), true);
  } else {
    sheet("<h2 style=\"font-size:20px\">".concat(ttl, "</h2><p class=\"muted\">تحب توقّف الجلسة وتصلّي؟</p>").concat(body, "<button class=\"big\" data-act=\"pause\">أيوه، بريك للصلاة</button><button class=\"big ghost\" data-act=\"close\">أكمّل التركيز</button>"), true);
  }
}
function prayerWatch() {
  try {
    updateNp();
    var now = Date.now(),
      pre = preMin();
    var _iterator2 = _createForOfIteratorHelper(pEvents()),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var e = _step2.value;
        if (now >= e.t && now < e.t + 5 * 60000 && S.pnotified !== e.key) {
          S.pnotified = e.key;
          save();
          onAdhan(e.k);
          break;
        }
        if (pre > 0 && now >= e.t - pre * 60000 && now < e.t && S.ppre !== e.key) {
          S.ppre = e.key;
          save();
          remind(e.k, Math.max(1, Math.round((e.t - now) / 60000)));
          break;
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  } catch (e) {}
}
document.addEventListener('visibilitychange', function () {
  if (!document.hidden && !S.active) document.title = 'غابتي – تركيز وإنتاجية';
});
function vPray() {
  var loc = pLoc(),
    T = pToday(),
    n = pNext(),
    c = S.pray;
  var rows = ['fajr', 'sunrise'].concat(_toConsumableArray(S.pray.duha === false ? [] : ['duha']), ['dhuhr', 'asr', 'maghrib', 'isha']).map(function (k) {
    return "<div class=\"setrow\" style=\"padding:10px 12px;border-radius:14px;margin:6px 0;".concat(n.k === k ? 'background:rgba(155,224,122,.18);font-weight:800' : 'background:rgba(0,0,0,.18)', "\"><span>").concat(k === 'duha' ? 'الضحى (أي وقت في البريك)' : PN[k]).concat(n.k === k ? ' ← الجاية' : '', "</span><span>").concat(k === 'duha' ? pFmt(T.t.duha, loc.tz) + ' – ' + pFmt(T.t.duhaE, loc.tz) : pFmt(T.t[k], loc.tz), "</span></div>");
  }).join('') + function () {
    if (!witrOn()) return '';
    var w = pEvents().find(function (e) {
      return e.k === 'witr' && e.t > Date.now();
    });
    return w ? "<div class=\"setrow\" style=\"padding:10px 12px;border-radius:14px;margin:6px 0;".concat(n.k === 'witr' ? 'background:rgba(155,224,122,.18);font-weight:800' : 'background:rgba(0,0,0,.18)', "\"><span>الوتر (من العشاء للفجر)").concat(n.k === 'witr' ? ' ← الجاية' : '', "</span><span>").concat(pFmt(w.t, loc.tz), "</span></div>") : '';
  }();
  return "<div class=\"card\" style=\"text-align:center\"><div class=\"muted\">الصلاة الجاية</div><div style=\"font-size:26px;font-weight:800\">".concat(PN[n.k], " ").concat(pFmt(n.t, loc.tz), "</div><div style=\"color:var(--leaf)\">بعد ").concat(fmtHM(n.t - Date.now()), "</div></div>\n <div class=\"card\"><h2>مواقيت النهارده</h2>").concat(rows, "<p class=\"muted\">☀️ بونص ×2 على السولي كوين لو بدأت الجلسة من الفجر لحد الظهر، وصلاة الضحى مش لها وقت محدد: صلّيها في أي بريك من بعد الشروق بربع ساعة لحد قبل الظهر بـ ١٠ دقايق، وبريك الوتر في الفترة بين العشاء والفجر.</p><p class=\"muted\">الحساب فلكي وبيشتغل من غير نت، وممكن يختلف دقيقة أو اتنين عن التقويم الرسمي، فراجعه مع مسجد منطقتك.</p></div>\n <div class=\"card\"><h2>فضل صلاة ").concat(n.k === 'duha' ? 'الضحى' : PN[n.k], "</h2><p style=\"line-height:1.8;margin:6px 0\">").concat(FADL[n.k].t, "</p><p class=\"muted\">(").concat(FADL[n.k].s, ")</p></div>\n <div class=\"card\"><h2>فضل التبكير للصلاة ⏰</h2>").concat(TABKIR.map(function (x) {
    return "<p style=\"line-height:1.8;margin:8px 0\">• ".concat(x.t, " <span class=\"muted\">(").concat(x.s, ")</span></p>");
  }).join(''), "<p class=\"muted\">النصوص مصاغة بالمعنى، فراجع الأصل أو اسأل أهل العلم.</p></div>\n <div class=\"card\"><h2>الإعدادات</h2>\n  <div class=\"setrow\"><span>المدينة</span><select id=\"pcity\">").concat(Object.entries(CITIES).map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      k = _ref2[0],
      v = _ref2[1];
    return "<option value=\"".concat(k, "\" ").concat(c.city === k ? 'selected' : '', ">").concat(v[0], "</option>");
  }).join(''), "</select></div>\n  ").concat(c.city === 'custom' ? "<div class=\"setrow\"><span>خط العرض / الطول</span><span><input type=\"text\" id=\"plat\" value=\"".concat(c.lat, "\" style=\"width:84px;display:inline-block;margin:0\" inputmode=\"decimal\"> <input type=\"text\" id=\"plng\" value=\"").concat(c.lng, "\" style=\"width:84px;display:inline-block;margin:0\" inputmode=\"decimal\"></span></div>") : '', "\n  <div class=\"setrow\"><span>طريقة الحساب</span><select id=\"pmeth\">").concat(Object.entries(PMETH).map(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 2),
      k = _ref4[0],
      v = _ref4[1];
    return "<option value=\"".concat(k, "\" ").concat(c.method === k ? 'selected' : '', ">").concat(v.n, "</option>");
  }).join(''), "</select></div>\n  <div class=\"setrow\"><span>وقت الأذان أثناء الجلسة</span><select id=\"pauto\"><option value=\"pause\" ").concat(c.auto === 'pause' ? 'selected' : '', ">وقّف الجلسة تلقائي</option><option value=\"ask\" ").concat(c.auto === 'ask' ? 'selected' : '', ">اسألني</option><option value=\"off\" ").concat(c.auto === 'off' ? 'selected' : '', ">تنبيه بس</option></select></div>\n  <div class=\"setrow\"><span>تذكير صلاة الضحى في البريك (أي وقت من الصبح)</span><select id=\"pduha\"><option value=\"1\" ").concat(c.duha !== false ? 'selected' : '', ">شغّال</option><option value=\"0\" ").concat(c.duha === false ? 'selected' : '', ">مقفول</option></select></div>\n  ").concat(YASIN.length ? "<div class=\"setrow\"><span>تلاوة سورة يس في بريك المذاكرة (اختياري)</span><select id=\"pyasin\"><option value=\"0\" ".concat(!S.yasin.on ? 'selected' : '', ">مقفول</option><option value=\"1\" ").concat(S.yasin.on ? 'selected' : '', ">شغّال</option></select></div><div class=\"setrow\"><span>تشغيل يس تلقائي أول البريك</span><select id=\"pyauto\"><option value=\"1\" ").concat(S.yasin.auto !== false ? 'selected' : '', ">تلقائي</option><option value=\"0\" ").concat(S.yasin.auto === false ? 'selected' : '', ">أنا أشغّله بنفسي</option></select></div>") : '', "\n  <div class=\"setrow\"><span>بريك الوتر (بين العشاء والفجر)</span><select id=\"pwitr\"><option value=\"1\" ").concat(witrOn() ? 'selected' : '', ">شغّال</option><option value=\"0\" ").concat(!witrOn() ? 'selected' : '', ">مقفول</option></select></div>\n  ").concat(witrOn() ? "<div class=\"setrow\"><span>وقت بريك الوتر</span><select id=\"pwat\">".concat([['after', 'بعد العشاء بـ ١٥ دقيقة'], ['last3', 'الثلث الأخير من الليل'], ['before', 'قبل الفجر بـ ٣٠ دقيقة']].map(function (o) {
    return "<option value=\"".concat(o[0], "\" ").concat((S.pray.witrAt || 'after') === o[0] ? 'selected' : '', ">").concat(o[1], "</option>");
  }).join(''), "</select></div>") : '', "\n  <div class=\"setrow\"><span>تنبيه قبل الأذان</span><select id=\"ppre\">").concat([[0, 'إيقاف'], [5, '٥ دقايق'], [10, '١٠ دقايق'], [15, '١٥ دقيقة']].map(function (o) {
    return "<option value=\"".concat(o[0], "\" ").concat(preMin() === o[0] ? 'selected' : '', ">").concat(o[1], "</option>");
  }).join(''), "</select></div>\n  <div class=\"setrow\"><span>إشعارات المتصفح</span><button class=\"sm\" data-act=\"notif\">تفعيل</button></div>\n  <div class=\"setrow\"><span>جرّب التنبيه</span><button class=\"sm\" data-act=\"testNotif\">تجربة</button></div>\n  <p class=\"muted\">سيب التاب مفتوح عشان التنبيه يوصل في معاده. وفي أي وقت تقدر تدوس \"بريك للصلاة\" أثناء الجلسة.</p>\n </div>");
}
function pauseRun() {
  var a = S.active;
  if (!a || a.pausedAt) return;
  a.pausedAt = Date.now();
  delete a.leftAt;
  clearTimeout(killT);
  stopSound();
  wakeOff();
  document.title = '⏸ غابتي';
  clearTimeout(pauseT);
  pauseT = setTimeout(function () {
    if (S.active && S.active.pausedAt) finish(false);
  }, 30 * 60000);
  save();
  render();
}
function resumeRun() {
  var a = S.active;
  if (!a || !a.pausedAt) return;
  a.start += Date.now() - a.pausedAt;
  delete a.pausedAt;
  clearTimeout(pauseT);
  lastSec = -1;
  save();
  startSound(S.sound);
  render();
  tick();
  wakeOn();
}

/* ---------- Surah Yasin during breaks (optional) ---------- */
var YASIN = [{
  "name": "هزاع البلوشي",
  "url": "../audio/yasin-1.mp3"
}, {
  "name": "أحمد بن طالب",
  "url": "../audio/yasin-2.mp3"
}, {
  "name": "د. عبدالله القرافي",
  "url": "../audio/yasin-3.mp3"
}, {
  "name": "أحمد حمادي",
  "url": "../audio/yasin-4.mp3"
}, {
  "name": "محمد عبادة",
  "url": "../audio/yasin-5.mp3"
}, {
  "name": "ناصر القطامي",
  "url": "../audio/yasin-6.mp3"
}, {
  "name": "حسين العزام",
  "url": "../audio/yasin-7.mp3"
}, {
  "name": "سلمان عبيد المطيري",
  "url": "../audio/yasin-8.mp3"
}, {
  "name": "أحمد النفيس",
  "url": "../audio/yasin-9.mp3",
  "sz": 7895809
}, {
  "name": "أحمد كاسب",
  "url": "../audio/yasin-10.mp3",
  "sz": 7166471
}, {
  "name": "د. أحمد العربي",
  "url": "../audio/yasin-11.mp3",
  "sz": 11604361
}];
var yu = new Audio();
yu.preload = 'auto';
var yOn = false,
  yLast = 0,
  yUrl = '',
  yReady = null,
  yWait = false;
var YBAD = new Set();
try {
  localStorage.removeItem('forest-ybad');
} catch (e) {}
var ySaveBad = function ySaveBad() {};
function yDiag(c, src, ec) {
  var y = YASIN[c],
    nm = y.name,
    fn = y.url.replace('audio/', '');
  toast('تعذّر تشغيل ' + nm + ' – بنختار شيخ تاني 🔄');
  if (!src || src.startsWith('blob:')) return;
  fetch(src, {
    method: 'HEAD'
  }).then(function (r) {
    var L = +r.headers.get('content-length') || 0;
    if (!r.ok) banner('ملف ' + nm + ' مش موجود على الموقع (الحالة ' + r.status + ')', 'اتأكد إنه مرفوع في فولدر audio باسم ' + fn + ' بالظبط.');else banner('ملف ' + nm + ' موجود بس الجهاز مش قادر يشغّله', 'كود الخطأ ' + ec + (L ? ' – حجم الملف على الموقع ' + (L / 1048576).toFixed(1) + ' ميجا' : '') + (y.sz && L && Math.abs(L - y.sz) > 2000 ? ' (المفروض ' + (y.sz / 1048576).toFixed(1) + ' ميجا – غالبًا اترفع ناقص، ارفعه تاني)' : '') + '.');
  }).catch(function () {
    return banner('تعذّر تشغيل ' + nm, 'ممكن النت واقف أو الملف مش مرفوع (' + fn + ').');
  });
}
yu.onerror = function () {
  if (!(S.rest && S.yasin.on)) return;
  var u = yUrl;
  if (u && u.startsWith('../audio/') && !ALT[u] && !yu.src.startsWith('blob:')) {
    ALT[u] = 1;
    yu.src = altUrl(u);
    yu.load();
    yReady = Promise.resolve();
    yPlay();
    return;
  }
  var c = S.yasin.cur;
  if (c != null && YASIN[c]) {
    if (navigator.onLine !== false) {
      YBAD.add(c);
      ySaveBad();
      yDiag(c, yu.src, yu.error ? yu.error.code : 0);
    } else toast('مفيش نت والملف ده مش منزّل – بنختار شيخ منزّل 📥');
    S.yasin.cur = null;
    S.yasin.t = 0;
    yOn = false;
    yUrl = '';
    save();
    yStart(true, true);
  }
};
function showName(n) {
  var d = document.createElement('div');
  d.className = 'yname';
  d.innerHTML = "<div><small>🎧 سورة يس</small><b>".concat(esc(n), "</b></div>");
  document.body.appendChild(d);
  setTimeout(function () {
    return d.remove();
  }, 700);
}
function yUI() {
  var b = $('#ybox');
  if (!b) return;
  if (!(S.rest && S.yasin.on && YASIN.length)) {
    b.innerHTML = '';
    return;
  }
  var c = S.yasin.cur,
    pk = S.yasin.pick >= 0 ? S.yasin.pick : -1,
    nm = c != null && YASIN[c] ? YASIN[c].name : pk >= 0 && YASIN[pk] ? YASIN[pk].name : '🎲 عشوائي';
  b.innerHTML = "<div class=\"card\" style=\"text-align:center\"><div class=\"muted\">🎧 سورة يس</div><div style=\"font-size:20px;font-weight:800;margin:4px 0\">".concat(esc(nm), "</div>").concat(c != null && S.yasin.t > 5 && !yOn ? "<div class=\"muted\" style=\"margin:2px 0 6px\">⏯ هتكمل من ".concat(Math.floor(S.yasin.t / 60), ":").concat(String(Math.floor(S.yasin.t % 60)).padStart(2, '0'), "</div>") : '').concat(yWait ? '<div class="muted" style="margin:2px 0 6px">⏳ جاري التحميل… (بيبدأ لوحده أول ما يجهز)</div>' : '', "<button class=\"sm\" data-act=\"ytoggle\">").concat(yOn ? '⏸ إيقاف مؤقت' : '▶ شغّل', "</button> <button class=\"sm\" data-act=\"ynext\">⏭ شيخ تاني</button>").concat(c != null ? ' <button class="sm" data-act="yrestart">🔄 من الأول</button>' : '', "<div style=\"margin-top:8px\"><select id=\"ypick\" style=\"max-width:100%\"><option value=\"-1\" ").concat(pk < 0 ? 'selected' : '', ">🎲 شيخ عشوائي</option>").concat(YASIN.map(function (y, i) {
    return "<option value=\"".concat(i, "\" ").concat(pk === i ? 'selected' : '', ">").concat(esc(y.name), "</option>");
  }).join(''), "</select></div></div>");
  var sel = b.querySelector('#ypick');
  if (sel) sel.onchange = function () {
    var v = +sel.value;
    S.yasin.pick = v;
    if (v >= 0 && S.yasin.cur !== v) {
      S.yasin.cur = v;
      S.yasin.t = 0;
      yu.pause();
      yOn = false;
      yUrl = '';
      save();
      yStart(true);
    } else save();
  };
}
yu.addEventListener('waiting', function () {
  if (S.rest && S.yasin.on) {
    yWait = true;
    yUI();
  }
});
yu.addEventListener('loadstart', function () {
  if (S.rest && S.yasin.on) {
    yWait = true;
    yUI();
  }
});
yu.addEventListener('playing', function () {
  yWait = false;
  yUI();
});
stallGuard(yu, function () {
  return S.rest && S.yasin.on && S.yasin.cur != null;
}, function () {
  toast('النت بطيء… بنعيد المحاولة 🔄');
  S.yasin.t = yu.currentTime || S.yasin.t || 0;
  yu.load();
  yPlay();
}, function () {
  toast('التحميل واقف – بنجرّب شيخ تاني ⏭');
  S.yasin.last = S.yasin.cur;
  S.yasin.cur = null;
  S.yasin.t = 0;
  yu.pause();
  yOn = false;
  yUrl = '';
  save();
  yStart(true, true);
});
yu.addEventListener('canplay', function () {
  if (yWait && !yu.paused) {
    yWait = false;
    yUI();
  }
});
function yPlay() {
  applyVol();
  var go = function go() {
    try {
      if (S.yasin.t > 0) yu.currentTime = S.yasin.t;
    } catch (e) {}
    yu.play().then(function () {
      yOn = true;
      yUI();
    }, function () {
      yOn = false;
      yUI();
    });
  };
  (yReady || Promise.resolve()).then(function () {
    if (yu.readyState >= 1) go();else yu.addEventListener('loadedmetadata', go, {
      once: true
    });
  });
}
function yStart(force, rand) {
  if (!S.yasin.on || !YASIN.length) return;
  if (!force && S.yasin.auto === false) {
    yUI();
    return;
  }
  var c = S.yasin.cur;
  if (c == null || !YASIN[c] || YBAD.has(c)) {
    var base = YASIN.map(function (_, i) {
      return i;
    }).filter(function (i) {
      return !YBAD.has(i);
    });
    if (navigator.onLine === false) {
      var d = base.filter(function (i) {
        return OFFK.has(YASIN[i].url);
      });
      if (!d.length) {
        toast('مفيش نت ومفيش تلاوات منزّلة – نزّلها من الإعدادات 📥');
        return;
      }
      base = d;
    }
    var pool = base.filter(function (i) {
        return i !== S.yasin.last;
      }),
      arr = pool.length ? pool : base;
    if (!arr.length) {
      toast('مفيش ملفات يس شغالة – جرّب "فحص ملفات الصوت" 🔍');
      return;
    }
    var pk = S.yasin.pick;
    c = !rand && pk >= 0 && YASIN[pk] && !YBAD.has(pk) ? pk : arr[Math.floor(Math.random() * arr.length)];
    S.yasin.cur = c;
    S.yasin.t = 0;
    save();
  }
  showName(YASIN[c].name);
  if (yUrl !== YASIN[c].url) {
    var want = YASIN[c].url;
    yUrl = want;
    yReady = resolveUrl(want).then(function (u) {
      if (yUrl === want) {
        yu.src = u;
        yu.load();
      }
    });
  }
  yUI();
  setTimeout(function () {
    if (S.rest && !yOn) yPlay();
  }, 500);
}
function yStop() {
  if (S.yasin.cur != null && !yu.ended && yu.currentTime > 0) {
    S.yasin.t = yu.currentTime;
  }
  yu.pause();
  yOn = false;
  save();
  yUI();
}
yu.onended = function () {
  S.yasin.last = S.yasin.cur;
  S.yasin.cur = null;
  S.yasin.t = 0;
  yOn = false;
  save();
  yUI();
};
yu.ontimeupdate = function () {
  if (yOn && Date.now() - yLast > 2000) {
    yLast = Date.now();
    S.yasin.t = yu.currentTime;
    save();
  }
};

/* ---------- study break (5/10/15/20 min) ---------- */
var restT = null;
var RESTS = [5, 10, 15, 20];
function restSheet() {
  sheet("<h2>☕ بريك المذاكرة</h2><p class=\"muted\">اختار مدة البريك:</p>\n ".concat(duhaNow(Date.now()) ? "<p class=\"muted\">☀️ دلوقتي وقت الضحى (لحد ".concat(pFmt(pToday().t.duhaE, pLoc().tz), ") – ممكن تصلّيها في أي بريك.</p>") : '', "\n <div class=\"chips\">").concat(RESTS.map(function (m) {
    return "<button class=\"chip\" data-act=\"rest\" data-v=\"".concat(m, "\" style=\"").concat(S.brkLast === m ? 'outline:2px solid var(--leaf)' : '', "\">").concat(m, " دقيقة</button>");
  }).join(''), "<button class=\"chip rih\" data-act=\"rih\">🛋️ ريّح يا بطل</button></div>\n <p class=\"rihint\">زرار \"ريّح\": بريك ").concat(S.brkLast || 10, " دقايق + سورة يس، وإنت ماتعملش حاجة 😌</p>\n ").concat(YASIN.length ? "<div class=\"row ".concat(S.yasin.on ? 'sel' : '', "\" data-act=\"yopt2\">🎧 سورة يس أثناء البريك (شيخ عشوائي، اختياري): ").concat(S.yasin.on ? 'شغّال' : 'مقفول', "</div>").concat(S.yasin.on ? "<div class=\"row ".concat(S.yasin.auto !== false ? 'sel' : '', "\" data-act=\"yauto\">▶ تشغيل تلقائي أول البريك: ").concat(S.yasin.auto !== false ? 'تلقائي' : 'يدوي', "</div>") : '') : '', "\n <button class=\"big ghost\" data-act=\"close\">إلغاء</button>"));
}
function startRest(m) {
  if (S.active) return;
  S.rest = {
    start: Date.now(),
    dur: m * 60000
  };
  S.brkLast = m;
  save();
  closeSheet();
  tab = 'focus';
  render();
  beginRestTick();
  if (S.yasin.on && YASIN.length) yStart();
}
var rihPrev = null;
var RIH_JOKES = ['الدماغ دخلت الصيانة 🛠️ ماتزعّلهاش', 'حتى الشجرة بتاخد نفس 🌳😮‍💨', 'الكتاب مش هيهرب… ريّح 📚', 'فصلت الشحن 🔌 خد نفسك يا وحش', 'الكنبة بتنادي عليك 🛋️ ردّ عليها', 'اللي ذاكر كويس يستاهل يتمدد 😌', 'ريّح… المنهج هيستنّاك 😂'];
function riah() {
  if (S.active) return;
  var m = S.brkLast || 10,
    j = RIH_JOKES[Math.floor(Math.random() * RIH_JOKES.length)];
  if (!YASIN.length) {
    startRest(m);
    toast(j + ' (مفيش ملفات يس هنا)');
    return;
  }
  rihPrev = S.yasin.on;
  var pa = S.yasin.auto;
  S.yasin.on = true;
  S.yasin.auto = true;
  startRest(m);
  S.yasin.auto = pa;
  save();
  toast(j);
}
function beginRestTick() {
  clearInterval(restT);
  restT = setInterval(restTick, 500);
  restTick();
}
function restTick() {
  var r = S.rest;
  if (!r) {
    clearInterval(restT);
    return;
  }
  var el = Date.now() - r.start,
    remain = r.dur - el;
  if (remain <= 0) {
    endRest(true);
    return;
  }
  var t = $('#rtm'),
    g = $('#ringR');
  if (t) t.textContent = fmt(remain);
  if (g) g.style.strokeDashoffset = 578 * (el / r.dur);
  document.title = '☕ ' + fmt(remain);
}
function endRest(auto) {
  clearInterval(restT);
  yStop();
  S.rest = null;
  if (rihPrev !== null) {
    S.yasin.on = rihPrev;
    rihPrev = null;
  }
  save();
  document.title = 'غابتي – تركيز وإنتاجية';
  if (auto) {
    chime(true);
    toast('خلص البريك ☕ يلا نرجع للتركيز 🌱');
  }
  render();
}
function vRest() {
  var r = S.rest,
    el = Date.now() - r.start,
    remain = r.dur - el;
  return "<div class=\"stage\"><svg class=\"ring\" viewBox=\"0 0 200 200\"><circle class=\"ring-bg\" cx=\"100\" cy=\"100\" r=\"92\"/><circle id=\"ringR\" cx=\"100\" cy=\"100\" r=\"92\" style=\"fill:none;stroke:var(--gold);stroke-width:5;stroke-linecap:round;stroke-dasharray:578;stroke-dashoffset:".concat(578 * (el / r.dur), "\"/></svg><div class=\"treebox\" style=\"display:flex;align-items:center;justify-content:center;font-size:96px\">☕</div></div>\n <div class=\"time\" id=\"rtm\">").concat(fmt(remain), "</div>\n <div class=\"sub\">بريك المذاكرة – ").concat(Math.round(r.dur / 60000), " دقيقة</div>\n ").concat(duhaNow(Date.now()) ? "<div class=\"card\" style=\"text-align:center\"><div style=\"font-weight:800\">☀️ وقت صلاة الضحى لسه موجود</div><p class=\"muted\" style=\"margin:6px 0\">صلّيها في أي وقت من البريك. ".concat(FADL.duha.t, " <small>(").concat(FADL.duha.s, ")</small></p></div>") : '', "\n <div id=\"ybox\"></div>\n ").concat(YASIN.length ? "<div class=\"chips\"><button class=\"chip\" data-act=\"yrest\" style=\"".concat(S.yasin.on ? 'outline:2px solid var(--leaf)' : '', "\">🎧 سورة يس: ").concat(S.yasin.on ? 'شغّال' : 'مقفول', "</button></div>") : '', "\n <button class=\"big ghost\" data-act=\"endRest\">إنهاء البريك ورجوع للتركيز</button>");
}

/* ---------- session engine ---------- */
/* إبقاء الشاشة شغالة أثناء الجلسة (لو المتصفح بيدعم، وإلا بيتجاهل) */
var wl = null;
function wakeOn() {
  return _wakeOn.apply(this, arguments);
}
function _wakeOn() {
  _wakeOn = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var _t7;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          _context7.p = 0;
          if (!('wakeLock' in navigator && S.active && !S.active.pausedAt && !document.hidden && !wl)) {
            _context7.n = 2;
            break;
          }
          _context7.n = 1;
          return navigator.wakeLock.request('screen');
        case 1:
          wl = _context7.v;
          wl.addEventListener('release', function () {
            wl = null;
          });
        case 2:
          _context7.n = 4;
          break;
        case 3:
          _context7.p = 3;
          _t7 = _context7.v;
          wl = null;
        case 4:
          return _context7.a(2);
      }
    }, _callee4, null, [[0, 3]]);
  }));
  return _wakeOn.apply(this, arguments);
}
function wakeOff() {
  try {
    wl && wl.release();
  } catch (e) {}
  wl = null;
}
/* هدف اليوم (من إعدادات التذكيرات) وتقدّمك فيه، سطر صغير مش مشتّت */
function goalInfo() {
  try {
    var c = JSON.parse(localStorage.getItem('ghabaty-reminders')) || {};
    var g = c.goalMin === undefined ? Object.keys(c).length ? 240 : 0 : Math.min(960, Math.max(0, +c.goalMin || 0));
    if (!(g > 0)) return null;
    var td = dayKey(Date.now());
    var m = okS().filter(function (x) {
      return dayKey(x.start) === td;
    }).reduce(function (a, b) {
      return a + b.mins;
    }, 0);
    return {
      g: g,
      m: m
    };
  } catch (e) {
    return null;
  }
}
function goalLine() {
  var i = goalInfo();
  if (!i) return '';
  var p = Math.min(100, Math.round(i.m / i.g * 100));
  return "<div class=\"muted\" style=\"text-align:center;margin:6px 0 0\">🎯 النهارده ".concat(i.m > 0 ? fmtMin(i.m) : '0 د', " من ").concat(fmtMin(i.g), " (").concat(p, "%)").concat(i.m >= i.g ? ' ✅' : '', "</div>");
}
function startRun() {
  if (S.active) return;
  if (S.autoDur && S.mode === 'down') {
    var r = autoMins();
    if (r.m < 5) {
      toast('الصلاة قريبة، مفيش وقت كفاية لجلسة 🕌');
      return;
    }
    S.dur = r.m;
  }
  S.active = {
    start: Date.now(),
    dur: S.dur * 60000,
    mode: S.mode,
    tag: S.tag,
    species: S.species,
    lastSeen: Date.now(),
    bonus: inMorning(Date.now())
  };
  save();
  startSound(S.sound);
  beginTick();
  render();
  wakeOn();
}
function beginTick() {
  clearInterval(tickT);
  lastSec = -1;
  tickT = setInterval(tick, 250);
  tick();
}
function progress(a, el) {
  return a.mode === 'down' ? Math.min(1, el / a.dur) : Math.min(1, el / (120 * 60000));
}
function tick() {
  var a = S.active;
  if (!a || document.hidden || a.pausedAt) return;
  var now = Date.now(),
    el = now - a.start;
  a.lastSeen = now;
  if (a.mode === 'down' && el >= a.dur) {
    finish(true);
    return;
  }
  var sec = Math.floor(el / 1000);
  if (sec !== lastSec) {
    lastSec = sec;
    qSave();
    save();
    var remain = a.mode === 'down' ? a.dur - el : el;
    var p = progress(a, el);
    var tm = $('#tm'),
      rp = $('#ringP'),
      tb = $('#treeBox');
    if (tm) tm.textContent = fmt(remain);
    if (rp) rp.style.strokeDashoffset = 578 * (1 - p);
    if (tb) {
      var g = tb.querySelector('g.tg');
      if (g && p >= 0.1) g.style.transform = 'translate(100px,172px) scale(' + (0.3 + 0.7 * p).toFixed(3) + ') translate(-100px,-172px)';else tb.innerHTML = treeSVG(a.species, p, false);
    }
    document.title = '🌱 ' + fmt(remain);
  }
}
function finish(ok) {
  var a = S.active;
  if (!a) return;
  clearInterval(tickT);
  clearTimeout(killT);
  clearTimeout(pauseT);
  stopSound();
  wakeOff();
  document.title = 'غابتي – تركيز وإنتاجية';
  var el = (a.pausedAt || Date.now()) - a.start;
  var mins = ok ? a.mode === 'down' ? Math.round(a.dur / 60000) : Math.floor(el / 60000) : Math.floor(el / 60000);
  S.active = null;
  if (ok && a.mode === 'up' && mins < 5) {
    save();
    toast('أقل من ٥ دقايق مش بتتحسب');
    render();
    return;
  }
  var p = ok ? 1 : progress(a, el);
  var coins = ok ? mins * (a.bonus ? 2 : 1) : 0;
  var s = {
    id: 's' + a.start,
    start: a.start,
    end: Date.now(),
    mins: mins,
    tag: a.tag,
    species: a.species,
    ok: ok,
    p: p,
    bonus: !!(ok && a.bonus),
    coins: coins
  };
  S.sessions.push(s);
  S.coins += coins;
  var tk = dayKey(Date.now()),
    tdS = S.sessions.filter(function (x) {
      return x.ok && dayKey(x.start) === tk;
    }),
    tdM = tdS.reduce(function (q, x) {
      return q + x.mins;
    }, 0);
  try {
    navigator.vibrate && navigator.vibrate(ok ? [60, 40, 60] : 200);
  } catch (e) {}
  save();
  chime(ok);
  render();
  sheet("<div class=\"big-t\">".concat(treeSVG(a.species, p, !ok), "</div>\n  <h2 style=\"font-size:20px;margin-top:8px\">").concat(ok ? '🎉 الشجرة كبرت!' : '🥀 الشجرة ماتت', "</h2>\n  <p class=\"muted\">").concat(ok ? "ركزت ".concat(mins, " دقيقة وكسبت <b style=\"color:var(--gold)\">").concat(coins, " 🪙 سولي كوين</b>").concat(a.bonus ? ' ☀️×2' : '', "<br>🌳 ").concat((SP[a.species] || SP.oak).name, "<br><small>").concat(function () {
    var i = goalInfo();
    return i && tdM - mins < i.g && tdM >= i.g ? '🎯 حققت هدف النهارده! ما شاء الله<br>' : '';
  }(), "النهارده: ").concat(tdS.length, " ").concat(tdS.length > 2 && tdS.length < 11 ? 'أشجار' : 'شجرة', " • ").concat(fmtMin(tdM), "</small>") : 'سبت التركيز قبل ما تخلص. جرّب تاني!<br><small>ركّز وإلا هدبل! 🥀</small>', "</p>\n  ").concat(ok ? '<button class="big" data-act="restSheet">☕ خد بريك</button><button class="big ghost" data-act="close">كمّل بعدين</button>' : '<button class="big" data-act="close">حاضر</button>'), true);
}
document.addEventListener('visibilitychange', function () {
  if (!document.hidden && !S.active && /^🕌/.test(document.title)) document.title = 'غابتي – تركيز وإنتاجية';
});
document.addEventListener('visibilitychange', function () {
  var a = S.active;
  if (!a || a.pausedAt) return;
  if (document.hidden) {
    a.leftAt = Date.now();
    clearTimeout(killT);
    killT = setTimeout(function () {
      if (S.active && document.hidden) finish(false);
    }, S.grace * 1000 + 300);
  } else if (a.leftAt) {
    var away = Date.now() - a.leftAt;
    delete a.leftAt;
    clearTimeout(killT);
    if (away > S.grace * 1000) finish(false);else {
      toast('رجعت في الوقت – الشجرة نجت 🌱');
      tick();
    }
  }
  if (!document.hidden) wakeOn();
});
window.addEventListener('beforeunload', function () {
  if (S.active) {
    S.active.lastSeen = Date.now();
    delete S.active.leftAt;
    save();
  }
});
/* resume after refresh if within grace, otherwise the tree dies */
if (S.active) {
  var A0 = S.active;
  var alive = A0.pausedAt ? Date.now() - A0.pausedAt <= 30 * 60000 : Date.now() - A0.lastSeen <= S.grace * 1000 + 1500;
  if (alive) {
    beginTick();
    wakeOn();
    if (A0.pausedAt) pauseT = setTimeout(function () {
      if (S.active && S.active.pausedAt) finish(false);
    }, Math.max(1000, 30 * 60000 - (Date.now() - A0.pausedAt)));else qReady.then(function () {
      return startSound(S.sound);
    });
  } else {
    var a = S.active;
    var el = (a.lastSeen || a.start) - a.start;
    S.sessions.push({
      id: 's' + a.start,
      start: a.start,
      end: Date.now(),
      mins: Math.floor(el / 60000),
      tag: a.tag,
      species: a.species,
      ok: false,
      p: progress(a, el)
    });
    S.active = null;
    save();
  }
}
if (S.rest) {
  if (Date.now() - S.rest.start >= S.rest.dur) {
    S.rest = null;
    save();
  } else beginRestTick();
}

/* ---------- sheet ---------- */
function sheet(html, center) {
  $('#sheet').className = 'on' + (center ? ' center' : '');
  $('#sheetBody').innerHTML = html;
}
function closeSheet() {
  $('#sheet').className = '';
}

/* ---------- views ---------- */
function vFocus() {
  if (S.rest && !S.active) return vRest();
  var a = S.active;
  if (a) {
    var _el = (a.pausedAt || Date.now()) - a.start,
      p = progress(a, _el),
      remain = a.mode === 'down' ? a.dur - _el : _el;
    return "<div class=\"stage\"><svg class=\"ring\" viewBox=\"0 0 200 200\"><circle class=\"ring-bg\" cx=\"100\" cy=\"100\" r=\"92\"/><circle id=\"ringP\" cx=\"100\" cy=\"100\" r=\"92\" style=\"stroke-dashoffset:".concat(578 * (1 - p), "\"/></svg><div class=\"treebox\" id=\"treeBox\">").concat(treeSVG(a.species, p, false), "</div></div>\n  <div class=\"time\" id=\"tm\">").concat(fmt(remain), "</div>\n  <div class=\"sub\"><span class=\"dot\" style=\"background:").concat(tagOf(a.tag).color, "\"></span> ").concat(esc(tagOf(a.tag).name), "</div>\n  <div class=\"muted\" id=\"np\" style=\"text-align:center;margin-top:4px\"></div>\n <div id=\"bn\" style=\"text-align:center;color:var(--gold);font-size:13px;font-weight:700;min-height:18px\"></div>\n  ").concat(a.pausedAt ? '<div class="warn" style="background:rgba(155,224,122,.15);color:var(--leaf)">🕌 الجلسة واقفة للصلاة. صلّي وارجع دوس استئناف (الحد الأقصى ٣٠ دقيقة).</div><button class="big" data-act="resume">استئناف ▶</button>' : "<div class=\"warn\">⚠️ متسيبش التاب ده! لو خرجت أكتر من ".concat(S.grace, " ثانية الشجرة هتموت.</div>\n  ").concat(a.mode === 'up' ? '<button class="big" data-act="stop">خلصت ✔</button>' : '', "\n  <button class=\"big ghost\" data-act=\"pause\" style=\"margin-top:12px\">🕌 بريك للصلاة</button>"), "\n  <button class=\"big ghost\" data-act=\"giveup\">استسلم 🥀</button>");
  }
  var mins = S.dur;
  var sndN = {
    none: 'بدون صوت',
    rain: 'مطر 🌧️',
    forest: 'غابة 🐦',
    quran: 'سورة البقرة 📖'
  }[S.sound];
  return "<div class=\"stage\"><svg class=\"ring\" viewBox=\"0 0 200 200\"><circle class=\"ring-bg\" cx=\"100\" cy=\"100\" r=\"92\"/></svg><div class=\"treebox\" id=\"treeBox\">".concat(treeSVG(S.species, 1, false), "</div></div>\n <div class=\"time\" id=\"tm\">").concat(S.mode === 'down' ? fmt(mins * 60000) : '00:00', "</div>\n <div class=\"sub\">").concat(S.mode === 'down' ? 'اختار مدة التركيز' : 'العدّاد هيعدّ لحد ما تخلص', "</div>").concat(goalLine(), "\n <div class=\"muted\" id=\"np\" style=\"text-align:center;margin-top:4px\"></div>\n <div id=\"bn\" style=\"text-align:center;color:var(--gold);font-size:13px;font-weight:700;min-height:18px\"></div>\n <div class=\"seg\"><button data-act=\"mode\" data-v=\"down\" class=\"").concat(S.mode === 'down' ? 'on' : '', "\">⏳ مؤقت</button><button data-act=\"mode\" data-v=\"up\" class=\"").concat(S.mode === 'up' ? 'on' : '', "\">⏱️ ستوب ووتش</button></div>\n ").concat(S.mode === 'down' ? "<div style=\"max-width:320px;margin:0 auto\">".concat(S.autoDur ? '<div class="muted" id="autoTxt" style="text-align:center;margin:8px 0"></div>' : "<input type=\"range\" id=\"dur\" min=\"5\" max=\"180\" step=\"5\" value=\"".concat(S.dur, "\">"), "</div>") : '', "\n <div class=\"chips\">\n  ").concat(S.mode === 'down' ? "<button class=\"chip\" data-act=\"auto\" style=\"".concat(S.autoDur ? 'outline:2px solid var(--leaf)' : '', "\">⏱ لحد الصلاة −٥د ").concat(S.autoDur ? '✔' : '', "</button>") : '', "\n  <button class=\"chip\" data-act=\"restSheet\">☕ بريك</button>\n  <button class=\"chip\" data-act=\"tagSheet\"><span class=\"dot\" style=\"background:").concat(tagOf(S.tag).color, "\"></span>").concat(esc(tagOf(S.tag).name), "</button>\n  <button class=\"chip\" data-act=\"spSheet\">🌳 ").concat(SP[S.species].name, "</button>\n  <button class=\"chip\" data-act=\"sndSheet\">").concat(sndN, "</button>\n </div>\n <button class=\"big\" data-act=\"plant\">ازرع 🌱</button>");
}
function rangeOf(kind, o) {
  var n = new Date(),
    y = n.getFullYear(),
    m = n.getMonth(),
    d = n.getDate();
  var s, e;
  if (kind === 'day') {
    s = new Date(y, m, d + o);
    e = new Date(y, m, d + o + 1);
  } else if (kind === 'week') {
    s = new Date(y, m, d - (n.getDay() + 1) % 7 + o * 7);
    e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 7);
  } else if (kind === 'month') {
    s = new Date(y, m + o, 1);
    e = new Date(y, m + o + 1, 1);
  } else {
    s = new Date(y + o, 0, 1);
    e = new Date(y + o + 1, 0, 1);
  }
  return [s, e];
}
function vForest() {
  var _rangeOf = rangeOf(period, off),
    _rangeOf2 = _slicedToArray(_rangeOf, 2),
    s = _rangeOf2[0],
    e = _rangeOf2[1];
  var list = S.sessions.filter(function (x) {
    return x.start >= s.getTime() && x.start < e.getTime();
  }).sort(function (a, b) {
    return a.start - b.start;
  });
  var ok = list.filter(function (x) {
      return x.ok;
    }),
    dead = list.length - ok.length,
    tot = ok.reduce(function (a, b) {
      return a + b.mins;
    }, 0);
  var L = function L(d, o) {
    return d.toLocaleDateString('ar-EG', o);
  };
  var label;
  if (period === 'day') label = L(s, {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });else if (period === 'week') label = L(s, {
    day: 'numeric',
    month: 'short'
  }) + ' – ' + L(new Date(e - 1), {
    day: 'numeric',
    month: 'short'
  });else if (period === 'month') label = L(s, {
    month: 'long',
    year: 'numeric'
  });else label = L(s, {
    year: 'numeric'
  });
  var size = period === 'year' ? '44px' : period === 'month' ? '52px' : '64px';
  return "<div class=\"seg\" style=\"max-width:100%\">".concat([['day', 'يوم'], ['week', 'أسبوع'], ['month', 'شهر'], ['year', 'سنة']].map(function (p) {
    return "<button data-act=\"per\" data-v=\"".concat(p[0], "\" class=\"").concat(period === p[0] ? 'on' : '', "\">").concat(p[1], "</button>");
  }).join(''), "</div>\n <div class=\"pager\"><button data-act=\"nav\" data-v=\"-1\">›</button><b>").concat(label, "</b><button data-act=\"nav\" data-v=\"1\" ").concat(off >= 0 ? 'disabled' : '', ">‹</button></div>\n <div class=\"muted\" style=\"text-align:center;margin-bottom:10px\">🌳 ").concat(ok.length, " &nbsp; 🥀 ").concat(dead, " &nbsp; ⏱ ").concat(fmtMin(tot), "</div>\n <div class=\"grass\">").concat(list.length ? "<div class=\"grid\" style=\"font-size:".concat(size, "\">").concat(list.map(function (x) {
    return "<button class=\"t\" data-act=\"detail\" data-v=\"".concat(x.id, "\">").concat(treeSVG(x.species, x.p, !x.ok, '30 25 140 160'), "<i style=\"background:").concat(tagOf(x.tag).color, "\"></i></button>");
  }).join(''), "</div>") : '<div class="empty">الغابة فاضية في الفترة دي 🌱<br>ابدأ جلسة تركيز وازرع أول شجرة</div>', "</div>\n <div class=\"detail\" id=\"detail\">دوس على شجرة عشان تشوف تفاصيلها</div>");
}
function streak() {
  var days = new Set(okS().map(function (x) {
    return dayKey(x.start);
  }));
  var c = 0;
  var d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  while (days.has(dayKey(d))) {
    c++;
    d.setDate(d.getDate() - 1);
  }
  return c;
}
function vStats() {
  var ok = okS(),
    total = ok.reduce(function (a, b) {
      return a + b.mins;
    }, 0),
    dead = S.sessions.length - ok.length;
  var now = new Date(),
    td = dayKey(now);
  var today = ok.filter(function (x) {
    return dayKey(x.start) === td;
  }).reduce(function (a, b) {
    return a + b.mins;
  }, 0);
  var wk = rangeOf('week', 0),
    week = ok.filter(function (x) {
      return x.start >= wk[0].getTime();
    }).reduce(function (a, b) {
      return a + b.mins;
    }, 0);
  var days = [];
  var _loop = function _loop() {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    var k = dayKey(d);
    days.push({
      l: d.toLocaleDateString('ar-EG', {
        weekday: 'short'
      }),
      m: ok.filter(function (x) {
        return dayKey(x.start) === k;
      }).reduce(function (a, b) {
        return a + b.mins;
      }, 0)
    });
  };
  for (var i = 6; i >= 0; i--) {
    _loop();
  }
  var mx = _callSpread(Math.max, Math, [30].concat(_toConsumableArray(days.map(function (d) {
    return d.m;
  }))));
  var byTag = {};
  ok.forEach(function (x) {
    return byTag[x.tag] = (byTag[x.tag] || 0) + x.mins;
  });
  var tg = Object.entries(byTag).sort(function (a, b) {
    return b[1] - a[1];
  });
  var st = streak();
  var A = [['🌱 أول شجرة', 'ازرع أول شجرة', ok.length >= 1], ['🌳 غابة صغيرة', '١٠ أشجار', ok.length >= 10], ['🏞️ غابة كبيرة', '١٠٠ شجرة', ok.length >= 100], ['🔥 ٣ أيام ورا بعض', 'سلسلة ٣ أيام', st >= 3], ['🔥 أسبوع كامل', 'سلسلة ٧ أيام', st >= 7], ['⏱ ١٠ ساعات', '١٠ ساعات تركيز', total >= 600], ['💪 جلسة ساعة', 'جلسة ٦٠ دقيقة أو أكتر', ok.some(function (x) {
    return x.mins >= 60;
  })], ['🌴 جامع أشجار', 'افتح ٤ أنواع', S.unlocked.length >= 4]];
  return "<div class=\"card\"><div class=\"tiles\">\n  <div class=\"tile\"><b>".concat(fmtMin(today) || '0 د', "</b><span>النهارده</span></div>\n  <div class=\"tile\"><b>").concat(fmtMin(week), "</b><span>الأسبوع ده</span></div>\n  <div class=\"tile\"><b>").concat(ok.length, "</b><span>أشجار نجحت</span></div>\n  <div class=\"tile\"><b>").concat(dead, "</b><span>أشجار ماتت</span></div>\n  <div class=\"tile\"><b>").concat(fmtMin(total), "</b><span>إجمالي التركيز</span></div>\n  <div class=\"tile\"><b>").concat(st, " 🔥</b><span>أيام متتالية</span></div></div></div>\n <button class=\"big ghost\" data-act=\"statsFull\" style=\"margin:0 auto 14px\">📊 تفاصيل أكتر (يوم / أسبوع / شهر / سنة)</button>\n  <div class=\"card\"><h2>آخر ٧ أيام (بالدقايق)</h2><div class=\"bars\">").concat(days.map(function (d) {
    return "<div class=\"bar\"><em>".concat(d.m || '', "</em><div style=\"height:").concat(Math.round(d.m / mx * 100), "%\"></div>").concat(d.l, "</div>");
  }).join(''), "</div></div>\n <div class=\"card\"><h2>التركيز حسب التاج</h2>").concat(tg.length ? tg.map(function (t) {
    return "<div class=\"hrow\"><span class=\"dot\" style=\"background:".concat(tagOf(t[0]).color, "\"></span><span class=\"n\">").concat(esc(tagOf(t[0]).name), "</span><div class=\"b\"><div style=\"width:").concat(t[1] / tg[0][1] * 100, "%;background:").concat(tagOf(t[0]).color, "\"></div></div><span class=\"v\">").concat(fmtMin(t[1]), "</span></div>");
  }).join('') : '<div class="muted">لسه مفيش بيانات</div>', "</div>\n <div class=\"card\"><h2>إنجازات</h2><div class=\"ach\">").concat(A.map(function (a) {
    return "<div class=\"a ".concat(a[2] ? 'on' : '', "\"><b>").concat(a[0], "</b>").concat(a[1], "</div>");
  }).join(''), "</div></div>\n <div class=\"card\"><h2>الإعدادات</h2>\n  <div class=\"setrow\"><span>مهلة الخروج من التاب</span><select id=\"grace\">").concat([5, 10, 30, 60].map(function (g) {
    return "<option value=\"".concat(g, "\" ").concat(S.grace === g ? 'selected' : '', ">").concat(g, " ثانية</option>");
  }).join(''), "</select></div>\n  <div class=\"setrow\"><span>فحص ملفات الصوت (هل كلها موجودة؟)</span><button class=\"sm\" data-act=\"chk\">فحص</button></div>\n  <div class=\"setrow\"><span>تنزيل التلاوات للاستخدام بدون نت</span><button class=\"sm\" data-act=\"offSheet\">تنزيل</button></div>\n  <div class=\"setrow\"><span>حسابي (مزامنة بياناتك على كل أجهزتك)</span><button class=\"sm\" data-act=\"acct\">فتح</button></div>\n  <div class=\"setrow\"><span>نسخ بياناتك احتياطي</span><button class=\"sm\" data-act=\"export\">نسخ</button></div>\n  <div class=\"setrow\"><span>استرجاع من نسخة احتياطية</span><button class=\"sm\" data-act=\"impSheet\">استرجاع</button></div>\n  <div class=\"setrow\"><span>مسح كل البيانات</span><button class=\"sm red\" data-act=\"reset\">مسح</button></div>\n </div>");
}
function vShop() {
  return "<div class=\"card\" style=\"text-align:center\"><div class=\"muted\">رصيدك</div><div style=\"font-size:30px;font-weight:800;color:var(--gold)\">🪙 ".concat(S.coins, "</div><div class=\"muted\">كل دقيقة تركيز بتديك سولي كوين (×2 في الصبح ☀️)</div></div>\n <div class=\"shop\">").concat(Object.entries(SP).map(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 2),
      k = _ref6[0],
      s = _ref6[1];
    var un = S.unlocked.includes(k),
      sel = S.species === k;
    var btn = un ? sel ? '<button class="no" disabled>مختارة ✔</button>' : "<button data-act=\"pick\" data-v=\"".concat(k, "\">اختار</button>") : S.coins >= s.price ? "<button class=\"buy\" data-act=\"buy\" data-v=\"".concat(k, "\">شراء 🪙 ").concat(s.price, "</button>") : "<button class=\"no\" disabled>🔒 ".concat(s.price, " 🪙</button>");
    return "<div class=\"sp ".concat(sel ? 'sel' : '', "\">").concat(treeSVG(k, 1, false, '20 20 160 165'), "<b>").concat(s.name, "</b>").concat(btn, "</div>");
  }).join(''), "</div>");
}
function render() {
  $('#coins').textContent = S.coins;
  $('#nav').innerHTML = [['focus', '🌱', 'تركيز'], ['forest', '🌳', 'الغابة'], ['pray', '🕌', 'الصلاة'], ['stats', '📊', 'إحصائيات'], ['shop', '🛒', 'المتجر']].map(function (t) {
    return "<button data-act=\"tab\" data-v=\"".concat(t[0], "\" class=\"").concat(tab === t[0] ? 'on' : '', "\"><span>").concat(t[1], "</span>").concat(t[2], "</button>");
  }).join('');
  $('#main').innerHTML = tab === 'focus' ? vFocus() : tab === 'forest' ? vForest() : tab === 'pray' ? vPray() : tab === 'stats' ? vStats() : vShop();
  var d = $('#dur');
  if (d) d.oninput = function () {
    S.dur = +d.value;
    $('#tm').textContent = fmt(S.dur * 60000);
    save();
  };
  var g = $('#grace');
  if (g) g.onchange = function () {
    S.grace = +g.value;
    save();
  };
  var bind = function bind(id, fn) {
    var e = $('#' + id);
    if (e) e.onchange = function () {
      fn(e.value);
      save();
      render();
    };
  };
  bind('pcity', function (v) {
    return S.pray.city = v;
  });
  bind('pmeth', function (v) {
    return S.pray.method = v;
  });
  bind('pauto', function (v) {
    return S.pray.auto = v;
  });
  bind('pduha', function (v) {
    return S.pray.duha = v === '1';
  });
  bind('ppre', function (v) {
    return S.pray.pre = +v;
  });
  bind('pwitr', function (v) {
    return S.pray.witr = v === '1';
  });
  bind('pyasin', function (v) {
    return S.yasin.on = v === '1';
  });
  bind('pyauto', function (v) {
    return S.yasin.auto = v === '1';
  });
  bind('pwat', function (v) {
    return S.pray.witrAt = v;
  });
  bind('plat', function (v) {
    return S.pray.lat = parseFloat(v) || 0;
  });
  bind('plng', function (v) {
    return S.pray.lng = parseFloat(v) || 0;
  });
  updateNp();
  yUI();
}

/* ---------- sheets ---------- */
function tagSheet() {
  sheet("<h2>اختار تاج</h2>".concat(S.tags.map(function (t) {
    return "<div class=\"row ".concat(t.id === S.tag ? 'sel' : '', "\" data-act=\"pickTag\" data-v=\"").concat(t.id, "\"><span class=\"dot\" style=\"background:").concat(t.color, "\"></span>").concat(esc(t.name), "<button class=\"x\" data-act=\"delTag\" data-v=\"").concat(t.id, "\">✕</button></div>");
  }).join(''), "\n <h2 style=\"margin-top:14px\">تاج جديد</h2><input type=\"text\" id=\"tagName\" maxlength=\"20\" placeholder=\"اسم التاج\">\n <div class=\"sw\">").concat(COLORS.map(function (c) {
    return "<button data-act=\"color\" data-v=\"".concat(c, "\" class=\"").concat(c === newColor ? 'on' : '', "\" style=\"background:").concat(c, "\"></button>");
  }).join(''), "</div>\n <button class=\"big\" data-act=\"addTag\" style=\"margin-top:0\">إضافة</button>"));
}
function spSheet() {
  sheet("<h2>اختار نيّة الشجرة</h2>".concat(S.unlocked.map(function (k) {
    return "<div class=\"row ".concat(k === S.species ? 'sel' : '', "\" data-act=\"pick\" data-v=\"").concat(k, "\"><span style=\"width:44px\">").concat(treeSVG(k, 1, false, '30 25 140 160'), "</span>").concat(SP[k].name, "</div>");
  }).join(''), "<div class=\"muted\">افتح أنواع تانية من المتجر 🛒</div>"));
}
function quranSheet() {
  var sec = function sec(r) {
    var fl = Q.files.filter(function (f) {
      return f.reciter === r;
    });
    return "<div class=\"card\" style=\"background:rgba(0,0,0,.2)\"><h2>".concat(RN[r], "</h2><a href=\"").concat(RL[r], "\" target=\"_blank\" rel=\"noopener\" class=\"sm\" style=\"display:inline-block;margin-bottom:8px;text-decoration:none;color:inherit\">🔗 استمع من المصدر</a>").concat(fl.map(function (f) {
      return "<div class=\"row\" style=\"cursor:default\"><span style=\"overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:ltr;text-align:left;flex:1\">".concat(esc(f.name), "</span>").concat(f.builtin ? '<span class="muted">مدمجة ✔</span>' : "<button class=\"x\" data-act=\"qdel\" data-v=\"".concat(f.id, "\">✕</button>"), "</div>");
    }).join('') || '<div class="muted">لسه مفيش ملفات</div>', "<label class=\"sm\" style=\"display:inline-block;margin-top:8px;cursor:pointer\">＋ رفع تلاوة<input type=\"file\" accept=\"audio/*\" multiple hidden data-r=\"").concat(r, "\"></label></div>");
  };
  sheet("<h2>سورة البقرة 📖</h2><p class=\"muted\">ارفع ملفات التلاوة اللي عندك. لو السورة مقسمة أجزاء ارفعها كلها وهتشتغل بالترتيب حسب اسم الملف، وبتكمّل من آخر مكان وقفت فيه. الملفات بتفضل على جهازك بس.</p>\n ".concat(['islam', 'kasab'].map(sec).join(''), "\n <h2>القارئ اللي يشتغل</h2>").concat([['islam', 'إسلام عثمان'], ['kasab', 'أحمد كاسب'], ['both', 'الاتنين بالترتيب']].map(function (r) {
    return "<div class=\"row ".concat(S.qr === r[0] ? 'sel' : '', "\" data-act=\"qr\" data-v=\"").concat(r[0], "\">").concat(r[1], "</div>");
  }).join(''), "\n <button class=\"big\" data-act=\"qok\">تمام</button>"));
  document.querySelectorAll('#sheetBody input[type=file]').forEach(function (i) {
    return i.onchange = function () {
      qAdd(i.dataset.r, i.files).then(quranSheet);
    };
  });
}
function sndSheet() {
  sheet("<h2>صوت الخلفية</h2>".concat([['none', 'بدون صوت'], ['quran', 'سورة البقرة 📖'], ['rain', 'مطر 🌧️'], ['forest', 'غابة وعصافير 🐦']].map(function (s) {
    return "<div class=\"row ".concat(S.sound === s[0] ? 'sel' : '', "\" data-act=\"snd\" data-v=\"").concat(s[0], "\">").concat(s[1], "</div>");
  }).join('')).concat(YASIN.length ? "<div class=\"row ".concat(S.yasin.on ? 'sel' : '', "\" data-act=\"yopt\">🎧 سورة يس في بريك المذاكرة (شيخ عشوائي): ").concat(S.yasin.on ? 'شغّال' : 'مقفول', "</div>") : '', "<div class=\"row\" data-act=\"chk\">🔍 فحص ملفات الصوت</div><div class=\"row\" data-act=\"offSheet\">📥 تنزيل التلاوات للاستخدام بدون نت</div><div class=\"row\" data-act=\"quranSheet\">⚙️ التلاوات والقارئ (").concat(RN[S.qr] || 'الاتنين', ")</div>"));
}

/* ---------- events ---------- */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !document.querySelector('.st-ov') && $('#sheet').classList.contains('on')) closeSheet();
});
document.addEventListener('click', function (e) {
  if (e.target.id === 'sheet' && !$('#sheet').classList.contains('center')) {
    closeSheet();
    return;
  }
  var el = e.target.closest('[data-act]');
  if (!el) return;
  if (el.classList.contains('x') === false && e.target.closest('.x')) return;
  var a = el.dataset.act,
    v = el.dataset.v;
  switch (a) {
    case 'tab':
      tab = v;
      off = 0;
      render();
      break;
    case 'mode':
      S.mode = v;
      save();
      render();
      break;
    case 'plant':
      startRun();
      break;
    case 'testNotif':
      {
        var k = pNext().k;
        chime(true);
        notify('تجربة تنبيه ' + PN[k], FADL[k].t);
        banner('حان وقت صلاة ' + PN[k] + ' 🕌 (تجربة)', FADL[k].f || FADL[k].t, FADL[k].s, tabkirTip(k));
      }
      break;
    case 'yopt':
      S.yasin.on = !S.yasin.on;
      save();
      sndSheet();
      break;
    case 'yrestart':
      {
        S.yasin.t = 0;
        try {
          yu.currentTime = 0;
        } catch (e) {}
        save();
        if (S.yasin.cur == null) yStart(true);else yPlay();
        yUI();
        toast('بدأنا السورة من الأول 🔄');
      }
      break;
    case 'ynext':
      {
        if (S.yasin.cur != null) S.yasin.last = S.yasin.cur;
        S.yasin.cur = null;
        S.yasin.t = 0;
        yu.pause();
        yOn = false;
        yUrl = '';
        save();
        yStart(true, true);
      }
      break;
    case 'ytoggle':
      if (yOn) {
        S.yasin.t = yu.currentTime || S.yasin.t;
        yu.pause();
        yOn = false;
        save();
        yUI();
      } else if (S.yasin.cur == null) yStart(true);else yPlay();
      break;
    case 'restSheet':
      restSheet();
      break;
    case 'rest':
      startRest(+v);
      break;
    case 'rih':
      riah();
      break;
    case 'endRest':
      endRest(false);
      break;
    case 'yauto':
      S.yasin.auto = S.yasin.auto === false;
      save();
      restSheet();
      break;
    case 'yopt2':
      S.yasin.on = !S.yasin.on;
      save();
      restSheet();
      break;
    case 'yrest':
      S.yasin.on = !S.yasin.on;
      save();
      if (S.yasin.on) {
        yStart();
      } else {
        yStop();
      }
      render();
      break;
    case 'chk':
      checkFiles();
      break;
    case 'offSheet':
      offSheet();
      break;
    case 'offDl':
      offDownload(v);
      break;
    case 'autoDl':
      {
        var o = ['off', 'wifi', 'always'];
        S.autoDl = o[(o.indexOf(S.autoDl || 'wifi') + 1) % 3];
        save();
        offRound = 0;
        offSheet();
        autoDlMaybe();
      }
      break;
    case 'offClear':
      oOpen().then(oClear).then(function () {
        toast('اتمسحت التنزيلات');
        offSheet();
      });
      break;
    case 'auto':
      S.autoDur = !S.autoDur;
      save();
      render();
      break;
    case 'pause':
      pauseRun();
      closeSheet();
      break;
    case 'resume':
      resumeRun();
      closeSheet();
      break;
    case 'notif':
      try {
        Notification.requestPermission().then(function (r) {
          return toast(r === 'granted' ? 'اتفعّلت ✔' : 'المتصفح مسمحش بالإشعارات');
        }, function () {
          return toast('الإشعارات مش متاحة هنا');
        });
      } catch (err) {
        toast('الإشعارات مش متاحة هنا');
      }
      break;
    case 'giveup':
      sheet("<h2 style=\"font-size:19px\">متأكد إنك عايز تستسلم؟</h2><p class=\"muted\">الشجرة هتموت 🥀</p><button class=\"big\" data-act=\"close\">كمّل تركيز 💪</button><button class=\"big ghost\" data-act=\"giveupYes\">أيوه، استسلم</button>", true);
      break;
    case 'giveupYes':
      closeSheet();
      finish(false);
      break;
    case 'stop':
      finish(true);
      break;
    case 'close':
      closeSheet();
      break;
    case 'tagSheet':
      tagSheet();
      break;
    case 'pickTag':
      S.tag = v;
      save();
      closeSheet();
      render();
      break;
    case 'delTag':
      if (S.tags.length > 1) {
        S.tags = S.tags.filter(function (t) {
          return t.id !== v;
        });
        if (S.tag === v) S.tag = S.tags[0].id;
        save();
        tagSheet();
      } else toast('لازم يفضل تاج واحد على الأقل');
      break;
    case 'color':
      newColor = v;
      {
        var n = $('#tagName').value;
        tagSheet();
        $('#tagName').value = n;
      }
      break;
    case 'addTag':
      {
        var _n = $('#tagName').value.trim();
        if (!_n) {
          toast('اكتب اسم التاج');
          break;
        }
        var id = 't' + Date.now();
        S.tags.push({
          id: id,
          name: _n,
          color: newColor
        });
        S.tag = id;
        save();
        closeSheet();
        render();
      }
      break;
    case 'spSheet':
      spSheet();
      break;
    case 'pick':
      S.species = v;
      save();
      closeSheet();
      render();
      break;
    case 'sndSheet':
      sndSheet();
      break;
    case 'snd':
      S.sound = v;
      save();
      if (v === 'quran' && !qFiles().length) quranSheet();else {
        closeSheet();
        render();
      }
      break;
    case 'quranSheet':
      quranSheet();
      break;
    case 'qdel':
      qDel(v);
      quranSheet();
      break;
    case 'qr':
      S.qr = v;
      save();
      quranSheet();
      break;
    case 'qok':
      closeSheet();
      render();
      break;
    case 'buy':
      {
        var s = SP[v];
        if (S.coins >= s.price && !S.unlocked.includes(v)) {
          S.coins -= s.price;
          S.unlocked.push(v);
          S.species = v;
          save();
          render();
          toast('مبروك! فتحت ' + s.name + ' 🎉');
        }
      }
      break;
    case 'per':
      period = v;
      off = 0;
      render();
      break;
    case 'nav':
      off = Math.min(0, off + +v);
      render();
      break;
    case 'detail':
      {
        var x = S.sessions.find(function (s) {
          return s.id === v;
        });
        if (x) {
          var d = new Date(x.start).toLocaleString('ar-EG', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            hour: 'numeric',
            minute: '2-digit'
          });
          $('#detail').innerHTML = "".concat(x.ok ? '🌳' : '🥀', " ").concat((SP[x.species] || SP.oak).name, " • ").concat(esc(tagOf(x.tag).name), " • ").concat(x.mins > 0 ? fmtMin(x.mins) : 'أقل من دقيقة', " • ").concat(d);
        }
      }
      break;
    case 'export':
      {
        var t = JSON.stringify(S);
        try {
          navigator.clipboard.writeText(t).then(function () {
            return toast('اتنسخت ✔');
          }, function () {
            return toast('مش قادر أنسخ');
          });
        } catch (err) {
          toast('مش قادر أنسخ');
        }
      }
      break;
    case 'acct':
      acctSheet();
      break;
    case 'statsFull':
      try {
        window.ghabatyStats ? window.ghabatyStats.open() : toast('الإحصائيات بتتحمّل.. جرّب كمان لحظة');
      } catch (err) {}
      break;
    case 'fbIn':
      fbSignIn();
      break;
    case 'gskip':
      gateSkip = true;
      try {
        sessionStorage.setItem('forest-gate-skip', '1');
      } catch (err) {}
      gateClose($('#gate'));
      break;
    case 'gretry':
      location.reload();
      break;
    case 'fbOut':
      fbSignOut();
      break;
    case 'fbSync':
      fbSyncNow();
      break;
    case 'fbCloud':
      fbResolve('cloud');
      break;
    case 'fbLocal':
      fbResolve('local');
      break;
    case 'impSheet':
      sheet("<h2>استرجاع من نسخة احتياطية</h2><p class=\"muted\">الصق هنا النص اللي نسخته بزرار \"نسخ بياناتك احتياطي\". بياناتك الحالية هتتحفظ في نسخة أمان قبل الاستبدال.</p><textarea id=\"impTxt\" style=\"width:100%;height:140px;border-radius:12px;padding:10px;box-sizing:border-box;background:var(--card,#163f33);color:inherit;border:1px solid #ffffff33\" dir=\"ltr\"></textarea><button class=\"big\" data-act=\"impDo\">استرجاع</button><button class=\"big ghost\" data-act=\"close\">إلغاء</button>");
      break;
    case 'impDo':
      {
        var _t = ($('#impTxt') || {}).value || '';
        var _o3;
        try {
          _o3 = JSON.parse(_t);
        } catch (err) {
          toast('النص مش صحيح');
          break;
        }
        if (!_o3 || !Array.isArray(_o3.sessions) || !Array.isArray(_o3.tags)) {
          toast('ده مش نسخة احتياطية من غابتي');
          break;
        }
        try {
          localStorage.setItem('forest-backup-before-import', JSON.stringify(S));
          delete _o3._sync;
          delete _o3._ssig;
          delete _o3.active;
          localStorage.setItem(KEY, JSON.stringify(_o3));
        } catch (err) {
          toast('فشل الاسترجاع');
          break;
        }
        toast('اتسترجعت ✔');
        setTimeout(function () {
          return location.reload();
        }, 600);
      }
      break;
    case 'reset':
      sheet("<h2 style=\"font-size:19px\">مسح كل البيانات؟</h2><p class=\"muted\">الغابة والسولي كوين هتتمسح نهائي.</p><button class=\"big\" data-act=\"close\">لأ، سيبها</button><button class=\"big ghost\" data-act=\"resetYes\">أيوه امسح</button>", true);
      break;
    case 'resetYes':
      {
        var g = S.grace;
        S = def();
        S.grace = g;
        save();
        closeSheet();
        render();
      }
      break;
  }
});
try {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    var hadCtl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').catch(function () {});
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (hadCtl) toast('فيه تحديث جديد للتطبيق ✔ حدّث الصفحة عشان يظهر');
    });
  }
} catch (e) {}

/* ---------- حساب جوجل + مزامنة (Firebase) ---------- */
var FBC = {
  apiKey: "AIzaSyBx-g2J7OBvYznTSo9Nb0XJCGAdNTuAjfU",
  authDomain: "ghabaty-84b32.firebaseapp.com",
  projectId: "ghabaty-84b32",
  storageBucket: "ghabaty-84b32.firebasestorage.app",
  messagingSenderId: "872681239030",
  appId: "1:872681239030:web:ed56a9cfd6994b317a57d7"
};
var FBV = '10.14.1';
var fbSigning = false,
  fbAuthKnown = false;
var FB = null,
  fbUser = null,
  fbLoading = false,
  fbReady = false,
  fbMsg = '',
  fbTimer = null,
  fbLastAt = +(localStorage.getItem('forest-fb-last') || 0),
  fbPending = null,
  fbBusy = false;
var fbT = function fbT(p, ms) {
  return Promise.race([p, new Promise(function (_, rj) {
    return setTimeout(function () {
      return rj(new Error('network timeout'));
    }, ms || 15000);
  })]);
};
function fbBind(u) {
  var owner = S._uid;
  if (owner && owner !== u.uid) {
    /* البيانات اللي على الجهاز بتاعة حساب تاني: نركنها ونبدأ نضيف لحساب الداخل */
    try {
      localStorage.setItem('forest-acct-' + owner, JSON.stringify(S));
    } catch (e) {}
    var next = null;
    try {
      var st = localStorage.getItem('forest-acct-' + u.uid);
      if (st) {
        next = JSON.parse(st);
        localStorage.removeItem('forest-acct-' + u.uid);
      }
    } catch (e) {
      next = null;
    }
    var live = {
        active: S.active,
        rest: S.rest,
        pnotified: S.pnotified,
        ppre: S.ppre
      },
      dev = {
        pray: S.pray,
        grace: S.grace
      };
    S = next ? Object.assign(def(), next, live) : Object.assign(def(), dev, live);
    S._uid = u.uid;
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
    toast('دخلت بحساب تاني. بيانات الحساب اللي قبله اتحفظت على الجهاز');
    try {
      render();
    } catch (e) {}
    return;
  }
  if (S._uid !== u.uid) {
    S._uid = u.uid;
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  }
}
var fbHash = function fbHash(t) {
  var x = 0;
  for (var i = 0; i < t.length; i++) x = x * 31 + t.charCodeAt(i) | 0;
  return String(x);
};
var fbSig = function fbSig() {
  var o = Object.assign({}, S);
  ['active', 'rest', 'pnotified', 'ppre', 'qpos', '_sync', '_ssig', '_uid'].forEach(function (k) {
    return delete o[k];
  });
  o.yasin = Object.assign({}, o.yasin);
  delete o.yasin.t;
  delete o.yasin.cur;
  delete o.yasin.last;
  return JSON.stringify(o);
};
var fbPayload = function fbPayload() {
  var o = JSON.parse(JSON.stringify(S));
  ['active', 'rest', 'pnotified', 'ppre', '_sync', '_ssig', '_uid'].forEach(function (k) {
    return delete o[k];
  });
  return JSON.stringify(o);
};
var fbHasData = function fbHasData(o) {
  return (o.sessions || []).length > 0 || (o.coins || 0) > 0 || (o.unlocked || []).length > 1;
};
var fbErr = function fbErr(e) {
  var c = e && (e.code || e.message) || '';
  if (/dynamically imported|Failed to fetch|importing a module|Load failed|load-timeout/i.test(c)) return 'تعذّر تحميل خدمة الدخول (النت ضعيف أو متقطع). اضغط إعادة المحاولة';
  if (/unauthorized-domain/.test(c)) return 'الدومين ده مش مضاف في Authorized domains في Firebase';
  if (/popup-blocked/.test(c)) return 'المتصفح منع نافذة الدخول، اسمح بالنوافذ المنبثقة وجرّب تاني';
  if (/popup-closed|cancelled-popup/.test(c)) return '';
  if (/permission-denied/.test(c)) return 'قواعد الأمان في Firestore مش متظبطة (permission-denied)';
  if (/network|unavailable|offline/.test(c)) return 'مفيش اتصال بالإنترنت دلوقتي';
  if (/operation-not-supported|web-storage-unsupported/.test(c)) return 'المتصفح ده مش بيدعم الدخول. افتح الموقع من كروم أو سفاري مباشرة';
  if (/too-many-requests/.test(c)) return 'محاولات كتير، استنى شوية وجرّب تاني';
  if (/disallowed_useragent/.test(c)) return 'جوجل بتمنع الدخول من جوه التطبيقات. افتح الرابط في كروم أو سفاري';
  if (/legacy-nowebmodules/.test(c)) return 'المتصفح ده قديم ومش بيدعم مزامنة الحساب — بياناتك محفوظة على الجهاز';
  return 'حصل خطأ: ' + String(c).slice(0, 80);
};
var fbP = null;
function fbLoad() {
  if (FB) return Promise.resolve(FB);
  if (fbP) return fbP;
  fbP = fbLoad0().catch(function (e) {
    fbP = null;
    throw e;
  });
  return fbP;
}
function fbLoad0() {
  return _fbLoad.apply(this, arguments);
}
function _fbLoad() {
  _fbLoad = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var b, _yield$Promise$race, _yield$Promise$race2, A, AU, FS, app, auth, db;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          if (!FB) {
            _context8.n = 1;
            break;
          }
          return _context8.a(2, FB);
        case 1:
          b = 'https://www.gstatic.com/firebasejs/' + FBV + '/';
          _context8.n = 2;
          return Promise.race([Promise.all([import(b + 'firebase-app.js'), import(b + 'firebase-auth.js'), import(b + 'firebase-firestore.js')]), new Promise(function (_, rj) {
            return setTimeout(function () {
              return rj(new Error('load-timeout'));
            }, 20000);
          })]);
        case 2:
          _yield$Promise$race = _context8.v;
          _yield$Promise$race2 = _slicedToArray(_yield$Promise$race, 3);
          A = _yield$Promise$race2[0];
          AU = _yield$Promise$race2[1];
          FS = _yield$Promise$race2[2];
          app = A.initializeApp(FBC);
          auth = AU.getAuth(app);
          try {
            db = FS.initializeFirestore(app, {
              experimentalAutoDetectLongPolling: true
            });
          } catch (e) {
            db = FS.getFirestore(app);
          }
          FB = {
            AU: AU,
            FS: FS,
            auth: auth,
            db: db
          };
          AU.onAuthStateChanged(auth, function (u) {
            fbUser = u || null;
            fbAuthKnown = true;
            if (u) {
              try {
                localStorage.setItem('forest-fb-on', '1');
              } catch (e) {}
              fbBind(u);
              fbPull(false);
            } else {
              fbReady = false;
            }
            acctRefresh();
          });
          return _context8.a(2, FB);
      }
    }, _callee5);
  }));
  return _fbLoad.apply(this, arguments);
}
var fbTry = 0;
function fbInit() {
  if (navigator.onLine === false) return;
  fbLoad().catch(function (e) {
    if (++fbTry < 3) {
      setTimeout(fbInit, fbTry * 2500);
      return;
    }
    fbMsg = fbErr(e);
    fbAuthKnown = true;
    acctRefresh();
  });
}
function fbDoc() {
  return FB.FS.doc(FB.db, 'users', fbUser.uid);
}
function fbPushNow() {
  return _fbPushNow.apply(this, arguments);
}
function _fbPushNow() {
  _fbPushNow = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
    var data, mod;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          if (!(!FB || !fbUser || !fbReady)) {
            _context9.n = 1;
            break;
          }
          return _context9.a(2);
        case 1:
          data = fbPayload();
          if (!(data.length > 900000)) {
            _context9.n = 2;
            break;
          }
          fbMsg = 'حجم البيانات كبير على المزامنة';
          acctRefresh();
          return _context9.a(2);
        case 2:
          mod = Date.now();
          _context9.n = 3;
          return FB.FS.setDoc(fbDoc(), {
            data: data,
            mod: mod
          });
        case 3:
          S._sync = mod;
          S._ssig = fbHash(fbSig());
          fbLastAt = mod;
          try {
            localStorage.setItem(KEY, JSON.stringify(S));
            localStorage.setItem('forest-fb-last', String(mod));
          } catch (e) {}
          fbMsg = '';
          acctRefresh();
        case 4:
          return _context9.a(2);
      }
    }, _callee6);
  }));
  return _fbPushNow.apply(this, arguments);
}
function fbPush() {
  if (!fbReady || !fbUser || fbTimer) return;
  if (fbHash(fbSig()) === S._ssig) return;
  fbTimer = setTimeout(function () {
    fbTimer = null;
    if (fbHash(fbSig()) !== S._ssig) fbPushNow().catch(function (e) {
      fbMsg = fbErr(e);
      acctRefresh();
    });
  }, 8000);
}
window.fbPush = fbPush;
function fbAdopt(cd, cm) {
  var keep = {
    active: S.active,
    rest: S.rest,
    pnotified: S.pnotified,
    ppre: S.ppre,
    _uid: S._uid
  };
  try {
    localStorage.setItem('forest-fb-backup', JSON.stringify(S));
  } catch (e) {}
  S = Object.assign(def(), cd, keep);
  S._sync = cm;
  S._ssig = fbHash(fbSig());
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    localStorage.setItem('forest-fb-last', String(cm));
  } catch (e) {}
  toast('اتحدّثت بياناتك من الحساب ✔');
  setTimeout(function () {
    return location.reload();
  }, 700);
}
function fbPull(_x5) {
  return _fbPull.apply(this, arguments);
}
function _fbPull() {
  _fbPull = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(manual) {
    var snap, c, cd, cm, localChanged, synced, _t8, _t9;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          if (!(!FB || !fbUser || fbBusy)) {
            _context0.n = 1;
            break;
          }
          return _context0.a(2);
        case 1:
          fbBusy = true;
          _context0.p = 2;
          _context0.n = 3;
          return fbT(FB.FS.getDoc(fbDoc()));
        case 3:
          snap = _context0.v;
          if (snap.exists()) {
            _context0.n = 5;
            break;
          }
          fbReady = true;
          _context0.n = 4;
          return fbPushNow();
        case 4:
          return _context0.a(2);
        case 5:
          c = snap.data();
          _context0.p = 6;
          cd = JSON.parse(c.data);
          _context0.n = 8;
          break;
        case 7:
          _context0.p = 7;
          _t8 = _context0.v;
          fbMsg = 'بيانات الحساب تالفة';
          acctRefresh();
          return _context0.a(2);
        case 8:
          cm = +c.mod || 0, localChanged = fbHash(fbSig()) !== S._ssig, synced = !!S._sync;
          if (!(synced && cm === S._sync)) {
            _context0.n = 12;
            break;
          }
          fbReady = true;
          if (!localChanged) {
            _context0.n = 10;
            break;
          }
          _context0.n = 9;
          return fbPushNow();
        case 9:
          _context0.n = 11;
          break;
        case 10:
          fbMsg = '';
          acctRefresh();
        case 11:
          return _context0.a(2);
        case 12:
          if (!((S.active || S.rest) && !manual)) {
            _context0.n = 13;
            break;
          }
          fbMsg = 'في جلسة شغالة، المزامنة هتتم بعد ما تخلص';
          acctRefresh();
          return _context0.a(2);
        case 13:
          if (!(synced && !localChanged)) {
            _context0.n = 14;
            break;
          }
          fbReady = true;
          fbAdopt(cd, cm);
          return _context0.a(2);
        case 14:
          if (!(!synced && !fbHasData(S))) {
            _context0.n = 15;
            break;
          }
          fbReady = true;
          fbAdopt(cd, cm);
          return _context0.a(2);
        case 15:
          fbReady = true;
          fbAdopt(fbMerge(cd), cm);
          _context0.n = 17;
          break;
        case 16:
          _context0.p = 16;
          _t9 = _context0.v;
          fbMsg = fbErr(_t9);
          acctRefresh();
        case 17:
          _context0.p = 17;
          fbBusy = false;
          return _context0.f(17);
        case 18:
          return _context0.a(2);
      }
    }, _callee7, null, [[6, 7], [2, 16, 17, 18]]);
  }));
  return _fbPull.apply(this, arguments);
}
/* تعارض الحساب/الجهاز: بيانات الحساب هي الأساس تلقائي، وأي جلسة موجودة على الجهاز بس بتتضاف (من غير سؤال)، والنسخة الكاملة بتتحفظ في forest-fb-backup */
function fbMerge(cd) {
  var have = new Set((cd.sessions || []).map(function (x) {
    return x && (x.id || x.start);
  }));
  var extra = (S.sessions || []).filter(function (x) {
    return x && x.start && !have.has(x.id || x.start);
  });
  if (extra.length) cd.sessions = (cd.sessions || []).concat(extra).sort(function (a, b) {
    return (a.start || 0) - (b.start || 0);
  });
  return cd;
}
function fbConflictSheet() {
  var c = fbPending.cd,
    okC = (c.sessions || []).length,
    okL = S.sessions.length;
  sheet("<h2 style=\"font-size:19px\">لقينا بيانات على الحساب وعلى الجهاز</h2><p class=\"muted\">اختار اللي تعتمد عليه. التاني هيتحفظ كنسخة أمان على الجهاز.</p><div class=\"row\">☁️ الحساب: ".concat(okC, " جلسة • ").concat(c.coins || 0, " سولي كوين</div><div class=\"row\">📱 الجهاز: ").concat(okL, " جلسة • ").concat(S.coins || 0, " سولي كوين</div><button class=\"big\" data-act=\"fbCloud\">استخدم بيانات الحساب</button><button class=\"big ghost\" data-act=\"fbLocal\">ارفع بيانات الجهاز (تستبدل الحساب)</button>"), true);
}
function fbResolve(_x6) {
  return _fbResolve.apply(this, arguments);
}
function _fbResolve() {
  _fbResolve = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(w) {
    var p, _t0;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          if (fbPending) {
            _context1.n = 1;
            break;
          }
          return _context1.a(2);
        case 1:
          p = fbPending;
          fbPending = null;
          closeSheet();
          _context1.p = 2;
          if (!(w === 'cloud')) {
            _context1.n = 3;
            break;
          }
          fbReady = true;
          fbAdopt(p.cd, p.cm);
          _context1.n = 5;
          break;
        case 3:
          try {
            localStorage.setItem('forest-fb-backup', JSON.stringify(p.cd));
          } catch (e) {}
          fbReady = true;
          _context1.n = 4;
          return fbPushNow();
        case 4:
          toast('اترفعت بيانات الجهاز ✔');
        case 5:
          _context1.n = 7;
          break;
        case 6:
          _context1.p = 6;
          _t0 = _context1.v;
          fbMsg = fbErr(_t0);
          acctRefresh();
        case 7:
          return _context1.a(2);
      }
    }, _callee8, null, [[2, 6]]);
  }));
  return _fbResolve.apply(this, arguments);
}
function fbSignIn() {
  if (fbSigning) return;
  if (!FB) {
    toast('استنى لحظة، بنحمّل خدمة الدخول…');
    return;
  }
  fbMsg = '';
  fbSigning = true;
  acctRefresh();
  var pr = new FB.AU.GoogleAuthProvider();
  pr.setCustomParameters({
    prompt: 'select_account'
  });
  FB.AU.signInWithPopup(FB.auth, pr).then(function () {
    return toast('اتسجّل الدخول ✔');
  }).catch(function (e) {
    fbMsg = fbErr(e);
  }).finally(function () {
    fbSigning = false;
    acctRefresh();
  });
}
var inApp = /FBAN|FBAV|Instagram|Line\/|MicroMessenger|; wv\)/i.test(navigator.userAgent || '');
function fbSignOut() {
  if (!FB) return;
  FB.AU.signOut(FB.auth).then(function () {
    try {
      localStorage.removeItem('forest-fb-on');
    } catch (e) {}
    if (!S._uid) {
      delete S._sync;
      delete S._ssig;
    }
    fbReady = false;
    fbMsg = '';
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
    acctRefresh();
    toast('اتسجّل الخروج. بياناتك لسه على الجهاز');
  }).catch(function (e) {
    fbMsg = fbErr(e);
    acctRefresh();
  });
}
function fbSyncNow() {
  if (!FB || !fbUser) return;
  if (fbReady && fbHash(fbSig()) !== S._ssig) {
    fbPushNow().then(function () {
      return toast('اتزامنت ✔');
    }).catch(function (e) {
      fbMsg = fbErr(e);
      acctRefresh();
    });
    return;
  }
  fbPull(true).then(function () {
    if (!fbMsg && !fbPending) toast('البيانات متزامنة ✔');
  });
}
function acctHtml() {
  var b = '';
  if (navigator.onLine === false) b += '<p class="muted">مفيش نت دلوقتي. التطبيق شغال عادي، والمزامنة هتتم لما النت يرجع.</p>';
  if (fbUser) {
    var t = fbLastAt ? new Date(fbLastAt).toLocaleString('ar-EG', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }) : 'لسه';
    b += "<div class=\"row sel\">✔ داخل بحساب: ".concat(esc(fbUser.email || fbUser.displayName || ''), "</div><p class=\"muted\">آخر مزامنة: ").concat(t, "<br>التغييرات بتترفع تلقائيًا، وبتتحدّث بياناتك لما تفتح التطبيق على أي جهاز بنفس الحساب.</p><button class=\"big\" data-act=\"fbSync\">🔄 مزامنة دلوقتي</button><button class=\"big ghost\" data-act=\"fbOut\">تسجيل الخروج</button>");
  } else if (!FB) {
    b += fbLoading ? '<p class="muted">⏳ جاري تحميل خدمة الدخول…</p>' : '<p class="muted">خدمة الدخول مش متحمّلة (محتاجة نت).</p>';
  } else b += '<p class="muted">سجّل دخول بحساب جوجل عشان بياناتك (الغابة والسولي كوين والإحصائيات والإعدادات) تتحفظ على حسابك وتظهر على أي جهاز.</p>' + (inApp ? '<p class="warn">الظاهر إنك فاتح الموقع من جوه تطبيق (واتساب/فيسبوك…). جوجل بتمنع الدخول من هنا، افتح الرابط في كروم أو سفاري.</p>' : '') + (fbSigning ? '<button class="big" disabled>⏳ بنفتح نافذة جوجل…</button>' : '<button class="big" data-act="fbIn">🔐 دخول بحساب جوجل</button>');
  if (fbMsg) b += "<p style=\"color:#f2994a\">⚠️ ".concat(esc(fbMsg), "</p>");
  return b + '<button class="big ghost" data-act="close">إغلاق</button>';
}
function acctSheet() {
  sheet('<h2>👤 حسابي</h2><div id="acctBox">' + acctHtml() + '</div>');
  if (!FB && !fbLoading) {
    fbLoading = true;
    fbMsg = '';
    fbLoad().catch(function (e) {
      fbMsg = fbErr(e);
    }).finally(function () {
      fbLoading = false;
      acctRefresh();
    });
  }
}
function acctRefresh() {
  try {
    gateRender();
  } catch (e) {}
  var bt = $('#acctBtn');
  if (bt) bt.textContent = fbUser ? '☁️' : '👤';
  var x = $('#acctBox');
  if (x && $('#sheet').classList.contains('on')) x.innerHTML = acctHtml();
}

/* ---------- login gate (أول حاجة بتظهر) ---------- */
var gateSt = '',
  gateSkip = false,
  gateT = null,
  gateW = null;
try {
  gateSkip = true;
} catch (e) {}
var GIC = '<svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
var gateWant = function gateWant() {
  return !fbUser && !gateSkip && navigator.onLine !== false;
};
function gateLeaves() {
  var o = '';
  for (var i = 0; i < 9; i++) o += "<i style=\"left:".concat(Math.round(4 + i * 11 + Math.random() * 6), "%;animation-duration:").concat((8 + Math.random() * 6).toFixed(1), "s;animation-delay:").concat((Math.random() * 7).toFixed(1), "s;font-size:").concat(14 + Math.floor(Math.random() * 12), "px\">🍃</i>");
  return o;
}
function gateBuild(g, st) {
  if (gateSt === st) return;
  clearTimeout(gateT);
  clearTimeout(gateW);
  gateSt = st;
  g.className = 'on';
  g.setAttribute('role', 'dialog');
  g.setAttribute('aria-modal', 'true');
  g.setAttribute('aria-label', 'تسجيل الدخول');
  var top = "<div class=\"gleaves\">".concat(gateLeaves(), "</div><div class=\"gwrap\"><div class=\"gglow\"></div><div class=\"gtree\">").concat(treeSVG('oak', 1, false), "</div><h1 class=\"gt\" id=\"gT\">🌲 غابتي</h1>");
  if (st === 'wait') {
    g.innerHTML = top + '<p class="gs" id="gS">جاري التحقق من حسابك<span class="gdots"></span></p></div>';
    gateW = setTimeout(function () {
      fbAuthKnown = true;
      gateRender();
    }, 6000);
  } else {
    g.innerHTML = top + "<p class=\"gs\" id=\"gS\">ازرع شجرتك وانت بتركّز،<br>وبياناتك تتحفظ على حسابك</p><button class=\"gbtn\" id=\"gBtn\" data-act=\"fbIn\"><span class=\"gic\">".concat(GIC, "</span><span class=\"gspin\" hidden></span><span id=\"gBtnT\">دخول بحساب جوجل</span></button><p class=\"gmsg\" id=\"gMsg\" hidden></p><button class=\"gskip\" data-act=\"gskip\">كمّل من غير حساب</button></div>");
  }
}
function gateUpdate(g) {
  var b = g.querySelector('#gBtn'),
    t = g.querySelector('#gBtnT'),
    m = g.querySelector('#gMsg');
  if (!b || !t || !m) return;
  var txt = 'دخول بحساب جوجل',
    dis = false,
    act = 'fbIn',
    spin = false;
  if (fbSigning) {
    txt = 'بنفتح نافذة جوجل…';
    dis = true;
    spin = true;
  } else if (!FB) {
    if (fbMsg) {
      txt = 'إعادة المحاولة';
      act = 'gretry';
    } else {
      txt = 'جاري تحميل خدمة الدخول…';
      dis = true;
      spin = true;
    }
  }
  b.disabled = dis;
  b.dataset.act = act;
  t.textContent = txt;
  var ic = b.querySelector('.gic'),
    sp = b.querySelector('.gspin');
  if (ic) ic.hidden = spin;
  if (sp) sp.hidden = !spin;
  var msg = fbMsg || (inApp ? 'الظاهر إنك فاتح الموقع من جوه تطبيق. جوجل بتمنع الدخول من هنا، افتح الرابط في كروم أو سفاري.' : '');
  if (m.dataset.m !== msg) {
    m.dataset.m = msg;
    m.textContent = msg;
    m.hidden = !msg;
    if (msg) {
      m.style.animation = 'none';
      void m.offsetWidth;
      m.style.animation = '';
    }
  }
}
function gateClose(g) {
  if (!g || gateSt === 'out' || !gateSt) return;
  clearTimeout(gateT);
  clearTimeout(gateW);
  gateSt = 'out';
  g.classList.add('out');
  gateT = setTimeout(function () {
    g.className = '';
    g.innerHTML = '';
    gateSt = '';
  }, 650);
}
function gateOK(g) {
  clearTimeout(gateT);
  gateSt = 'ok';
  g.classList.add('ok');
  var nm = String(fbUser.displayName || fbUser.email || '').split(/[ @]/)[0];
  var T = g.querySelector('#gT'),
    S2 = g.querySelector('#gS');
  if (T) T.textContent = 'أهلاً ' + (nm ? nm + ' ' : '') + '🌱';
  if (S2) S2.textContent = 'جاري تجهيز غابتك…';
  gateT = setTimeout(function () {
    return gateClose(g);
  }, 1300);
}
function gateRender() {
  var g = $('#gate');
  if (!g) return;
  if (fbUser) {
    if (gateSt === 'login') gateOK(g);else if (gateSt === 'wait') gateClose(g);
    return;
  }
  if (!gateWant()) {
    gateClose(g);
    return;
  }
  if (gateSt === 'ok') return;
  var waiting = localStorage.getItem('forest-fb-on') === '1' && !fbAuthKnown;
  gateBuild(g, waiting ? 'wait' : 'login');
  if (!waiting) gateUpdate(g);
}
window.addEventListener('online', function () {
  if (!FB) {
    fbTry = 0;
    fbInit();
  }
  gateRender();
});
window.addEventListener('offline', gateRender);
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'visible') {
    fbPull(false);
  } else if (fbReady && fbUser && fbHash(fbSig()) !== S._ssig) {
    fbPushNow().catch(function () {});
  }
});
window.addEventListener('online', function () {
  if (fbUser) fbPull(false);else fbInit();
});
setInterval(function () {
  if (!document.hidden && fbUser) fbPull(false);
}, 300000);
fbInit();
gateRender();
setInterval(prayerWatch, 1000);
render();
/* تنزيل تلقائي للتلاوات + إعادة المحاولة لما النت يرجع */
offReady.then(function () {
  return setTimeout(autoDlMaybe, 6000);
});
window.addEventListener('online', function () {
  YBAD.clear();
  offRound = 0;
  setTimeout(autoDlMaybe, 2000);
});
try {
  var nc = navigator.connection;
  nc && nc.addEventListener && nc.addEventListener('change', function () {
    return setTimeout(autoDlMaybe, 2000);
  });
} catch (e) {}