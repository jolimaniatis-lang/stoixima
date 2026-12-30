"use strict";
/* Παιγμένα στοιχήματα: στιγμιότυπο -> έλεγχος -> ζωντανή πορεία. Η εικόνα διαβάζεται στη συσκευή και δεν αποθηκεύεται. Χρησιμοποιεί τα βοηθητικά του app.js. */
const LV = "https://webws.365scores.com/web/", LQ = l => `appTypeId=5&langId=${l}&timezoneName=Europe/Athens&userCountryId=21`;
const bt = { draft: null, busy: "", err: "", text: null, G: null, live: {}, pre: {}, edit: -1, timer: 0, ask: 0, off: false };
const bget = (p, q, l = 39) => fetch(`${LV}${p}?${LQ(l)}&${q}`, { cache: "no-store" }).then(r => { if (!r.ok) throw r.status; return r.json(); });
const SN = { goals: "γκολ", pts: "πόντοι", reb: "ριμπάουντ", ast: "ασίστ", tpm: "τρίποντα", stl: "κλεψίματα", blk: "κοψίματα", cor: "κόρνερ", car: "κάρτες", yel: "κίτρινες", sho: "σουτ", sot: "σουτ στην εστία", fou: "φάουλ", off: "οφσάιντ" };
const S1 = { 1: ["goals", "cor", "car", "yel", "sho", "sot", "fou", "off", "ast"], 2: ["pts", "reb", "ast", "tpm", "stl", "blk", "pts+reb+ast", "pts+reb", "pts+ast", "reb+ast"], 3: [] };
const sname = k => k.split("+").map(x => SN[x]).join(" + "), num = x => String(x).replace(".", ",");
function say(l, g) {
  const T = i => i === 1 ? g.h : g.a, half = l.part === 1 ? " στο πρώτο ημίχρονο" : "";
  if (l.k === "res") return (l.side ? `Νίκη ${T(l.side)}` : "Ισοπαλία") + half;
  if (l.k === "dc") return (l.side === 3 ? `${g.h} ή ${g.a}` : `${T(l.side)} ή ισοπαλία`) + half;
  if (l.k === "dnb") return `Νίκη ${T(l.side)}, επιστροφή στην ισοπαλία`;
  if (l.k === "hcp") return `${T(l.side)} ${l.line > 0 ? "+" : ""}${num(l.line)}${half}`;
  if (l.k === "btts") return `${l.yes ? "Σκοράρουν και οι δύο" : "Δεν σκοράρουν και οι δύο"}${half}`;
  if (l.k === "rng") return `${l.who ? T(l.who) + ": " : ""}${l.lo} έως ${l.hi} ${sname(l.stat.join("+"))}${half}`;
  if (l.k === "ou") { const w = l.who === "p" ? l.player + ": " : l.who === "e" ? "Κάθε ομάδα: " : l.who ? T(l.who) + ": " : ""; return `${w}${l.who === "p" && l.stat[0] === "goals" && l.dir > 0 && l.line === .5 ? "σκοράρει" : `${w ? (l.dir > 0 ? "πάνω" : "κάτω") : l.dir > 0 ? "Πάνω" : "Κάτω"} από ${num(l.line)} ${sname(l.stat.join("+")).replace("πόντοι", "πόντους")}`}${half}`; }
  return l.raw || "Άλλη αγορά";
}

/* ---------- ανάγνωση ---------- */
async function betGames() {
  if (bt.G && Date.now() - bt.Gt < 6e5) return bt.G;
  const day0 = new Date(nowAth().slice(0, 10) + "T12:00"), days = [-1, 0, 1, 2, 3].map(i => { const d = new Date(day0); d.setDate(d.getDate() + i); return d.toLocaleDateString("en-GB"); });
  const all = await Promise.all(days.flatMap(d => [39, 1].map(l => bget("games/allscores/", `startDate=${d}&endDate=${d}`, l).then(j => ({ l, g: j.games || [] }), () => null))));
  if (all.every(x => !x)) throw "net"; const by = {}, deep = new Set((ix?.games || []).filter(g => g.deep).map(g => g.id));
  for (const x of all.filter(Boolean).sort((a, b) => b.l - a.l)) for (const g of x.g) {
    const h = g.homeCompetitor, a = g.awayCompetitor; if (!h || !a || ![1, 2, 3].includes(g.sportId)) continue;
    const e = by[g.id] ||= { id: g.id, sport: g.sportId, at: g.startTime.slice(0, 16), h: h.name, a: a.name, hi: h.id, ai: a.id, hc: [h.color, h.awayColor], ac: [a.color, a.awayColor], comp: g.competitionDisplayName || "", names: [], pop: deep.has(g.id) ? .02 : 0 }; e.names.push([h.name, a.name]);
  }
  // η πηγή δίνει καμιά φορά το ίδιο ελληνικό όνομα σε άλλη ομάδα (Barnsley και Burnley = «Μπέρνλι»): το κρατά όποια του μοιάζει πιο πολύ, η άλλη μένει στα αγγλικά
  const T = {}; for (const g of Object.values(by)) if (g.names.length > 1) for (const i of [0, 1]) { const [el, en] = g.names.map(n => n[i]); if (el !== en) ((T[g.sport + el] ||= {})[en] ||= []).push([g, i ? "a" : "h"]); }
  for (const [k, t] of Object.entries(T)) { const E = Object.keys(t); if (E.length < 2) continue; const best = E.map(e => [Bets.same(k.slice(1), e), e]).sort((a, b) => b[0] - a[0])[0][1]; for (const e of E) if (e !== best && Bets.same(best, e) < .75) for (const [g, f] of t[e]) g[f] = e; }
  bt.Gt = Date.now(); return bt.G = Bets.prep(Object.values(by));
}
let ocrLib = null;
async function ocr(files) {
  ocrLib ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = "ocr/tesseract.min.js"; s.onload = ok; s.onerror = () => { ocrLib = null; no("net"); }; document.head.append(s); }); await ocrLib;
  const O = new URL("ocr", location.href).href, w = await Tesseract.createWorker(["ell", "eng"], 1, { workerPath: O + "/worker.min.js", corePath: O, langPath: O, workerBlobURL: false }); const out = [];
  try {
    await w.setParameters({ tessedit_pageseg_mode: "3", preserve_interword_spaces: "1" });
    for (const [i, f] of files.entries()) {
      busy(files.length > 1 ? `Διαβάζω την εικόνα ${i + 1} από ${files.length}` : "Διαβάζω το στιγμιότυπο");
      const im = await createImageBitmap(f), k = im.width < 900 ? 1290 / im.width : Math.min(1, 1600 / im.width), c = document.createElement("canvas"); c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); im.close?.();
      out.push((await w.recognize(c)).data.text); c.width = c.height = 0;
    }
  } finally { w.terminate(); }
  return out;
}
function busy(t) { bt.busy = t; const e = document.getElementById("busy"); if (e) e.textContent = t; else if (t) drawBets(); }
async function readBet(src) {      // αρχεία εικόνας ή κείμενο
  bt.err = ""; busy(typeof src === "string" ? "Ψάχνω τους αγώνες" : "Ετοιμάζω την ανάγνωση. Την πρώτη φορά κατεβαίνουν περίπου 8 MB.");
  try {
    const games = betGames(); games.catch(() => { }); const text = typeof src === "string" ? src : await ocr(src); busy("Ψάχνω τους αγώνες");
    const G = await games; let legs = Bets.read(text, G); if (!legs.length) legs = Bets.loose(text, G, await load("who.json").catch(() => ({})), nowAth()); if (legs.length) { bt.draft = legs; bt.edit = -1; bt.text = null; } else { bt.err = "Δεν βρήκα επιλογές σε αυτό που έβαλες. Διόρθωσε το κείμενο ή πρόσθεσέ τες με το χέρι."; bt.text = [].concat(text).join("\n").trim(); }
  } catch (e) { bt.err = e === "net" ? "Δεν υπάρχει σύνδεση με την πηγή των αγώνων. Δοκίμασε ξανά." : "Δεν μπόρεσα να διαβάσω την εικόνα. Δοκίμασε άλλο στιγμιότυπο ή επικόλλησε το κείμενο."; }
  bt.busy = ""; if (here() === "b") { drawBets(); scrollTo(0, 0); }
}

/* ---------- έλεγχος πριν την αποθήκευση ---------- */
const slipTabs = h => `<nav class="tabs" aria-label="Δελτίο">${[["n", "Της ημέρας"], ["d", "Σύγκριση"], ["b", "Παιγμένα"]].map(([k, t]) => `<button data-go="${k}" aria-selected="${h === k}" ${h === k ? 'aria-current="page"' : ""}>${t}</button>`).join("")}</nav>`;
const opt = (v, t, s) => `<option value="${esc(v)}" ${String(v) === String(s) ? "selected" : ""}>${esc(t)}</option>`;
const kindOf = l => l.k === "ou" ? "ou:" + l.stat.join("+") : l.k;
function form(x, i) {
  const { g, l } = x, sp = g?.sport || 1, K = [["res", sp === 3 ? "Νικητής" : "Αποτέλεσμα ή νικητής"], ...(sp === 1 ? [["dc", "Διπλή ευκαιρία"], ["dnb", "Ισοπαλία, επιστροφή"], ["btts", "Σκοράρουν και οι δύο"], ["rng", "Εύρος γκολ"]] : []), ...(sp < 3 ? [["hcp", "Χάντικαπ"]] : []), ...S1[sp].map(s => ["ou:" + s, "Πάνω ή κάτω: " + sname(s)]), ["x", "Άλλη, μόνο το σκορ"]], T = g ? [[1, g.h], [2, g.a]] : [];
  return `<div class="ef" data-leg="${i}"><label>Αγώνας<input data-f="q" type="search" autocomplete="off" placeholder="Γράψε ομάδα για αλλαγή" value=""></label><div class="eg"></div>
  ${g ? `<label>Αγορά<select data-f="kind">${K.map(k => opt(k[0], k[1], kindOf(l))).join("")}</select></label>
  ${["res", "dc", "dnb", "hcp"].includes(l.k) ? `<label>Επιλογή<select data-f="side">${(l.k === "res" ? (sp === 1 ? [T[0], [0, "Ισοπαλία"], T[1]] : T) : l.k === "dc" ? [[1, g.h + " ή ισοπαλία"], [2, g.a + " ή ισοπαλία"], [3, g.h + " ή " + g.a]] : T).map(k => opt(k[0], k[1], l.side)).join("")}</select></label>` : ""}
  ${l.k === "btts" ? `<label>Επιλογή<select data-f="yes">${opt(1, "Ναι", +l.yes)}${opt(0, "Όχι", +l.yes)}</select></label>` : ""}
  ${l.k === "ou" ? `<label>Για<select data-f="who">${opt(0, "Σύνολο αγώνα", l.who)}${T.map(k => opt(k[0], k[1], l.who)).join("")}${opt("p", "Παίκτη", l.who)}${opt("e", "Κάθε ομάδα", l.who)}</select></label>${l.who === "p" ? `<label>Παίκτης<input data-f="player" value="${esc(l.player || "")}" autocomplete="off"></label>` : ""}<label>Πλευρά<select data-f="dir">${opt(1, "Πάνω", l.dir)}${opt(-1, "Κάτω", l.dir)}</select></label>` : ""}
  ${l.k === "rng" ? `<label>Από<input data-f="lo" inputmode="numeric" value="${+l.lo}"></label><label>Έως<input data-f="hi" inputmode="numeric" value="${+l.hi}"></label>` : ""}
  ${["res", "dc", "btts", "hcp", "ou", "rng"].includes(l.k) && sp === 1 ? `<label>Διάρκεια<select data-f="part">${opt(0, "Όλος ο αγώνας", l.part || 0)}${opt(1, "Πρώτο ημίχρονο", l.part || 0)}</select></label>` : ""}
  ${l.k === "ou" || l.k === "hcp" ? `<label>Όριο<input data-f="line" inputmode="text" value="${esc(num(l.line))}"></label>` : ""}` : ""}
  <button class="btn" data-bdone>Εντάξει</button></div>`;
}
function review() {
  const D = bt.draft, bad = D.filter(x => !x.g || x.l.ask).length;
  return `<h2>Έλεγξε τι κατάλαβα</h2><p class="lead">${bad ? (bad === 1 ? "Μία επιλογή δεν τη διάβασα. Πάτησέ τη για να τη συμπληρώσεις." : `${bad} επιλογές δεν τις διάβασα. Πάτησέ τες για να τις συμπληρώσεις.`) : "Αν κάτι δεν είναι όπως στο δελτίο σου, πάτησέ το και διόρθωσέ το."}</p>
  <div class="rows rv">${D.map((x, i) => `<div class="rvl"><button class="cr" data-bedit="${i}" aria-expanded="${bt.edit === i}">${ico(x.g?.sport || "slip")}<span><b>${x.g && !x.l.ask ? esc(say(x.l, x.g)) : `<em class="up">Διάλεξε ${x.g ? "επιλογή" : "αγώνα"}</em>`}</b><small>${x.g ? `${esc(x.g.h)} - ${esc(x.g.a)}. ${at(x.g.at)}` : x.l.raw ? `Διάβασα: ${esc(x.l.raw)}` : ""}${x.l.k === "x" && !x.l.ask ? " Μόνο το σκορ." : x.g && x.l.ask && x.l.raw ? ` Διάβασα: ${esc(x.l.raw)}` : ""}</small></span>${ico("down", "chev")}</button><button class="rm" data-bdrop="${i}" aria-label="Αφαίρεση επιλογής">${ico("del")}</button>${bt.edit === i ? form(x, i) : ""}</div>`).join("")}</div>
  <button class="lnk addl" data-badd>${ico("plus")}Πρόσθεσε επιλογή</button>
  <button class="btn wide" data-bsave ${bad || !D.length ? "disabled" : ""}>Παρακολούθησέ το</button><button class="btn ghost wide" data-bcancel>Ακύρωση</button>`;
}

/* ---------- πορεία ---------- */
const PN = { pts: "Πόντοι", reb: "Ριμπάουντ", ast: "Ασίστ", tpm: "Τρίποντα", "pts+reb+ast": "Πόντοι, ριμπάουντ και ασίστ", goals: "Σκοράρει" };
const refLive = g => { const o = (bt.live[g.id]?.d.officials || []).find(x => x.id && x.name); return o && bt.refs?.[o.id] ? { ...bt.refs[o.id], name: o.name } : null; };
function prior(l, g) {      // τι ξέραμε πριν από τον αγώνα, από τη βάση
  const m = bt.pre[g.id] || { lines: [] };
  if (l.k === "ou" && l.who === "p") { const p = (m.props || []).filter(x => x.s === PN[l.stat.join("+")]).map(x => [Bets.same(l.player, x.p), x]).sort((a, b) => b[0] - a[0])[0]; if (!p || p[0] < .75 || !p[1].v.length) return ""; const v = p[1].v, n = v.filter(y => l.dir > 0 ? y > l.line : y < l.line).length; return `Στους τελευταίους ${v.length} αγώνες του θα έβγαινε ${n === 1 ? "1 φορά" : n + " φορές"}. Μέσος όρος ${c1(v.reduce((a, b) => a + b, 0) / v.length)}.`; }
  if (l.k === "ou" && (l.stat[0] === "car" || l.stat[0] === "yel")) { const r = m.ref || refLive(g); if (r && !refLow(r)) return `Ο διαιτητής ${esc(r.name)} δείχνει ${refCards(r)}.`; }
  if (l.part) return ""; let o; const L = (t, f = () => 1) => m.lines.find(x => x.type === t && f(x));
  if (l.k === "res") o = L({ 1: 1, 2: 33, 3: 60 }[g.sport])?.options.find(x => x.num === (g.sport === 1 ? { 1: 1, 0: 2, 2: 3 }[l.side] : l.side));
  else if (l.k === "btts") o = L(12)?.options.find(x => x.num === (l.yes ? 1 : 2));
  else if (l.k === "ou" && !l.who && ["goals", "pts"].includes(l.stat.join())) o = L(g.sport === 1 ? 3 : 34, x => parseFloat(String(x.opt).replace(",", ".")) === l.line)?.options.find(x => x.num === (l.dir > 0 ? 2 : 1));
  return o ? `Πριν από τον αγώνα: η αγορά έδινε ${pc(o.market)}${o.own != null ? `, εμείς ${pc(o.own)}` : ""}.` : "";
}
const stateOf = (x, g) => x.r || (bt.live[g.id] ? Bets.track(x.l, bt.live[g.id].d, bt.live[g.id].s, bt.live[g.id].s1) : { s: "pre", load: g.at <= nowAth() });
function legRow(x, g) {
  const l = x.l, r = stateOf(x, g), T = i => i === 1 ? g.h : g.a, ou = r.v !== undefined; let note = "", bar = "", big = "";
  const min = parseInt(r.clock, 10);
  if (r.s === "na") note = esc(r.why || ""); else if (r.s === "push") note = "Επιστροφή ποσού";
  else if (ou) {
    const goal = r.line === .5 && l.stat[0] === "goals" && l.who === "p", top = Math.max(r.line * 1.35, r.v, 1); big = goal ? "" : r.hi ? `${num(r.v)}<small> / ${r.lo}-${r.hi}</small>` : `${num(r.v)}<small> / ${num(r.over ? Math.floor(r.line) + 1 : r.line)}</small>`;
    bar = goal ? "" : `<div class="pg ${r.s === "lost" ? "bad" : r.s === "won" || r.good ? "ok" : ""}" aria-hidden="true"><i style="width:${r.v / top * 100}%"></i><s style="left:${r.line / top * 100}%"></s></div>`;
    if (r.s === "live" && r.hi) note = r.good ? (r.left ? `Μέσα στο εύρος. Αντέχει ${r.left === 1 ? "άλλο 1" : "άλλα " + r.left}` : "Μέσα στο εύρος. Δεν αντέχει άλλο") : `Θέλει ${r.left === 1 ? "1 ακόμη" : r.left + " ακόμη"}`;
    else if (r.s === "live") { note = r.over ? (goal ? "Δεν έχει σκοράρει ακόμη" : `Θέλει ${r.left === 1 ? "1 ακόμη" : r.left + " ακόμη"}`) : r.left < 0 ? "Στο όριο" : r.left === 0 ? "Δεν αντέχει άλλο" : `Αντέχει ${r.left === 1 ? "άλλο 1" : "άλλα " + r.left}`; if (r.bench) note += ". Δεν έχει παίξει ακόμη"; else if (g.sport === 1 && l.who !== "p" && l.who !== "e" && min >= 15 && !l.part && l.stat[0] !== "goals") note += `. Με αυτόν τον ρυθμό, γύρω στα ${Math.round(r.v / Math.min(min, 90) * 90)}`; }
  } else if (r.s === "live") note = l.k === "btts" ? (l.yes ? "Λείπει ακόμη γκολ" : "Προς το παρόν βγαίνει") : r.push ? "Προς το παρόν επιστροφή ποσού" : r.good ? "Προς το παρόν βγαίνει" : "Προς το παρόν δεν βγαίνει";
  else if (r.load) note = bt.off ? "Δεν υπάρχει σύνδεση" : "Φέρνω τα στοιχεία";
  const cl = { won: "y", lost: "n", live: r.good ? "gd" : "w" }[r.s] || "", word = { won: "Βγήκε", lost: "Χάθηκε", live: "Σε εξέλιξη", push: "Επιστροφή", pre: "Δεν άρχισε", na: "Χωρίς στοιχεία" }[r.s], pr = x.r ? "" : prior(l, g);
  return `<div class="lr"><span class="yn ${cl}" role="img" aria-label="${word}">${r.s === "live" ? "<i></i>" : ico(r.s === "won" ? "yes" : r.s === "lost" ? "del" : "clock")}</span><div><b>${esc(say(l, g))}</b>${bar}${note ? `<span>${note}</span>` : r.s === "won" ? `<span class="dn">Βγήκε</span>` : r.s === "lost" ? `<span class="up">Χάθηκε</span>` : ""}${pr ? `<span class="fine2">${pr}</span>` : ""}</div>${big ? `<strong>${big}</strong>` : ""}</div>`;
}
function betCard(b) {
  const R = b.legs.map(x => stateOf(x, x.g)), t = Bets.total(R), won = R.filter(r => r.s === "won").length, n = b.legs.length, ids = [...new Set(b.legs.map(x => x.g.id))], started = R.some(r => r.s !== "pre");
  const head = t === "lost" ? ["Χάθηκε", "n"] : t === "won" ? ["Κερδήθηκε", "y"] : !started ? ["Δεν άρχισε", ""] : [`${won} από ${n} βγήκαν`, "gd"];
  return `<article class="bet"><header><span><b>${n === 1 ? "Μονό" : ids.length === 1 ? "Συνδυασμός στον ίδιο αγώνα" : `Παρολί, ${n} επιλογές`}</b><small>${when(b.at)}</small></span><em class="st ${head[1]}">${head[0]}</em></header>
  ${ids.map(id => { const L = b.legs.filter(x => x.g.id === id), g = L[0].g, r = stateOf(L[0], g), S = r.score; const go = r.s !== "pre" || g.at <= nowAth(); return `<div class="bg1"><${go ? `button data-live="${+g.id}" aria-label="Στατιστικά: ${esc(g.h)}, ${esc(g.a)}"` : "div"} class="gm">${sw(g.hc)}<b>${esc(g.h)}</b><strong>${S ? S[0] : ""}</strong>${sw(g.ac)}<b>${esc(g.a)}</b><strong>${S ? S[1] : ""}</strong><em class="${r.clock && r.clock !== "Τελικό" ? "lv" : ""}">${r.clock ? esc(r.clock.replace(/^Q(\d)/, "$1η περ.")) : at(g.at)}</em>${go ? `<u class="more">Όλα τα στατιστικά</u></button>` : "</div>"}${L.map(x => legRow(x, g)).join("")}</div>`; }).join("")}
  <button class="lnk bdel" data-bdel="${+b.id}">${bt.ask === b.id ? "Σίγουρα; Πάτησε ξανά για διαγραφή" : "Διαγραφή"}</button></article>`;
}
const upload = small => `<label class="btn ${small ? "" : "wide"} up1">${ico("scan")}Βάλε στιγμιότυπο<input type="file" accept="image/*" multiple id="shot" class="sr"></label>`;
function drawBets() {
  const B = st.bets; let body;
  if (bt.busy) body = `<div class="none">${ico("scan")}<p id="busy" role="status">${esc(bt.busy)}</p><p class="lead">Η εικόνα διαβάζεται μέσα στη συσκευή σου και δεν στέλνεται πουθενά.</p></div>`;
  else if (bt.draft) body = review();
  else {
    const err = bt.err ? `<p class="lead up" role="alert">${esc(bt.err)}</p>` : "", txt = bt.text !== null ? `<label class="ta">Κείμενο του δελτίου<textarea id="btext" rows="9" placeholder="Ολυμπιακός - Άρης&#10;Over 2.5 γκολ">${esc(bt.text)}</textarea></label><button class="btn wide" data-bread>Βρες τις επιλογές</button><button class="btn ghost wide" data-badd>Πρόσθεσε με το χέρι</button><button class="btn ghost wide" data-bcancel>Ακύρωση</button>` : "";
    body = txt ? `${err}${txt}` : B.length ? `<div class="two2">${upload()}<button class="btn ghost wide" data-btext>Γράψε ή επικόλλησε</button></div>${err}${B.map(betCard).join("")}<p class="fine">Τα στοιχεία ανανεώνονται κάθε μισό λεπτό όσο βλέπεις αυτή την οθόνη. Η τελική εκκαθάριση γίνεται πάντα από την εταιρεία. Τα στοιχήματα μένουν μόνο σε αυτή τη συσκευή.</p>`
      : `<div class="none">${ico("scan")}<p>Παρακολούθησε ό,τι έπαιξες.</p><p class="lead">Βάλε στιγμιότυπο από το δελτίο σου. Θα βλέπεις ζωντανά πόσα κόρνερ, γκολ ή πόντους θέλει ακόμη κάθε επιλογή.</p>${upload(1)}<br><button class="btn ghost" data-btext>Γράψε ή επικόλλησε</button></div>${err}`;
  }
  $.innerHTML = `${bar("Δελτίο")}${slipTabs("b")}<main>${body}</main>`;
}
async function tickBets() {
  clearTimeout(bt.timer); if (here() !== "b" || document.hidden) return;
  const now = nowAth(), open = st.bets.flatMap(b => b.legs).filter(x => !x.r), G = [...new Map(open.map(x => [x.g.id, x.g])).values()], act = G.filter(g => g.at <= now);
  const res = await Promise.all(act.map(async g => { try { const half = g.sport === 1 && open.some(x => x.g.id === g.id && x.l.part === 1 && x.l.stat && x.l.stat[0] !== "goals"), [d, s, h] = await Promise.all([bget("game/", `gameId=${g.id}`), bget("game/stats/", `games=${g.id}`).catch(() => ({})), half ? bget("game/stats/", `games=${g.id}&filterId=6`) : null]), is1 = h?.statisticsFilters?.some(f => f.filterId === 6) && (h.actualGameStatistics?.filterId ?? 6) === 6; bt.live[g.id] = { d: d.game, s: s.statistics || [], s1: is1 ? h.statistics : null }; return 1; } catch { return 0; } }));
  bt.off = act.length > 0 && !res.some(Boolean);
  await Promise.all(G.filter(g => !(g.id in bt.pre)).map(g => load(`m/${g.id}.json`).then(m => { bt.pre[g.id] = m; }, () => { bt.pre[g.id] = null; })));
  if (!bt.refs) { bt.refs = {}; load("refs.json").then(r => { bt.refs = r; }, () => { }); }
  let done = false; for (const x of open) { const L = bt.live[x.g.id]; if (L?.d.statusGroup === 4) { x.r = Bets.track(x.l, L.d, L.s, L.s1); done = true; } } if (done) store.set();
  if (here() !== "b") return; if (!bt.busy && !bt.draft && bt.text === null && !bt.ask) { const y = scrollY; drawBets(); scrollTo(0, y); }
  if (open.length) bt.timer = setTimeout(tickBets, 30000);
}
async function bets() { drawBets(); tickBets(); if (!ix) load("index.json").then(j => { ix = j; }, () => { }); }

function saveBet(legs) {
  const id = Date.now(); st.bets.unshift({ id, at: new Date().toISOString(), legs: legs.map(({ g, l }) => ({ g: { id: g.id, sport: g.sport, at: g.at, h: g.h, a: g.a, hc: g.hc, ac: g.ac }, l })) }); st.bets = st.bets.slice(0, 60); store.set();
}
function playSlip() {      // από το δελτίο σύγκρισης στα παιγμένα
  saveBet(st.slip.map(x => legFrom(x, x.k.split("|")[1])));
  st.slip = []; store.set(); location.hash = "b";
}
function legFrom(x, t) {      // επιλογή της εφαρμογής -> επιλογή προς παρακολούθηση
  const g = { id: x.id, sport: x.sport, at: x.at, h: x.h, a: x.a, hc: x.hc, ac: x.ac }, l = Bets.legs(t[0] === "p" && t !== "pΣκοράρει" ? `${x.pick} ${x.market}` : t === "35" ? `Χάντικαπ ${x.pick}` : t[0] === "p" ? x.pick : `${x.market} ${x.pick}`, g)[0]; if (l) delete l.sure;
  return { g, l: l ? { ...l, raw: `${x.market}: ${x.pick}` } : { k: "x", raw: `${x.market}: ${x.pick}` } };
}

/* ---------- δελτίο ημέρας ---------- */
const RK = { low: ["Χαμηλό ρίσκο", "Χαμηλό"], mid: ["Μέτριο ρίσκο", "Μέτριο"], high: ["Υψηλό ρίσκο", "Υψηλό"] };
const dayPick = l => optName(l.o, l, { sport: l.sport, home: { name: l.h }, away: { name: l.a } });
const chance = p => p >= .15 ? `περίπου ${Math.round(p * 10)} στις 10 φορές` : `περίπου 1 στις ${Math.round(1 / p)} φορές`;
const mark = y => `<span class="yn ${y === 1 ? "y" : y === 0 ? "n" : ""}" role="img" aria-label="${y === 1 ? "Βγήκε" : y === 0 ? "Δεν βγήκε" : "Σε αναμονή"}">${ico(y === 1 ? "yes" : y === 0 ? "del" : "clock")}</span>`;
const resOf = s => s.res === "won" ? 1 : s.res === "lost" ? 0 : null;
function daySlip(s, i) {
  const r = resOf(s), gone = s.legs.some(l => l.at <= nowAth());
  return `<article class="bet ds ${s.risk}"><header><span><b>${RK[s.risk][0]}</b><small>${s.legs.length} επιλογές στη ${esc(s.book)}</small></span><strong>${n2(s.odd)}</strong></header>
  <p class="dc">Βγαίνει ${chance(s.p)}.${r === 1 ? ' <b class="dn">Κερδήθηκε</b>' : r === 0 ? ' <b class="up">Χάθηκε</b>' : ""}</p>
  ${s.legs.map(l => `<div class="lr">${"y" in l ? mark(l.y) : `<span class="ic">${ico(l.sport)}</span>`}<div><b>${esc(dayPick(l))}</b><span>${esc(l.name)}</span><button class="lnk" data-m="${+l.id}">${esc(l.h)} - ${esc(l.a)}</button><span>${esc(l.comp)}. ${l.score ? `Τελικό ${+l.score[0]}-${+l.score[1]}` : at(l.at)}</span><details><summary>Γιατί</summary><ul>${l.why.map(w => `<li>${esc(w)}</li>`).join("")}${l.but.map(w => `<li class="ct">Κατά: ${esc(w)}</li>`).join("")}</ul></details></div><strong>${n2(l.odd)}</strong></div>`).join("")}
  ${r === null ? `<div class="da"><button class="btn wide" data-dplay="${i}">Το έπαιξα, παρακολούθησέ το</button>${gone ? `<p class="fine">Κάποιος αγώνας έχει ήδη αρχίσει.</p>` : ""}</div>` : ""}</article>`;
}
function drawDay() {
  const D = bt.day, now = nowAth().slice(0, 10), d0 = D?.days?.[0], cur = d0 && (d0.day === now || d0.slips.some(s => !s.res)) ? d0 : null, old = (D?.days || []).filter(d => d !== cur), T = Object.entries(D?.total || {}).filter(([, t]) => t.n);
  $.innerHTML = `${bar("Δελτίο")}${slipTabs("n")}<main>${cur && cur.day !== now || !cur ? `<p class="lead">${D ? "Τα σημερινά δελτία βγαίνουν μετά τις 8 το πρωί, μόλις ανανεωθούν οι τιμές." : "Δεν μπόρεσα να φέρω τα δελτία. Δοκίμασε ξανά σε λίγο."}</p>` : ""}
  ${cur ? `<h2>${cur.day === now ? "Τα δελτία της ημέρας" : `Δελτία ${dm(cur.day)}`}</h2><p class="lead">Βγήκαν ${when(cur.at)} και δεν αλλάζουν. Οι τιμές μπορεί να έχουν κουνηθεί, δες τες στην εταιρεία.</p>${cur.slips.map(daySlip).join("")}` : ""}
  ${T.length ? `<h2>Πώς πάνε μέχρι τώρα</h2><div class="tot">${Object.keys(RK).map(k => { const t = D.total[k]; return `<div><span>${RK[k][1]}</span><b>${t.won}/${t.n}</b><small>${t.n ? `${t.money > 0 ? "+" : ""}${c1(t.money)}€ με 1€ τη φορά` : "Κανένα ακόμη"}</small></div>`; }).join("")}</div>` : ""}
  ${old.length ? `<h3>Προηγούμενες ημέρες</h3><div class="rows">${old.map(d => `<div class="cr od"><b>${dm(d.day)}</b>${d.slips.map(s => `<span>${mark(resOf(s))}<small>${RK[s.risk][1]} ${n2(s.odd)}</small></span>`).join("")}</div>`).join("")}</div>` : ""}
  <p class="fine">Διαλέγονται αυτόματα από τις τιμές των τριών εταιρειών και τα στοιχεία της βάσης, μία επιλογή ανά αγώνα. Δεν υπάρχει σίγουρο δελτίο, και το χαμηλό ρίσκο χάνει συχνά. Παίξε μόνο όσα αντέχεις να χάσεις.</p></main>`;
}
async function daily(me) { bt.day = await load("daily.json").catch(() => null); if (me === seq) drawDay(); }
const dayCard = D => { const d = D?.days?.[0]; return d && d.day === nowAth().slice(0, 10) ? `<h2>Δελτίο ημέρας</h2><div class="dcs">${d.slips.map(s => `<button data-go="n"><span>${RK[s.risk][0]}</span><b>${n2(s.odd)}</b><small>${s.res === "won" ? "Κερδήθηκε" : s.res === "lost" ? "Χάθηκε" : `${s.legs.length} επιλογές`}</small></button>`).join("")}</div>` : ""; };
const blank = g => ({ g, l: { k: g ? "res" : "x", side: 1, raw: "", ask: g ? undefined : 1 } });
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset, D = bt.draft;
  if (d.bdel) { if (bt.ask === +d.bdel) { st.bets = st.bets.filter(x => x.id !== bt.ask); bt.ask = 0; store.set(); } else { bt.ask = +d.bdel; setTimeout(() => { if (bt.ask) { bt.ask = 0; if (here() === "b") drawBets(); } }, 4000); } drawBets(); }
  else if ("btext" in d) { bt.text = ""; bt.err = ""; drawBets(); document.getElementById("btext").focus(); }
  else if ("bread" in d) { const t = document.getElementById("btext").value; if (t.trim()) readBet(t); }
  else if ("bcancel" in d) { bt.draft = bt.text = null; bt.err = ""; drawBets(); tickBets(); }
  else if ("badd" in d) { bt.text = null; bt.err = ""; bt.draft = [...(D || []), blank()]; bt.edit = bt.draft.length - 1; drawBets(); $.querySelector('.ef [data-f="q"]').focus(); betGames().catch(() => { }); }
  else if (d.bedit) { bt.edit = bt.edit === +d.bedit ? -1 : +d.bedit; drawBets(); $.querySelector(`[data-bedit="${+d.bedit}"]`).focus({ preventScroll: true }); betGames().catch(() => { }); }
  else if (d.bdrop) { D.splice(+d.bdrop, 1); bt.edit = -1; if (!D.length) bt.draft = null; drawBets(); }
  else if ("bdone" in d) { bt.edit = -1; drawBets(); }
  else if (d.bgame) { const x = D[bt.edit], g = bt.G.find(y => y.id === +d.bgame); if (g) { D[bt.edit] = x.l.ask || x.g && x.g.sport !== g.sport ? blank(g) : { g, l: x.l }; delete D[bt.edit].l.ask; if (!x.g) for (const y of D) if (!y.g && !y.l.ask) y.g = g; drawBets(); $.querySelector('[data-f="kind"]').focus(); } }
  else if ("bsave" in d) { saveBet(D); bt.draft = null; drawBets(); scrollTo(0, 0); tickBets(); }
  else if ("bplay" in d) playSlip();
  else if (d.dplay) { saveBet(bt.day.days[0].slips[+d.dplay].legs.map(l => legFrom({ ...l, market: l.name, pick: dayPick(l) }, String(l.type)))); location.hash = "b"; }
});
document.addEventListener("change", e => {
  if (e.target.id === "shot") { const f = [...e.target.files].slice(0, 6); if (f.length) readBet(f); return; }
  const f = e.target.dataset?.f, x = bt.draft?.[bt.edit]; if (!f || !x || f === "q") return; const v = e.target.value, l = x.l; delete l.ask;
  if (f === "kind") { const [k, s] = v.split(":"), y = { raw: l.raw || "", k }; if (["res", "dnb", "dc", "hcp"].includes(k)) y.side = l.side === 2 ? 2 : 1; if (k === "hcp") y.line = l.k === "hcp" ? l.line : 1.5; if (k === "btts") y.yes = true; if (k === "rng") Object.assign(y, { stat: ["goals"], lo: 2, hi: 5, who: 0 }); if (l.part && k !== "x") y.part = l.part; if (k === "ou") Object.assign(y, { stat: s.split("+"), dir: l.dir || 1, line: l.k === "ou" ? l.line : x.g.sport === 2 ? 160.5 : 2.5, who: l.who || 0, ...(l.player ? { player: l.player } : {}) }); x.l = y; }
  else if (f === "part") { if (+v) l.part = 1; else delete l.part; } else if (f === "lo" || f === "hi") { const n = parseInt(v, 10); if (n >= 0) { l[f] = n; if (l.lo > l.hi) l[f === "lo" ? "hi" : "lo"] = n; } }
  else if (f === "side" || f === "dir") l[f] = +v; else if (f === "yes") l.yes = v === "1"; else if (f === "who") l.who = v === "p" || v === "e" ? v : +v; else if (f === "player") l.player = v.trim(); else if (f === "line") { const n = parseFloat(v.replace(",", ".")); if (!isNaN(n)) l.line = n; }
  if (l.who === "p" && !l.player && x.l === l) l.player = "";
  drawBets(); $.querySelector(`.ef [data-f="${f}"]`)?.focus({ preventScroll: true });
});
document.addEventListener("input", async e => {
  if (e.target.dataset?.f !== "q") return; const box = $.querySelector(".eg"), q = e.target.value.trim(); if (q.length < 2) { box.innerHTML = ""; return; }
  let G; try { G = await betGames(); } catch { box.innerHTML = `<p class="fine">Δεν υπάρχει σύνδεση.</p>`; return; } if (e.target.value.trim() !== q || !box.isConnected) return;
  const w = Bets.words(q), F = w.length ? G.map(g => [(g.names.flat().some(n => Bets.plain(n).includes(Bets.plain(q))) ? 1 : Math.max(...g.w.flat().map(n => Bets.alike(w, n)))) + g.pop, g]).filter(x => x[0] > .7).sort((a, b) => b[0] - a[0] || (a[1].at < b[1].at ? -1 : 1)).slice(0, 6) : [];
  box.innerHTML = F.length ? F.map(([, g]) => `<button class="cr" data-bgame="${+g.id}">${ico(g.sport)}<span><b>${esc(g.h)} - ${esc(g.a)}</b><small>${esc(g.comp)}. ${at(g.at)}</small></span></button>`).join("") : `<p class="fine">Δεν βρήκα τέτοιο αγώνα από χθες έως σε τρεις ημέρες.</p>`;
});
document.addEventListener("visibilitychange", () => { if (!document.hidden && here() === "b") tickBets(); });
