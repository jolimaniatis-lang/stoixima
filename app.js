"use strict";
const $ = document.getElementById("app"), D = "data/";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
const n2 = x => x.toFixed(2).replace(".", ","), pc = x => (x * 100 < 1 ? "<1" : Math.round(x * 100)) + "%";
const load = p => fetch(D + p, { cache: "no-cache" }).then(r => { if (!r.ok) throw r.status; return r.json(); });
const when = s => new Date(s).toLocaleString("el-GR", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Athens" });
// ώρα Ελλάδας χωρίς ζώνη στο κείμενο: δεν περνά από Date, για να μη μετακινείται σε συσκευή άλλης χώρας
const at = s => `${+s.slice(8, 10)}/${+s.slice(5, 7)}, ${s.slice(11, 16)}`;
const dm = s => +s.slice(8, 10) + "/" + +s.slice(5, 7);
const store = { get() { try { return JSON.parse(localStorage.z || "{}"); } catch { return {}; } }, set(v) { try { localStorage.z = JSON.stringify(v); } catch { } } };
let ix, st = Object.assign({ sport: 1 }, store.get()), day;

function list() {
  const days = [...new Set(ix.games.map(g => g.at.slice(0, 10)))].sort(), today = new Date().toLocaleDateString("sv", { timeZone: "Europe/Athens" });
  if (!days.includes(day)) day = days.find(d => d >= today) || days.at(-1);
  const sports = [...new Map(ix.games.map(g => [g.sport, g.sn]))].sort((a, b) => a[0] - b[0]);
  if (!sports.some(s => s[0] === st.sport) && sports.length) st.sport = sports[0][0];
  const gs = ix.games.filter(g => g.sport === st.sport && g.at.startsWith(day)), comps = {};
  gs.forEach(g => (comps[g.comp] ??= []).push(g));
  const order = Object.entries(comps).sort(([, a], [, b]) => b.some(g => g.deep) - a.some(g => g.deep) || b[0].gr - a[0].gr || b[0].rank - a[0].rank);
  const lab = d => d === today ? "Σήμερα" : new Date(d + "T12:00").toLocaleDateString("el-GR", { weekday: "short", day: "numeric", month: "numeric" });
  const chip = (k, v, t, on) => `<button class="chip" data-${k}="${esc(v)}" aria-pressed="${on}">${esc(t)}</button>`;
  const b = ix.base;
  $.innerHTML = `<h1>Ζυγαριά</h1><p class="mut">Ενημέρωση ${when(ix.updated)}</p>
  <div class="row">${days.map(d => chip("day", d, lab(d), d === day)).join("")}</div><div class="row">${sports.map(([i, n]) => chip("sport", i, n, i === st.sport)).join("")}</div>
  ${order.map(([c, l]) => `<h2>${esc(c)}</h2>${l.map(game).join("")}`).join("") || `<p class="note">Δεν υπάρχουν αγώνες για αυτή την ημέρα.</p>`}
  <h2>Η βάση δεδομένων</h2><p class="mut">${b.games.toLocaleString("el-GR")} αγώνες, ${b.teams.toLocaleString("el-GR")} ομάδες, ${b.players.toLocaleString("el-GR")} παίκτες. Έχουν περαστεί ${b.days} από τις ${b.target} ημέρες του τελευταίου χρόνου.</p>`;
}
function game(g) {
  const played = g.st !== 2 && g.hs >= 0;
  return `<button class="g" ${g.deep ? `data-m="${g.id}"` : "disabled"}><span class="t">${g.at.slice(11, 16)}</span><span><b>${esc(g.h)}</b><b>${esc(g.a)}</b>${g.deep ? "" : `<span class="mut">Χωρίς ανάλυση</span>`}</span>${played ? `<span class="sc">${g.hs}<br>${g.as}</span>` : `<span class="o">${g.odds.map(o => `<span>${n2(o)}</span>`).join("")}</span>`}</button>`;
}
function verdict(o) {
  if (o.own == null) return `Η αγορά δίνει ${pc(o.market)}.`;
  const d = o.own - o.market;
  return `Η αγορά δίνει ${pc(o.market)}, η εκτίμησή μας ${pc(o.own)}. ` + (Math.abs(d) < .04 ? "Συμφωνούν." : d > 0 ? "Τα σκορ της βάσης τη δείχνουν πιθανότερη απ' ό,τι η απόδοση." : "Τα σκορ της βάσης τη δείχνουν λιγότερο πιθανή απ' ό,τι η απόδοση.");
}
function pick(o, l, m) {
  const mv = o.open && o.open !== o.odd ? (o.odd < o.open ? `<small class="dn" aria-label="έπεσε από ${n2(o.open)}">▼ ${n2(o.open)}</small>` : `<small class="up" aria-label="ανέβηκε από ${n2(o.open)}">▲ ${n2(o.open)}</small>`) : "";
  const bk = o.books || [], best = bk.length && Math.max(...bk.map(b => b[1])), arrow = b => b[2] === b[1] ? "" : b[1] < b[2] ? ` <span class="dn" aria-label="έπεσε από ${n2(b[2])}">▼</span>` : ` <span class="up" aria-label="ανέβηκε από ${n2(b[2])}">▲</span>`;
  const row = bk.length ? `<span class="bk">${bk.map(b => `<span${b[1] === best && bk.length > 1 ? ' class="top"' : ""}>${esc(b[0])} <b>${n2(b[1])}</b>${arrow(b)}</span>`).join("")}</span>` : "";
  let name = o.name;
  if ([1, 5, 33].includes(l.type)) name = { "1": m.home.name, "2": m.away.name, X: "Ισοπαλία" }[name] || name;
  if (l.type === 14) name = { "1X": `${m.home.name} ή ισοπαλία`, "12": "Να μη λήξει ισόπαλο", X2: `${m.away.name} ή ισοπαλία` }[name] || name;
  if (name === "Γηπεδούχος") name = m.home.name; if (name === "Φιλοξενούμενη") name = m.away.name;
  if (o.lead != null) name += " " + (o.lead > 0 ? "+" : "") + String(o.lead).replace(".", ",");
  const ul = (t, a) => a.length ? `<h4>${t}</h4><ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  return `<details><summary class="s"><b>${esc(name)}</b><span class="odd">${n2(o.odd)}${mv}</span>${row}<span class="beam" aria-hidden="true"><i style="width:${o.market * 100}%"></i>${o.own == null ? "" : `<u style="left:${o.own * 100}%"></u>`}</span><span class="mut">${verdict(o)}</span></summary>
  <div class="why">${ul("Υπέρ", o.pro) + ul("Κατά", o.con) || "Δεν υπάρχουν στοιχεία που να γέρνουν τη ζυγαριά σε αυτή την επιλογή."}${(o.hist || []).length > 1 ? `<h4>Πορεία της απόδοσης</h4>${o.hist.map(h => `${when(h[0])}: <b>${n2(h[1])}</b>`).join("<br>")}` : ""}</div></details>`;
}
function match(m) {
  const H = m.home.name, A = m.away.name, groups = {};
  m.lines.forEach(l => (groups[l.name] ??= []).push(l));
  const side = { h: `Ευνοεί: ${H}`, a: `Ευνοεί: ${A}` }, form = (n, a) => `<div><h3>${esc(n)}</h3><table>${a.map(g => `<tr><td><span class="w ${g.r === "Ν" ? "dn" : g.r === "Η" ? "up" : ""}">${g.r}</span>${esc(g.h)}, ${esc(g.a)}</td><td>${g.hs}-${g.as}</td></tr>`).join("")}</table></div>`;
  const miss = t => { const a = m.missing.filter(p => p.team === t.id); return a.length ? `<h3>${esc(t.name)}</h3>${a.map(p => `<div class="f"><b>${p.doubt ? "Αμφίβολος" : "Εκτός"}</b><span>${esc(p.name)}<span class="mut"><br>${esc([p.reason, p.back && "επιστροφή " + p.back, p.info].filter(Boolean).join(". "))}</span></span></div>`).join("")}` : ""; };
  const ms = miss(m.home) + miss(m.away);
  $.innerHTML = `<button class="back" data-back>‹ Αγώνες</button><h1 class="vs">${esc(H)}<br>${esc(A)}</h1><p class="mut">${esc(m.compName)}. ${at(m.at)}${m.venue ? ", " + esc(m.venue) : ""}</p>
  ${m.expect ? `<p class="note">Αναμενόμενο από τη βάση: <b>${m.expect.map(x => String(x).replace(".", ",")).join(" - ")}</b> ${m.sport === 1 ? "γκολ" : "πόντοι"}</p>` : `<p class="note">Δεν δίνουμε ακόμη δική μας εκτίμηση για αυτόν τον αγώνα. Τη δίνουμε μόνο όταν η βάση έχει αρκετούς αγώνες των δύο ομάδων και των αντιπάλων τους, και μόνο σε διοργανώσεις όπου βγήκε αξιόπιστη στον έλεγχο.</p>`}
  <h2>Τι μετράει στον αγώνα</h2>${m.facts.map(f => `<div class="f"><b>${f.kind}</b><span>${esc(f.text)}${side[f.side] ? `<i>${esc(side[f.side])}</i>` : ""}</span></div>`).join("")}
  <h2>Αποδόσεις και ανάλυση</h2><p class="mut">Πηγή: ${esc(m.book)}, ${when(m.updated)}. ${(m.books || []).length ? `Η μεγάλη τιμή είναι ενδεικτική. Κάτω από αυτήν: ${m.books.map(b => `${esc(b[0])} (${when(b[1])})`).join(", ")}, με σημειωμένη την καλύτερη.` : "Είναι ενδεικτικές, έλεγξε την τιμή στη δική σου εταιρεία."} Πάτησε μια επιλογή για τα υπέρ και τα κατά.${m.expect ? " Η μπάρα δείχνει την αγορά και η κάθετη γραμμή τη δική μας εκτίμηση." : ""}</p>
  ${Object.entries(groups).map(([n, ls]) => {
    const h = ls.map(l => l.options.map(o => pick(o, l, m)).join("")).join("");
    return ls.length > 8 && [126, 127].includes(ls[0].type) ? `<details class="many"><summary>${esc(n)}: δες και τις ${ls.length} επιλογές</summary>${h}</details>` : `<h3>${esc(n)}</h3>${h}`;
  }).join("") || `<p class="note">Δεν έχουν βγει ακόμη αποδόσεις.</p>`}
  ${ms ? `<h2>Απουσίες</h2>${ms}` : ""}
  ${m.leaders.length ? `<h2>Προσωπικές μονομαχίες</h2>${m.leaders.map(l => `<h3>${esc(l.cat)}</h3><div class="two">${[l.h, l.a].map(p => `<div class="f"><b>${esc(p.name)}</b><span>${p.stats.map(esc).join(", ")}</span></div>`).join("")}</div>`).join("")}` : ""}
  ${m.stats.length ? `<h2>Στατιστικά ανά αγώνα</h2><table><thead><tr><td></td><td>${esc(H)}</td><td>${esc(A)}</td></tr></thead>${m.stats.map(s => `<tr>${s.map(x => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table>` : ""}
  ${m.h2h.length ? `<h2>Μεταξύ τους</h2><table>${m.h2h.map(g => `<tr><td>${dm(g.d)}/${g.d.slice(2, 4)} ${esc(g.h)}, ${esc(g.a)}</td><td>${g.hs}-${g.as}</td></tr>`).join("")}</table>` : ""}
  <h2>Τελευταίοι αγώνες</h2><div class="two">${form(H, m.recent.h)}${form(A, m.recent.a)}</div>
  <p class="note">Επάρκεια στοιχείων: <b>${m.data.level}</b>${m.data.gaps.length ? ". Λείπουν ή είναι λίγα: " + esc(m.data.gaps.join(", ")) : ""}. Η ανάλυση βοηθά να κρίνεις, δεν εγγυάται αποτέλεσμα.</p>`;
}
const fail = t => { $.innerHTML = `<h1>Ζυγαριά</h1><p class="note">${t}</p><button class="back" data-back>Δοκίμασε ξανά</button>`; };
let seq = 0, topY = 0;
async function route() {
  const me = ++seq, id = /^#m(\d+)$/.exec(location.hash)?.[1];
  try {
    if (id) { const m = await load(`m/${id}.json`); if (me === seq) { match(m); scrollTo(0, 0); } }
    else { ix = await load("index.json"); if (me === seq) { list(); scrollTo(0, topY); } }
  } catch { if (me === seq) fail(id ? "Η ανάλυση αυτού του αγώνα δεν είναι διαθέσιμη." : "Δεν φόρτωσαν οι αγώνες. Έλεγξε τη σύνδεσή σου."); }
}
$.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.m) { topY = scrollY; location.hash = "m" + d.m; }
  else if ("back" in d) { if (location.hash) location.hash = ""; else route(); }
  else if (d.day || d.sport) { if (d.day) day = d.day; else { st.sport = +d.sport; store.set(st); } list(); $.querySelector(`[data-${d.day ? "day" : "sport"}="${d.day || d.sport}"]`)?.focus({ preventScroll: true }); }
});
addEventListener("hashchange", route);
document.addEventListener("visibilitychange", () => { if (!document.hidden && !location.hash) { topY = scrollY; route(); } });
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => { });
