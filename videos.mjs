// اختيار فيديو ديني/تحفيزي حقيقي لتذكيرات غابتي (من غير موسيقى ولا بنات).
// المصدر: videos.json = فيديوهات ثابتة + أحدث فيديوهات قنوات رسمية (RSS بتاع يوتيوب، من غير مفتاح API).
// قبل ما أي فيديو يتبعت بنتأكد إنه لسه شغّال (oEmbed) وإن عنوانه واسم قناته ما فيهمش كلمات ممنوعة.
import fs from "node:fs";

const UA = "Mozilla/5.0 (compatible; GhabatyBot/1.0)";
const HEADERS = { "user-agent": UA, "accept-language": "ar,en;q=0.8" };

// توحيد الحروف عشان «موسيقى» و«موسيقي» و«الموسيقَى» يتطابقوا
export const norm = s => String(s || "").replace(/[\u064B-\u065F\u0670\u0640]/g, "")
  .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();
const hit = (text, kw) => (/^[a-z0-9 ]+$/.test(kw) ? new RegExp("\\b" + kw + "\\b").test(text) : text.includes(kw));

export function ytId(u) {
  try {
    const x = new URL(u);
    const h = x.hostname.replace(/^(www|m|music)\./, "");
    const ok = s => (/^[\w-]{11}$/.test(s || "") ? s : "");
    if (h === "youtu.be") return ok(x.pathname.slice(1));
    if (h === "youtube.com" || h === "youtube-nocookie.com") {
      if (x.pathname === "/watch") return ok(x.searchParams.get("v"));
      const m = x.pathname.match(/^\/(?:shorts|embed|live|v)\/([\w-]{11})/);
      return m ? m[1] : "";
    }
  } catch (e) { /* مش رابط */ }
  return "";
}
const decodeXml = s => String(s || "").replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e) => {
  if (e[0] === "#") return String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : +e.slice(1));
  return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[e.toLowerCase()];
});
export function parseFeed(xml) {
  return [...String(xml).matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(m => {
    const b = m[1];
    return {
      id: (b.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/) || [])[1],
      title: decodeXml((b.match(/<title>([\s\S]*?)<\/title>/) || [])[1]),
      author: decodeXml((b.match(/<author>\s*<name>([\s\S]*?)<\/name>/) || [])[1])
    };
  }).filter(e => e.id && e.title);
}
// عنوان نضيف للرسالة: من غير هاشتاجات ولا فواصل زيادة
export const cleanTitle = t => String(t || "").replace(/#[^\s#]+/g, "").replace(/[|｜\-–—\s]+$/g, "").replace(/\s+/g, " ").trim().slice(0, 100);

export function loadCatalog(url) {
  try { return JSON.parse(fs.readFileSync(url, "utf8")); }
  catch (e) { console.warn("videos.json مش متاح:", e.message); return {}; }
}

export function createPicker({ catalog = {}, fetchImpl = globalThis.fetch, random = Math.random, log = console } = {}) {
  const C = { channels: [], videos: [], prefer: [], exclude: [], ...catalog };
  const bad = C.exclude.map(norm).filter(Boolean);
  const good = C.prefer.map(norm).filter(Boolean);
  const blockIds = new Set(C.blockIds || []); // فيديوهات بعينها عايز تشيلها (اكتب الـ id)
  const isBad = text => { const t = norm(text); return bad.some(k => hit(t, k)); };
  const weight = c => (good.some(k => hit(norm(c.title), k)) ? 6 : 1);
  const feedCache = new Map(); // قناة واحدة بتتسحب مرة واحدة في التشغيلة حتى لو أكتر من مستخدم محتاج فيديو

  async function get(url) {
    const r = await fetchImpl(url, { headers: HEADERS, signal: AbortSignal.timeout(8000), redirect: "follow" });
    return { ok: r.ok, status: r.status, text: await r.text() };
  }
  async function channelId(ch) {
    if (/^UC[\w-]{22}$/.test(ch.id || "")) return ch.id;
    if (!ch.page) return null;
    const { text } = await get(ch.page);
    const m = text.match(/feeds\/videos\.xml\?channel_id=(UC[\w-]{22})/) || text.match(/"(?:externalId|channelId)":"(UC[\w-]{22})"/) || text.match(/youtube\.com\/channel\/(UC[\w-]{22})/);
    return m ? m[1] : null;
  }
  function channelVideos(ch) {
    const key = ch.id || ch.page || ch.name;
    if (!feedCache.has(key)) feedCache.set(key, (async () => {
      try {
        const id = await channelId(ch);
        if (!id) throw new Error("مش لاقي id القناة");
        const r = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`);
        if (!r.ok) throw new Error("HTTP " + r.status);
        const list = parseFeed(r.text).map(e => ({ ...e, who: ch.name ? ch.name.replace(/\s*\(.*\)\s*$/, "") : e.author }));
        if (!list.length) throw new Error("القناة مفيهاش فيديوهات");
        return list;
      } catch (e) { log.warn(`videos: القناة «${ch.name || key}» اتخطّت (${e.message})`); return []; }
    })());
    return feedCache.get(key);
  }
  // dead = اتمسح أو خاص | ok = شغّال (ومعاه العنوان) | unknown = مقدرناش نتأكد (نت/حظر مؤقت)، فبنكمّل
  async function oembed(id) {
    try {
      const r = await fetchImpl("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id), { headers: HEADERS, signal: AbortSignal.timeout(8000) });
      if (r.status === 404 || r.status === 400) return { state: "dead" };
      if (!r.ok) return { state: "unknown" };
      const j = await r.json();
      return { state: "ok", title: j.title, author: j.author_name };
    } catch (e) { return { state: "unknown" }; }
  }
  function weightedPick(items) {
    let r = random() * items.reduce((s, c) => s + weight(c), 0);
    for (const c of items) { r -= weight(c); if (r < 0) return c; }
    return items[items.length - 1];
  }

  // links: روابط المستخدم (لو كتب)، seen: آخر فيديوهات اتبعتتله. بيرجّع {id,url,label,who} أو null لو مفيش ولا فيديو شغّال.
  async function pick({ links = [], seen = [] } = {}) {
    const mine = links.length > 0;
    let pool;
    if (mine) pool = links.map(u => ({ url: u, id: ytId(u), title: "", who: "" }));
    else {
      pool = (C.videos || []).map(v => ({ id: v.id, title: v.title || "", who: v.who || "" }));
      for (const list of await Promise.all((C.channels || []).map(channelVideos))) pool.push(...list);
      pool = pool.filter(c => /^[\w-]{11}$/.test(c.id || "") && !blockIds.has(c.id) && !isBad(`${c.title} ${c.who}`));
      pool = [...new Map(pool.map(c => [c.id, c])).values()];
    }
    const seenSet = new Set(seen);
    let fresh = pool.filter(c => !c.id || !seenSet.has(c.id));
    if (!fresh.length) fresh = pool; // اتشافوا كلهم: نبدأ من الأول
    for (let i = 0; i < 6 && fresh.length; i++) {
      const c = weightedPick(fresh);
      fresh = fresh.filter(x => x !== c);
      if (!c.id) return { id: "", url: c.url, label: "فيديو تحفيزي", who: "" }; // رابط مش يوتيوب: زي ما كتبه المستخدم
      const o = await oembed(c.id);
      if (o.state === "dead") { log.warn(`videos: ${c.id} مش متاح، بنجرّب غيره`); continue; }
      const title = cleanTitle(o.title || c.title);
      const who = o.author || c.who || "";
      if (!mine && isBad(`${o.title || ""} ${who}`)) { log.warn(`videos: ${c.id} اتشال (كلمة ممنوعة في العنوان أو القناة)`); continue; }
      return { id: c.id, url: "https://www.youtube.com/watch?v=" + c.id, label: title || "فيديو", who };
    }
    return null;
  }
  return { pick, isBad };
}
