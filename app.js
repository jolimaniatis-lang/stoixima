"use strict";
// Εικονίδια: Tabler Icons (MIT, Paweł Kuna)· του χόκεϊ δικό μας. Σημαίες: circle-flags (MIT, HatScripts)
const ICO = {"1": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M12 7l4.76 3.45l-1.76 5.55h-6l-1.76 -5.55l4.76 -3.45\"/><path d=\"M12 7v-4m3 13l2.5 3m-.74 -8.55l3.74 -1.45m-11.44 7.05l-2.56 2.95m.74 -8.55l-3.74 -1.45\"/>", "2": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M5.65 5.65l12.7 12.7\"/><path d=\"M5.65 18.35l12.7 -12.7\"/><path d=\"M12 3a9 9 0 0 0 9 9\"/><path d=\"M3 12a9 9 0 0 1 9 9\"/>", "3": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M6 5.3a9 9 0 0 1 0 13.4\"/><path d=\"M18 5.3a9 9 0 0 0 0 13.4\"/>", "5": "<path d=\"M13 21l3.5 -2l-4.5 -4l2 -4.5\"/><path d=\"M5 7l4 3l5 .5l4 2.5l2.5 3\"/><path d=\"M4 20l5 -1l1.5 -2\"/><path d=\"M13.007 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/><path d=\"M6.007 3.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0\"/>", "6": "<path d=\"M15 9l-6 6\"/><path d=\"M10 12l2 2\"/><path d=\"M12 10l2 2\"/><path d=\"M8 21a5 5 0 0 0 -5 -5\"/><path d=\"M16 3c-7.18 0 -13 5.82 -13 13a5 5 0 0 0 5 5c7.18 0 13 -5.82 13 -13a5 5 0 0 0 -5 -5\"/><path d=\"M16 3a5 5 0 0 0 5 5\"/>", "7": "<path d=\"M5.636 18.364a9 9 0 1 0 12.728 -12.728a9 9 0 0 0 -12.728 12.728\"/><path d=\"M12.495 3.02a9 9 0 0 1 -9.475 9.475\"/><path d=\"M20.98 11.505a9 9 0 0 0 -9.475 9.475\"/><path d=\"M9 9l2 2\"/><path d=\"M13 13l2 2\"/><path d=\"M11 7l2 1\"/><path d=\"M7 11l1 2\"/><path d=\"M16 11l1 2\"/><path d=\"M11 16l2 1\"/>", "8": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M12 12a8 8 0 0 0 8 4\"/><path d=\"M7.5 13.5a12 12 0 0 0 8.5 6.5\"/><path d=\"M12 12a8 8 0 0 0 -7.464 4.928\"/><path d=\"M12.951 7.353a12 12 0 0 0 -9.88 4.111\"/><path d=\"M12 12a8 8 0 0 0 -.536 -8.928\"/><path d=\"M15.549 15.147a12 12 0 0 0 1.38 -10.611\"/>", "0": "<path d=\"M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235\"/>", "x": "<path d=\"M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12\"/><path d=\"M16 3l0 4\"/><path d=\"M8 3l0 4\"/><path d=\"M4 11l16 0\"/><path d=\"M8 15h2v2h-2l0 -2\"/>", "back": "<path d=\"M15 6l-6 6l6 6\"/>", "down": "<path d=\"M6 9l6 6l6 -6\"/>", "go": "<path d=\"M9 6l6 6l-6 6\"/>", "up": "<path d=\"M3 17l6 -6l4 4l8 -8\"/><path d=\"M14 7l7 0l0 7\"/>", "dn": "<path d=\"M3 7l6 6l4 -4l8 8\"/><path d=\"M21 10l0 7l-7 0\"/>", "home": "<path d=\"M5 12l-2 0l9 -9l9 9l-2 0\"/><path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\"/><path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\"/>", "cup": "<path d=\"M8 21l8 0\"/><path d=\"M12 17l0 4\"/><path d=\"M7 4l10 0\"/><path d=\"M17 4v8a5 5 0 0 1 -10 0v-8\"/><path d=\"M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/><path d=\"M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/>", "slip": "<path d=\"M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2\"/>", "find": "<path d=\"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\"/><path d=\"M21 21l-6 -6\"/>", "plus": "<path d=\"M12 5l0 14\"/><path d=\"M5 12l14 0\"/>", "ok": "<path d=\"M5 12l5 5l10 -10\"/>", "del": "<path d=\"M18 6l-12 12\"/><path d=\"M6 6l12 12\"/>", "4": "<path d=\"M7 3l5 13c.6 1.6 1.8 3 3.500 3h3a2 2 0 0 0 0 -4h-3.500\"/><path d=\"M4 19h4\"/><path d=\"M17 3l-3.500 8\"/>"};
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
const shirt = (c = []) => `<svg class="shirt" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3 2.500 6l1.800 5L7 10v11h10V10l2.700 1 1.800-5L16 3c-.8 1.600-2.200 2.400-4 2.400S8.800 4.600 8 3z" fill="${hex(c?.[0], "#8a978f")}"/><path d="M8 3 2.500 6l1.800 5L7 10V6zM16 3l5.500 3-1.800 5L17 10V6z" fill="${hex(c?.[1], "#dfe6e1")}"/><path class="edge" d="M8 3 2.500 6l1.800 5L7 10v11h10V10l2.700 1 1.800-5L16 3c-.8 1.600-2.200 2.400-4 2.400S8.800 4.600 8 3z"/></svg>`;
const flag = (s, sp) => FLAGS.has(s) ? `<img class="fl" src="flags/${s}.svg" alt="" width="22" height="22" loading="lazy">` : `<span class="fl ball s${+sp}">${ico(sp)}</span>`;
const plain = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ς/g, "σ");
let ix, M, tab = "an", day, seq = 0, PK = {}, topY = {};
let st = Object.assign({ sport: 0, slip: [] }, store.get()); if (!Array.isArray(st.slip)) st.slip = [];

/* ---------- επιλογές και δελτίο ---------- */
const bestOf = o => o.books?.length ? Math.max(...o.books.map(b => b[1])) : o.odd;
const keyOf = (id, l, o) => `${id}|${l.type}|${l.opt || ""}|${o.num}`, inSlip = k => st.slip.some(x => x.k === k);
const entry = (g, l, o) => ({ k: keyOf(g.id, l, o), id: g.id, at: g.at, sport: g.sport, h: g.home.name, a: g.away.name, market: l.name, pick: optName(o, l, g), p: o.market, odd: o.odd, books: Object.fromEntries((o.books || []).map(b => [b[0], b[1]])) });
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
const field = sp => `<svg class="pitch" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sp === 2 ? `<path d="M200 0v220M0 40h20a95 70 0 0 1 0 140H0M400 40h-20a95 70 0 0 0 0 140h20M0 78h78v64H0M400 78h-78v64h78"/><circle cx="200" cy="110" r="34"/>` : `<path d="M200 0v220M0 46h62v128H0M400 46h-62v128h62M0 80h24v60H0M400 80h-24v60h24M62 88a30 30 0 0 1 0 44M338 88a30 30 0 0 0 0 44"/><circle cx="200" cy="110" r="42"/>`}</svg>`;
function odds3(g) {      // κουτάκια 1 Χ 2 ή νικητής
  const m = gm(g), l = g.ml?.[0], n = l ? l.options.length : g.odds.length, lab = n === 3 ? ["1", "Χ", "2"] : ["1", "2"];
  if (l) return `<div class="os">${l.options.map((o, i) => box(m, l, o, lab[i])).join("")}</div>`;
  return n > 1 && n < 4 ? `<div class="os">${g.odds.map((o, i) => `<span class="o flat"><span>${lab[i]}</span><b>${n2(o)}</b></span>`).join("")}</div>` : "";
}
function card(g, showComp) {
  const ov = over(g), open = g.deep && ov !== 2, T = (n, c, s) => `<span class="tm">${shirt(c)}<b>${esc(n)}</b>${ov === 2 && s >= 0 ? `<strong>${+s}</strong>` : ""}</span>`;
  const head = `<span class="mt1"><span class="t">${ov === 2 ? "Τέλος" : ov ? "Ξεκίνησε" : hm(g.at)}</span>${showComp ? `<span class="cp">${flag(g.cs, g.sport)}${esc(place(g))}</span>` : ""}${open ? `<span class="an">Ανάλυση${ico("go")}</span>` : ""}</span>`;
  const wrap = x => open ? `<button class="hit" data-m="${+g.id}">${x}</button>` : `<div class="hit">${x}</div>`;
  const teams = `<span class="tms">${T(g.h, g.hc, g.hs)}${T(g.a, g.ac, g.as)}</span>`;
  if (g.sport === 2 && !ov && g.ml?.length > 1) {
    const m = gm(g), cell = (l, i) => { if (!l) return `<span class="o flat"></span>`; const o = l.options[i]; return box(m, l, o, l.type === 33 ? "" : l.type === 35 ? (o.lead > 0 ? "+" : "") + String(o.lead).replace(".", ",") : o.name.replace(/^Πάνω από/, "Πάνω").replace(/^Κάτω από/, "Κάτω")); };
    const by = t => g.ml.find(l => l.type === t), L = [by(33), by(35), by(34)];
    return `<article class="g">${wrap(head + teams)}<div class="grid3"><i>Νικητής</i><i>Χάντικαπ</i><i>Συνολικά</i>${[0, 1].map(i => L.map((l, j) => cell(l, j === 2 ? 1 - i : i)).join("")).join("")}</div></article>`;
  }
  return `<article class="g${ov ? " past" : ""}">${wrap(head + teams)}${ov ? "" : odds3(g)}</article>`;
}
const hero = g => `<article class="hero h${g.sport}">${field(g.sport)}<button class="hit" data-m="${+g.id}"><span class="cp">${flag(g.cs, g.sport)}${esc(place(g))}</span><span class="duo"><span>${shirt(g.hc)}<b>${esc(g.h)}</b></span><span class="hr">${hm(g.at)}<small>${dayName(g.at.slice(0, 10))}</small></span><span>${shirt(g.ac)}<b>${esc(g.a)}</b></span></span></button>${odds3(g)}</article>`;
const compList = gs => { const c = {}; gs.forEach(g => { (c[g.ci] ??= { g, n: 0 }).n++; }); return Object.values(c).sort((a, b) => byWorth(a.g, b.g)); };

/* ---------- αρχική ---------- */
function home() {
  const days = [...new Set(ix.games.map(g => g.at.slice(0, 10)))].sort(), today = nowAth().slice(0, 10);
  if (!days.includes(day)) day = days.find(d => d >= today) || days.at(-1);
  const sports = [[0, "Δημοφιλή"], ...[...new Map(ix.games.map(g => [g.sport, g.sn]))].sort((a, b) => a[0] - b[0])];
  if (!sports.some(s => s[0] === st.sport)) st.sport = 0;
  const on = ix.games.filter(g => g.at.startsWith(day)), up = on.filter(g => !over(g)), deep = up.filter(g => g.deep).sort(byWorth);
  let body;
  if (!st.sport) {
    // εναλλάξ ποδόσφαιρο και μπάσκετ, για να μη γεμίζει η αρχή με ένα άθλημα
    const F = deep.filter(g => g.sport === 1), B = deep.filter(g => g.sport === 2), mix = []; for (let i = 0; i < Math.max(F.length, B.length); i++) mix.push(...[F[i], B[i]].filter(Boolean));
    const top = mix.slice(0, 6), rest = deep.filter(g => !top.includes(g)).slice(0, 14).sort((a, b) => a.at < b.at ? -1 : 1);
    body = `${top.length ? `<h2>Κορυφαίοι αγώνες</h2><div class="car">${top.map(hero).join("")}</div>` : ""}
    <h2>Δημοφιλείς διοργανώσεις</h2><div class="car chips">${compList(up.filter(g => g.deep)).slice(0, 12).map(({ g, n }) => `<button data-c="${+g.ci}">${flag(g.cs, g.sport)}<span><small>${esc(g.sn)}</small>${esc(g.comp)}</span></button>`).join("") || `<p class="lead">Καμία για αυτή την ημέρα.</p>`}</div>
    ${rest.length ? `<h2>Επόμενοι αγώνες</h2>${rest.map(g => card(g, true)).join("")}` : ""}${top.length ? "" : `<p class="empty">Δεν μένουν άλλοι αγώνες με ανάλυση για αυτή την ημέρα. Δες την επόμενη.</p>`}`;
  } else {
    const gs = on.filter(g => g.sport === st.sport);
    body = compList(gs).sort((a, b) => gs.some(g => g.ci === b.g.ci && !over(g)) - gs.some(g => g.ci === a.g.ci && !over(g)) || gs.some(g => g.ci === b.g.ci && g.deep) - gs.some(g => g.ci === a.g.ci && g.deep) || byWorth(a.g, b.g))
      .map(({ g }) => `<section>${compHead(g)}${gs.filter(x => x.ci === g.ci).sort((x, y) => over(x) - over(y) || (x.at < y.at ? -1 : 1)).map(x => card(x)).join("")}</section>`).join("") || `<p class="empty">Δεν υπάρχουν αγώνες για αυτή την ημέρα. Δοκίμασε άλλη ημέρα ή άλλο άθλημα.</p>`;
  }
  const b = ix.base, n = x => x.toLocaleString("el-GR");
  $.innerHTML = `<header class="top"><div class="in"><h1><span class="mark" aria-hidden="true">1</span>Άσος</h1>
  <div class="days">${days.map(d => `<button data-day="${esc(d)}" aria-pressed="${d === day}">${esc(dayName(d))}<small>${dm(d)}</small></button>`).join("")}</div></div>
  <nav class="sports" aria-label="Άθλημα">${sports.map(([i, s]) => `<button data-sport="${+i}" aria-pressed="${i === st.sport}"><span class="ball s${+i}">${ico(i)}</span>${esc(s)}</button>`).join("")}</nav></header>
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
  if (!w) { const pop = all.filter(c => c.g.tp < 99); out.innerHTML = `${pop.length ? `<h2>Δημοφιλείς</h2><div class="rows">${pop.map(row).join("")}</div>` : ""}<h2>Όλες</h2><div class="rows">${all.filter(c => c.g.tp === 99).sort((a, b) => (a.g.cn || "Ω").localeCompare(b.g.cn || "Ω", "el") || a.g.comp.localeCompare(b.g.comp, "el")).map(row).join("")}</div>`; return; }
  const cs = all.filter(c => plain(`${c.g.cn} ${c.g.comp}`).includes(w)), gs = live.filter(g => plain(`${g.h} ${g.a}`).includes(w)).sort((a, b) => a.at < b.at ? -1 : 1).slice(0, 20);
  out.innerHTML = `${cs.length ? `<h2>Διοργανώσεις</h2><div class="rows">${cs.map(row).join("")}</div>` : ""}${gs.length ? `<h2>Αγώνες</h2>${gs.map(g => `<p class="dy">${dayName(g.at.slice(0, 10))}</p>${card(g, true)}`).join("")}` : ""}${cs.length + gs.length ? "" : `<p class="empty">Δεν βρέθηκε κάτι. Δοκίμασε μέρος του ονόματος, ίσως με λατινικά γράμματα.</p>`}`;
}
function comp(ci) {
  const gs = ix.games.filter(g => g.ci === ci).sort((a, b) => a.at < b.at ? -1 : 1), days = [...new Set(gs.map(g => g.at.slice(0, 10)))];
  if (!gs.length) return fail("Αυτή η διοργάνωση δεν έχει αγώνες τις επόμενες ημέρες.");
  $.innerHTML = `${bar(`${flag(gs[0].cs, gs[0].sport)}<span><small>${esc(gs[0].cn || gs[0].sn)}</small>${esc(gs[0].comp)}</span>`, 1)}<main>${days.map(d => `<h2>${dayName(d)} <small class="dt">${dm(d)}</small></h2>${gs.filter(g => g.at.startsWith(d)).sort((x, y) => over(x) - over(y)).map(g => card(g)).join("")}`).join("")}</main>`;
}

/* ---------- δελτίο ---------- */
async function slip(me) {
  const ids = [...new Set(st.slip.map(x => x.id))], fresh = {};
  await Promise.all(ids.map(id => load(`m/${id}.json`).then(m => { fresh[id] = m; }, () => { })));      // ξαναδιαβάζει τις τιμές, ώστε το σύνολο να μην είναι παλιό
  if (me !== seq) return;
  st.slip = st.slip.map(x => { const m = fresh[x.id]; if (!m) return { ...x, old: 1 }; for (const l of m.lines) for (const o of l.options) if (keyOf(m.id, l, o) === x.k) return entry(m, l, o); return { ...x, old: 1 }; });
  store.set(); drawSlip();
}
function drawSlip() {
  const S = st.slip, same = S.length !== new Set(S.map(x => x.id)).size, now = nowAth(), gone = S.some(x => x.at <= now || x.old);
  const T = ["Stoiximan", "Novibet", "Superbet"].map(b => { const miss = S.filter(x => !x.books[b]).length; return { b, miss, t: miss ? 0 : S.reduce((p, x) => p * x.books[b], 1) }; }), best = Math.max(...T.map(x => x.t)), prob = S.reduce((p, x) => p * x.p, 1);
  $.innerHTML = `${bar("Δελτίο")}<main>${S.length ? `<div class="slip">${S.map(x => `<div class="sl"><span class="ball s${+x.sport}">${ico(x.sport)}</span><div><b>${esc(x.pick)}</b><span>${esc(x.market)}</span><button class="lnk" data-m="${+x.id}">${esc(x.h)} - ${esc(x.a)}</button><span>${x.at <= now ? `<em class="up">Ξεκίνησε</em>` : at(x.at)}${x.old && x.at > now ? `. <em class="up">Η τιμή μπορεί να είναι παλιά</em>` : ""}</span></div><strong>${n2(Math.max(x.odd * !Object.keys(x.books).length, ...Object.values(x.books)))}</strong><button class="rm" data-rm="${esc(x.k)}" aria-label="Αφαίρεση: ${esc(x.pick)}">${ico("del")}</button></div>`).join("")}</div>
  <h2>${S.length > 1 ? "Σύνολο ανά εταιρεία" : "Τιμή ανά εταιρεία"}</h2>
  ${same ? `<p class="lead">Έχεις δύο επιλογές από τον ίδιο αγώνα. Οι εταιρείες τις τιμολογούν μαζί με δικό τους τρόπο, οπότε το σύνολο δεν βγαίνει με πολλαπλασιασμό. Δες το μέσα στην εταιρεία.</p>` : `<div class="tot">${T.map(x => `<div class="${x.t && x.t === best ? "win" : ""}"><span>${x.b}</span><b>${x.t ? n2(x.t) : "-"}</b><small>${x.miss ? (x.miss === S.length ? "Δεν έχει τιμές" : `Λείπ${x.miss === 1 ? "ει 1 τιμή" : `ουν ${x.miss} τιμές`}`) : x.t === best ? "Η καλύτερη" : `${n2(best - x.t)} λιγότερο`}</small></div>`).join("")}</div>
  <p class="lead">Με βάση τις αποδόσεις, ${S.length > 1 ? "το δελτίο βγαίνει ολόκληρο" : "η επιλογή βγαίνει"} περίπου <b>${prob >= .1 ? pc(prob) : (prob * 100).toFixed(1).replace(".", ",") + "%"}</b> των φορών.</p>`}
  <p class="fine">${gone ? "Κάποιος αγώνας ξεκίνησε ή η τιμή του δεν ανανεώνεται πια, αφαίρεσέ τον για σωστό σύνολο. " : ""}Εδώ συγκρίνεις τιμές, δεν παίζεις. Οι αποδόσεις αλλάζουν, δες τις τελικές στην εταιρεία.</p><button class="btn ghost" data-clear>Άδειασμα δελτίου</button>`
    : `<div class="none">${ico("slip")}<p>Το δελτίο είναι άδειο.</p><p class="lead">Πάτησε μια απόδοση σε όποιον αγώνα θέλεις. Εδώ θα δεις ποια εταιρεία δίνει το μεγαλύτερο σύνολο.</p><button class="btn" data-go="">Δες τους αγώνες</button></div>`}</main>`;
}

/* ---------- αγώνας ---------- */
const TABS = { od: "Αποδόσεις", an: "Ανάλυση", ab: "Απουσίες", st: "Στατιστικά" };
function match(m) {
  M = m;
  const w = m.lines.find(l => l.type === 1 || l.type === 33), P = w && w.options, lab = P && P.length === 3 ? ["1", "Χ", "2"] : ["1", "2"];
  $.innerHTML = `<header class="top mt h${m.sport}">${field(m.sport)}<div class="in"><button class="back" data-back aria-label="Πίσω">${ico("back")}</button><p class="cn">${esc(m.compName)}</p>
  <h1 class="duo"><span>${shirt(m.home.colors)}<b>${esc(m.home.name)}</b></span><span class="hr">${hm(m.at)}<small>${dayName(m.at.slice(0, 10))}</small></span><span>${shirt(m.away.colors)}<b>${esc(m.away.name)}</b></span></h1>
  ${P ? `<div class="pr" aria-label="Πιθανότητες αγοράς">${P.map((o, i) => `<span class="${i === 0 ? "h" : i === P.length - 1 ? "a" : "d"}" style="flex-grow:${(o.market * 100).toFixed(1)}"><small>${lab[i]}</small>${pc(o.market)}</span>`).join("")}</div>` : ""}</div></header>
  <nav class="tabs" role="tablist">${Object.entries(TABS).map(([k, t]) => `<button role="tab" id="t-${k}" data-tab="${k}" aria-controls="panel" aria-selected="${k === tab}">${t}</button>`).join("")}</nav>
  <main id="panel" role="tabpanel" aria-labelledby="t-${tab}">${panel()}</main>`;
}
const panel = () => ({ an, od, ab, st: stats })[tab](M);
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
  ${ul("Υπέρ", o.pro, "dn") + ul("Κατά", o.con, "up") || `<p class="lead">Δεν υπάρχουν στοιχεία υπέρ ή κατά για αυτή την επιλογή.</p>`}
  ${Math.abs(d) >= .04 ? `<p class="lead">Τα σκορ της βάσης τη δείχνουν ${d > 0 ? "πιθανότερη" : "λιγότερο πιθανή"} απ' ό,τι η απόδοση. Κοίτα πρώτα ποιοι λείπουν.</p>` : ""}
  ${o.open && o.open !== o.odd ? `<p class="lead">Άνοιξε στο ${n2(o.open)}, τώρα ${n2(o.odd)} (ενδεικτική).</p>` : ""}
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
  if ([1, 5, 33].includes(l.type)) n = { "1": m.home.name, "2": m.away.name, X: "Ισοπαλία" }[n] || n;
  if (l.type === 14) n = { "1X": `${m.home.name} ή ισοπαλία`, "12": "Να μη λήξει ισόπαλο", X2: `${m.away.name} ή ισοπαλία` }[n] || n;
  if (n === "Γηπεδούχος") n = m.home.name; if (n === "Φιλοξενούμενη") n = m.away.name;
  return o.lead != null ? `${n} ${o.lead > 0 ? "+" : ""}${String(o.lead).replace(".", ",")}` : n;
}
const FAV = m => ({ h: m.home.name, a: m.away.name });
const pills = rs => `<span class="pills">${rs.map(r => `<i class="r${{ "Ν": "w", "Ι": "d", "Η": "l" }[r]}">${r}</i>`).join("")}</span>`;

function an(m) {
  const c = s => m.facts.filter(f => f.side === s).length, H = c("h"), A = c("a"), fav = FAV(m);
  const lines = f => f.kind === "Φόρμα" && m.recent.h.length >= 5 && m.recent.a.length >= 5
    ? ["h", "a"].map(s => `<span class="fr"><span>${esc(fav[s])}</span>${pills(m.recent[s].slice(0, 5).map(g => g.r))}</span>`).join("")
    : f.text.split(/·\s*/).map(t => `<span>${esc(t)}</span>`).join("");
  return `<h2>Ποιον ευνοούν τα στοιχεία</h2>
  ${H + A ? `<div class="tally" aria-hidden="true">${["h", "n", "a"].map(s => m.facts.filter(f => f.side === s).map(() => `<i class="${s}"></i>`).join("")).join("")}</div><p class="lead">Από τα ${m.facts.length} στοιχεία, ${H || "κανένα"} ${H > 1 ? "ευνοούν" : "ευνοεί"} ${esc(fav.h)} και ${A || "κανένα"} ${esc(fav.a)}.${m.facts.length > H + A ? " Τα υπόλοιπα είναι ουδέτερα." : ""}</p>` : `<p class="lead">Κανένα στοιχείο δεν ξεχωρίζει καθαρά κάποια ομάδα.</p>`}
  <div class="facts">${m.facts.map(f => `<div class="f ${f.side}"><b>${esc(f.kind)}</b>${f.side === "n" ? "" : `<em>${esc(fav[f.side])}</em>`}<div>${lines(f)}</div></div>`).join("")}</div>
  <h2>Η εκτίμησή μας</h2><p class="lead">${m.expect ? `Από τα σκορ της βάσης περιμένουμε <b>${m.expect.map(x => String(x).replace(".", ",")).join(" - ")}</b> ${m.sport === 1 ? "γκολ" : "πόντους"}. Δεν υπολογίζει τις απουσίες.` : "Δεν δίνουμε δική μας εκτίμηση εδώ. Χρειάζεται αρκετούς αγώνες των δύο ομάδων και των αντιπάλων τους, σε διοργάνωση όπου βγήκε αξιόπιστη στον έλεγχο."}</p>
  <p class="fine">Επάρκεια στοιχείων: ${esc(m.data.level)}${m.data.gaps.length ? ". Λείπουν ή είναι λίγα: " + esc(m.data.gaps.join(", ")) : ""}. Η ανάλυση βοηθά να κρίνεις, δεν εγγυάται αποτέλεσμα.</p>`;
}

function ab(m) {
  const one = t => { const a = m.missing.filter(p => p.team === t.id); return `<h2>${esc(t.name)}</h2>${a.map(p => `<div class="ms"><b>${esc(p.name)}</b><em class="${p.doubt ? "" : "out"}">${p.doubt ? "Αμφίβολος" : "Εκτός"}</em><span>${esc([gre(p.reason), p.back && "Επιστροφή " + p.back, p.info.split("; ").map(gre).join(", ")].filter(Boolean).join(". "))}</span></div>`).join("") || `<p class="lead">${m.missing.length ? "Καμία γνωστή απουσία." : "Η πηγή δεν δίνει απουσίες για αυτόν τον αγώνα."}</p>`}`; };
  return one(m.home) + one(m.away) + (m.leaders.length ? `<h2>Προσωπικές μονομαχίες</h2>${m.leaders.map(l => `<div class="duel"><h3>${esc(l.cat)}</h3>${[["h", l.h], ["a", l.a]].map(([s, p]) => `<div class="${s}"><b>${esc(p.name)}</b>${p.stats.map(x => `<span>${esc(gre(x))}</span>`).join("")}</div>`).join("")}</div>`).join("")}` : "");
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
  const h = here(), a = h === "d" ? "d" : h === "s" || h[0] === "c" ? "s" : "", n = st.slip.length;
  NAV.innerHTML = [["", "home", "Αρχική"], ["s", "cup", "Διοργανώσεις"], ["d", "slip", "Δελτίο"]].map(([k, i, t]) => `<button data-go="${k}"${a === k && h[0] !== "m" ? ' aria-current="page"' : ""}><span>${ico(i)}${k === "d" && n ? `<em>${n}</em>` : ""}</span>${t}</button>`).join("");
}
let shown = null;
async function route() {
  const me = ++seq, h = here(); if (shown !== null && shown !== h) topY[shown] = lastY;
  nav();
  try {
    const id = /^m(\d+)$/.exec(h)?.[1], ci = /^c(\d+)$/.exec(h)?.[1];
    if (id) { const m = await load(`m/${id}.json`); if (me !== seq) return; PK = {}; tab = "od"; match(m); }
    else if (h === "d") await slip(me);
    else { ix = await load("index.json"); if (me !== seq) return; PK = {}; ci ? comp(+ci) : h === "s" ? search() : home(); }
    if (me === seq) { shown = h; scrollTo(0, id || h === "d" ? 0 : topY[h] || 0); }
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
  const k = Object.keys(TABS), i = k.indexOf(e.target.dataset?.tab), n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (i >= 0 && n) { show(k[(i + n + k.length) % k.length]); document.getElementById("t-" + tab).focus(); }
});
addEventListener("hashchange", () => { history.replaceState({ in: 1 }, ""); route(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && here() === "") route(); });
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => { });
