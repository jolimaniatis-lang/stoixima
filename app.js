"use strict";
// Εικονίδια: Tabler Icons (MIT, Paweł Kuna)· του χόκεϊ δικό μας
const ICO = {"1": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M12 7l4.76 3.45l-1.76 5.55h-6l-1.76 -5.55l4.76 -3.45\"/><path d=\"M12 7v-4m3 13l2.5 3m-.74 -8.55l3.74 -1.45m-11.44 7.05l-2.56 2.95m.74 -8.55l-3.74 -1.45\"/>", "2": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M5.65 5.65l12.7 12.7\"/><path d=\"M5.65 18.35l12.7 -12.7\"/><path d=\"M12 3a9 9 0 0 0 9 9\"/><path d=\"M3 12a9 9 0 0 1 9 9\"/>", "3": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M6 5.3a9 9 0 0 1 0 13.4\"/><path d=\"M18 5.3a9 9 0 0 0 0 13.4\"/>", "5": "<path d=\"M13 21l3.5 -2l-4.5 -4l2 -4.5\"/><path d=\"M5 7l4 3l5 .5l4 2.5l2.5 3\"/><path d=\"M4 20l5 -1l1.5 -2\"/><path d=\"M13.007 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/><path d=\"M6.007 3.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0\"/>", "6": "<path d=\"M15 9l-6 6\"/><path d=\"M10 12l2 2\"/><path d=\"M12 10l2 2\"/><path d=\"M8 21a5 5 0 0 0 -5 -5\"/><path d=\"M16 3c-7.18 0 -13 5.82 -13 13a5 5 0 0 0 5 5c7.18 0 13 -5.82 13 -13a5 5 0 0 0 -5 -5\"/><path d=\"M16 3a5 5 0 0 0 5 5\"/>", "7": "<path d=\"M5.636 18.364a9 9 0 1 0 12.728 -12.728a9 9 0 0 0 -12.728 12.728\"/><path d=\"M12.495 3.02a9 9 0 0 1 -9.475 9.475\"/><path d=\"M20.98 11.505a9 9 0 0 0 -9.475 9.475\"/><path d=\"M9 9l2 2\"/><path d=\"M13 13l2 2\"/><path d=\"M11 7l2 1\"/><path d=\"M7 11l1 2\"/><path d=\"M16 11l1 2\"/><path d=\"M11 16l2 1\"/>", "8": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\"/><path d=\"M12 12a8 8 0 0 0 8 4\"/><path d=\"M7.5 13.5a12 12 0 0 0 8.5 6.5\"/><path d=\"M12 12a8 8 0 0 0 -7.464 4.928\"/><path d=\"M12.951 7.353a12 12 0 0 0 -9.88 4.111\"/><path d=\"M12 12a8 8 0 0 0 -.536 -8.928\"/><path d=\"M15.549 15.147a12 12 0 0 0 1.38 -10.611\"/>", "x": "<path d=\"M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12\"/><path d=\"M16 3l0 4\"/><path d=\"M8 3l0 4\"/><path d=\"M4 11l16 0\"/><path d=\"M8 15h2v2h-2l0 -2\"/>", "back": "<path d=\"M15 6l-6 6l6 6\"/>", "down": "<path d=\"M6 9l6 6l6 -6\"/>", "up": "<path d=\"M3 17l6 -6l4 4l8 -8\"/><path d=\"M14 7l7 0l0 7\"/>", "dn": "<path d=\"M3 7l6 6l4 -4l8 8\"/><path d=\"M21 10l0 7l-7 0\"/>", "scale": "<path d=\"M7 20l10 0\"/><path d=\"M6 6l6 -1l6 1\"/><path d=\"M12 3l0 17\"/><path d=\"M9 12l-3 -6l-3 6a3 3 0 0 0 6 0\"/><path d=\"M21 12l-3 -6l-3 6a3 3 0 0 0 6 0\"/>", "4": "<path d=\"M7 3l5 13c.6 1.6 1.8 3 3.500 3h3a2 2 0 0 0 0 -4h-3.500\"/><path d=\"M4 19h4\"/><path d=\"M17 3l-3.500 8\"/>"};
const $ = document.getElementById("app"), D = "data/";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
const n2 = x => x.toFixed(2).replace(".", ","), pc = x => (x * 100 < 1 ? "<1" : Math.round(x * 100)) + "%";
const load = p => fetch(D + p, { cache: "no-cache" }).then(r => { if (!r.ok) throw r.status; return r.json(); });
const when = s => new Date(s).toLocaleString("el-GR", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Athens" });
const nowAth = () => new Date().toLocaleString("sv", { timeZone: "Europe/Athens" }).replace(" ", "T").slice(0, 16);
// ώρα Ελλάδας χωρίς ζώνη στο κείμενο: δεν περνά από Date, για να μη μετακινείται σε συσκευή άλλης χώρας
const dm = s => +s.slice(8, 10) + "/" + +s.slice(5, 7), at = s => `${dm(s)}, ${esc(s.slice(11, 16))}`;
const store = { get() { try { return JSON.parse(localStorage.z || "{}"); } catch { return {}; } }, set(v) { try { localStorage.z = JSON.stringify(v); } catch { } } };
const ico = (k, c = "") => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ICO.x}</svg>`;
const hex = (c, d) => /^#[0-9a-f]{6}$/i.test(c || "") ? c : d;
const shirt = (c = []) => `<svg class="shirt" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3 2.500 6l1.800 5L7 10v11h10V10l2.700 1 1.800-5L16 3c-.8 1.600-2.200 2.400-4 2.400S8.800 4.600 8 3z" fill="${hex(c[0], "#8a93a5")}"/><path d="M8 3 2.500 6l1.800 5L7 10V6zM16 3l5.500 3-1.800 5L17 10V6z" fill="${hex(c[1], "#dfe3ea")}"/><path class="edge" d="M8 3 2.500 6l1.800 5L7 10v11h10V10l2.700 1 1.800-5L16 3c-.8 1.600-2.200 2.400-4 2.400S8.800 4.600 8 3z"/></svg>`;
const fair = a => { const i = a.map(x => 1 / x), s = i.reduce((x, y) => x + y, 0); return i.map(x => x / s); };
let ix, st = Object.assign({ sport: 1 }, store.get()), day, M, tab = "an";

