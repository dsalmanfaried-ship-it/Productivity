/* غابتي — الإحصائيات على طريقة Forest.
   شاشة واحدة: يوم / أسبوع / شهر / سنة + رسم أعمدة لوقت التركيز + توزيع التاجات + الغابة (الأشجار الحيّة والميتة).
   بتقرا الجلسات من S.sessions والتاجات من S.tags (نفس بيانات التطبيق). مفيش أي كتابة على Firebase.
   بتتحمّل لوحدها من notifications.js، وبتضيف زرار «📊 إحصائياتي» جوه «حسابي». */

const LS_VIEW = "ghabaty-stats-view";
const LS_CFG = "ghabaty-reminders";
const WD = ["سبت", "أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"]; // الأسبوع بيبدأ السبت
const MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const VIEWS = [["day", "يوم"], ["week", "أسبوع"], ["month", "شهر"], ["year", "سنة"]];
const PALETTE = ["#4aa37a", "#e0a63a", "#5b8def", "#d6685d", "#9a7bd1", "#3fb6c4"];
const NICE_MIN = [20, 24, 32, 40, 48, 64, 80, 100, 120, 160, 200, 240, 320, 400, 480]; // دقايق (الخطوة = الرقم ÷ 4)
const NICE_HR = [12, 16, 20, 24, 32, 40, 48, 64, 80, 100, 120, 160, 200, 240, 320, 400, 480, 640, 800, 1000, 1200, 1600, 2000, 2400, 3200, 4000, 4800];

const fmtDur = m => {
  m = Math.max(0, Math.round(m));
  const h = Math.floor(m / 60), r = m % 60;
  return h ? (r ? `${h} س ${r} د` : `${h} س`) : `${r} د`;
};
const dayWord = n => (n === 1 ? "يوم واحد" : n === 2 ? "يومين" : n >= 3 && n <= 10 ? `${n} أيام` : `${n} يوم`);
const pad = n => String(n).padStart(2, "0");
const hLabel = h => `${h % 12 || 12}${h < 12 ? "ص" : "م"}`;
const addDays = (d, n) => { const x = new Date(d + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
const dowIdx = d => (new Date(d + "T00:00:00Z").getUTCDay() + 1) % 7; // 0 = السبت
const shortDate = d => `${+d.slice(8)} ${MONTHS[+d.slice(5, 7) - 1]}`;

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const btn = (cls, text, fn, label) => { const b = el("button", cls, text); b.type = "button"; b.onclick = fn; if (label) b.setAttribute("aria-label", label); return b; };

const appReady = () => typeof S !== "undefined" && S && Array.isArray(S.sessions);
function readCfg() { try { return JSON.parse(localStorage.getItem(LS_CFG)) || {}; } catch (e) { return {}; } }
function zoneOf() {
  const c = readCfg();
  for (const z of [c.tz, Intl.DateTimeFormat().resolvedOptions().timeZone, "Africa/Cairo"]) {
    try { if (z) { new Intl.DateTimeFormat("en", { timeZone: z }); return z; } } catch (e) {}
  }
  return "Africa/Cairo";
}

/* ---------------- البيانات ---------------- */
function prepare(tz) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const parse = ms => { const o = {}; for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value; return { d: `${o.year}-${o.month}-${o.day}`, h: (+o.hour) % 24, mi: +o.minute }; };
  const rows = [];
  for (const s of S.sessions) {
    if (!s || !s.start) continue;
    const p = parse(+s.start);
    rows.push({ d: p.d, h: p.h, mi: p.mi, ok: !!s.ok, m: s.ok ? Math.max(0, +s.mins || 0) : 0, tag: s.tag, t: +s.start });
  }
  rows.sort((a, b) => a.t - b.t);
  return { rows, today: parse(Date.now()).d };
}
// توزيع دقايق الجلسة على الساعات اللي عدّت عليها (جلسة 90 دقيقة من 9:30 = نص ساعة + ساعة)
function spread(r, arr) {
  let left = r.m, h = r.h, room = 60 - r.mi;
  while (left > 0 && h < 24) { const put = Math.min(left, room); arr[h] += put; left -= put; h++; room = 60; }
}
function rangeOf(view, off, today) {
  if (view === "day") {
    const d = addDays(today, -off);
    return { from: d, to: d, n: 24, keyOf: r => r.h, title: off === 0 ? "النهاردة" : off === 1 ? "إمبارح" : shortDate(d), xl: i => (i % 6 === 0 ? hLabel(i) : ""), name: hLabel };
  }
  if (view === "week") {
    const ws = addDays(today, -dowIdx(today) - off * 7);
    return { from: ws, to: addDays(ws, 6), n: 7, keyOf: r => diffDays(ws, r.d), title: `${shortDate(ws)} – ${shortDate(addDays(ws, 6))}`, xl: i => WD[i], name: i => WD[i] };
  }
  if (view === "month") {
    const ref = new Date(Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1 - off, 1));
    const y = ref.getUTCFullYear(), m = ref.getUTCMonth(), n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return { from: `${y}-${pad(m + 1)}-01`, to: `${y}-${pad(m + 1)}-${pad(n)}`, n, keyOf: r => +r.d.slice(8) - 1, title: `${MONTHS[m]} ${y}`, xl: i => (i === 0 || (i + 1) % 5 === 0 ? String(i + 1) : ""), name: i => `${i + 1} ${MONTHS[m]}` };
  }
  const y = +today.slice(0, 4) - off;
  return { from: `${y}-01-01`, to: `${y}-12-31`, n: 12, keyOf: r => +r.d.slice(5, 7) - 1, title: String(y), xl: i => String(i + 1), name: i => MONTHS[i] };
}
function axisOf(maxMin) {
  if (maxMin <= 480) return { max: NICE_MIN.find(x => x >= maxMin) || 480, unit: "د", div: 1 };
  const hrs = maxMin / 60;
  return { max: (NICE_HR.find(x => x >= hrs) || Math.ceil(hrs / 4) * 4) * 60, unit: "س", div: 60 };
}
function streakOf(rows, today) {
  const days = new Set(rows.filter(r => r.ok).map(r => r.d));
  let cur = 0, i = days.has(today) ? 0 : 1;
  while (days.has(addDays(today, -i))) { cur++; i++; }
  return cur;
}
const tagColor = (t, i) => (t && /^#[0-9a-f]{3,8}$/i.test(String(t.color || "")) ? t.color : PALETTE[i % PALETTE.length]);
const treeOf = m => (m < 20 ? "🌱" : m < 45 ? "🌿" : m < 90 ? "🌳" : "🌲");

/* ---------------- الشكل ---------------- */
const CSS = `
.st-ov{position:fixed;inset:0;z-index:99999;display:flex;align-items:flex-end;justify-content:center;background:rgba(5,22,16,.74);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);font-family:inherit;animation:st-fade .18s ease-out}
.st-box{width:min(440px,100%);max-height:94vh;overflow-y:auto;overscroll-behavior:contain;direction:rtl;background:#0f3a2d;color:#f4f1e4;border-radius:24px 24px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:0 -12px 50px rgba(0,0,0,.45);animation:st-up .24s cubic-bezier(.2,.8,.2,1)}
@media(min-width:560px){.st-ov{align-items:center;padding:16px}.st-box{border-radius:24px}}
.st-box button{font-family:inherit;cursor:pointer}
.st-box button:focus-visible{outline:2px solid #9be07a;outline-offset:2px}
.st-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.st-head h2{margin:0;font-size:19px;font-weight:800}
.st-streak{font-size:13px;opacity:.85;margin-inline-start:auto}
.st-x{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:inherit;font-size:16px}
.st-seg{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;padding:3px;background:rgba(255,255,255,.08);border-radius:14px}
.st-seg button{border:0;border-radius:11px;padding:9px 0;background:none;color:inherit;font-size:14px;font-weight:600}
.st-seg button[aria-pressed=true]{background:#f4f1e4;color:#0f3a2d}
.st-nav{direction:ltr;display:flex;align-items:center;justify-content:space-between;margin:12px 2px}
.st-nav button{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:inherit;font-size:20px;line-height:1}
.st-nav button:disabled{opacity:.3;cursor:default}
.st-nav b{font-size:15px}
.st-card{background:#eef3ec;color:#17302a;border-radius:18px;padding:14px 14px 10px;margin-bottom:12px}
.st-card h3{margin:0 0 4px;font-size:15px;font-weight:800}
.st-total{margin:0;font-size:13px;color:#4c625a}
.st-chart{direction:ltr;display:flex;height:180px;margin-top:34px}
.st-y{position:relative;width:38px;flex:none}
.st-y span{position:absolute;right:6px;transform:translateY(50%);font-size:10px;line-height:1;color:#6b7f77}
.st-plot{position:relative;flex:1}
.st-gl{position:absolute;left:0;right:0;height:1px;background:rgba(23,48,42,.13)}
.st-bars{position:absolute;inset:0;display:flex;gap:var(--g,3px)}
.st-bar{flex:1;min-width:0;padding:0;border:0;background:none;display:flex;align-items:flex-end;position:relative}
.st-fill{position:relative;width:100%;border-radius:5px 5px 0 0;background:#7cc2a0;transform-origin:bottom;animation:st-grow .45s cubic-bezier(.2,.8,.2,1) both}
.st-bar.on .st-fill{background:#1f7a57}
.st-bar.on .st-fill::after{content:"";position:absolute;top:-5px;left:50%;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#eef3ec;border:2px solid #4aa37a;box-sizing:border-box}
.st-tip{position:absolute;transform:translate(-50%,-100%);margin-top:-12px;padding:3px 10px;border-radius:9px;background:#fff;color:#17302a;font-size:12px;font-weight:800;white-space:nowrap;box-shadow:0 3px 12px rgba(0,0,0,.18);pointer-events:none;z-index:2}
.st-xl{direction:ltr;display:flex;gap:var(--g,3px);margin:6px 0 2px 38px}
.st-xl i{flex:1;position:relative;height:13px}
.st-xl b{position:absolute;left:50%;transform:translateX(-50%);font-weight:500;font-style:normal;font-size:10px;color:#6b7f77;white-space:nowrap}
.st-goal{margin:10px 0 2px;font-size:13px}
.st-meter{height:8px;border-radius:6px;background:rgba(23,48,42,.12);overflow:hidden;margin-top:5px}
.st-meter i{display:block;height:100%;border-radius:6px;background:#2f9467}
.st-chips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
.st-chip{background:rgba(255,255,255,.07);border-radius:14px;padding:10px 4px;text-align:center}
.st-chip b{display:block;font-size:16px;font-weight:800}
.st-chip small{display:block;margin-top:2px;font-size:11px;opacity:.72}
.st-tag{display:grid;grid-template-columns:78px 1fr auto;gap:8px;align-items:center;margin:8px 0;font-size:13px}
.st-tag span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.st-tag .bar{height:9px;border-radius:6px;background:rgba(23,48,42,.1);overflow:hidden}
.st-tag .bar i{display:block;height:100%;border-radius:6px}
.st-tag em{font-style:normal;font-size:12px;color:#4c625a}
.st-gard{position:relative;margin-top:10px;padding:40px 10px 12px;border-radius:18px;background:linear-gradient(#3a7a3f,#1f4f2c);display:flex;flex-wrap:wrap;justify-content:center;gap:2px 4px}
.st-t{font-size:26px;line-height:1.15;transform-origin:50% 100%;user-select:none}
.st-t.alive{animation:st-sway 3.6s ease-in-out infinite;animation-delay:calc(var(--i) * -.37s)}
.st-t.dead{filter:saturate(.6)}
.st-t.more{font-size:13px;align-self:center;opacity:.85;padding:0 4px}
.st-say{position:absolute;top:9px;right:12px;max-width:80%;padding:5px 11px;border-radius:12px;background:#0b2a21;color:#f4f1e4;font-size:12px;font-weight:700;border:1px solid rgba(255,255,255,.2)}
.st-say::after{content:"";position:absolute;bottom:-6px;right:18px;width:10px;height:10px;background:#0b2a21;border:1px solid rgba(255,255,255,.2);border-top:0;border-left:0;transform:rotate(45deg)}
.st-empty{margin:18px 0;text-align:center;font-size:14px;opacity:.8}
@keyframes st-fade{from{opacity:0}}
@keyframes st-up{from{transform:translateY(24px);opacity:.4}}
@keyframes st-grow{from{transform:scaleY(0)}}
@keyframes st-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@media(prefers-reduced-motion:reduce){.st-ov,.st-box,.st-fill,.st-t.alive{animation:none!important}}
`;
function injectCss() {
  if (document.getElementById("stStyle")) return;
  const s = document.createElement("style");
  s.id = "stStyle";
  s.textContent = CSS;
  document.head.appendChild(s);
}

/* ---------------- الشاشة ---------------- */
let overlay = null;
function close() {
  if (!overlay) return;
  overlay.remove();
  overlay = null;
  document.removeEventListener("keydown", onKey);
}
const onKey = e => { if (e.key === "Escape") close(); };

function open() {
  if (overlay) { close(); return; }
  injectCss();
  let view = "week";
  try { const v = localStorage.getItem(LS_VIEW); if (VIEWS.some(x => x[0] === v)) view = v; } catch (e) {}
  let off = 0, sel = null;
  const tz = zoneOf();
  const data = appReady() ? prepare(tz) : { rows: [], today: "" };
  const tagNames = Object.fromEntries((typeof S !== "undefined" && S && Array.isArray(S.tags) ? S.tags : []).map((t, i) => [t.id, { name: t.name, color: tagColor(t, i) }]));

  overlay = el("div", "st-ov");
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
  const box = el("div", "st-box");
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "إحصائياتي");
  overlay.append(box);
  document.body.append(overlay);
  document.addEventListener("keydown", onKey);

  function paint() {
    box.replaceChildren();
    const streak = data.rows.length ? streakOf(data.rows, data.today) : 0;
    const head = el("div", "st-head");
    head.append(el("h2", "", "📊 إحصائياتي"));
    if (streak) head.append(el("span", "st-streak", `🔥 ${dayWord(streak)} ورا بعض`));
    head.append(btn("st-x", "✕", close, "إغلاق"));
    box.append(head);

    const seg = el("div", "st-seg");
    for (const [k, name] of VIEWS) {
      const b = btn("", name, () => { view = k; off = 0; sel = null; try { localStorage.setItem(LS_VIEW, k); } catch (e) {} paint(); });
      b.setAttribute("aria-pressed", String(k === view));
      seg.append(b);
    }
    box.append(seg);

    if (!data.rows.length) { box.append(el("p", "st-empty", "لسه مفيش جلسات. ابدأ جلسة وازرع أول شجرة 🌱")); return; }

    const rg = rangeOf(view, off, data.today);
    const inR = data.rows.filter(r => r.d >= rg.from && r.d <= rg.to);
    const sums = new Array(rg.n).fill(0), hours = new Array(24).fill(0);
    for (const r of inR) if (r.ok) { spread(r, hours); if (view !== "day") sums[rg.keyOf(r)] += r.m; }
    if (view === "day") for (let i = 0; i < 24; i++) sums[i] = hours[i];
    const total = sums.reduce((a, b) => a + b, 0);
    const alive = inR.filter(r => r.ok), dead = inR.length - alive.length;

    const nav = el("div", "st-nav");
    nav.append(btn("", "‹", () => { off++; sel = null; paint(); }, "الفترة اللي قبلها"));
    nav.append(el("b", "", rg.title));
    const next = btn("", "›", () => { off--; sel = null; paint(); }, "الفترة اللي بعدها");
    next.disabled = off === 0;
    nav.append(next);
    box.append(nav);

    // الرسم
    const card = el("section", "st-card");
    card.append(el("h3", "", "توزيع وقت التركيز"), el("p", "st-total", `إجمالي وقت التركيز: ${fmtDur(total)}`));
    const peak = Math.max(0, ...sums);
    if (sel === null || sel >= rg.n) sel = peak > 0 ? sums.indexOf(peak) : -1;
    const ax = view === "day" ? { max: Math.max(60, Math.ceil(peak / 15) * 15), unit: "د", div: 1 } : axisOf(peak);
    const chart = el("div", "st-chart");
    chart.style.setProperty("--g", rg.n > 20 ? "2px" : "4px");
    const yb = el("div", "st-y"), plot = el("div", "st-plot"), bars = el("div", "st-bars");
    for (let i = 0; i <= 4; i++) {
      const y = el("span", "", i ? `${Math.round(ax.max * i / 4 / ax.div)}${ax.unit}` : "0"); y.style.bottom = `${i * 25}%`; yb.append(y);
      if (i) { const g = el("div", "st-gl"); g.style.bottom = `${i * 25}%`; plot.append(g); }
    }
    const tip = el("div", "st-tip");
    const bs = [];
    const pick = i => {
      sel = i;
      bs.forEach((b, j) => b.classList.toggle("on", j === i));
      if (sums[i] > 0) {
        tip.hidden = false;
        tip.textContent = fmtDur(sums[i]);
        tip.style.left = `${Math.min(88, Math.max(12, (i + 0.5) / rg.n * 100))}%`;
        tip.style.bottom = `${Math.min(100, sums[i] / ax.max * 100)}%`;
      } else tip.hidden = true;
    };
    sums.forEach((v, i) => {
      const b = btn("st-bar", "", () => pick(i), `${rg.name(i)}: ${fmtDur(v)}`);
      b.onmouseenter = () => pick(i);
      const f = el("span", "st-fill");
      f.style.height = v > 0 ? `${Math.max(2, v / ax.max * 100)}%` : "0";
      b.append(f);
      bs.push(b); bars.append(b);
    });
    plot.append(bars, tip);
    chart.append(yb, plot);
    const xl = el("div", "st-xl");
    xl.style.setProperty("--g", rg.n > 20 ? "2px" : "4px");
    for (let i = 0; i < rg.n; i++) { const c = el("i"); const t = rg.xl(i); if (t) c.append(el("b", "", t)); xl.append(c); }
    card.append(chart, xl);
    pick(sel);
    if (sel < 0) tip.hidden = true;

    // الهدف
    const goal = Math.min(960, Math.max(0, +readCfg().goalMin || 0));
    if (goal > 0 && view !== "year") {
      const g = el("div", "st-goal");
      if (view === "day") {
        g.append(el("span", "", `🎯 الهدف: ${fmtDur(total)} من ${fmtDur(goal)} (${Math.min(100, Math.round(total / goal * 100))}%)`));
        const m = el("div", "st-meter"), f = el("i"); f.style.width = `${Math.min(100, total / goal * 100)}%`; m.append(f); g.append(m);
      } else {
        const elapsed = Math.max(1, Math.min(rg.n, diffDays(rg.from, data.today < rg.to ? data.today : rg.to) + 1));
        const hit = sums.slice(0, elapsed).filter(v => v >= goal).length;
        g.append(el("span", "", `🎯 حققت هدفك في ${hit} من ${elapsed} ${elapsed > 10 ? "يوم" : "أيام"}`));
      }
      card.append(g);
    }
    box.append(card);

    // أرقام سريعة
    const best = Math.max(...hours);
    const elapsedAll = Math.max(1, Math.min(diffDays(rg.from, rg.to) + 1, diffDays(rg.from, data.today < rg.to ? data.today : rg.to) + 1));
    const chips = el("div", "st-chips");
    const chip = (v, l) => { const c = el("div", "st-chip"); c.append(el("b", "", v), el("small", "", l)); chips.append(c); };
    chip(String(alive.length), "شجرة");
    chip(String(dead), "ماتت");
    if (view === "day") chip(alive.length ? fmtDur(Math.max(...alive.map(r => r.m))) : "—", "أطول جلسة");
    else chip(total ? fmtDur(total / elapsedAll) : "—", "متوسط اليوم");
    chip(best > 0 ? hLabel(hours.indexOf(best)) : "—", "أنشط ساعة");
    box.append(chips);

    // التاجات
    const tm = {};
    for (const r of alive) tm[r.tag] = (tm[r.tag] || 0) + r.m;
    const tagRows = Object.entries(tm).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (tagRows.length) {
      const tc = el("section", "st-card");
      tc.append(el("h3", "", "توزيع التاجات"));
      tagRows.forEach(([id, m], i) => {
        const info = tagNames[id] || { name: "بدون تاج", color: PALETTE[i % PALETTE.length] };
        const row = el("div", "st-tag"), bar = el("div", "bar"), f = el("i");
        f.style.width = `${Math.max(3, total ? m / total * 100 : 0)}%`; f.style.background = info.color; bar.append(f);
        row.append(el("span", "", info.name), bar, el("em", "", `${total ? Math.round(m / total * 100) : 0}% · ${fmtDur(m)}`));
        tc.append(row);
      });
      box.append(tc);
    }

    // الغابة
    const gc = el("section", "st-card");
    gc.append(el("h3", "", view === "day" ? "غابة اليوم" : "غابة الفترة"));
    const gard = el("div", "st-gard");
    const say = dead ? "ركّز وإلا هدبل! 🥀" : alive.length ? "غابتك بتكبر 🌳 كمّل" : "ازرع أول شجرة 🌱";
    gard.append(el("div", "st-say", say));
    const CAP = 48, shown = inR.slice(-CAP);
    if (inR.length > CAP) gard.append(el("span", "st-t more", `+${inR.length - CAP}`));
    shown.forEach((r, i) => {
      const t = el("span", "st-t " + (r.ok ? "alive" : "dead"), r.ok ? treeOf(r.m) : "🥀");
      t.style.setProperty("--i", String(i));
      t.title = r.ok ? fmtDur(r.m) : "ماتت";
      gard.append(t);
    });
    if (!shown.length) gard.append(el("span", "st-empty", "مفيش أشجار في الفترة دي"));
    gc.append(gard);
    box.append(gc);
  }
  paint();
  box.querySelector(".st-x")?.focus();
}

/* ---------------- زر داخل «حسابي» ---------------- */
function addButton() {
  const acct = document.getElementById("acctBox");
  if (!acct || document.getElementById("openStats")) return;
  const b = btn("big ghost", "📊 إحصائياتي", open);
  b.id = "openStats";
  const closeBtn = acct.querySelector('[data-act="close"]');
  if (closeBtn) acct.insertBefore(b, closeBtn);
  else acct.appendChild(b);
}
new MutationObserver(addButton).observe(document.documentElement, { childList: true, subtree: true });
addButton();
window.ghabatyStats = { open, close };
