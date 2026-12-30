"use strict";
// Εικονίδια: Tabler Icons (MIT, Paweł Kuna)· του χόκεϊ δικό μας. Σημαίες: circle-flags (MIT, HatScripts)
const ICO = {"scan": "<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M15 8h.01\" /><path d=\"M6 13l2.644 -2.644a1.21 1.21 0 0 1 1.712 0l3.644 3.644\" /><path d=\"M13 13l1.644 -1.644a1.21 1.21 0 0 1 1.712 0l1.644 1.644\" /><path d=\"M3 7v-2a2 2 0 0 1 2 -2h2\" /><path d=\"M3 17v2a2 2 0 0 0 2 2h2\" /><path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /><path d=\"M17 21h2a2 2 0 0 0 2 -2v-2\" />", "clock": "<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /><path d=\"M12 7v5l3 3\" />", "est": "<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /><path d=\"M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0\" /><path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" />", "star": "<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245\" />", "yes": "<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M5 12l5 5l10 -10\" />", "1": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M12 7l4.76 3.45l-1.76 5.55h-6l-1.76 -5.55l4.76 -3.45\"/><path d=\"M12 7v-4m3 13l2.5 3m-.74 -8.55l3.74 -1.45m-11.44 7.05l-2.56 2.95m.74 -8.55l-3.74 -1.45\"/>", "2": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M5.65 5.65l12.7 12.7\"/><path d=\"M5.65 18.35l12.7 -12.7\"/><path d=\"M12 3a9 9 0 0 0 9 9\"/><path d=\"M3 12a9 9 0 0 1 9 9\"/>", "3": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M6 5.3a9 9 0 0 1 0 13.4\"/><path d=\"M18 5.3a9 9 0 0 0 0 13.4\"/>", "5": "<path d=\"M13 21l3.5 -2l-4.5 -4l2 -4.5\"/><path d=\"M5 7l4 3l5 .5l4 2.5l2.5 3\"/><path d=\"M4 20l5 -1l1.5 -2\"/><path d=\"M13.007 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/><path d=\"M6.007 3.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0\"/>", "6": "<path d=\"M15 9l-6 6\"/><path d=\"M10 12l2 2\"/><path d=\"M12 10l2 2\"/><path d=\"M8 21a5 5 0 0 0 -5 -5\"/><path d=\"M16 3c-7.18 0 -13 5.82 -13 13a5 5 0 0 0 5 5c7.18 0 13 -5.82 13 -13a5 5 0 0 0 -5 -5\"/><path d=\"M16 3a5 5 0 0 0 5 5\"/>", "7": "<path d=\"M5.636 18.364a9 9 0 1 0 12.728 -12.728a9 9 0 0 0 -12.728 12.728\"/><path d=\"M12.495 3.02a9 9 0 0 1 -9.475 9.475\"/><path d=\"M20.98 11.505a9 9 0 0 0 -9.475 9.475\"/><path d=\"M9 9l2 2\"/><path d=\"M13 13l2 2\"/><path d=\"M11 7l2 1\"/><path d=\"M7 11l1 2\"/><path d=\"M16 11l1 2\"/><path d=\"M11 16l2 1\"/>", "8": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M12 12a8 8 0 0 0 8 4\"/><path d=\"M7.5 13.5a12 12 0 0 0 8.5 6.5\"/><path d=\"M12 12a8 8 0 0 0 -7.464 4.928\"/><path d=\"M12.951 7.353a12 12 0 0 0 -9.88 4.111\"/><path d=\"M12 12a8 8 0 0 0 -.536 -8.928\"/><path d=\"M15.549 15.147a12 12 0 0 0 1.38 -10.611\"/>", "0": "<path d=\"M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235\"/>", "x": "<path d=\"M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12\"/><path d=\"M16 3l0 4\"/><path d=\"M8 3l0 4\"/><path d=\"M4 11l16 0\"/><path d=\"M8 15h2v2h-2l0 -2\"/>", "back": "<path d=\"M15 6l-6 6l6 6\"/>", "down": "<path d=\"M6 9l6 6l6 -6\"/>", "go": "<path d=\"M9 6l6 6l-6 6\"/>", "up": "<path d=\"M3 17l6 -6l4 4l8 -8\"/><path d=\"M14 7l7 0l0 7\"/>", "dn": "<path d=\"M3 7l6 6l4 -4l8 8\"/><path d=\"M21 10l0 7l-7 0\"/>", "home": "<path d=\"M5 12l-2 0l9 -9l9 9l-2 0\"/><path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\"/><path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\"/>", "cup": "<path d=\"M8 21l8 0\"/><path d=\"M12 17l0 4\"/><path d=\"M7 4l10 0\"/><path d=\"M17 4v8a5 5 0 0 1 -10 0v-8\"/><path d=\"M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/><path d=\"M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/>", "slip": "<path d=\"M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2\"/>", "find": "<path d=\"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\"/><path d=\"M21 21l-6 -6\"/>", "plus": "<path d=\"M12 5l0 14\"/><path d=\"M5 12l14 0\"/>", "ok": "<path d=\"M5 12l5 5l10 -10\"/>", "del": "<path d=\"M18 6l-12 12\"/><path d=\"M6 6l12 12\"/>", "4": "<path d=\"M7 3l5 13c.6 1.6 1.8 3 3.500 3h3a2 2 0 0 0 0 -4h-3.500\"/><path d=\"M4 19h4\"/><path d=\"M17 3l-3.500 8\"/>"};
const FLAGS = new Set("afghanistan aland-islands albania algeria american-samoa andorra angola anguilla antarctica antigua-and-barbuda argentina armenia aruba ascension-island australia austria azerbaijan bahamas bahrain bangladesh barbados belarus belgium belize benin bermuda bhutan bolivia bosnia-and-herzegovina bosnia-herzegovina botswana bouvet-island brazil british-indian-ocean-territory british-virgin-islands brunei bulgaria burkina-faso burundi cambodia cameroon canada canary-islands cape-verde caribbean-netherlands cayman-islands central-african-republic ceuta-and-melilla chad chile china christmas-island clipperton-island cocos-keeling-islands colombia comoros congo congo-brazzaville congo-kinshasa cook-islands costa-rica cote-d-ivoire croatia cuba curacao cyprus czech-republic czechia denmark diego-garcia djibouti dominica dominican-republic dr-congo ecuador egypt el-salvador england equatorial-guinea eritrea estonia eswatini ethiopia europe european-union falkland-islands faroe-islands fiji finland france french-guiana french-polynesia french-southern-territories gabon gambia georgia germany ghana gibraltar greece greenland grenada guadeloupe guam guatemala guernsey guinea guinea-bissau guyana haiti heard-and-mcdonald-islands honduras hong-kong hong-kong-sar-china hungary iceland india indonesia iran iraq ireland isle-of-man israel italy ivory-coast jamaica japan jersey jordan kazakhstan kenya kiribati kosovo kuwait kyrgyzstan laos latvia lebanon lesotho liberia libya liechtenstein lithuania luxembourg macao-sar-china madagascar malawi malaysia maldives mali malta marshall-islands martinique mauritania mauritius mayotte mexico micronesia moldova monaco mongolia montenegro montserrat morocco mozambique myanmar myanmar-burma namibia nauru nepal netherlands new-caledonia new-zealand nicaragua niger nigeria niue norfolk-island north-korea north-macedonia northern-ireland northern-mariana-islands norway oman pakistan palau palestine palestinian-territories panama papua-new-guinea paraguay peru philippines pitcairn-islands poland portugal puerto-rico qatar reunion romania russia rwanda samoa san-marino sao-tome-and-principe sark saudi-arabia scotland senegal serbia seychelles sierra-leone singapore sint-maarten slovakia slovenia solomon-islands somalia south-africa south-georgia-and-south-sandwich-islands south-korea south-sudan spain sri-lanka st-barthelemy st-helena st-kitts-and-nevis st-lucia st-martin st-pierre-and-miquelon st-vincent-and-grenadines sudan suriname svalbard-and-jan-mayen swaziland sweden switzerland syria taiwan tajikistan tanzania thailand timor-leste togo tokelau tonga trinidad-and-tobago tristan-da-cunha tunisia turkey turkiye turkmenistan turks-and-caicos-islands tuvalu u-s-outlying-islands u-s-virgin-islands uae uganda ukraine united-arab-emirates united-kingdom united-nations united-states uruguay usa uzbekistan vanuatu vatican-city venezuela vietnam wales wallis-and-futuna western-sahara yemen zambia zimbabwe".split(" "));
const $ = document.getElementById("app"), NAV = document.getElementById("nav"), D = "data/";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
const n2 = x => x.toFixed(2).replace(".", ","), pc = x => (x * 100 < 1 ? "<1" : Math.round(x * 100)) + "%";
const load = p => fetch(D + p, { cache: "no-cache" }).then(r => { if (!r.ok) throw r.status; return r.json(); });
const when = s => new Date(s).toLocaleString("el-GR", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Athens" });
const nowAth = () => new Date().toLocaleString("sv", { timeZone: "Europe/Athens" }).replace(" ", "T").slice(0, 16);
// ώρα Ελλάδας χωρίς ζώνη στο κείμενο: δεν περνά από Date, για να μη μετακινείται σε συσκευή άλλης χώρας
const dm = s => +s.slice(8, 10) + "/" + +s.slice(5, 7), hm = s => esc(s.slice(11, 16));
const dayName = d => { const t = nowAth().slice(0, 10), y = new Date(d + "T12:00"), k = Math.round((y - new Date(t + "T12:00")) / 864e5); return k === 0 ? "Σήμερα" : k === 1 ? "Αύριο" : y.toLocaleDateString("el-GR", { weekday: "long" }).replace(/^./, c => c.toUpperCase()); };
const at = s => `${dayName(s.slice(0, 10))}, ${hm(s)}`;
const store = { get() { try { return JSON.parse(localStorage.z || "{}"); } catch { return {}; } }, set() { try { localStorage.z = JSON.stringify(st); } catch { } } };
const ico = (k, c = "") => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ICO.x}</svg>`;
const hex = (c, d) => /^#[0-9a-f]{6}$/i.test(c || "") ? c : d;
const sw = (c = []) => `<svg class="sw" viewBox="0 0 14 22" aria-hidden="true"><path d="M5 1h8L9 21H1z" fill="${hex(c?.[0], "#8b949c")}"/><path d="M9.500 1H13L9 21H5.500z" fill="${hex(c?.[1], "#d5dade")}"/><path class="edge" d="M5 1h8L9 21H1z"/></svg>`;
const caps = s => esc(String(s).toLocaleUpperCase("el"));
const long = s => { const n = Math.max(...String(s).split(/[\s-]+/).map(w => w.length)); return n > 11 ? ` class="xl"` : n > 8 ? ` class="lg"` : ""; };
const MARK = `<svg class="mark" viewBox="0 0 26 32" aria-hidden="true"><path d="M13.500 1H25l-5.300 30H8.700l3.500-19.700L3 15.600 4.500 7z"/></svg>`;
const flag = (s, sp) => FLAGS.has(s) ? `<img class="fl" src="flags/${s}.svg" alt="" width="22" height="22" loading="lazy">` : `<span class="fl ic">${ico(sp)}</span>`;
const plain = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ς/g, "σ");
let ix, M, tab = "an", day, seq = 0, PK = {}, topY = {}, etab = "g", pstat = "", GP = [], TK = null, DAY = null;
let st = Object.assign({ sport: 0, slip: [] }, store.get()); if (!Array.isArray(st.slip)) st.slip = []; if (!Array.isArray(st.bets)) st.bets = []; if (!st.fav || typeof st.fav !== "object") st.fav = {};

/* ---------- επιλογές και δελτίο ---------- */
const bestOf = o => o.books?.length ? Math.max(...o.books.map(b => b[1])) : o.odd;
const keyOf = (id, l, o) => `${id}|${l.type}|${l.opt || ""}|${o.num}`, inSlip = k => st.slip.some(x => x.k === k);
const entry = (g, l, o) => ({ k: keyOf(g.id, l, o), id: g.id, at: g.at, sport: g.sport, h: g.home.name, a: g.away.name, hc: g.home.colors, ac: g.away.colors, market: l.name, pick: optName(o, l, g), p: o.market, odd: o.odd, books: Object.fromEntries((o.books || []).map(b => [b[0], b[1]])) });
function box(g, l, o, label, extra = "") {
  const e = entry(g, l, o); PK[e.k] = e;
  return `<button class="o" data-k="${esc(e.k)}" aria-pressed="${inSlip(e.k)}" aria-label="${esc(`${e.pick}, ${l.name}, ${n2(bestOf(o))}`)}"><span>${esc(label)}</span><b>${n2(bestOf(o))}</b>${extra}</button>`;
}
function toggle(k) {
  const i = st.slip.findIndex(x => x.k === k);
  if (i >= 0) st.slip.splice(i, 1);
  else if (PK[k]) { const [id, t, o] = k.split("|"); st.slip = st.slip.filter(x => !x.k.startsWith(`${id}|${t}|${o}|`)); st.slip.push(PK[k]); }      // μία επιλογή ανά αγορά
  store.set(); nav();
  $.querySelectorAll(".o[data-k]").forEach(b => b.setAttribute("aria-pressed", inSlip(b.dataset.k)));
}

/* ---------- κοινά κομμάτια ---------- */
const gm = g => ({ id: g.id, at: g.at, sport: g.sport, home: { name: g.h }, away: { name: g.a } });
const over = g => g.st === 4 ? 2 : g.at <= nowAth() ? 1 : 0;
const place = g => [g.cn, g.comp].filter((x, i, a) => x && a.indexOf(x) === i).join(", ");
const byWorth = (a, b) => a.tp - b.tp || b.rank - a.rank || (a.at < b.at ? -1 : 1);
const field = sp => `<span class="bg ${sp === 2 ? "court" : sp === 3 ? "tennis" : "pitch"}" aria-hidden="true"></span>`;
function odds3(g) {      // κουτάκια 1 Χ 2 ή νικητής
  const m = gm(g), l = g.ml?.[0], n = l ? l.options.length : g.odds.length, lab = n === 3 ? ["1", "Χ", "2"] : ["1", "2"];
  if (l) return `<div class="os">${l.options.map((o, i) => box(m, l, o, lab[i])).join("")}</div>`;
  return n > 1 && n < 4 ? `<div class="os">${g.odds.map((o, i) => `<span class="o flat"><span>${lab[i]}</span><b>${n2(o)}</b></span>`).join("")}</div>` : "";
}
function card(g, showComp) {
  const ov = over(g), open = ov ? g.sport < 4 : g.deep, T = (n, c, s) => `<span class="tm">${sw(c)}<b>${esc(n)}</b>${ov === 2 && s >= 0 ? `<strong>${+s}</strong>` : ""}</span>`;
  const inner = `${showComp ? `<span class="cp">${flag(g.cs, g.sport)}${esc(place(g))}</span>` : ""}<span class="t">${ov === 2 ? "Τέλος" : ov ? "Ξεκίνησε" : hm(g.at)}</span><span class="tms">${T(g.h, g.hc, g.hs)}${T(g.a, g.ac, g.as)}</span>${open ? ico("go", "go") : ""}`;
  const top = open ? `<button class="hit" data-${ov ? "live" : "m"}="${+g.id}" aria-label="${ov ? "Στατιστικά" : "Ανάλυση"}: ${esc(g.h)}, ${esc(g.a)}">${inner}</button>` : `<div class="hit">${inner}</div>`;
  if (g.sport === 2 && !ov && g.ml?.length > 1) {
    const m = gm(g), cell = (l, i) => { if (!l) return `<span class="o flat"></span>`; const o = l.options[i]; return box(m, l, o, l.type === 33 ? "" : l.type === 35 ? (o.lead > 0 ? "+" : "") + String(o.lead).replace(".", ",") : o.name.replace(/^Πάνω από/, "Πάνω").replace(/^Κάτω από/, "Κάτω")); };
    const by = t => g.ml.find(l => l.type === t), L = [by(33), by(35), by(34)];
    return `<article class="g">${top}<div class="grid3"><i>Νικητής</i><i>Χάντικαπ</i><i>Συνολικά</i>${[0, 1].map(i => L.map((l, j) => cell(l, j === 2 ? 1 - i : i)).join("")).join("")}</div></article>`;
  }
  return `<article class="g${ov ? " past" : ""}">${top}${ov ? "" : odds3(g)}</article>`;
}
const pan = x => x ? `<div class="pan">${x}</div>` : "";
const hero = g => `<article class="hero">${field(g.sport)}<button class="hit" data-m="${+g.id}"><span class="cp">${flag(g.cs, g.sport)}<span>${esc(place(g))}</span><em>${dayName(g.at.slice(0, 10))} ${hm(g.at)}</em></span><span class="big">${sw(g.hc)}<b>${caps(g.h)}</b></span><span class="big">${sw(g.ac)}<b>${caps(g.a)}</b></span></button>${odds3(g)}</article>`;
const compList = gs => { const c = {}; gs.forEach(g => { (c[g.ci] ??= { g, n: 0 }).n++; }); return Object.values(c).sort((a, b) => byWorth(a.g, b.g)); };

const star = (id, n) => id ? `<button class="fv" data-fav="${+id}" data-n="${esc(n)}" aria-pressed="${!!st.fav[id]}" aria-label="Αγαπημένη ομάδα: ${esc(n)}">${ico("star")}</button>` : "";
const byDay = gs => [...new Set(gs.map(g => g.at.slice(0, 10)))].map(d => `<p class="dy">${dayName(d)}</p>${pan(gs.filter(g => g.at.startsWith(d)).map(g => card(g, true)).join(""))}`).join("");
const c1 = x => String(Math.round(x * 10) / 10).replace(".", ",");

/* ---------- αρχική ---------- */
function home() {
  const days = [...new Set(ix.games.map(g => g.at.slice(0, 10)))].sort(), today = nowAth().slice(0, 10);
  if (!days.includes(day)) day = days.find(d => ix.games.some(g => g.deep && g.at.startsWith(d) && !over(g))) || days.find(d => d >= today) || days.at(-1);
  const sports = [[0, "Δημοφιλή"], ...[...new Map(ix.games.map(g => [g.sport, g.sn]))].sort((a, b) => a[0] - b[0])];
  if (!sports.some(s => s[0] === st.sport)) st.sport = 0;
  const on = ix.games.filter(g => g.at.startsWith(day)), up = on.filter(g => !over(g)), deep = up.filter(g => g.deep).sort(byWorth);
  let body;
  if (!st.sport) {
    // εναλλάξ ποδόσφαιρο και μπάσκετ, για να μη γεμίζει η αρχή με ένα άθλημα
    const F = deep.filter(g => g.sport === 1), B = deep.filter(g => g.sport === 2), mix = []; for (let i = 0; i < Math.max(F.length, B.length); i++) mix.push(...[F[i], B[i]].filter(Boolean));
    const top = mix.slice(0, 6), rest = deep.filter(g => !top.includes(g)).slice(0, 14).sort((a, b) => a.at < b.at ? -1 : 1);
    const mine = ix.games.filter(g => (st.fav[g.hi] || st.fav[g.ai]) && over(g) !== 2).slice(0, 8), any = Object.keys(st.fav).length;
    body = `${dayCard(DAY)}${mine.length ? `<h2>Οι ομάδες σου</h2>${byDay(mine)}` : ""}${top.length ? `<h2>Κορυφαίοι αγώνες</h2><div class="car">${top.map(hero).join("")}</div>` : ""}
    <h2>Δημοφιλείς διοργανώσεις</h2><div class="car chips">${compList(up.filter(g => g.deep)).slice(0, 12).map(({ g, n }) => `<button data-c="${+g.ci}">${flag(g.cs, g.sport)}<span><small>${esc(g.sn)}</small>${esc(g.comp)}</span></button>`).join("") || `<p class="lead">Καμία για αυτή την ημέρα.</p>`}</div>
    ${rest.length ? `<h2>Επόμενοι αγώνες</h2>${pan(rest.map(g => card(g, true)).join(""))}` : ""}${top.length ? "" : `<p class="empty">Δεν μένουν άλλοι αγώνες με ανάλυση για αυτή την ημέρα. Δες την επόμενη.</p>`}${any ? "" : `<button class="btn ghost" data-go="s">${ico("star")}Διάλεξε τις ομάδες σου</button>`}`;
  } else {
    const gs = on.filter(g => g.sport === st.sport);
    body = compList(gs).sort((a, b) => gs.some(g => g.ci === b.g.ci && !over(g)) - gs.some(g => g.ci === a.g.ci && !over(g)) || gs.some(g => g.ci === b.g.ci && g.deep) - gs.some(g => g.ci === a.g.ci && g.deep) || byWorth(a.g, b.g))
      .map(({ g }) => `<section>${compHead(g)}<div class="pan">${gs.filter(x => x.ci === g.ci).sort((x, y) => over(x) - over(y) || (x.at < y.at ? -1 : 1)).map(x => card(x)).join("")}</div></section>`).join("") || `<p class="empty">Δεν υπάρχουν αγώνες για αυτή την ημέρα. Δοκίμασε άλλη ημέρα ή άλλο άθλημα.</p>`;
  }
  const b = ix.base, n = x => x.toLocaleString("el-GR");
  $.innerHTML = `<header class="top"><div class="in"><h1 aria-label="Άσος">${MARK}<span>ΑΣΟΣ</span></h1>
  <div class="days">${days.map(d => `<button data-day="${esc(d)}" aria-pressed="${d === day}">${esc(dayName(d))}<small>${dm(d)}</small></button>`).join("")}</div></div>
  <nav class="sports" aria-label="Άθλημα">${sports.map(([i, s]) => `<button data-sport="${+i}" aria-pressed="${i === st.sport}">${ico(i)}${esc(s)}</button>`).join("")}</nav></header>
  <main>${body}<footer>Σε κάθε κουτάκι βλέπεις την καλύτερη τιμή από Stoiximan, Novibet και Superbet, ή την ενδεικτική όπου δεν υπάρχουν. Ενημέρωση ${when(ix.updated)}. Η βάση έχει ${n(b.games)} αγώνες και ${n(b.teams)} ομάδες.</footer></main>`;
  $.querySelector('.sports [aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "center" });
}
const compHead = g => `<h2 class="ch">${flag(g.cs, g.sport)}<span><small>${esc(g.cn && g.cn !== g.comp ? g.cn : g.sn)}</small>${esc(g.comp)}</span></h2>`;

/* ---------- διοργανώσεις ---------- */
const bar = (t, back) => `<header class="top slim"><div class="in">${back ? `<button class="back" data-back aria-label="Πίσω">${ico("back")}</button>` : ""}<h1>${t}</h1></div></header>`;
function search() {
  $.innerHTML = `${bar("Διοργανώσεις")}<main><label class="find">${ico("find")}<span class="sr">Αναζήτηση χώρας, διοργάνωσης ή ομάδας</span><input id="q" type="search" placeholder="Χώρα, διοργάνωση ή ομάδα" autocomplete="off" enterkeyhint="search"></label><div id="res"></div></main>`;
  results("");
}
function results(q) {
  const w = plain(q).trim(), row = ({ g, n }) => `<button class="cr" data-c="${+g.ci}">${flag(g.cs, g.sport)}<span><small>${esc([g.cn, g.sn].filter(Boolean).join(", "))}</small><b>${esc(g.comp)}</b></span><em>${n}</em>${ico("go")}</button>`;
  const live = ix.games.filter(g => over(g) !== 2), all = compList(live), out = document.getElementById("res");
  if (!w) { const pop = all.filter(c => c.g.tp < 99); const F = Object.entries(st.fav); out.innerHTML = `${F.length ? `<h2>Οι ομάδες σου</h2><div class="rows">${F.map(([i, x]) => `<div class="cr tm2">${ico(x[1])}<span><b>${esc(x[0])}</b></span>${star(i, x[0])}</div>`).join("")}</div>` : `<p class="fine">Γράψε μια ομάδα και πάτησε το αστέρι. Οι αγώνες της θα βγαίνουν πρώτοι στην αρχική.</p>`}${pop.length ? `<h2>Δημοφιλείς</h2><div class="rows">${pop.map(row).join("")}</div>` : ""}<h2>Όλες</h2><div class="rows">${all.filter(c => c.g.tp === 99).sort((a, b) => (a.g.cn || "Ω").localeCompare(b.g.cn || "Ω", "el") || a.g.comp.localeCompare(b.g.comp, "el")).map(row).join("")}</div>`; return; }
  const cs = all.filter(c => plain(`${c.g.cn} ${c.g.comp}`).includes(w)), gs = live.filter(g => plain(`${g.h} ${g.a}`).includes(w)).sort((a, b) => a.at < b.at ? -1 : 1).slice(0, 20);
  const T = {}; live.forEach(g => { if (g.sport !== 3) [[g.hi, g.h], [g.ai, g.a]].forEach(([i, n]) => { if (i && plain(n).includes(w)) T[i] = [n, g]; }); });
  const ts = Object.entries(T).slice(0, 8);
  out.innerHTML = `${ts.length ? `<h2>Ομάδες</h2><div class="rows">${ts.map(([i, [n, g]]) => `<div class="cr tm2">${ico(g.sport)}<span><small>${esc(g.sn)}</small><b>${esc(n)}</b></span>${star(i, n)}</div>`).join("")}</div>` : ""}${cs.length ? `<h2>Διοργανώσεις</h2><div class="rows">${cs.map(row).join("")}</div>` : ""}${gs.length ? `<h2>Αγώνες</h2>${byDay(gs)}` : ""}${cs.length + gs.length ? "" : `<p class="empty">Δεν βρέθηκε κάτι. Δοκίμασε μέρος του ονόματος, ίσως με λατινικά γράμματα.</p>`}`;
}
function comp(ci) {
  const gs = ix.games.filter(g => g.ci === ci).sort((a, b) => a.at < b.at ? -1 : 1), days = [...new Set(gs.map(g => g.at.slice(0, 10)))];
  if (!gs.length) return fail("Αυτή η διοργάνωση δεν έχει αγώνες τις επόμενες ημέρες.");
  $.innerHTML = `${bar(`${flag(gs[0].cs, gs[0].sport)}<span><small>${esc(gs[0].cn || gs[0].sn)}</small>${esc(gs[0].comp)}</span>`, 1)}<main>${days.map(d => `<h2>${dayName(d)} <small class="dt">${dm(d)}</small></h2>${pan(gs.filter(g => g.at.startsWith(d)).sort((x, y) => over(x) - over(y)).map(g => card(g)).join(""))}`).join("")}</main>`;
}

/* ---------- δελτίο ---------- */
async function slip(me) {
  const ids = [...new Set(st.slip.map(x => x.id))], fresh = {};
  await Promise.all(ids.map(id => load(`m/${id}.json`).then(m => { fresh[id] = m; }, () => { })));      // ξαναδιαβάζει τις τιμές, ώστε το σύνολο να μην είναι παλιό
  if (me !== seq) return;
  st.slip = st.slip.map(x => { const m = fresh[x.id]; if (!m) return { ...x, old: 1 }; for (const l of [...m.lines, ...propLines(m)]) for (const o of l.options) if (keyOf(m.id, l, o) === x.k) return entry(m, l, o); return { ...x, old: 1 }; });
  store.set(); drawSlip();
}
function drawSlip() {
  const S = st.slip, same = S.length !== new Set(S.map(x => x.id)).size, now = nowAth(), gone = S.some(x => x.at <= now || x.old);
  const T = ["Stoiximan", "Novibet", "Superbet"].map(b => { const miss = S.filter(x => !x.books[b]).length; return { b, miss, t: miss ? 0 : S.reduce((p, x) => p * x.books[b], 1) }; }), best = Math.max(...T.map(x => x.t)), prob = S.reduce((p, x) => p * x.p, 1);
  $.innerHTML = `${bar("Δελτίο")}${slipTabs("d")}<main>${S.length ? `<div class="slip">${S.map(x => `<div class="sl">${ico(x.sport)}<div><b>${esc(x.pick)}</b><span>${esc(x.market)}</span><button class="lnk" data-m="${+x.id}">${esc(x.h)} - ${esc(x.a)}</button><span>${x.at <= now ? `<em class="up">Ξεκίνησε</em>` : at(x.at)}${x.old && x.at > now ? `. <em class="up">Η τιμή μπορεί να είναι παλιά</em>` : ""}</span></div><strong>${n2(Math.max(x.odd * !Object.keys(x.books).length, ...Object.values(x.books)))}</strong><button class="rm" data-rm="${esc(x.k)}" aria-label="Αφαίρεση: ${esc(x.pick)}">${ico("del")}</button></div>`).join("")}</div>
  <h2>${S.length > 1 ? "Σύνολο ανά εταιρεία" : "Τιμή ανά εταιρεία"}</h2>
  ${same ? `<p class="lead">Έχεις δύο επιλογές από τον ίδιο αγώνα. Οι εταιρείες τις τιμολογούν μαζί με δικό τους τρόπο, οπότε το σύνολο δεν βγαίνει με πολλαπλασιασμό. Δες το μέσα στην εταιρεία.</p>` : `<div class="tot">${T.map(x => `<div class="${x.t && x.t === best ? "win" : ""}"><span>${x.b}</span><b>${x.t ? n2(x.t) : "-"}</b><small>${x.miss ? (x.miss === S.length ? "Δεν έχει τιμές" : `Λείπ${x.miss === 1 ? "ει 1 τιμή" : `ουν ${x.miss} τιμές`}`) : x.t === best ? "Η καλύτερη" : `${n2(best - x.t)} λιγότερο`}</small></div>`).join("")}</div>
  <p class="lead">Με βάση τις αποδόσεις, ${S.length > 1 ? "το δελτίο βγαίνει ολόκληρο" : "η επιλογή βγαίνει"} περίπου <b>${prob >= .1 ? pc(prob) : (prob * 100).toFixed(1).replace(".", ",") + "%"}</b> των φορών.</p>`}
  <p class="fine">${gone ? "Κάποιος αγώνας ξεκίνησε ή η τιμή του δεν ανανεώνεται πια, αφαίρεσέ τον για σωστό σύνολο. " : ""}Εδώ συγκρίνεις τιμές, δεν παίζεις. Οι αποδόσεις αλλάζουν, δες τις τελικές στην εταιρεία.</p><button class="btn wide" data-bplay>Το έπαιξα, παρακολούθησέ το</button><button class="btn ghost wide" data-clear>Άδειασμα δελτίου</button>`
    : `<div class="none">${ico("slip")}<p>Το δελτίο είναι άδειο.</p><p class="lead">Πάτησε μια απόδοση σε όποιον αγώνα θέλεις. Εδώ θα δεις ποια εταιρεία δίνει το μεγαλύτερο σύνολο.</p><button class="btn" data-go="">Δες τους αγώνες</button></div>`}</main>`;
}

/* ---------- αγώνας ---------- */
const TABS = { od: "Αποδόσεις", an: "Ανάλυση", pl: "Παίκτες", ab: "Απουσίες", st: "Στατιστικά" }, tabsOf = m => Object.entries(TABS).filter(([k]) => k === "pl" ? m.props : k === "ab" ? m.sport !== 3 : 1);
function match(m) {
  M = m;
  const w = m.lines.find(l => l.type === 1 || l.type === 33 || l.type === 60), P = w && w.options, lab = P && P.length === 3 ? ["1", "Χ", "2"] : ["1", "2"];
  $.innerHTML = `<header class="top mt">${field(m.sport)}<div class="in"><button class="back" data-back aria-label="Πίσω">${ico("back")}</button><p class="cn">${esc(m.compName)}</p>
  <h1 class="duo"><span><span class="sf">${sw(m.home.colors)}${m.sport === 3 ? "" : star(m.home.id, m.home.name)}</span><b${long(m.home.name)}>${caps(m.home.name)}</b></span><span class="hr">${hm(m.at)}<small>${dayName(m.at.slice(0, 10))}</small></span><span><span class="sf">${m.sport === 3 ? "" : star(m.away.id, m.away.name)}${sw(m.away.colors)}</span><b${long(m.away.name)}>${caps(m.away.name)}</b></span></h1>
  ${P ? `<div class="pr" aria-label="Πιθανότητες αγοράς">${P.map((o, i) => `<span class="${i === 0 ? "h" : i === P.length - 1 ? "a" : "d"}" style="flex-grow:${(o.market * 100).toFixed(1)}"><small>${lab[i]}</small><b>${pc(o.market)}</b><i></i></span>`).join("")}</div>` : ""}${m.at <= nowAth() ? `<button class="btn wide golive" data-live="${+m.id}">Σκορ και στατιστικά παικτών</button>` : ""}</div></header>
  <nav class="tabs" role="tablist">${tabsOf(m).map(([k, t]) => `<button role="tab" id="t-${k}" data-tab="${k}" aria-controls="panel" aria-selected="${k === tab}">${t}</button>`).join("")}</nav>
  <main id="panel" role="tabpanel" aria-labelledby="t-${tab}">${panel()}</main>`;
  findRef(m);
}
const panel = () => ({ an, od, pl, ab, st: stats })[tab](M);
// παίκτες: κάθε αγορά γίνεται κανονική γραμμή, ώστε να μπαίνει και στο δελτίο
const propLines = m => (m.props || []).map(x => {
  const k = x.u ? 1 / x.o + 1 / x.u : 1, L = String(x.l).replace(".", ","), opt = (num, name, odd) => ({ num, name, odd, market: 1 / odd / k, books: [["Superbet", odd, odd]] });
  return { type: "p" + x.s, name: x.s, opt: x.p, x, options: x.s === "Σκοράρει" ? [opt(2, `${x.p} σκοράρει`, x.o)] : [opt(2, `${x.p} πάνω από ${L}`, x.o), ...(x.u ? [opt(1, `${x.p} κάτω από ${L}`, x.u)] : [])] };
});
function pl(m) {
  const all = propLines(m), S = [...new Set(all.map(l => l.name))]; if (!S.includes(pstat)) pstat = S[0];
  const row = l => {
    const { x } = l, v = x.v, n = v.length, hit = v.filter(y => y > x.l).length, top = Math.max(x.l * 1.3, ...v), goal = x.s === "Σκοράρει";
    return `<div class="pp"><div class="pn"><b>${esc(x.p)}</b><span>${n ? (goal ? `Σκόραρε σε ${hit} από ${n} αγώνες` : `Πάνω από ${String(x.l).replace(".", ",")} σε ${hit} από ${n}, μέσος όρος ${c1(v.reduce((a, b) => a + b, 0) / n)}`) : "Χωρίς στοιχεία από προηγούμενους αγώνες"}</span></div>
    ${n ? `<div class="pb" aria-hidden="true"><s style="bottom:${x.l / top * 100}%"></s>${[...v].reverse().map(y => `<i class="${y > x.l ? "w" : ""}" style="height:${Math.max(4, y / top * 100)}%"></i>`).join("")}</div>` : ""}
    <div class="os">${l.options.map(o => box({ ...m, sport: m.sport }, l, o, goal ? "Σκοράρει" : (o.num === 2 ? "Πάνω " : "Κάτω ") + String(x.l).replace(".", ","))).join("")}</div></div>`;
  };
  const ls = all.filter(l => l.name === pstat).sort((a, b) => pstat === "Σκοράρει" ? a.options[0].odd - b.options[0].odd : b.x.l - a.x.l), G = [[0, m.home.name], [1, m.away.name], [null, ls.some(l => l.x.t !== null) ? "Άλλοι παίκτες" : ""]];
  return `<div class="car seg">${S.map(s => `<button data-ps="${esc(s)}" aria-pressed="${s === pstat}">${esc(s === "Πόντοι, ριμπάουντ και ασίστ" ? "Σύνολο των τριών" : s)}</button>`).join("")}</div>
  ${G.map(([t, n]) => { const a = ls.filter(l => l.x.t === t); return a.length ? `${n ? `<h2>${esc(n)}</h2>` : ""}<div class="pan">${a.slice(0, 14).map(row).join("")}</div>` : ""; }).join("")}
  <p class="fine">Οι τιμές είναι μόνο από τη Superbet (${when(m.propsAt)}). Οι στήλες δείχνουν τους τελευταίους αγώνες του παίκτη, με τον πιο πρόσφατο δεξιά. Η γραμμή είναι το όριο του στοιχήματος.</p>`;
}
function chart(o) {      // κίνηση της ενδεικτικής τιμής, με σκαλοπάτια γιατί αλλάζει απότομα
  const h = o.hist; if (!h || h.length < 2) return "";
  const t = h.map(x => +new Date(x[0])), v = h.map(x => x[1]), a = Math.min(...v), b = Math.max(...v), end = Math.max(t.at(-1), +new Date(M.updated)), X = i => (i - t[0]) / (end - t[0] || 1) * 300, Y = y => 6 + (b - y) / (b - a || 1) * 48;
  const d = v.map((y, i) => i ? `H${X(t[i]).toFixed(1)}V${Y(y).toFixed(1)}` : `M0 ${Y(y).toFixed(1)}`).join("") + "H300";
  return `<h4>Κίνηση τιμής</h4><div class="hc"><svg viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="Από ${n2(v[0])} σε ${n2(v.at(-1))}, χαμηλότερη ${n2(a)}, υψηλότερη ${n2(b)}"><path d="${d}"/></svg><span class="hy"><i>${n2(b)}</i>${a === b ? "" : `<i>${n2(a)}</i>`}</span></div><div class="hx"><span>${when(h[0][0])}</span><span>${when(M.updated)}</span></div>`;
}
const move = (now, was) => !was || was === now ? "" : now < was ? `<span class="mv dn" aria-label="έπεσε από ${n2(was)}">${ico("dn")}</span>` : `<span class="mv up" aria-label="ανέβηκε από ${n2(was)}">${ico("up")}</span>`;
let OP = {};
function tile(o, l, m) {      // πάτημα: ανοίγει τιμές και ανάλυση κάτω από τη σειρά
  const e = entry(m, l, o); PK[e.k] = e; OP[e.k] = [o, l];
  let n = optName(o, l, m); if (l.type === 1 || l.type === 5) n = o.name === "X" ? "Χ" : o.name; if (l.type === 14) n = o.name.replace("X", "Χ");
  return `<button class="o" data-op="${esc(e.k)}" data-k="${esc(e.k)}" aria-pressed="${inSlip(e.k)}" aria-expanded="false"><span>${esc(n)}</span><b>${move(o.odd, o.open)}${n2(bestOf(o))}</b></button>`;
}
function detail(k) {
  const [o, l] = OP[k], m = M, bk = o.books || [], best = bk.some(b => b[1] !== bk[0][1]) && bestOf(o), d = o.own == null ? 0 : o.own - o.market, on = inSlip(k);
  const ul = (t, a, c) => a.length ? `<h4 class="${c}">${t}</h4><ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  return `<div class="det"><p class="dn0"><b>${esc(optName(o, l, m))}</b></p>${bk.length ? `<div class="bk">${bk.map(b => `<span${b[1] === best ? ' class="win"' : ""}><small>${esc(b[0])}</small><b>${n2(b[1])}${move(b[1], b[2])}</b></span>`).join("")}</div>` : `<p class="lead">Καμία από τις τρεις εταιρείες δεν έχει αυτή τη γραμμή. Η τιμή είναι ενδεικτική.</p>`}
  <div class="est"><span>Αγορά</span><i><u class="m" style="width:${o.market * 100}%"></u></i><b>${pc(o.market)}</b>${o.own == null ? "" : `<span>Εμείς</span><i><u class="w" style="width:${o.own * 100}%"></u></i><b>${pc(o.own)}</b>`}</div>
  ${ul("Υπέρ", o.pro, "dn") + ul("Κατά", o.con, "up") || (refSays(m, l.type) ? "" : `<p class="lead">Δεν υπάρχουν στοιχεία υπέρ ή κατά για αυτή την επιλογή.</p>`)}
  ${Math.abs(d) >= .04 ? `<p class="lead">Τα σκορ της βάσης τη δείχνουν ${d > 0 ? "πιθανότερη" : "λιγότερο πιθανή"} απ' ό,τι η απόδοση. ${m.adj || m.sport === 3 ? "Συνήθως έχει δίκιο η αγορά." : "Κοίτα πρώτα ποιοι λείπουν."}</p>` : ""}
  ${refSays(m, l.type) ? `<h4>Διαιτητής</h4><p class="lead">${esc(refSays(m, l.type))}</p>` : ""}
  ${chart(o)}
  ${o.open && o.open !== o.odd ? `<p class="lead">Η ενδεικτική τιμή άνοιξε στο ${n2(o.open)}, τώρα ${n2(o.odd)}.</p>` : ""}
  <button class="btn${on ? " ghost" : ""}" data-add="${esc(k)}">${ico(on ? "del" : "plus")}${on ? "Βγάλ' το από το δελτίο" : "Βάλ' το στο δελτίο"}</button></div>`;
}
function od(m) {
  const groups = {}; OP = {}; m.lines.forEach(l => (groups[l.name] ??= []).push(l));
  if (!m.lines.length) return `<p class="empty">Δεν έχουν βγει ακόμη αποδόσεις για αυτόν τον αγώνα.</p>`;
  const row = l => `<div class="os n${Math.min(l.options.length, 3)}">${l.options.map(o => tile(o, l, m)).join("")}</div>`, bal = l => l.options.length > 1 ? Math.abs(l.options[0].market - .5) - (l.options[0].books || []).length : 1;
  return `<p class="fine first">Πάτησε μια απόδοση για τιμές ανά εταιρεία, υπέρ και κατά.</p>${Object.entries(groups).map(([n, ls]) => {
    const score = [126, 127].includes(ls[0].type), main = score ? null : [...ls].sort((a, b) => bal(a) - bal(b))[0], rest = ls.filter(l => l !== main);
    const more = score ? `<div class="os n3">${rest.flatMap(l => l.options.map(o => tile(o, l, m))).join("")}</div>` : rest.map(row).join("");
    return `<section class="mk"><h3>${esc(n)}</h3>${main ? row(main) : ""}${rest.length ? `<details><summary>${score ? `Όλα τα σκορ (${rest.length})` : rest.length === 1 ? "Άλλη μία γραμμή" : `Άλλες ${rest.length} γραμμές`}${ico("down", "chev")}</summary>${more}</details>` : ""}</section>`;
  }).join("")}<p class="fine">Στα κουτάκια είναι η καλύτερη τιμή, ή η ενδεικτική του ${esc(m.book)} (${when(m.updated)}).${(m.books || []).map(b => ` ${esc(b[0])}: ${when(b[1])}.`).join("")}</p>`;
}
// όροι που η πηγή αφήνει στα αγγλικά
const TR = { PPG: "Πόντοι", RPG: "Ριμπάουντ", APG: "Ασίστ", "FG%": "Εντός πεδιάς", "3P%": "Τρίποντα", "FT%": "Βολές", OR: "Επιθετικά", DR: "Αμυντικά", TO: "Λάθη", "AST/TO": "Ασίστ ανά λάθος", Tackles: "Τάκλιν", "Yellow:Red": "Κίτρινες και κόκκινες",
  Knee: "Γόνατο", "Knee surgery": "Επέμβαση στο γόνατο", Ankle: "Αστράγαλος", Hamstring: "Οπίσθιος μηριαίος", Foot: "Πόδι", Back: "Μέση", Calf: "Γάμπα", Groin: "Βουβώνας", Achilles: "Αχίλλειος τένοντας", Thumb: "Αντίχειρας", Hip: "Ισχίο", Shoulder: "Ώμος", Personal: "Προσωπικοί λόγοι", Appendicitis: "Σκωληκοειδίτιδα", Pectoral: "Θωρακικός μυς", Abdomen: "Κοιλιακοί", Finger: "Δάχτυλο", Quadriceps: "Τετρακέφαλος", Leg: "Πόδι", "Lower Leg": "Κνήμη", Toe: "Δάχτυλο ποδιού", "Anterior Cruciate Ligament": "Πρόσθιος χιαστός", Elbow: "Αγκώνας", Wrist: "Καρπός", Hand: "Χέρι", Neck: "Αυχένας", Illness: "Ασθένεια", Concussion: "Διάσειση", Rest: "Ξεκούραση" };
const comma = s => String(s).replace(/(\d)\.(\d)/g, "$1,$2");
const gre = s => comma(TR[s] || String(s).replace(/^([A-Z][A-Za-z:\/]*%?|3P%)(?=[ (])/, x => TR[x] || x)).replace(/(\d) : (\d)/, "$1 και $2");

function optName(o, l, m) {
  let n = o.name;
  if ([1, 5, 33, 60, 17, 18].includes(l.type)) n = { "1": m.home.name, "2": m.away.name, X: "Ισοπαλία" }[n] || n;
  if (l.type === 14) n = { "1X": `${m.home.name} ή ισοπαλία`, "12": "Να μη λήξει ισόπαλο", X2: `${m.away.name} ή ισοπαλία` }[n] || n;
  if (n === "Γηπεδούχος") n = m.home.name; if (n === "Φιλοξενούμενη") n = m.away.name;
  return o.lead != null ? `${n} ${o.lead > 0 ? "+" : ""}${String(o.lead).replace(".", ",")}` : n;
}
const FAV = m => ({ h: m.home.name, a: m.away.name });
const pills = rs => `<span class="pills">${rs.map(r => `<i class="r${{ "Ν": "w", "Ι": "d", "Η": "l" }[r]}">${r}</i>`).join("")}</span>`;

/* ---------- διαιτητής ---------- */
const refLow = r => r.n < 5 || !r.avg;
const refCards = r => `${c1(r.avg.y)} κίτρινες ανά αγώνα${r.base?.y ? `, ${Math.abs(r.avg.y - r.base.y) < .5 ? `περίπου όσες ο μέσος διαιτητής (${c1(r.base.y)})` : `${r.avg.y > r.base.y ? "περισσότερες" : "λιγότερες"} από τον μέσο διαιτητή (${c1(r.base.y)})`}` : ""}`;
function refSays(m, t) {      // για αγορές με κάρτες και πέναλτι
  const r = m.ref; if (!r || refLow(r)) return "";
  if (t === 141) return `Ο ${r.name} δείχνει ${refCards(r)}.`;
  if (t === 142) return `Ο ${r.name} βγάζει κόκκινη ${r.avg.r > 0 ? `περίπου κάθε ${Math.max(1, Math.round(1 / r.avg.r))} αγώνες` : "σπάνια"}, σε ${r.n} αγώνες.`;
  if (t === 143) return `Στους αγώνες του ${r.name} δίνονται ${c1(r.avg.p)} πέναλτι κατά μέσο όρο, σε ${r.n} αγώνες.`;
  return "";
}
function refBox(m) {
  if (m.sport !== 1) return ""; const r = m.ref; if (!r) return `<div id="ref"><h2>Διαιτητής</h2><p class="lead">Δεν έχει ανακοινωθεί ακόμη.</p></div>`;
  const row = (t, k, f = c1) => r.avg[k] == null ? "" : `<tr><td>${t}</td><td>${f(r.avg[k])}</td><td>${r.base?.[k] == null ? "-" : f(r.base[k])}</td></tr>`, T = (r.teams || []).map((t, i) => [t, i ? m.away.name : m.home.name]);
  const v = refLow(r) || r.base?.y == null || r.n < 8 ? "" : r.avg.y - r.base.y >= .5 ? "Αυστηρός" : r.avg.y - r.base.y <= -.5 ? "Χαλαρός" : "Στον μέσο όρο";
  return `<div id="ref"><h2>Διαιτητής</h2><p class="lead"><b>${esc(r.name)}</b>${v ? `. ${v} στις κάρτες.` : ""} ${refLow(r) ? `${r.n ? `Έχουμε μόνο ${r.n === 1 ? "1 αγώνα" : r.n + " αγώνες"} του` : "Δεν έχουμε αγώνες του"} στη βάση, λίγα για συμπέρασμα.` : `Από ${r.n} αγώνες του τελευταίου χρόνου.`}</p>
  ${refLow(r) ? "" : `<table class="rf"><thead><tr><th>Ανά αγώνα</th><th>Αυτός</th><th>Μέσος</th></tr></thead><tbody>${row("Κίτρινες", "y")}${row("Κόκκινες", "r", x => x.toFixed(2).replace(".", ","))}${row("Φάουλ", "f")}${row("Πέναλτι", "p", x => x.toFixed(2).replace(".", ","))}${r.n >= 15 ? row("Νίκες γηπεδούχων", "h", pc) : ""}</tbody></table>`}
  ${T.map(([t, n]) => t.n ? `<p class="fine">Με ${esc(n)} σε ${t.n === 1 ? "1 αγώνα" : t.n + " αγώνες"}: ${[[t.w, "νίκη", "νίκες"], [t.d, "ισοπαλία", "ισοπαλίες"], [t.l, "ήττα", "ήττες"]].filter(x => x[0]).map(x => `${x[0]} ${x[0] === 1 ? x[1] : x[2]}`).join(", ")}.</p>` : "").join("")}
  ${T.length && T.every(([t]) => t.y != null) ? `<p class="fine">Κίτρινες που παίρνουν οι ομάδες στους τελευταίους αγώνες τους: ${T.map(([t, n]) => `${esc(n)} ${c1(t.y)}`).join(", ")}.</p>` : ""}</div>`;
}
async function findRef(m) {      // αν ορίστηκε μετά την τελευταία ενημέρωση της βάσης
  if (m.sport !== 1 || m.ref) return;
  try {
    const [g, R] = await Promise.all([bget("game/", `gameId=${m.id}`), load("refs.json").catch(() => ({}))]), o = (g.game.officials || []).find(x => x.id && x.name); if (!o) return;
    m.ref = { n: 0, ...R[o.id], name: o.name }; const e = document.getElementById("ref"); if (M === m && e) e.outerHTML = refBox(m);
  } catch { }
}

function an(m) {
  const c = s => m.facts.filter(f => f.side === s).length, H = c("h"), A = c("a"), fav = FAV(m);
  const lines = f => f.kind === "Φόρμα" && m.recent.h.length >= 5 && m.recent.a.length >= 5
    ? ["h", "a"].map(s => `<span class="fr"><span>${esc(fav[s])}</span>${pills(m.recent[s].slice(0, 5).map(g => g.r))}</span>`).join("")
    : f.text.split(/·\s*/).map(t => `<span>${esc(t)}</span>`).join("");
  return `<h2>Ποιον ευνοούν τα στοιχεία</h2>
  ${H + A ? `<div class="tally" aria-hidden="true">${["h", "n", "a"].map(s => m.facts.filter(f => f.side === s).map(() => `<i class="${s}"></i>`).join("")).join("")}</div><p class="lead">Από τα ${m.facts.length} στοιχεία, ${H ? `${H} ${H > 1 ? "ευνοούν" : "ευνοεί"}` : "κανένα δεν ευνοεί"} ${esc(fav.h)} και ${A ? `${A} ${A > 1 ? "ευνοούν" : "ευνοεί"}` : "κανένα δεν ευνοεί"} ${esc(fav.a)}.${m.facts.length > H + A ? " Τα υπόλοιπα είναι ουδέτερα." : ""}</p>` : `<p class="lead">Κανένα στοιχείο δεν ξεχωρίζει καθαρά κάποια ομάδα.</p>`}
  <div class="facts">${m.facts.map(f => `<div class="f ${f.side}"><b>${esc(f.kind)}</b>${f.side === "n" ? "" : `<em>${esc(fav[f.side])}</em>`}<div>${lines(f)}</div></div>`).join("")}</div>
  ${refBox(m)}
  <h2>Η εκτίμησή μας</h2><p class="lead">${m.sport === 3 && m.lines.some(l => l.options[0].own != null) ? `Από τα αποτελέσματα της βάσης, και με ποιους αντιπάλους ήρθαν, δίνουμε ${esc(m.home.name)} <b>${pc(m.lines.find(l => l.options[0].own != null).options[0].own)}</b> και ${esc(m.away.name)} <b>${pc(m.lines.find(l => l.options[0].own != null).options[1].own)}</b>. Δεν υπολογίζει την επιφάνεια του γηπέδου.` : m.expect ? `Από τα σκορ της βάσης περιμένουμε <b>${m.expect.map(x => String(x).replace(".", ",")).join(" - ")}</b> ${m.sport === 1 ? "γκολ" : "πόντους"}. ${m.adj ? "Έχουν υπολογιστεί και οι απουσίες." : "Δεν υπολογίζει τις απουσίες."}` : "Δεν δίνουμε δική μας εκτίμηση εδώ. Χρειάζεται αρκετούς αγώνες των δύο ομάδων και των αντιπάλων τους, σε διοργάνωση όπου βγήκε αξιόπιστη στον έλεγχο."}</p>
  <p class="fine">Επάρκεια στοιχείων: ${esc(m.data.level)}${m.data.gaps.length ? ". Λείπουν ή είναι λίγα: " + esc(m.data.gaps.join(", ")) : ""}. Η ανάλυση βοηθά να κρίνεις, δεν εγγυάται αποτέλεσμα.</p>`;
}

function ab(m) {
  const one = t => { const a = m.missing.filter(p => p.team === t.id); return `<h2>${esc(t.name)}</h2>${a.map(p => `<div class="ms"><b>${esc(p.name)}</b><em class="${p.doubt ? "" : "out"}">${p.doubt ? "Αμφίβολος" : "Εκτός"}</em><span>${esc([gre(p.reason), p.back && "Επιστροφή " + p.back, p.info.split("; ").map(gre).join(", ")].filter(Boolean).join(". "))}</span></div>`).join("") || `<p class="lead">${m.missing.length ? "Καμία γνωστή απουσία." : "Η πηγή δεν δίνει απουσίες για αυτόν τον αγώνα."}</p>`}`; };
  return one(m.home) + one(m.away) + (m.leaders.length ? `<h2>Προσωπικές μονομαχίες</h2>${m.leaders.map(l => `<div class="duel"><h3>${esc(l.cat)}</h3>${[["h", l.h], ["a", l.a]].map(([s, p]) => `<div class="${s}"><b>${esc(p.name)}</b>${p.stats.map(x => `<span>${esc(gre(x))}</span>`).join("")}</div>`).join("")}</div>`).join("")}` : "");
}

/* ---------- εκτιμήσεις ---------- */
const SP = { 1: "Ποδόσφαιρο", 2: "Μπάσκετ", 3: "Τένις" };
function est() {
  $.innerHTML = `${bar("Εκτιμήσεις")}<nav class="tabs" role="tablist">${[["g", "Διαφωνίες"], ["h", "Ιστορικό"]].map(([k, t]) => `<button role="tab" data-et="${k}" aria-controls="panel" aria-selected="${k === etab}">${t}</button>`).join("")}</nav><main id="panel" role="tabpanel">${etab === "g" ? gapList() : record()}</main>`;
}
const two = (a, b) => `<div class="est"><span>Αγορά</span><i><u class="m" style="width:${a * 100}%"></u></i><b>${pc(a)}</b><span>Εμείς</span><i><u class="w" style="width:${b * 100}%"></u></i><b>${pc(b)}</b></div>`;
function gapList() {
  const by = Object.fromEntries(ix.games.map(g => [g.id, g])), L = GP.filter(x => by[x.id] && !over(by[x.id])), D = TK?.gap;
  return `<h2>Πού διαφωνούμε με την αγορά</h2><p class="lead">Επιλογές που η βάση μας δείχνει πιο πιθανές απ' ό,τι οι αποδόσεις. Συνήθως έχει δίκιο η αγορά, γιατί ξέρει και πράγματα που εμείς δεν βλέπουμε.${D?.n >= 10 ? ` Μέχρι τώρα βγήκαν <b>${D.won} από ${D.n}</b>. Εμείς περιμέναμε ${c1(D.own)}, η αγορά ${c1(D.market)}.` : ""}</p>
  ${L.length ? `<div class="pan gp">${L.slice(0, 30).map(x => { const g = by[x.id], l = { type: x.type, name: x.name, opt: x.opt }, m = gm(g); return `<article class="g"><button class="hit" data-m="${+g.id}"><span class="cp">${flag(g.cs, g.sport)}<span>${esc(place(g))}</span></span><span class="tms"><span class="wh">${at(g.at)}</span><span class="tm">${sw(g.hc)}<b>${esc(g.h)}</b></span><span class="tm">${sw(g.ac)}<b>${esc(g.a)}</b></span></span>${ico("go", "go")}</button>${two(x.o.market, x.o.own)}<div class="os">${box(m, l, x.o, optName(x.o, l, m))}</div>${x.out ? `<p class="fine">${x.out === 1 ? "Λείπει 1 παίκτης" : `Λείπουν ${x.out} παίκτες`}, δες ποιοι πριν κρίνεις.</p>` : ""}</article>`; }).join("")}</div>` : `<p class="empty">Αυτή τη στιγμή δεν υπάρχει αγώνας όπου διαφωνούμε αρκετά με την αγορά.</p>`}`;
}
function calib(B) { return `<div class="cal"><span class="cl"><i class="s"></i>Είπαμε</span><span class="cl"><i class="c"></i>Βγήκε</span>${B.filter(b => b[3] >= 5).map(([, p, y, n]) => `<div class="cb"><span>${n.toLocaleString("el-GR")} φορές</span><div><i class="s" style="width:${p * 100}%"></i><i class="c" style="width:${y * 100}%"></i></div><b>${pc(p)}<br>${pc(y)}</b></div>`).join("")}</div>`; }
function record() {
  const T = TK; if (!T) return `<p class="empty">Το ιστορικό δεν είναι διαθέσιμο ακόμη. Δοκίμασε σε λίγη ώρα.</p>`;
  const [n, w, e] = T.pick, dd = s => dm(s) + "/" + s.slice(2, 4), games = x => x === 1 ? "1 αγώνας" : `${x.toLocaleString("el-GR")} αγώνες`, C = [1, 2, 3].filter(s => T.check[`check${s}`]);
  const who = ([, , a, b]) => Math.abs(a - b) < .002 ? "Ίδια απόσταση" : a < b ? "Εμείς πιο κοντά" : "Η αγορά πιο κοντά";
  return `<h2>Από τότε που καταγράφουμε</h2>${n ? `<p class="lead">Το φαβορί μας κέρδισε σε <b>${w} από ${games(n).replace("αγώνας", "αγώνα")}</b>. Με βάση τα ποσοστά που δώσαμε, περιμέναμε ${c1(e)}.${n < 100 ? " Είναι ακόμη λίγοι για να βγει συμπέρασμα." : ""}</p>
  ${T.gap.n ? `<div class="tot"><div><span>Διαφωνίες</span><b>${T.gap.n}</b><small>Με την αγορά</small></div><div><span>Βγήκαν</span><b>${T.gap.won}</b><small>Περιμέναμε ${c1(T.gap.own)}</small></div><div><span>Με 1€ στην καθεμία</span><b>${T.gap.money > 0 ? "+" : ""}${c1(T.gap.money)}€</b><small>${T.gap.money > 0 ? "Κέρδος" : T.gap.money < 0 ? "Ζημιά" : "Ισοφάριση"}</small></div></div>` : ""}
  <h3>Ποιος έπεσε πιο κοντά</h3><div class="rows">${T.sports.map(x => `<div class="cr">${ico(x[0])}<span><small>${games(x[1])}</small><b>${SP[x[0]]}</b></span><em>${who(x)}</em></div>`).join("")}</div>
  ${T.bins.reduce((a, b) => a + b[3], 0) >= 60 ? `<h3>Όσα είπαμε και όσα βγήκαν</h3>${calib(T.bins)}` : ""}` : `<p class="lead">${T.since ? `Η καταγραφή ξεκίνησε στις ${dd(T.since)}. ` : ""}${T.wait === 1 ? "1 αγώνας περιμένει" : `${T.wait} αγώνες περιμένουν`} αποτέλεσμα. Εδώ θα βλέπεις τι είπαμε πριν από κάθε αγώνα και τι έγινε, χωρίς διορθώσεις εκ των υστέρων.</p>`}
  ${T.last.length ? `<h2>Τελευταίοι αγώνες</h2><div class="rows">${T.last.map(g => `<div class="cr lg"><span class="yn ${g.y ? "y" : ""}" role="img" aria-label="${g.y ? "Βγήκε" : "Δεν βγήκε"}">${ico(g.y ? "yes" : "del")}</span><span><b>${esc(g.h)} - ${esc(g.a)}</b><small>${dm(g.d)}. Είπαμε ${esc(g.s === 1 && g.k === 2 ? "ισοπαλία" : g.k === 1 ? g.h : g.a)}, ${pc(g.p)}</small></span><strong>${+g.hs}-${+g.as}</strong></div>`).join("")}</div>` : ""}
  ${C.length ? `<h2>Έλεγχος σε παλιούς αγώνες</h2><p class="lead">Βάλαμε το μοντέλο να προβλέψει αγώνες που έχουν ήδη παιχτεί, μόνο με όσα ήταν γνωστά πριν από αυτούς. Όσο πιο ίσες οι δύο γραμμές, τόσο πιο ειλικρινές το ποσοστό.</p>${C.map(s => { const c = T.check[`check${s}`]; return `<h3>${SP[s]}, ${games(c.n)}</h3>${calib(s === 1 ? c.bins : c.bins.filter(b => b[0] >= 50))}`; }).join("")}` : ""}
  ${[1, 2].map(s => { const c = T.check[`miss${s}`]; return c?.test ? `<h3>Απουσίες, ${SP[s].toLowerCase()}</h3><p class="lead">${c.on ? `Μετράνε στην εκτίμηση. Σε ${games(c.test)} που δεν είχε δει το μοντέλο, η πρόβλεψη έγινε καλύτερη.` : `Δεν μετράνε στην εκτίμηση. Τις δοκιμάσαμε σε ${games(c.test)} και δεν έκαναν την πρόβλεψη αρκετά καλύτερη. Ο έλεγχος επαναλαμβάνεται κάθε εβδομάδα.`}</p>` : ""; }).join("")}
  ${T.check.xg ? `<h3>Ποιότητα ευκαιριών (xG), ποδόσφαιρο</h3><p class="lead">${T.check.xg.on ? `Μετράει στην εκτίμηση. Σε ${games(T.check.xg.test)} που δεν είχε δει το μοντέλο, η πρόβλεψη έγινε καλύτερη.` : `Δεν μετράει ακόμη στην εκτίμηση. Το έχουμε για ${games(T.check.xg.all)}, και θα μπει μόνο αν ο έλεγχος δείξει καθαρά ότι βοηθά.`}</p>` : ""}`;
}

const LBL = { "κάρτες": "Κάρτες", "Κέρδισε το ματς": "Νίκες", "Και οι δύο ομάδες σκόραραν": "Σκόραραν και οι δύο", "Συνολικά σουτ εντός": "Σουτ στην εστία", "Γκολ που έβαλε": "Γκολ υπέρ", "Γκολ που παραχωρήθηκαν": "Γκολ κατά", "Αναμενόμενα γκολ που δέχονται": "Αναμενόμενα γκολ κατά", "Χωρίς γκολ": "Δεν σκόραρε", "Νικητής 1ου ημιχρόνου": "Κέρδιζε στο ημίχρονο" };
function stats(m) {
  const v = x => parseFloat((/\((\d+)%\)/.exec(x) || [0, x])[1]) || 0, rows = m.stats.filter(s => !/^Πάσες$|Πέναλτι/.test(s[0]));
  const names = `<div class="hd"><b class="h">${esc(m.home.name)}</b><b class="a">${esc(m.away.name)}</b></div>`, sc = g => `<td>${g.hs}-${g.as}</td>`;
  const last = (t, a) => `<h3>${esc(t.name)}</h3><table>${a.map(g => `<tr><td>${pills([g.r])}</td><td>${esc(g.h)}<br>${esc(g.a)}</td>${sc(g)}</tr>`).join("")}</table>`;
  return `${rows.length ? `<h2>Σύγκριση</h2>${names}${rows.map(([k, x, y]) => { const s = v(x) + v(y); return `<div class="cmp"><b>${esc(String(x).replace(".", ","))}</b><span>${esc(LBL[k] || k)}</span><b>${esc(String(y).replace(".", ","))}</b><i class="h"><u style="width:${s ? v(x) / s * 100 : 0}%"></u></i><i class="a"><u style="width:${s ? v(y) / s * 100 : 0}%"></u></i></div>`; }).join("")}` : ""}
  <h2>Μεταξύ τους</h2>${m.h2h.length ? `<table>${m.h2h.map(g => `<tr><td class="dt">${dm(g.d)}/${g.d.slice(2, 4)}</td><td>${esc(g.h)}<br>${esc(g.a)}</td>${sc(g)}</tr>`).join("")}</table>` : `<p class="lead">Δεν βρέθηκαν προηγούμενοι αγώνες μεταξύ τους.</p>`}
  <h2>Τελευταίοι αγώνες</h2><div class="two"><div>${last(m.home, m.recent.h)}</div><div>${last(m.away, m.recent.a)}</div></div>`;
}

/* ---------- πλοήγηση ---------- */
const fail = t => { $.innerHTML = `${bar("Άσος")}<main><p class="empty">${t}</p><button class="btn" data-go="">Πίσω στους αγώνες</button></main>`; };
const here = () => location.hash.slice(1);
function nav() {
  const h = here(), a = h === "d" || h === "b" || h === "n" ? "d" : h === "t" ? "t" : h === "s" || h[0] === "c" ? "s" : "", n = st.slip.length;
  NAV.innerHTML = [["", "home", "Αρχική"], ["s", "cup", "Διοργανώσεις"], ["t", "est", "Εκτιμήσεις"], ["d", "slip", "Δελτίο"]].map(([k, i, t]) => `<button data-go="${k}"${a === k && h[0] !== "m" && h[0] !== "l" ? ' aria-current="page"' : ""}><span>${ico(i)}${k === "d" && n ? `<em>${n}</em>` : ""}</span>${t}</button>`).join("");
}
let shown = null;
async function route() {
  const me = ++seq, h = here(); if (shown !== null && shown !== h) topY[shown] = lastY;
  nav();
  try {
    const id = /^m(\d+)$/.exec(h)?.[1], ci = /^c(\d+)$/.exec(h)?.[1], li = /^l(\d+)$/.exec(h)?.[1];
    if (id) { const m = await load(`m/${id}.json`); if (me !== seq) return; PK = {}; tab = "od"; match(m); }
    else if (li) await live(+li, me);
    else if (h === "d") await slip(me);
    else if (h === "b") bets();
    else if (h === "n") await daily(me);
    else if (h === "t") { const [a, b, c] = await Promise.all([load("index.json"), load("gaps.json").catch(() => []), load("track.json").catch(() => null)]); if (me !== seq) return; ix = a; GP = b; TK = c; PK = {}; est(); }
    else { [ix, DAY] = await Promise.all([load("index.json"), load("daily.json").catch(() => null)]); if (me !== seq) return; PK = {}; ci ? comp(+ci) : h === "s" ? search() : home(); }
    if (me === seq) { shown = h; scrollTo(0, id || li || h === "d" ? 0 : topY[h] || 0); }
  } catch { if (me === seq) { shown = h; fail(/^m/.test(h) ? "Η ανάλυση αυτού του αγώνα δεν είναι διαθέσιμη." : "Δεν φόρτωσαν οι αγώνες. Έλεγξε τη σύνδεσή σου."); } }
}
let lastY = 0; addEventListener("scroll", () => { lastY = scrollY; }, { passive: true });
function show(k) {
  tab = k; const n = $.querySelector(".tabs"), p = document.getElementById("panel");
  n.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === k));
  p.innerHTML = panel(); p.setAttribute("aria-labelledby", "t-" + k);
  if (n.getBoundingClientRect().top <= 0) scrollTo(0, p.offsetTop - n.offsetHeight);
}
function openTile(b) {
  const k = b.dataset.op, was = b.getAttribute("aria-expanded") === "true";
  $.querySelectorAll(".det").forEach(x => x.remove()); $.querySelectorAll("[data-op]").forEach(x => x.setAttribute("aria-expanded", "false"));
  if (!was) { b.setAttribute("aria-expanded", "true"); b.closest(".os").insertAdjacentHTML("afterend", detail(k)); }
}
document.body.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.op) openTile(b);
  else if (d.add) { toggle(d.add); const o = $.querySelector('[aria-expanded="true"]'); $.querySelector(".det").outerHTML = detail(d.add); (o || $).focus?.({ preventScroll: true }); }
  else if (d.fav) {
    if (st.fav[d.fav]) delete st.fav[d.fav]; else st.fav[d.fav] = [d.n, here()[0] === "m" ? M.sport : ix.games.find(g => g.hi === +d.fav || g.ai === +d.fav)?.sport || 1];
    store.set(); $.querySelectorAll(`[data-fav="${+d.fav}"]`).forEach(x => x.setAttribute("aria-pressed", !!st.fav[d.fav]));
  }
  else if (d.et) { etab = d.et; est(); scrollTo(0, 0); $.querySelector(`[data-et="${etab}"]`).focus({ preventScroll: true }); }
  else if (d.ps) { pstat = d.ps; const x = $.querySelector(".seg").scrollLeft; document.getElementById("panel").innerHTML = pl(M); $.querySelector(".seg").scrollLeft = x; $.querySelector(`[data-ps="${CSS.escape(pstat)}"]`)?.focus({ preventScroll: true }); }
  else if (d.k) toggle(d.k);
  else if (d.rm) { toggle(d.rm); drawSlip(); }
  else if ("clear" in d) { st.slip = []; store.set(); nav(); drawSlip(); }
  else if (d.m) location.hash = "m" + d.m;
  else if (d.c) location.hash = "c" + d.c;
  else if ("go" in d) { if (here() === d.go) { scrollTo({ top: 0, behavior: "smooth" }); route(); } else location.hash = d.go; }
  else if (d.tab) show(d.tab);
  else if ("back" in d) { if (history.state?.in) history.back(); else location.hash = ""; }
  else if (d.day || d.sport) {
    if (d.day) day = d.day; else { st.sport = +d.sport; store.set(); }
    PK = {}; const x = $.querySelector(".sports").scrollLeft; home(); if (d.day) $.querySelector(".sports").scrollLeft = x;
    $.querySelector(`[data-${d.day ? "day" : "sport"}="${d.day || d.sport}"]`)?.focus({ preventScroll: true });
  }
});
$.addEventListener("input", e => { if (e.target.id === "q") results(e.target.value); });
$.addEventListener("keydown", e => {      // βελάκια στις καρτέλες
  if (!e.target.dataset?.tab) return; const k = tabsOf(M).map(x => x[0]), i = k.indexOf(e.target.dataset?.tab), n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (i >= 0 && n) { show(k[(i + n + k.length) % k.length]); document.getElementById("t-" + tab).focus(); }
});
addEventListener("hashchange", () => { history.replaceState({ in: 1 }, ""); route(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && here() === "") route(); });
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => { });
