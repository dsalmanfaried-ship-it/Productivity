/* غابتي — Service Worker
   1) أوفلاين: بيحفظ الصفحة والملفات على الجهاز، فالتطبيق يفتح حتى من غير نت.
   2) إشعارات Push: الرسائل بتجي data-only من send-reminders.mjs (title, body, url, tag).
   كل ما ترفع نسخة جديدة من أي ملف جنب index.html غيّر VERSION لرقم أكبر. */
const VERSION = 20;
// ما بنمسح غير الكاشات اللي اسمها بيبدأ بـ ghabaty (الدومين github.io مشترك مع مشاريعك التانية)
const PREFIX = "ghabaty";
const CACHE = `${PREFIX}-shell-v${VERSION}`;
const SCOPE = self.registration.scope; // مثال: https://user.github.io/productivity/

// ملفات التطبيق الأساسية. أي ملف مش موجود بيتتخطّى من غير ما التثبيت يفشل.
const SHELL = [
  "./", "./index.html", "./notifications.js", "./miniplayer.js",
  "./manifest.json", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"
];
// مكتبات خارجية بتتخزن عشان التطبيق يشتغل أوفلاين (نسخ فيربيز ثابتة لا تتغير، والخطوط)
const CDN = [
  [/^https:\/\/www\.gstatic\.com\/firebasejs\//, "cache-first"],
  [/^https:\/\/fonts\.googleapis\.com\//, "swr"],
  [/^https:\/\/fonts\.gstatic\.com\//, "cache-first"]
];

const OFFLINE_HTML = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>غابتي</title></head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box;font-family:system-ui,sans-serif;background:#0e2a1e;color:#fff">
<div><div style="font-size:56px">🌱</div><h2>مفيش نت ولسه مفيش نسخة محفوظة</h2><p style="opacity:.85;line-height:1.8">افتح غابتي مرة واحدة وفيه نت، وبعدها هتفتح أوفلاين.</p></div></body></html>`;

const keyOf = u => { const x = new URL(u); x.search = ""; x.hash = ""; return x.href; };
const inScope = u => String(u).startsWith(SCOPE);

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map(async u => {
      try {
        const r = await fetch(new Request(u, { cache: "reload" }));
        if (r.ok) await cache.put(u, r);
      } catch (_) { /* ملف مش موجود أو مفيش نت وقت التثبيت: نكمّل */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k.startsWith(PREFIX) && k !== CACHE);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    if (old.length) { // ده تحديث، مش أول تثبيت: نبلّغ الصفحات المفتوحة
      const cs = await self.clients.matchAll({ type: "window" });
      cs.forEach(c => c.postMessage({ type: "ghabaty-updated" }));
    }
  })());
});

/* ---------- استراتيجيات الكاش ---------- */
// صفحات التطبيق: النت الأول (عشان تاخد آخر نسخة)، ولو بطيء أكتر من 3.5 ثانية أو مفيش نت نفتح المحفوظ
async function navigate(req) {
  const cache = await caches.open(CACHE);
  const key = keyOf(req.url);
  const cached = (await cache.match(key)) || (await cache.match(SCOPE + "index.html")) || (await cache.match(SCOPE));
  const net = fetch(req).then(r => {
    if (r.ok) { cache.put(key, r.clone()); return r; }
    return cached ? cached.clone() : r; // خطأ من السيرفر ومعانا نسخة: نستخدمها
  });
  if (!cached) {
    return net.catch(() => new Response(OFFLINE_HTML, { status: 503, headers: { "content-type": "text/html; charset=utf-8" } }));
  }
  try {
    return await Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error("slow")), 3500))]);
  } catch (_) {
    net.catch(() => {});
    return cached.clone();
  }
}

// باقي ملفات الموقع: بنرجّع المحفوظ فورًا، ونحدّثه في الخلفية للمرة الجاية
async function swr(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  const net = fetch(hit ? new Request(req, { cache: "no-cache" }) : req).then(r => {
    if (r.ok || r.type === "opaque") cache.put(req, r.clone());
    return r;
  });
  if (hit) { net.catch(() => {}); return hit; }
  return net;
}

// ملفات ثابتة مش بتتغير (نسخ فيربيز بالرقم، ملفات الخطوط)
async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === "opaque") cache.put(req, r.clone());
  return r;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  // مش بنلمس: POST (فايرستور/تيليجرام)، وطلبات Range (الصوت والفيديو)
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  if (req.mode === "navigate") {
    if (inScope(url.href)) e.respondWith(navigate(req));
    return;
  }
  if (url.origin === self.location.origin) {
    if (inScope(url.href)) e.respondWith(swr(req));
    return;
  }
  const rule = CDN.find(([re]) => re.test(url.href));
  if (rule) e.respondWith(rule[1] === "cache-first" ? cacheFirst(req) : swr(req));
  // أي حاجة تانية (فايرستور، تيليجرام، يوتيوب...) تروح للنت عادي
});

/* ---------- Push ---------- */
function safeUrl(u) {
  try { const x = new URL(u, SCOPE); return /^https?:$/.test(x.protocol) ? x.href : SCOPE; }
  catch (_) { return SCOPE; }
}

self.addEventListener("push", e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; }
  catch (_) { try { p = { data: { body: e.data.text() } }; } catch (__) {} }
  const d = p.data || {}, n = p.notification || {};
  const title = d.title || n.title || "غابتي 🌳";
  const body = d.body || n.body || "";
  const url = safeUrl(d.url || (p.fcmOptions && p.fcmOptions.link) || "./");
  e.waitUntil((async () => {
    // التطبيق مفتوح قدامك: نبعت الرسالة للصفحة وهي تعرضها في الإشعار العائم (زي ما بيعمل فيربيز نفسه)
    const cs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const seen = cs.find(c => c.visibilityState === "visible");
    if (seen) { seen.postMessage({ type: "ghabaty-push", title, body, url }); return; }
    await self.registration.showNotification(title, {
      body, icon: "./icon-192.png", badge: "./icon-192.png",
      lang: "ar", dir: "rtl", tag: d.tag || "ghabaty-reminder", renotify: true,
      vibrate: [120, 60, 120], data: { url }
    });
  })());
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const target = safeUrl((e.notification.data && e.notification.data.url) || "./");
  e.waitUntil((async () => {
    if (inScope(target)) {
      const cs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      const open = cs.find(c => inScope(c.url));
      if (open) {
        await open.focus();
        if (new URL(target).searchParams.get("go") === "focus") open.postMessage({ type: "ghabaty-go" });
        return;
      }
    }
    await self.clients.openWindow(target);
  })());
});
