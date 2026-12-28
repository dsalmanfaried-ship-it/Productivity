/* غابتي — Service Worker (نسخة ES5) */
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* غابتي — Service Worker
   1) أوفلاين: بيحفظ الصفحة والملفات على الجهاز، فالتطبيق يفتح حتى من غير نت.
   2) إشعارات Push: الرسائل بتجي data-only من send-reminders.mjs (title, body, url, tag).
   كل ما ترفع نسخة جديدة من أي ملف جنب index.html غيّر VERSION لرقم أكبر. */
var VERSION = 1;
// ما بنمسح غير الكاشات اللي اسمها بيبدأ بـ ghabaty (الدومين github.io مشترك مع مشاريعك التانية)
var PREFIX = "ghabaty-legacy";
var CACHE = "".concat(PREFIX, "-shell-v").concat(VERSION);
var SCOPE = self.registration.scope; // مثال: https://user.github.io/productivity/

// ملفات التطبيق الأساسية. أي ملف مش موجود بيتتخطّى من غير ما التثبيت يفشل.
var SHELL = ["./", "./index.html", "./app.js", "./polyfills.js", "./notifications.js", "./miniplayer.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];
// مكتبات خارجية بتتخزن عشان التطبيق يشتغل أوفلاين (نسخ فيربيز ثابتة لا تتغير، والخطوط)
var CDN = [[/^https:\/\/www\.gstatic\.com\/firebasejs\//, "cache-first"], [/^https:\/\/fonts\.googleapis\.com\//, "swr"], [/^https:\/\/fonts\.gstatic\.com\//, "cache-first"]];
var OFFLINE_HTML = "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>غابتي</title></head>\n<body style=\"margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box;font-family:system-ui,sans-serif;background:#0e2a1e;color:#fff\">\n<div><div style=\"font-size:56px\">🌱</div><h2>مفيش نت ولسه مفيش نسخة محفوظة</h2><p style=\"opacity:.85;line-height:1.8\">افتح غابتي مرة واحدة وفيه نت، وبعدها هتفتح أوفلاين.</p></div></body></html>";
var keyOf = function keyOf(u) {
  var x = new URL(u);
  x.search = "";
  x.hash = "";
  return x.href;
};
var inScope = function inScope(u) {
  return String(u).startsWith(SCOPE);
};
self.addEventListener("install", function (e) {
  e.waitUntil(_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var cache;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return caches.open(CACHE);
        case 1:
          cache = _context2.v;
          _context2.n = 2;
          return Promise.all(SHELL.map(/*#__PURE__*/function () {
            var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(u) {
              var r, _t;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.p = _context.n) {
                  case 0:
                    _context.p = 0;
                    _context.n = 1;
                    return fetch(new Request(u, {
                      cache: "reload"
                    }));
                  case 1:
                    r = _context.v;
                    if (!r.ok) {
                      _context.n = 2;
                      break;
                    }
                    _context.n = 2;
                    return cache.put(u, r);
                  case 2:
                    _context.n = 4;
                    break;
                  case 3:
                    _context.p = 3;
                    _t = _context.v;
                  case 4:
                    return _context.a(2);
                }
              }, _callee, null, [[0, 3]]);
            }));
            return function (_x) {
              return _ref2.apply(this, arguments);
            };
          }()));
        case 2:
          _context2.n = 3;
          return self.skipWaiting();
        case 3:
          return _context2.a(2);
      }
    }, _callee2);
  }))());
});
self.addEventListener("activate", function (e) {
  e.waitUntil(_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var old, cs;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return caches.keys();
        case 1:
          old = _context3.v.filter(function (k) {
            return k.startsWith(PREFIX) && k !== CACHE;
          });
          _context3.n = 2;
          return Promise.all(old.map(function (k) {
            return caches.delete(k);
          }));
        case 2:
          _context3.n = 3;
          return self.clients.claim();
        case 3:
          if (!old.length) {
            _context3.n = 5;
            break;
          }
          _context3.n = 4;
          return self.clients.matchAll({
            type: "window"
          });
        case 4:
          cs = _context3.v;
          cs.forEach(function (c) {
            return c.postMessage({
              type: "ghabaty-updated"
            });
          });
        case 5:
          return _context3.a(2);
      }
    }, _callee3);
  }))());
});

/* ---------- استراتيجيات الكاش ---------- */
// صفحات التطبيق: النت الأول (عشان تاخد آخر نسخة)، ولو بطيء أكتر من 3.5 ثانية أو مفيش نت نفتح المحفوظ
function navigate(_x2) {
  return _navigate.apply(this, arguments);
}
function _navigate() {
  _navigate = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(req) {
    var cache, key, cached, net, _t2, _t3, _t4;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          _context6.n = 1;
          return caches.open(CACHE);
        case 1:
          cache = _context6.v;
          key = keyOf(req.url);
          _context6.n = 2;
          return cache.match(key);
        case 2:
          _t3 = _context6.v;
          if (_t3) {
            _context6.n = 4;
            break;
          }
          _context6.n = 3;
          return cache.match(SCOPE + "index.html");
        case 3:
          _t3 = _context6.v;
        case 4:
          _t2 = _t3;
          if (_t2) {
            _context6.n = 6;
            break;
          }
          _context6.n = 5;
          return cache.match(SCOPE);
        case 5:
          _t2 = _context6.v;
        case 6:
          cached = _t2;
          net = fetch(req).then(function (r) {
            if (r.ok) {
              cache.put(key, r.clone());
              return r;
            }
            return cached ? cached.clone() : r; // خطأ من السيرفر ومعانا نسخة: نستخدمها
          });
          if (cached) {
            _context6.n = 7;
            break;
          }
          return _context6.a(2, net.catch(function () {
            return new Response(OFFLINE_HTML, {
              status: 503,
              headers: {
                "content-type": "text/html; charset=utf-8"
              }
            });
          }));
        case 7:
          _context6.p = 7;
          _context6.n = 8;
          return Promise.race([net, new Promise(function (_, no) {
            return setTimeout(function () {
              return no(new Error("slow"));
            }, 3500);
          })]);
        case 8:
          return _context6.a(2, _context6.v);
        case 9:
          _context6.p = 9;
          _t4 = _context6.v;
          net.catch(function () {});
          return _context6.a(2, cached.clone());
      }
    }, _callee6, null, [[7, 9]]);
  }));
  return _navigate.apply(this, arguments);
} // باقي ملفات الموقع: بنرجّع المحفوظ فورًا، ونحدّثه في الخلفية للمرة الجاية
function swr(_x3) {
  return _swr.apply(this, arguments);
}
function _swr() {
  _swr = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(req) {
    var cache, hit, net;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          _context7.n = 1;
          return caches.open(CACHE);
        case 1:
          cache = _context7.v;
          _context7.n = 2;
          return cache.match(req);
        case 2:
          hit = _context7.v;
          net = fetch(hit ? new Request(req, {
            cache: "no-cache"
          }) : req).then(function (r) {
            if (r.ok || r.type === "opaque") cache.put(req, r.clone());
            return r;
          });
          if (!hit) {
            _context7.n = 3;
            break;
          }
          net.catch(function () {});
          return _context7.a(2, hit);
        case 3:
          return _context7.a(2, net);
      }
    }, _callee7);
  }));
  return _swr.apply(this, arguments);
} // ملفات ثابتة مش بتتغير (نسخ فيربيز بالرقم، ملفات الخطوط)
function cacheFirst(_x4) {
  return _cacheFirst.apply(this, arguments);
}
function _cacheFirst() {
  _cacheFirst = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(req) {
    var cache, hit, r;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          _context8.n = 1;
          return caches.open(CACHE);
        case 1:
          cache = _context8.v;
          _context8.n = 2;
          return cache.match(req);
        case 2:
          hit = _context8.v;
          if (!hit) {
            _context8.n = 3;
            break;
          }
          return _context8.a(2, hit);
        case 3:
          _context8.n = 4;
          return fetch(req);
        case 4:
          r = _context8.v;
          if (r.ok || r.type === "opaque") cache.put(req, r.clone());
          return _context8.a(2, r);
      }
    }, _callee8);
  }));
  return _cacheFirst.apply(this, arguments);
}
self.addEventListener("fetch", function (e) {
  var req = e.request;
  // مش بنلمس: POST (فايرستور/تيليجرام)، وطلبات Range (الصوت والفيديو)
  if (req.method !== "GET" || req.headers.has("range")) return;
  var url = new URL(req.url);
  if (req.mode === "navigate") {
    if (inScope(url.href)) e.respondWith(navigate(req));
    return;
  }
  if (url.origin === self.location.origin) {
    if (inScope(url.href)) e.respondWith(swr(req));
    return;
  }
  var rule = CDN.find(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 1),
      re = _ref5[0];
    return re.test(url.href);
  });
  if (rule) e.respondWith(rule[1] === "cache-first" ? cacheFirst(req) : swr(req));
  // أي حاجة تانية (فايرستور، تيليجرام، يوتيوب...) تروح للنت عادي
});

/* ---------- Push ---------- */
function safeUrl(u) {
  try {
    var x = new URL(u, SCOPE);
    return /^https?:$/.test(x.protocol) ? x.href : SCOPE;
  } catch (_) {
    return SCOPE;
  }
}
self.addEventListener("push", function (e) {
  var p = {};
  try {
    p = e.data ? e.data.json() : {};
  } catch (_) {
    try {
      p = {
        data: {
          body: e.data.text()
        }
      };
    } catch (__) {}
  }
  var d = p.data || {},
    n = p.notification || {};
  var title = d.title || n.title || "غابتي 🌳";
  var body = d.body || n.body || "";
  var url = safeUrl(d.url || p.fcmOptions && p.fcmOptions.link || "./");
  e.waitUntil(_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var cs, seen;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return self.clients.matchAll({
            type: "window",
            includeUncontrolled: true
          });
        case 1:
          cs = _context4.v;
          seen = cs.find(function (c) {
            return c.visibilityState === "visible";
          });
          if (!seen) {
            _context4.n = 2;
            break;
          }
          seen.postMessage({
            type: "ghabaty-push",
            title: title,
            body: body,
            url: url
          });
          return _context4.a(2);
        case 2:
          _context4.n = 3;
          return self.registration.showNotification(title, {
            body: body,
            icon: "./icon-192.png",
            badge: "./icon-192.png",
            lang: "ar",
            dir: "rtl",
            tag: d.tag || "ghabaty-reminder",
            renotify: true,
            vibrate: [120, 60, 120],
            data: {
              url: url
            }
          });
        case 3:
          return _context4.a(2);
      }
    }, _callee4);
  }))());
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var target = safeUrl(e.notification.data && e.notification.data.url || "./");
  e.waitUntil(_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var cs, open;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          if (!inScope(target)) {
            _context5.n = 3;
            break;
          }
          _context5.n = 1;
          return self.clients.matchAll({
            type: "window",
            includeUncontrolled: true
          });
        case 1:
          cs = _context5.v;
          open = cs.find(function (c) {
            return inScope(c.url);
          });
          if (!open) {
            _context5.n = 3;
            break;
          }
          _context5.n = 2;
          return open.focus();
        case 2:
          if (new URL(target).searchParams.get("go") === "focus") open.postMessage({
            type: "ghabaty-go"
          });
          return _context5.a(2);
        case 3:
          _context5.n = 4;
          return self.clients.openWindow(target);
        case 4:
          return _context5.a(2);
      }
    }, _callee5);
  }))());
});