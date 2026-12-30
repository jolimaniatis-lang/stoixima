"use strict";
/* Ζωντανός αγώνας: σκορ, πίνακας παικτών, στατιστικά ομάδων, φάσεις. Απευθείας από την πηγή στη συσκευή, κάθε 15 δευτερόλεπτα όσο φαίνεται η οθόνη. */
const lv = { id: 0, d: null, s: [], g: null, tab: "p", team: 0, sort: 0, timer: 0, off: false };
// στήλες: [κωδικός πηγής, τίτλος, πλήρες όνομα]· "r" = βαθμολογία παίκτη
const COLS = {
  2: [[2, "Πόντοι"], [17, "Ριμπ.", "Ριμπάουντ"], [18, "Ασίστ"], [1, "Λεπτά"], [5, "Σουτ", "Εύστοχα σουτ"], [9, "Τρίπ.", "Τρίποντα"], [13, "Βολές"], [19, "Κλεψ.", "Κλεψίματα"], [21, "Κοψ.", "Κοψίματα"], [20, "Λάθη"], [22, "Φάουλ"]],
  1: [[27, "Γκολ"], [26, "Ασίστ"], [3, "Σουτ"], [4, "Εστία", "Σουτ στην εστία"], [76, "xG", "Αναμενόμενα γκολ"], [42, "Φάουλ"], [37, "Κέρδ.", "Φάουλ που κέρδισε"], [39, "Τάκλιν"], [19, "Πάσες"], [30, "Λεπτά"], ["r", "Βαθμός"]]
};
const TEAMS = {
  2: { 5: "Σουτ εντός πεδιάς", 9: "Τρίποντα", 13: "Βολές", 17: "Ριμπάουντ", 15: "Επιθετικά ριμπάουντ", 16: "Αμυντικά ριμπάουντ", 18: "Ασίστ", 19: "Κλεψίματα", 21: "Κοψίματα", 20: "Λάθη", 22: "Φάουλ" },
  1: { 10: "Κατοχή", 76: "Αναμενόμενα γκολ (xG)", 24: "Μεγάλες ευκαιρίες", 3: "Σουτ", 4: "Σουτ στην εστία", 5: "Σουτ άουτ", 6: "Σουτ που κόπηκαν", 25: "Δοκάρια", 8: "Κόρνερ", 11: "Επιθέσεις", 9: "Οφσάιντ", 12: "Φάουλ", 1: "Κίτρινες", 2: "Κόκκινες", 21: "Πάσες", 23: "Αποκρούσεις" }
};
const lnum = v => { const n = parseFloat(String(v ?? "").replace(",", ".")); return isNaN(n) ? -1 : n; };
const lval = (m, k) => k === "r" ? m.ranking > 0 ? c1(m.ranking) : "-" : String((m.stats || []).find(x => x.type === k)?.value ?? "-").replace(/ \(.*/, "").replace(".", ",").replace("'", "");
const lSay = t => String(t || "").replace(/^Q(\d)$/, "$1η περίοδος").replace(/^OT$/i, "Παράταση").replace(/^HT$/i, "Ημίχρονο");
const minis = d => (d.stages || []).filter(s => /^(Q\d|\d?OT|S(et ?)?\d)/i.test(s.shortName || s.name || "") && s.homeCompetitorScore >= 0);
function lplayers() {
  const { d } = lv, sp = d.sportId, C = COLS[sp]; if (!C) return `<p class="lead">Σε αυτό το άθλημα δεν υπάρχουν στοιχεία παικτών.</p>`;
  const mine = new Set(st.bets.flatMap(b => b.legs).filter(x => x.g.id === lv.id && x.l.who === "p").map(x => Bets.man(d, x.l.player)?.id).filter(Boolean));
  const P = Bets.roster(d).filter(m => (m.stats || []).length && (!lv.team || m.side === lv.team)), k = C[lv.sort] ? lv.sort : 0;
  if (!P.length) return `<p class="lead">Η πηγή δεν δίνει στοιχεία παικτών για αυτόν τον αγώνα${d.statusGroup === 2 ? " πριν αρχίσει" : ""}.</p>`;
  P.sort((a, b) => lnum(lval(b, C[k][0])) - lnum(lval(a, C[k][0])) || lnum(lval(b, C[0][0])) - lnum(lval(a, C[0][0])));
  return `<div class="car seg lseg">${[[0, "Όλοι"], [1, lv.g.h], [2, lv.g.a]].map(([i, n]) => `<button data-lteam="${i}" aria-pressed="${lv.team === i}">${esc(n)}</button>`).join("")}</div>
  <div class="lt" tabindex="0" role="region" aria-label="Στατιστικά παικτών"><table><thead><tr><th scope="col">Παίκτης</th>${C.map((c, i) => `<th scope="col" aria-sort="${i === k ? "descending" : "none"}"><button data-lsort="${i}"${c[2] ? ` aria-label="${c[2]}"` : ""}>${c[1]}</button></th>`).join("")}</tr></thead>
  <tbody>${P.map(m => `<tr${mine.has(m.id) ? ' class="me"' : ""}><th scope="row"><span>${sw(m.side === 1 ? lv.g.hc : lv.g.ac)}<b>${esc(m.name)}</b></span></th>${C.map((c, i) => `<td${i === k ? ' class="on"' : ""}>${esc(lval(m, c[0]))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <p class="fine">Πάτησε μια στήλη για ταξινόμηση και σύρε τον πίνακα για τα υπόλοιπα.${mine.size ? " Με χρώμα οι παίκτες που έχεις παίξει." : ""}</p>`;
}
function lteams() {
  const { d, s } = lv, N = TEAMS[d.sportId] || {}, H = d.homeCompetitor.id, val = (i, t) => s.find(x => x.id === +i && x.competitorId === t)?.value;
  const share = v => { const p = /\((\d+(?:\.\d+)?)%\)/.exec(v) || /^(\d+(?:\.\d+)?)%?$/.exec(v); return p ? +p[1] : 0; }, order = d.sportId === 1 ? [10, 76, 24, 3, 4, 5, 6, 25, 8, 11, 9, 12, 1, 2, 21, 23] : [5, 9, 13, 17, 15, 16, 18, 19, 21, 20, 22];
  const rows = order.map(i => [N[i], val(i, H), val(i, d.awayCompetitor.id)]).filter(r => r[1] != null && r[2] != null);
  return rows.length ? `<div class="hd"><b class="h">${esc(lv.g.h)}</b><b class="a">${esc(lv.g.a)}</b></div>${rows.map(([n, x, y]) => { const a = share(x), b = share(y), t = a + b, f = v => esc(String(v).replace(/(\d)\.(\d)/g, "$1,$2")); return `<div class="cmp"><b>${f(x)}</b><span>${n}</span><b>${f(y)}</b><i class="h"><u style="width:${t ? a / t * 100 : 0}%"></u></i><i class="a"><u style="width:${t ? b / t * 100 : 0}%"></u></i></div>`; }).join("")}` : `<p class="lead">Η πηγή δεν δίνει στατιστικά ομάδων για αυτόν τον αγώνα${d.statusGroup === 2 ? " πριν αρχίσει" : ""}.</p>`;
}
function levents() {
  const { d } = lv, W = { 1: "Γκολ", 2: "Κίτρινη", 3: "Κόκκινη" }, name = i => (d.members || []).find(x => x.id === i)?.name || "";
  const E = (d.events || []).filter(e => W[e.eventType?.id]); if (!E.length) return `<p class="lead">Καμία φάση ακόμη.</p>`;
  return `<div class="rows">${E.reverse().map(e => `<div class="cr le"><strong>${esc(e.gameTimeDisplay || (e.gameTime >= 0 ? parseInt(e.gameTime, 10) + "'" : ""))}</strong><i class="ev e${+e.eventType.id}" aria-hidden="true"></i><span><b>${esc(name(e.playerId) || (e.competitorId === d.homeCompetitor.id ? lv.g.h : lv.g.a))}</b><small>${W[e.eventType.id]}${/own|αυτογκ/i.test(e.eventType.subTypeName || "") ? " (αυτογκόλ)" : /pen|πεναλ|πέναλ/i.test(e.eventType.subTypeName || "") ? " με πέναλτι" : ""}, ${esc(e.competitorId === d.homeCompetitor.id ? lv.g.h : lv.g.a)}</small></span></div>`).join("")}</div>`;
}
const LT = sp => [...(COLS[sp] ? [["p", "Παίκτες"]] : []), ...(TEAMS[sp] ? [["t", "Ομάδες"]] : []), ...(sp === 1 ? [["e", "Φάσεις"]] : [])];
function drawLive() {
  const { d, g } = lv, H = d.homeCompetitor, A = d.awayCompetitor, on = d.statusGroup === 3, sc = [H.score, A.score].every(x => x >= 0), T = LT(d.sportId), S = minis(d);
  if (!T.some(t => t[0] === lv.tab)) lv.tab = T[0]?.[0] || "";
  const clock = on ? [lSay(d.statusText), d.gameTimeDisplay].filter((x, i, a) => x && a.indexOf(x) === i).join(" ") : d.statusGroup === 4 ? esc(d.statusText || "Τελικό") : at(d.startTime.slice(0, 16));
  const x = $.querySelector(".lt")?.scrollLeft || 0, z = $.querySelector(".lseg")?.scrollLeft || 0, f = document.activeElement?.dataset || {}, y = scrollY, key = "lsort" in f ? `[data-lsort="${+f.lsort}"]` : "lteam" in f ? `[data-lteam="${+f.lteam}"]` : f.ltab ? `[data-ltab="${esc(f.ltab)}"]` : "";
  $.innerHTML = `<header class="top mt lh">${field(d.sportId)}<div class="in"><button class="back" data-back aria-label="Πίσω">${ico("back")}</button><p class="cn">${esc(g.comp || d.competitionDisplayName)}</p>
  <h1 class="duo"><span>${sw(g.hc)}<b${long(g.h)}>${caps(g.h)}</b></span><span class="hr">${sc ? `${+H.score}<i>-</i>${+A.score}` : hm(d.startTime)}<small class="${on ? "lon" : ""}">${on ? esc(clock) : clock}</small></span><span>${sw(g.ac)}<b${long(g.a)}>${caps(g.a)}</b></span></h1></div></header>
  <nav class="tabs" role="tablist">${T.map(([k, t]) => `<button role="tab" data-ltab="${k}" aria-selected="${k === lv.tab}">${t}</button>`).join("")}</nav>
  <main>${lv.off ? `<p class="lead up" role="alert">Δεν υπάρχει σύνδεση. Βλέπεις τα τελευταία στοιχεία.</p>` : ""}
  ${S.length ? `<table class="lq"><thead><tr><th></th>${S.map(s => `<th>${esc((s.shortName || s.name).replace(/^Q/, "").replace(/OT/i, "Παρ."))}</th>`).join("")}<th>Σύν.</th></tr></thead><tbody>${[[g.h, "homeCompetitorScore", H], [g.a, "awayCompetitorScore", A]].map(([n, k, c]) => `<tr><td>${esc(n)}</td>${S.map(s => `<td>${+s[k]}</td>`).join("")}<td>${+c.score}</td></tr>`).join("")}</tbody></table>` : ""}
  ${{ p: lplayers, t: lteams, e: levents }[lv.tab]?.() || `<p class="lead">Για αυτό το άθλημα υπάρχει μόνο το σκορ.</p>`}
  ${g.deep ? `<button class="btn ghost wide" data-m="${+lv.id}">Ανάλυση και αποδόσεις πριν τον αγώνα</button>` : ""}
  <p class="fine">${d.statusGroup === 4 ? "Ο αγώνας τελείωσε." : "Ανανεώνεται κάθε 15 δευτερόλεπτα όσο βλέπεις αυτή την οθόνη."}</p></main>`;
  if ($.querySelector(".lt")) $.querySelector(".lt").scrollLeft = x; if ($.querySelector(".lseg")) $.querySelector(".lseg").scrollLeft = z; if (key) $.querySelector(key)?.focus({ preventScroll: true }); scrollTo(0, y);
}
async function tickLive() {
  clearTimeout(lv.timer); const id = lv.id; if (here() !== "l" + id || document.hidden) return;
  try {
    const [d, s] = await Promise.all([bget("game/", `gameId=${id}`), bget("game/stats/", `games=${id}`).catch(() => ({}))]); if (here() !== "l" + id) return;
    lv.d = d.game; lv.s = s.statistics || []; lv.off = false;
    lv.g ||= { h: lv.d.homeCompetitor.name, a: lv.d.awayCompetitor.name, hc: [lv.d.homeCompetitor.color, lv.d.homeCompetitor.awayColor], ac: [lv.d.awayCompetitor.color, lv.d.awayCompetitor.awayColor], comp: lv.d.competitionDisplayName };
  } catch { if (here() !== "l" + id) return; lv.off = true; if (!lv.d) return fail("Δεν μπόρεσα να φέρω τα ζωντανά στοιχεία. Έλεγξε τη σύνδεσή σου."); }
  drawLive(); if (lv.d.statusGroup !== 4) lv.timer = setTimeout(tickLive, 15000);
}
async function live(id, me) {
  if (lv.id !== id) Object.assign(lv, { id, d: null, s: [], g: null, tab: "p", team: 0, sort: 0, off: false });
  if (!ix) ix = await load("index.json").catch(() => null); if (me !== seq) return;
  lv.g ||= ix?.games.find(g => g.id === id) || st.bets.flatMap(b => b.legs).find(x => x.g.id === id)?.g || null; await tickLive();
}
document.body.addEventListener("click", e => {
  const d = e.target.closest("button")?.dataset; if (!d) return;
  if (d.live) location.hash = "l" + d.live; else if (d.ltab) { lv.tab = d.ltab; drawLive(); } else if (d.lteam) { lv.team = +d.lteam; drawLive(); } else if (d.lsort) { lv.sort = +d.lsort; drawLive(); }
});
document.addEventListener("visibilitychange", () => { if (!document.hidden && /^l\d/.test(here())) tickLive(); });