// όροι που η πηγή αφήνει στα αγγλικά
const TR = { PPG: "Πόντοι", RPG: "Ριμπάουντ", APG: "Ασίστ", "FG%": "Εντός πεδιάς", "3P%": "Τρίποντα", "FT%": "Βολές", OR: "Επιθετικά", DR: "Αμυντικά", TO: "Λάθη", "AST/TO": "Ασίστ ανά λάθος", Tackles: "Τάκλιν", "Yellow:Red": "Κίτρινες και κόκκινες",
  Knee: "Γόνατο", "Knee surgery": "Επέμβαση στο γόνατο", Ankle: "Αστράγαλος", Hamstring: "Οπίσθιος μηριαίος", Foot: "Πόδι", Back: "Μέση", Calf: "Γάμπα", Groin: "Βουβώνας", Achilles: "Αχίλλειος τένοντας", Thumb: "Αντίχειρας", Hip: "Ισχίο", Shoulder: "Ώμος", Personal: "Προσωπικοί λόγοι", Appendicitis: "Σκωληκοειδίτιδα", Pectoral: "Θωρακικός μυς", Abdomen: "Κοιλιακοί", Finger: "Δάχτυλο", Quadriceps: "Τετρακέφαλος", Leg: "Πόδι", "Lower Leg": "Κνήμη", Toe: "Δάχτυλο ποδιού", "Anterior Cruciate Ligament": "Πρόσθιος χιαστός", Elbow: "Αγκώνας", Wrist: "Καρπός", Hand: "Χέρι", Neck: "Αυχένας", Illness: "Ασθένεια", Concussion: "Διάσειση", Rest: "Ξεκούραση" };
