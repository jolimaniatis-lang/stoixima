"use strict";
// Κείμενο δελτίου -> επιλογές, και επιλογή + στοιχεία αγώνα -> πορεία. Χωρίς οθόνη και χωρίς δίκτυο, για να ελέγχεται μόνο του.
const Bets = (() => {
  const plain = s => String(s).replace(/µ/g, "μ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ");
  /* ---------- ονόματα: ελληνικά και λατινικά στην ίδια απλή προφορά ---------- */
  const D2 = [["ου", "u"], ["μπ", "b"], ["ντ", "d"], ["γκ", "g"], ["γγ", "g"], ["αι", "e"], ["ει", "i"], ["οι", "i"], ["τσ", "s"], ["τζ", "s"], ["ts", "s"], ["ph", "f"], ["tch", "s"], ["sch", "s"], ["ch", "s"], ["sh", "s"], ["ck", "k"], ["qu", "k"], ["gh", "g"], ["oo", "u"], ["ee", "i"], ["ea", "i"], ["ou", "u"], ["ai", "e"], ["mp", "b"], ["nt", "d"], ["ey", "i"], ["ei", "i"], ["dj", "s"]];
  const D1 = Object.fromEntries([..."αaβvγgδdεeζzηiθtιiκkλlμmνnοoπpρrσsτtυiφfχhωocsjsqkwuyi"].reduce((a, c, i, S) => (i % 2 ? a : [...a, [c, S[i + 1]]]), []));
  const fold = s => { s = plain(s); for (const [a, b] of D2) s = s.split(a).join(b); s = s.replace(/c(?=[^eiy]|$)/g, "k").replace(/th/g, "t").replace(/[ξx]/g, "ks").replace(/ψ/g, "ps"); return [...s].map(c => D1[c] || c).join("").replace(/([a-z])\1+/g, "$1"); };
  const SKIP = new Set(["fk", "sk", "bk", "ak", "fs", "ks", "kf", "klub", "de", "la", "tis", "if", "b"]);
  const words = s => { const w = fold(s).split(/[^a-z0-9]+/).filter(x => x.length > 1), k = w.filter(x => !SKIP.has(x)); return k.length ? k : w; };
  const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; };
  const one = (a, b) => { const m = Math.max(a.length, b.length), n = Math.min(a.length, b.length); if (n >= 3 && (a.startsWith(b) || b.startsWith(a))) return .8 + .2 * n / m; if (n / m < .5) return 0; return 1 - lev(a, b) / m; };
  // πόσο μοιάζουν δύο ονόματα (0-1)· οι λέξεις που περισσεύουν κοστίζουν λίγο
  const alike = (A, B) => {
    if (!A.length || !B.length) return 0; const [a, b] = A.length <= B.length ? [A, B] : [B, A]; let s = 0, w = 0, miss = 0; const left = [...b];
    for (const x of a) { let k = -1, v = 0; left.forEach((y, i) => { const q = one(x, y); if (q > v) { v = q; k = i; } }); if (k >= 0) left.splice(k, 1); s += v * x.length; w += x.length; if (v < .45 && x.length > 2) miss = .25; }      // «Σίτι» δεν είναι «Γιουνάιτεντ»
    return s / w - .06 * left.length - miss;
  };
  const same = (a, b) => alike(words(a), words(b));

  /* ---------- αγώνες ---------- */
  // games: [{id, sport, at, h, a, hi, ai, names: [[γηπεδούχος, φιλοξενούμενη], ...]}]
  const prep = gs => gs.map(g => ({ ...g, w: (g.names || [[g.h, g.a]]).map(n => n.map(words)) }));
  function findGame(x, y, G, hhmm) {
    const X = words(x), Y = words(y); let best = null, v = 0;
    for (const g of G) for (const [h, a] of g.w) {
      const p = alike(X, h); if (p < .55) continue; const q = alike(Y, a); if (q < .55) continue;
      const s = (p + q) / 2 + (hhmm && g.at.slice(11, 16) === hhmm ? .05 : 0) + (g.pop || 0); if (s > v) { v = s; best = g; }
    }
    return v >= .74 ? best : null;
  }
  const SEP = /\s+(?:[-–—]+|vs?\.?)\s+/i, clean = s => s.replace(/^[^\p{L}\d+]+/u, "").replace(/\s{2,}/g, "  ").trim();
  const bare = s => s.replace(/(\s+\d{1,3}){1,6}\s*$/, "").trim();      // ζωντανό δελτίο: το σκορ γράφεται δίπλα στην ομάδα
  const TIME = /\b([01]?\d|2[0-3]):([0-5]\d)\b/;
  function games(L, G) {      // [{i, n: πόσες γραμμές πιάνει, g}]
    const out = [];
    for (let i = 0; i < L.length; i++) {
      const near = L.slice(Math.max(0, i - 2), i + 4).map(x => TIME.exec(x)).find(Boolean), t = near ? near[1].padStart(2, "0") + ":" + near[2] : "";
      let hit = null, n = 1; const next = L[i + 1] || "", next2 = L[i + 2] || "";
      for (const [s, k] of [[L[i], 1], [L[i] + " " + next, 2], [L[i] + " " + next + " " + next2, 3]]) {
        const p = s.replace(/\s{2,}.*$/, m => SEP.test(m) ? m : "").split(SEP); if (p.length === 2 && (k === 1 || SEP.test(L[i]) || /\s[-–—]\s*$/.test(L[i]) || /^[-–—]\s/.test(next))) { hit = findGame(p[0], p[1], G, t); if (hit) { n = k; break; } }
      }
      if (!hit && next && !SEP.test(L[i]) && !SEP.test(next) && L[i].length > 2 && next.length > 2) for (const [x, y] of [[L[i], next], [bare(L[i]), bare(next)]]) { const g = !hit && x && y && findGame(x, y, G, t); if (g && g.w.some(([h, a]) => alike(words(x), h) >= .78 && alike(words(y), a) >= .78)) { hit = g; n = 2; } }
      if (hit) { out.push({ i, n, g: hit }); i += n - 1; }
    }
    return out;
  }

  /* ---------- επιλογές ---------- */
  const STAT = [["tpm", /τριποντ|3[ -]?ποντ|threes?|3-?point/], ["cor", /κορνερ|corner/], ["yel", /κιτριν|yellow/], ["car", /καρτ|cards?/], ["sot", /σουτ.*(εστια|εντοσ|στοχο)|εντοσ εστιασ|shots? on (target|goal)/], ["sho", /σουτ|shots?/], ["stl", /κλεψιμ|steals?/], ["blk", /κοψιμ|μπλοκ|ταπ\b|τακτικ|blocks?/], ["fou", /φαουλ|fouls?/], ["off", /οφσαιντ|offside/]];
  const NOISE = /over\s*\/\s*under|o\s*\/\s*u\b|πανω\s*\/\s*κατω|(ανω|πανω) ?κατω|\(?(συμπ|περιλ|incl)[^)]*(παρατ|ot)[^)]*\)?|bet ?builder|bb\b|boost|\bαγωνα\b/g;
  const KNOWN = /over|under|πανω|κατω|\bανω\b|\bαπο\b|συνολικ\S*|συνολο|total|αριθμοσ|γκολ|goals?|κορνερ\S*|corners?|καρτ\S*|cards?|κιτριν\S*|σουτ|shots?|on target|στην εστια|εντοσ|εστιασ|στο στοχο|ποντ\S*|points?|ριμπαουντ\S*|rebounds?|ασιστ|assists?|τριποντ\S*|threes?|κλεψιμ\S*|steals?|κοψιμ\S*|μπλοκ|blocks?|φαουλ|οφσαιντ|παικτ\S*|player|στατιστικα|επιδοσ\S*|εμφανισεισ|να σημειωσει|να εχει|σημειωνει|πετυχαινει|τουλαχιστον|ομαδασ?|κανονικη διαρκεια|τελικο αποτελεσμα|νικητησ|αποτελεσμα|νικη|νικαει|κερδιζει|χαντικαπ|handicap|spread|εναλλακτικ\S*|διπλη ευκαιρια|σκοραρει|σκορερ|οποτεδηποτε|anytime|goalscorer|scorer|\d?ο? ?ημιχρον\S*|πρωτο|1st half|να |και |στη?ν? |του |τησ |των |η |ο /g;
  function legs(text, g) {
    let s = plain(text).replace(/,(?=\d)/g, ".").replace(NOISE, " ").replace(/(^|[\s-])[1ιil|!][οo0ºη°]?\s+(?=ημιχρ)/g, "$11ο ").replace(/@?\s*\b\d+\.\d\d\b\s*$/, " ").replace(/\s+/g, " ").trim(); if (!s) return [];
    const sp = g?.sport || 1, base = { raw: text.trim() }, first = /1ο? ?ημιχρ|πρωτο ημιχρ|1st half|α.? ημιχρ/.test(s), part = first ? 1 : /ημιχρ|περιοδ|δεκαλεπτ|τεταρτο|quarter|half|\bσετ\b|λεπτο|μεχρι το/.test(s) ? 9 : 0; if (part) base.part = part;
    const side = t => { t = t.trim(); if (!g || !t) return 0; const w = words(t), N = g.w || prep([g])[0].w, p = Math.max(...N.map(n => alike(w, n[0]))), q = Math.max(...N.map(n => alike(w, n[1]))); return Math.max(p, q) < .68 ? 0 : p > q ? 1 : 2; };
    const rest = () => s.replace(/[+-]?\d+(\.\d+)?\+?/g, " ").replace(KNOWN, " ").replace(/[^\p{L}' ]/gu, " ").replace(/(?<!\p{L})\p{L}(?!\p{L})/gu, " ").replace(/\s+/g, " ").trim();
    // το όνομα όπως γράφτηκε, με κεφαλαία και τόνους
    const nameOf = r => { const R = new Set(r.split(" ")); return text.split(/[\s,()\-–+:]+/).filter(w => R.has(plain(w).replace(/[^\p{L}']/gu, ""))).join(" "); };
    const out = [], ou = /(over|πανω|\bανω|under|κατω|(?<![\p{L}])[ou])\s*(?:απο)?\s*(\d+(?:\.\d+)?)(?!\d)/u.exec(s), plus = /(?<![\d.,])(\d{1,2})\s?\+(?!\s*\p{L})/u.exec(s);
    if (/πρωτοσ (σκορερ|που)|τελευταιοσ σκορερ|first goalscorer|ακριβεσ σκορ|correct score|χωρισ να δεχ|κρατησει|κρατα το μηδεν|to nil|clean sheet|πεναλτι|αποβολη|(αποτελεσμα|νικ).*(&| και ).*(over|under|πανω|κατω|σκορ)|ημιχρονο ?\/ ?τελικο|διαφορα/.test(s)) return [{ ...base, k: "x" }];
    const range = /ευροσ|πολλαπλα γκολ|multi ?-?goals?|goal range|^\d{1,2} ?[-–—] ?\d{1,2} γκολ|γκολ ?[-–—:]? \d{1,2} ?[-–—] ?\d{1,2}$/.test(s) && /(?<![\d.])(\d{1,2})\s?[-–—]\s?(\d{1,2})(?![\d.])/.exec(s);
    if (range && +range[1] < +range[2]) { const c = STAT.find(x => x[1].test(s))?.[0], who = side(rest().replace(/ευροσ|πολλαπλα|multi|range/g, " ")); return sp === 1 ? [{ ...base, k: "rng", stat: [c || "goals"], lo: +range[1], hi: +range[2], who }] : [{ ...base, k: "x" }]; }
    const btts = /και οι (2|δυο)( ομαδ\S*)?|\bg\s*\/\s*g\b|\bgg\b|goal\s*\/\s*goal|γκολ\s*\/\s*γκολ|αμφοτερ|both teams/.test(s) && !/καρτ|κορνερ/.test(s);
    if (btts) { out.push({ ...base, k: "btts", yes: !/\b(no|ng)\b|(?<!\p{L})οχι(?!\p{L})/u.test(s) }); if (!ou) return out; }
    const scorer = !btts && /σκοραρει|σκορερ|goalscorer|anytime/.test(s);
    if (scorer && !ou) { const r = rest(); return r.length > 2 && !side(r) ? [{ ...base, k: "ou", stat: ["goals"], dir: 1, line: plus ? plus[1] - .5 : .5, who: "p", player: nameOf(r) }] : []; }
    if (ou || plus) {
      const dir = plus && !ou ? 1 : /^(over|πανω|ανω|o)/.test(ou[1]) ? 1 : -1, whole = ou && !ou[2].includes(".") && /\d5$/.test(ou[2]) && (sp === 1 || (sp === 2 && +ou[2] >= 1000)), line = ou ? +ou[2] / (whole ? 10 : 1) : plus[1] - .5;      // «Over15»: η ανάγνωση έχασε την τελεία του 1.5
      let stat = STAT.find(x => x[1].test(s))?.[0]; if (stat) stat = [stat];
      else { stat = [["pts", /ποντ|points?/], ["reb", /ριμπ|rebound/], ["ast", /ασιστ|assist/]].filter(x => x[1].test(s)).map(x => x[0]); if (/γκολ|goals?/.test(s)) stat = ["goals"]; }
      const named = stat.length > 0; if (!named) stat = [sp === 2 ? "pts" : "goals"]; if (sp === 3 || /γκειμ|games?\b/.test(s)) return [{ ...base, k: "x" }];
      const each = /καθε ομαδα/.test(s), r = each ? "" : btts ? "" : rest().replace(/^(αγωνα|αγωνασ|match)$/, ""), sd = side(r), L = { ...base, k: "ou", stat, dir, line, who: each ? "e" : sd || 0, sure: named || !!sd };
      if (line > (stat[0] === "goals" ? 12 : stat[0] === "pts" ? 400 : 99)) return out;
      if (!sd && r.length > 2 && named && !each) { L.who = "p"; L.player = nameOf(r); }
      return [...out, L];
    }
    const hc = /([+-])\s*(\d+(?:\.\d+)?)\s*\)?$/.exec(s) || /([+-])(\d+(?:\.\d+)?)/.exec(s), pick = /(?:^|[-:\s])\(?(1x|x1|x2|2x|12|1|x|2)\)?\s*$/.exec(s.replace(/χ/g, "x"))?.[1], r = rest();
    if (hc && +hc[2] && (/χαντικαπ|handicap|spread/.test(s) || side(r))) { const sd = side(r) || (/(?:^|\s)([12])(?=\s*\(?[+-])/.exec(s)?.[1] | 0); return sd ? [{ ...base, k: "hcp", side: sd, line: +(hc[1] + hc[2]) }] : []; }
    if (/διπλη ευκαιρια|double chance/.test(s) || /^(1x|x2|12)$/.test(s.replace(/χ/g, "x")) || /\S (η|ή|or|\/) (ισοπαλια|x)$/.test(s)) {
      if (pick?.length === 2) return [{ ...base, k: "dc", side: { "1x": 1, x1: 1, x2: 2, "2x": 2, 12: 3 }[pick] }];
      const p = r.replace(/ισοπαλια|\bdraw\b/g, " ").trim(), sd = side(p); return /ισοπαλια|draw|x$/.test(s) && sd ? [{ ...base, k: "dc", side: sd }] : / ?η ?/.test(s) && !sd && p ? [{ ...base, k: "dc", side: 3 }] : [];
    }
    const dnb = /ισοπαλια (οχι|χωρισ|no)|επιστροφη.*ισοπαλια|draw no bet|\bdnb\b/.test(s), market = /τελικο αποτελεσμα|νικητησ|1 ?x ?2|νικη|νικαει|κερδιζει|αποτελεσμα|moneyline|match result/.test(s.replace(/χ/g, "x"));
    if (dnb || market) {
      const p = s.replace(/χ/g, "x").replace(/1 ?x ?2/, " "), one1 = /(?:^|[-:\s])([12x])\s*$|^([12x])\s/.exec(p), q = rest().replace(/ισοπαλια.*|draw no bet|dnb/g, " ").replace(/χωρισ|στοιχημα|οχι/g, " ").trim(), sd = side(q);
      if (sd) return [{ ...base, k: dnb ? "dnb" : "res", side: sd }];
      if (!dnb && /ισοπαλια|\bdraw\b/.test(s)) return [{ ...base, k: "res", side: 0 }];
      if (one1) return [{ ...base, k: dnb ? "dnb" : "res", side: { 1: 1, x: 0, 2: 2 }[one1[1] || one1[2]] }];
    }
    return [];
  }
  const MARKET = /^(διπλη ευκαιρια|τελικο αποτελεσμα|νικητησ|συνολικ\S* (γκολ|κορνερ|καρτ|ποντ|σουτ)|συνολο (γκολ|κορνερ|καρτ|ποντ|σουτ)|ευροσ|χαντικαπ|.{0,4}ημιχρονο ?[-–—])/;
  const JUNK = /συνολικη αποδοση|ποσο|πονταρισμα|πιθαν|κερδη|cash ?out|στοιχημα id|αριθμοσ|κωδικοσ|παιξεισ|καταθεση|αρχικη|casino|κουπονι|supersocial|followers|αντιγραφ|αξια|bonus|προβολη|περισσοτερ/;
  // κουμπιά των εφαρμογών που πέφτουν στην ίδια γραμμή, και το σκέτο «1» που η ανάγνωση το βλέπει σαν γράμμα
  const LOOK = { u: "uυύμόοo0θ", n: "nπηήνhm", d: "dαάaδοo", e: "eεέοόoθςc", r: "rγτρfг", o: "oοόθ0qς", v: "vνυύγyu" };
  const seen = (w, t) => { const c = [...w.toLowerCase()]; return c.length === t.length && c.filter((x, i) => LOOK[t[i]].includes(x)).length >= t.length - (t.length > 4 ? 1 : 0); };      // «Όπαογ» = «Under» γραμμένο με ελληνικά γράμματα
  const word = s => s.replace(/^(\p{L}{4,5})(?=\s*\d)/u, w => /^(over|under|πάνω|κάτω|πανω|κατω|άνω)$/i.test(w) ? w + " " : seen(w, "under") ? "Under " : seen(w, "over") ? "Over " : w);
  const dot = s => s.replace(/^[\s|:;.,\-]*(?:[oοόOΟΌ0QΦφ©®°º•●○◦]\s?[.,:;|]?\s+|[©®°º•●○◦]\s*)(?=\S)(?!\d+[.,]\d)/u, "");      // το κυκλάκι μπροστά από κάθε επιλογή του bet builder
  const tidy = s0 => word(dot(s0)).replace(/\+?\s*(Προσθήκη|Προσθηκη|Add)\s*$/i, "").replace(/^\s*[ΊΙἸἼIÍlι|!\]ί1](\s{2,}.*)?$/u, "1$1").replace(/^\s*[ΧXΧхx×](\s{2,}.*)?$/u, "X$1");
  // κάθε εικόνα διαβάζεται μόνη της, ώστε κομμένη κάρτα της μιας να μην κολλήσει σε αγώνα της άλλης
  function read(texts, G) {
    const all = [].concat(texts).flatMap(t => readOne(t, G)), key = ({ g, l: { raw, ...x } }) => JSON.stringify([g.id, x]), seen = new Set();
    return all.filter(x => (x.l.ask !== 1 || !all.some(y => y.g.id === x.g.id && !y.l.ask)) && !seen.has(key(x)) && seen.add(key(x)));
  }
  // κείμενο χωρίς τις δύο ομάδες: ο αγώνας βρίσκεται από τον παίκτη (who: {ομάδα: [ονόματα]}) ή από τη μία ομάδα· αλλιώς τον διαλέγει ο χρήστης
  function loose(texts, G, who = {}, now = "") {
    const near = L => L.sort((a, b) => Math.abs(Date.parse(a.at) - Date.parse(now)) - Math.abs(Date.parse(b.at) - Date.parse(now)))[0] || null, P = Object.entries(who).flatMap(([t, N]) => N.map(n => [+t, words(n)])), out = [], seen = new Set();
    const byPlayer = n => { const w = words(n), T = P.map(([t, x]) => [alike(w, x), t]).filter(x => x[0] >= .8).sort((a, b) => b[0] - a[0]); if (!T.length) return null; const top = T.filter(x => x[0] > T[0][0] - .03).map(x => x[1]); return near(G.filter(g => top.includes(g.hi) || top.includes(g.ai))); };
    for (const text of [].concat(texts)) {
      const L = text.split("\n").map(x => clean(tidy(x))).filter(x => /[\p{L}\d]/u.test(x) && !JUNK.test(plain(x)));
      for (let i = 0; i < L.length; i++) for (const n of [1, 2]) {
        if (n === 2 && i + 1 >= L.length) break; const t = L.slice(i, i + n).join(" "); let ls = legs(t, null).filter(l => l.k !== "x"), g = null;
        if (ls[0]?.who === "p") g = byPlayer(ls[0].player);
        if (!g) { const C = G.map(g => [g, legs(t, g)]).filter(([, l]) => l.some(x => x.side || x.who === 1 || x.who === 2)); if (C.length) { g = near(C.map(x => x[0])); ls = C.find(x => x[0] === g)[1]; } }
        if (!ls.length || (n === 1 && ls.every(l => l.sure === false) && L[i + 1] && !legs(L[i + 1], null).length)) continue;
        for (const { sure, ...l } of ls) { const { raw, ...x } = l, k = JSON.stringify([g?.id, x]); if (!seen.has(k)) { seen.add(k); out.push({ g, l }); } }
        i += n - 1; break;
      }
    }
    const one = [...new Set(out.filter(x => x.g).map(x => x.g.id))]; if (one.length === 1) { const g = out.find(x => x.g).g; for (const x of out) x.g ||= g; }      // όλα τα άλλα δείχνουν τον ίδιο αγώνα
    return out;
  }
  function readOne(text, G) {
    const L = text.split("\n").map(x => clean(tidy(x))).filter(x => /[\p{L}\d]/u.test(x)).reduce((o, x) => (o.length && /^(\p{Ll}{3,}|\+\s*(?:ριμπ|ασ[ιί]στ|π[οό]ντ|rebound|assist|point|Ριμπ|Ασίστ|Πόντ|Rebound|Assist|Point))/u.test(x) ? o[o.length - 1] = o.at(-1).replace(/\s*@?\s*$/, "") + " " + x : o.push(x), o), []), M = games(L, G), used = new Set(M.flatMap(m => [...Array(m.n).keys()].map(k => m.i + k)));
    const ok = i => L[i] !== undefined && !used.has(i) && !JUNK.test(plain(L[i])) && !(TIME.test(L[i]) && !/over|under|πάνω|κάτω/i.test(L[i]));
    const span = (a, b, g) => {      // επιλογές μέσα σε ένα κομμάτι: πρώτα γραμμή μόνη της, μετά μαζί με τις επόμενες
      const out = [], eaten = new Set(), pure = i => i >= a && i < b && ok(i) && !eaten.has(i) && MARKET.test(plain(L[i])) && !/\d\s*[.,]\s*\d|\d\s?\+|\d\s*[-–—]\s*\d/.test(L[i]) && !legs(L[i], g).length;
      // πρώτα η επιλογή και κάτω της η αγορά: τότε μια αγορά δεν παίρνει ποτέ την επόμενη επιλογή
      let below = false; for (let i = a; i < b; i++) if (ok(i)) { if (MARKET.test(plain(L[i])) && pure(i)) break; if (/^(\d{1,2}\s?[-–—]\s?\d{1,2}|[1xχ2]{1,2}|.*\d[.,]5)$/.test(plain(L[i])) || legs(L[i], g).length) { below = pure(i + 1); break; } }
      for (let i = a; i < b; i++) {
        if (!ok(i) || eaten.has(i)) continue; if (below && pure(i)) continue; let r = legs(L[i], g), n = 1; const full = r.length && r.every(x => x.k !== "ou" || x.sure !== false);
        if (!full) for (let k = 2; k <= 3 && i + k <= b && ok(i + k - 1); k++) { const nx = legs(L[i + k - 1], g); if (k === 3 && (/\d/.test(L[i]) && nx.length || MARKET.test(plain(L[i])) && MARKET.test(plain(L[i + 2])))) break; if (nx.length && nx.every(x => x.sure !== false) && k === 2 && r.length) break; if (nx.length && nx[0].sure !== false && !/^\s*(τελικ|νικητ|διπλ|χαντ)/.test(plain(L[i + k - 1])) && !r.length) break; const q = legs(L.slice(i, i + k).join(" "), g); if (q.length && q.every(x => x.sure !== false)) { r = q; n = k; break; } }
        if (r.length) { out.push(...r); for (let k = 0; k < n; k++) eaten.add(i + k); if (n === 1) { if (pure(i + 1)) eaten.add(i + 1); else if (pure(i - 1)) eaten.add(i - 1); } i += n - 1; }
      }
      if (out.length) for (let i = a; i < b; i++) if (pure(i)) { eaten.add(i); out.push({ k: "x", raw: [L[i - 1], L[i]].filter((x, j) => x && (j || (i - 1 >= a && ok(i - 1) && !eaten.has(i - 1)))).join(" "), ask: 2 }); }      // αγορά χωρίς επιλογή: τη ρωτάμε, δεν τη χάνουμε σιωπηλά
      return out;
    };
    const res = [], put = (g, ls) => { for (const l of ls) { const { sure, ...x } = l; const k = JSON.stringify([g?.id, x.k, x.stat, x.dir, x.line, x.side, x.who, x.player, x.yes, x.part, x.lo, x.hi, x.ask && x.raw]); if (!res.some(y => y.key === k)) res.push({ key: k, g, l: x }); } };
    if (!M.length) return [];
    const above = M.filter(m => TIME.test(L[m.i - 1] || "")).length > M.length / 2;      // ώρα πάνω από τις ομάδες: κάρτα της Superbet, οι επιλογές είναι πάντα από κάτω
    const before = !above && span(0, M[0].i, M[0].g).length > 0 && !span(M.at(-1).i + M.at(-1).n, L.length, M.at(-1).g).length;      // η επιλογή γράφεται πάνω από τον αγώνα (Stoiximan, Novibet) ή κάτω (Superbet)
    M.forEach((m, j) => { const a = before ? (j ? M[j - 1].i + M[j - 1].n : 0) : m.i + m.n, b = before ? m.i : M[j + 1]?.i ?? L.length, ls = span(a, b, m.g); put(m.g, ls.length ? ls : [{ k: "x", raw: "", ask: 1 }]); });
    return res.map(({ g, l }) => ({ g, l }));
  }

  /* ---------- πορεία ---------- */
  const N = v => { const n = parseFloat(String(v ?? "").replace(",", ".")); return isNaN(n) ? null : n; };
  const TEAM = { 1: { cor: [8], sho: [3], sot: [4], car: [1, 2], yel: [1], fou: [12], off: [9] }, 2: { reb: [17], ast: [18], tpm: [9], stl: [19], blk: [21] } };
  const MAN = { 1: { goals: 27, ast: 26, sho: 3, sot: 4, fou: 42, off: 9 }, 2: { pts: 2, reb: 17, ast: 18, tpm: 9, stl: 19, blk: 21 } };
  const LIVE = 3, END = 4;
  function score(d, part) {      // ποδόσφαιρο: σκορ 90 λεπτών, χωρίς παράταση
    const S = id => (d.stages || []).find(x => x.id === id && x.homeCompetitorScore >= 0), f = x => [x.homeCompetitorScore, x.awayCompetitorScore];
    if (part === 1) { const x = S(d.sportId === 1 ? 7 : 17); return x ? { v: f(x), end: !!x.isEnded } : null; }
    const x = d.sportId === 1 && S(9), v = x ? f(x) : [d.homeCompetitor?.score, d.awayCompetitor?.score].map(Number);
    return v.every(n => n >= 0) ? { v, end: d.statusGroup === END || !!(x && x.isEnded) } : null;
  }
  const roster = d => ["homeCompetitor", "awayCompetitor"].flatMap((k, i) => (d[k]?.lineups?.members || []).map(m => ({ ...m, side: i + 1, name: (d.members || []).find(x => x.id === m.id)?.name || "" })));
  function man(d, name) { const w = words(name); let b = null, v = .7; for (const m of roster(d)) { const n = words(m.name), s = Math.max(alike(w, n), w.length === 1 && n.length ? one(w[0], n.at(-1)) - .02 : 0); if (s > v) { v = s; b = m; } } return b; }
  function value(l, d, st, st1) {      // {v} ή {why}
    const sp = d.sportId, two = f => { const a = f(1), b = f(2); return l.who === "e" ? (a === null || b === null ? null : l.dir > 0 ? Math.min(a, b) : Math.max(a, b)) : l.who ? f(l.who) : a === null || b === null ? null : a + b; };
    if (l.who === "p") {
      const m = man(d, l.player); if (!m) return { why: roster(d).length ? "Δεν τον βρίσκω στη σύνθεση" : "" };
      const S = Object.fromEntries((m.stats || []).map(x => [x.type, x.value]));
      if (m.status === 3) return { why: "Δεν αγωνίζεται" }; if (!(m.stats || []).length) return { v: 0, bench: 1 };
      if (["car", "yel"].includes(l.stat[0])) return { v: (d.events || []).filter(e => e.playerId === m.id && (l.stat[0] === "yel" ? [2] : [2, 3]).includes(e.eventType?.id)).length };
      let v = 0; for (const k of l.stat) { const t = MAN[sp]?.[k]; if (!t) return { why: "" }; v += k === "sot" ? N(S[4]) ?? Math.max(0, (N(S[3]) || 0) - (N(S[5]) || 0) - (N(S[6]) || 0)) : N(S[t]) || 0; }
      return { v };
    }
    if (["goals", "pts"].includes(l.stat[0]) && l.stat.length === 1) { const s = score(d, l.part); return s ? { v: two(i => s.v[i - 1]), end: s.end } : { why: "" }; }
    let end; if (l.part) {      // πρώτο ημίχρονο: δικά του στατιστικά· όσο παίζεται, ίδια με όλου του αγώνα
      if (sp !== 1) return { why: "Μόνο για όλο τον αγώνα έχω αυτό το στατιστικό" };
      const h = score(d, 1); end = d.statusGroup === END || !!h?.end; if (st1?.length) st = st1; else if (!h || end) return { why: "Η πηγή δεν δίνει στατιστικά ημιχρόνου εδώ" };
    }
    const T = [d.homeCompetitor.id, d.awayCompetitor.id], get = i => { let t = null; for (const k of l.stat) for (const id of TEAM[sp]?.[k] || []) { const x = (st || []).find(y => y.id === id && y.competitorId === T[i - 1]); if (x) t = (t || 0) + (N(x.value) || 0); } return t; };
    const v = two(get); return v === null ? { why: d.statusGroup === LIVE || d.statusGroup === END ? "Η πηγή δεν δίνει αυτό το στατιστικό εδώ" : "" } : { v, end };
  }
  // s: pre, live, won, lost, push, na· good: αν τελείωνε τώρα θα κέρδιζε
  function track(l, d, st, st1) {
    const now = d.statusGroup, base = { clock: now === END ? "Τελικό" : now === LIVE ? d.sportId === 1 ? d.gameTimeDisplay || d.statusText : [d.statusText, d.gameTimeDisplay].filter(Boolean).join(" ") : "", score: now === LIVE || now === END ? [d.homeCompetitor?.score, d.awayCompetitor?.score].map(Number) : null };
    if (now === END && /αναβλ|ακυρ|διακοπ|postp|cancel|abandon/i.test(plain(d.statusText || ""))) return { ...base, s: "na", why: d.statusText };
    if (now !== LIVE && now !== END) return { ...base, s: "pre" };
    if (l.k === "x" || l.part === 9) return { ...base, s: "na", why: "Αυτή την αγορά δεν την παρακολουθώ, βλέπεις μόνο το σκορ" };
    if (l.k === "rng") {
      const r = value(l, d, st, st1); if (r.v == null) return { ...base, s: "na", why: r.why || "Δεν υπάρχουν ακόμη στοιχεία" };
      const end = now === END || r.end, inside = r.v >= l.lo && r.v <= l.hi, x = { ...base, v: r.v, line: l.hi, lo: l.lo, hi: l.hi, good: inside, end };
      return r.v > l.hi ? { ...x, s: "lost" } : end ? { ...x, s: inside ? "won" : "lost" } : { ...x, s: "live", left: inside ? l.hi - r.v : l.lo - r.v };
    }
    if (l.k === "ou") {
      const r = value(l, d, st, st1); if (r.v == null) return { ...base, s: "na", why: r.why || "Δεν υπάρχουν ακόμη στοιχεία" };
      const end = now === END || r.end, over = l.dir > 0, past = r.v > l.line, x = { ...base, v: r.v, line: l.line, over, bench: r.bench, end };
      if (past) return { ...x, s: over ? "won" : "lost", good: over }; if (end) return { ...x, s: r.v === l.line ? "push" : over ? "lost" : "won", good: !over };
      return { ...x, s: "live", good: !over, left: over ? Math.floor(l.line) + 1 - r.v : Math.ceil(l.line) - 1 - r.v };
    }
    const S = score(d, l.part); if (!S) return { ...base, s: "na", why: "Δεν υπάρχει ακόμη σκορ" };
    const [h, a] = S.v, w = h > a ? 1 : h < a ? 2 : 0;
    if (l.k === "btts") { const y = h > 0 && a > 0; return y ? { ...base, s: l.yes ? "won" : "lost", good: l.yes } : S.end ? { ...base, s: l.yes ? "lost" : "won", good: !l.yes } : { ...base, s: "live", good: !l.yes }; }
    let good, push = false;
    if (l.k === "res") good = w === l.side; else if (l.k === "dc") good = l.side === 3 ? w > 0 : w === 0 || w === l.side;
    else if (l.k === "dnb") { good = w === l.side; push = w === 0; } else { const m = (l.side === 1 ? h - a : a - h) + l.line; good = m > 0; push = m === 0; }
    return { ...base, s: S.end ? (push ? "push" : good ? "won" : "lost") : "live", good, push, diff: (l.side === 2 ? a - h : h - a) };
  }
  const total = R => R.some(r => r.s === "lost") ? "lost" : R.every(r => r.s === "won" || r.s === "push") ? "won" : R.some(r => r.s === "live" || r.s === "won") ? "live" : "pre";
  return { plain, fold, words, alike, same, prep, findGame, legs, read, loose, track, total, man, roster };
})();
if (typeof module !== "undefined") module.exports = Bets;