const comma = s => String(s).replace(/(\d)\.(\d)/g, "$1,$2");
const gre = s => comma(TR[s] || String(s).replace(/^([A-Z][A-Za-z:\/]*%?|3P%)(?=[ (])/, x => TR[x] || x)).replace(/(\d) : (\d)/, "$1 και $2");

/* ---------- λίστα ---------- */
function list() {
  const days = [...new Set(ix.games.map(g => g.at.slice(0, 10)))].sort(), today = nowAth().slice(0, 10);
  if (!days.includes(day)) day = days.find(d => d >= today) || days.at(-1);
  const sports = [...new Map(ix.games.map(g => [g.sport, g.sn]))].sort((a, b) => a[0] - b[0]);
  if (!sports.some(s => s[0] === st.sport) && sports.length) st.sport = sports[0][0];
  const comps = {}, over = g => g.st === 4 ? 2 : g.at <= nowAth() ? 1 : 0;
  ix.games.filter(g => g.sport === st.sport && g.at.startsWith(day)).forEach(g => (comps[g.comp] ??= []).push(g));
  const order = Object.entries(comps).sort(([, a], [, b]) => b.some(g => g.deep) - a.some(g => g.deep) || a.every(over) - b.every(over) || b[0].gr - a[0].gr || b[0].rank - a[0].rank);
  const lab = d => d === today ? "Σήμερα" : new Date(d + "T12:00").toLocaleDateString("el-GR", { weekday: "long" }).replace(/^./, c => c.toUpperCase());
  const b = ix.base, n = x => x.toLocaleString("el-GR");
  $.innerHTML = `<header class="top"><div class="in"><h1>${ico("scale")}Ζυγαριά</h1>
  <div class="days">${days.map(d => `<button data-day="${esc(d)}" aria-pressed="${d === day}">${esc(lab(d))}<small>${dm(d)}</small></button>`).join("")}</div></div></header>
  <nav class="sports" aria-label="Άθλημα">${sports.map(([i, s]) => `<button data-sport="${+i}" aria-pressed="${i === st.sport}">${ico(i)}<span>${esc(s)}</span></button>`).join("")}</nav>
  <main>${order.map(([c, l]) => `<section><h2>${esc(c)}</h2>${l.sort((x, y) => over(x) - over(y) || (x.at < y.at ? -1 : 1)).map(g => game(g, over(g))).join("")}</section>`).join("") || `<p class="empty">Δεν υπάρχουν αγώνες για αυτή την ημέρα. Δοκίμασε άλλη ημέρα ή άλλο άθλημα.</p>`}
  <footer>Ενημέρωση ${when(ix.updated)}. Η βάση έχει ${n(b.games)} αγώνες και ${n(b.teams)} ομάδες${b.days < b.target ? `, από ${b.days} ημέρες του τελευταίου χρόνου` : ""}.</footer></main>`;
  $.querySelector('.sports [aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "center" });
}
function game(g, over) {
  const p = g.odds.length > 1 && g.odds.every(o => o > 1) ? fair(g.odds) : null, l = g.odds.length === 3 ? ["1", "Χ", "2"] : ["1", "2"], cls = g.odds.length === 3 ? ["h", "d", "a"] : ["h", "a"];
  const team = (n, c, s) => `<span class="tm">${shirt(c)}<b>${esc(n)}</b>${over === 2 && s >= 0 ? `<strong>${+s}</strong>` : ""}</span>`;
  return `<button class="g${over ? " past" : ""}" ${g.deep ? `data-m="${+g.id}"` : "disabled"}><span class="t">${over === 2 ? "Τέλος" : over ? "Ξεκίνησε" : esc(g.at.slice(11, 16))}</span><span class="tms">${team(g.h, g.hc, g.hs)}${team(g.a, g.ac, g.as)}</span>
  ${p && !over ? `<span class="split">${p.map((x, i) => `<span class="${cls[i]}" style="flex-grow:${(x * 100).toFixed(1)}"><small>${l[i]}</small>${n2(g.odds[i])}</span>`).join("")}</span>` : ""}${g.deep || over ? "" : `<span class="no">Χωρίς ανάλυση</span>`}</button>`;
}

/* ---------- αγώνας ---------- */
const TABS = { an: "Ανάλυση", od: "Αποδόσεις", ab: "Απουσίες", st: "Στατιστικά" };
function match(m) {
  M = m;
  const w = m.lines.find(l => l.type === 1 || l.type === 33), P = w ? w.options.map(o => o.market) : null, h = P && P[0], a = P && P.at(-1);
  const deg = P ? Math.max(-13, Math.min(13, (h - a) * 17)) : 0;      // βαραίνει προς το φαβορί
  $.innerHTML = `<header class="top mt"><div class="in"><button class="back" data-back>${ico("back")}Αγώνες</button>
  <p class="cn">${esc(m.compName)}</p>
  <h1 class="vs"><span>${esc(m.home.name)}</span><span class="sr"> εναντίον </span><span>${esc(m.away.name)}</span></h1>
  ${scale(m, deg)}
  ${P ? `<div class="pr">${w.options.map((o, i) => `<span><b>${pc(o.market)}</b>${i === 0 ? "Νίκη" : i === w.options.length - 1 ? "Νίκη" : "Ισοπαλία"}</span>`).join("")}</div>` : ""}
  <p class="vn">${at(m.at)}${m.venue ? ", " + esc(m.venue) : ""}</p></div></header>
  <nav class="tabs" role="tablist">${Object.entries(TABS).map(([k, t]) => `<button role="tab" id="t-${k}" data-tab="${k}" aria-controls="panel" aria-selected="${k === tab}">${t}</button>`).join("")}</nav>
  <main id="panel" role="tabpanel" aria-labelledby="t-${tab}">${panel()}</main>`;
}
function scale(m, deg) {
  const pan = (x, t) => `<g class="pan" style="transform-origin:${x}px 34px"><path d="M${x} 34 ${x - 26} 74M${x} 34 ${x + 26} 74"/><path class="bowl" d="M${x - 32} 74h64a32 17 0 0 1-64 0z"/><g transform="translate(${x - 15} 46) scale(1.25)">${shirt(t.colors).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g></g>`;
  return `<svg class="scale" viewBox="0 0 300 122" style="--deg:${(-deg).toFixed(1)}deg" aria-hidden="true"><path d="M150 34v76M122 112h56"/><g class="beam">${pan(52, m.home)}${pan(248, m.away)}<path d="M52 34h196"/></g><circle cx="150" cy="34" r="6"/></svg>`;
}
const panel = () => ({ an, od, ab, st: stats })[tab](M);
const FAV = m => ({ h: m.home.name, a: m.away.name });
const pills = rs => `<span class="pills">${rs.map(r => `<i class="r${{ "Ν": "w", "Ι": "d", "Η": "l" }[r]}">${r}</i>`).join("")}</span>`;

function an(m) {
  const c = s => m.facts.filter(f => f.side === s).length, H = c("h"), A = c("a"), fav = FAV(m);
  const lines = f => f.kind === "Φόρμα" && m.recent.h.length >= 5 && m.recent.a.length >= 5
    ? ["h", "a"].map(s => `<span class="fr"><span>${esc(fav[s])}</span>${pills(m.recent[s].slice(0, 5).map(g => g.r))}</span>`).join("")
    : f.text.split(/·\s*/).map(t => `<span>${esc(t)}</span>`).join("");
  return `<h2>Προς τα πού γέρνει</h2>
  ${H + A ? `<div class="tally" aria-hidden="true">${["h", "n", "a"].map(s => m.facts.filter(f => f.side === s).map(() => `<i class="${s}"></i>`).join("")).join("")}</div><p class="lead">Από τα ${m.facts.length} στοιχεία, ${H || "κανένα"} ${H > 1 ? "ευνοούν" : "ευνοεί"} ${esc(fav.h)} και ${A || "κανένα"} ${esc(fav.a)}.${m.facts.length > H + A ? " Τα υπόλοιπα δεν γέρνουν πουθενά." : ""}</p>` : `<p class="lead">Κανένα στοιχείο δεν ξεχωρίζει καθαρά κάποια ομάδα.</p>`}
  <div class="facts">${m.facts.map(f => `<div class="f ${f.side}"><b>${esc(f.kind)}</b>${f.side === "n" ? "" : `<em>${esc(fav[f.side])}</em>`}<div>${lines(f)}</div></div>`).join("")}</div>
  <h2>Η εκτίμησή μας</h2><p class="lead">${m.expect ? `Από τα σκορ της βάσης περιμένουμε <b>${m.expect.map(x => String(x).replace(".", ",")).join(" - ")}</b> ${m.sport === 1 ? "γκολ" : "πόντους"}. Δεν υπολογίζει τις απουσίες.` : "Δεν δίνουμε δική μας εκτίμηση εδώ. Χρειάζεται αρκετούς αγώνες των δύο ομάδων και των αντιπάλων τους, σε διοργάνωση όπου βγήκε αξιόπιστη στον έλεγχο."}</p>
  <p class="fine">Επάρκεια στοιχείων: ${esc(m.data.level)}${m.data.gaps.length ? ". Λείπουν ή είναι λίγα: " + esc(m.data.gaps.join(", ")) : ""}. Η ανάλυση βοηθά να κρίνεις, δεν εγγυάται αποτέλεσμα.</p>`;
}

function optName(o, l, m) {
  let n = o.name;
  if ([1, 5, 33].includes(l.type)) n = { "1": m.home.name, "2": m.away.name, X: "Ισοπαλία" }[n] || n;
  if (l.type === 14) n = { "1X": `${m.home.name} ή ισοπαλία`, "12": "Να μη λήξει ισόπαλο", X2: `${m.away.name} ή ισοπαλία` }[n] || n;
  if (n === "Γηπεδούχος") n = m.home.name; if (n === "Φιλοξενούμενη") n = m.away.name;
  return o.lead != null ? `${n} ${o.lead > 0 ? "+" : ""}${String(o.lead).replace(".", ",")}` : n;
}
const move = (now, was, cls = "") => !was || was === now ? "" : now < was ? `<span class="mv dn ${cls}" aria-label="έπεσε από ${n2(was)}">${ico("dn")}${cls ? "" : n2(was)}</span>` : `<span class="mv up ${cls}" aria-label="ανέβηκε από ${n2(was)}">${ico("up")}${cls ? "" : n2(was)}</span>`;
function pick(o, l, m) {
  const bk = o.books || [], best = bk.some(b => b[1] !== bk[0][1]) && Math.max(...bk.map(b => b[1])), d = o.own == null ? 0 : o.own - o.market;
  const ul = (t, a, c) => a.length ? `<h4 class="${c}">${t}</h4><ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  return `<details class="p"><summary><span class="nm">${esc(optName(o, l, m))}</span><span class="odd">${move(o.odd, o.open)}<b>${n2(o.odd)}</b></span>${ico("down", "chev")}
  ${bk.length ? `<span class="bk">${bk.map(b => `<span${b[1] === best ? ' class="top1"' : ""}><small>${esc(b[0])}</small><b>${n2(b[1])}${move(b[1], b[2], "s")}</b></span>`).join("")}</span>` : ""}
  <span class="mk" aria-hidden="true"><i style="width:${o.market * 100}%"></i>${o.own == null ? "" : `<u style="left:${o.own * 100}%"></u>`}</span>
  <span class="pb"><span>Αγορά <b>${pc(o.market)}</b></span>${o.own == null ? "" : `<span class="${d >= .04 ? "dn" : d <= -.04 ? "up" : ""}">Εμείς <b>${pc(o.own)}</b></span>`}</span></summary>
  <div class="why">${ul("Υπέρ", o.pro, "dn") + ul("Κατά", o.con, "up") || "<p>Δεν υπάρχουν στοιχεία που να γέρνουν τη ζυγαριά σε αυτή την επιλογή.</p>"}${Math.abs(d) >= .04 ? `<p>Τα σκορ της βάσης τη δείχνουν ${d > 0 ? "πιθανότερη" : "λιγότερο πιθανή"} απ' ό,τι η απόδοση. Κοίτα πρώτα ποιοι λείπουν.</p>` : ""}${(o.hist || []).length > 1 ? `<h4>Πορεία της απόδοσης</h4><table>${o.hist.map(h => `<tr><td>${when(h[0])}</td><td>${n2(h[1])}</td></tr>`).join("")}</table>` : ""}</div></details>`;
}
function od(m) {
  const groups = {}; m.lines.forEach(l => (groups[l.name] ??= []).push(l));
  if (!m.lines.length) return `<p class="empty">Δεν έχουν βγει ακόμη αποδόσεις για αυτόν τον αγώνα.</p>`;
  const row = l => l.options.map(o => pick(o, l, m)).join(""), bal = l => l.options.length > 1 ? Math.abs(l.options[0].market - .5) : 1;
  return `<p class="fine first">Η μεγάλη τιμή είναι ενδεικτική (${esc(m.book)}, ${when(m.updated)}).${(m.books || []).length ? ` ${m.books.map(b => `${esc(b[0])} ${when(b[1])}`).join("· ")}. Με μπλε η καλύτερη.` : " Έλεγξέ την στη δική σου εταιρεία."}${m.expect ? " Η μπάρα δείχνει την αγορά, το κίτρινο σημάδι εμάς." : ""}</p>
  ${Object.entries(groups).map(([n, ls]) => {
    if (ls.length === 1) return `<h2>${esc(n)}</h2>${row(ls[0])}`;
    const score = [126, 127].includes(ls[0].type), main = score ? null : [...ls].sort((a, b) => bal(a) - bal(b))[0], rest = ls.filter(l => l !== main);
    return `<h2>${esc(n)}</h2>${main ? row(main) : ""}<details class="more"><summary>${score ? `Δες ${rest.length} σκορ` : rest.length === 1 ? "Δες ακόμη μία γραμμή" : `Δες ακόμη ${rest.length} γραμμές`}${ico("down", "chev")}</summary>${rest.map(row).join("")}</details>`;
  }).join("")}`;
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
const fail = t => { $.innerHTML = `<header class="top"><div class="in"><h1>${ico("scale")}Ζυγαριά</h1></div></header><main><p class="empty">${t}</p><button class="btn" data-back>Δοκίμασε ξανά</button></main>`; };
let seq = 0, topY = 0;
async function route() {
  const me = ++seq, id = /^#m(\d+)$/.exec(location.hash)?.[1];
  try {
    if (id) { const m = await load(`m/${id}.json`); if (me === seq) { tab = "an"; match(m); scrollTo(0, 0); } }
    else { ix = await load("index.json"); if (me === seq) { list(); scrollTo(0, topY); } }
  } catch { if (me === seq) fail(id ? "Η ανάλυση αυτού του αγώνα δεν είναι διαθέσιμη." : "Δεν φόρτωσαν οι αγώνες. Έλεγξε τη σύνδεσή σου."); }
}
function show(k) {
  tab = k; const nav = $.querySelector(".tabs"), p = document.getElementById("panel");
  nav.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === k));
  p.innerHTML = panel(); p.setAttribute("aria-labelledby", "t-" + k);
  if (nav.getBoundingClientRect().top <= 0) scrollTo(0, p.offsetTop - nav.offsetHeight);      // νέα καρτέλα, από την αρχή της
}
$.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.m) { topY = scrollY; location.hash = "m" + d.m; }
  else if (d.tab) show(d.tab);
  else if ("back" in d) { if (location.hash) location.hash = ""; else route(); }
  else if (d.day || d.sport) { if (d.day) day = d.day; else { st.sport = +d.sport; store.set(st); } const x = $.querySelector(".sports").scrollLeft; list(); if (d.day) $.querySelector(".sports").scrollLeft = x; $.querySelector(`[data-${d.day ? "day" : "sport"}="${d.day || d.sport}"]`)?.focus({ preventScroll: true }); }
});
$.addEventListener("keydown", e => {      // βελάκια στις καρτέλες
  const k = Object.keys(TABS), i = k.indexOf(e.target.dataset?.tab), n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (i >= 0 && n) { show(k[(i + n + k.length) % k.length]); document.getElementById("t-" + tab).focus(); }
});
addEventListener("hashchange", route);
document.addEventListener("visibilitychange", () => { if (!document.hidden && !location.hash) { topY = scrollY; route(); } });
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => { });
