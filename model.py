"""Ανάλυση: δυναμικότητα ομάδων από τα πραγματικά σκορ της βάσης, πιθανότητα ανά επιλογή, υπέρ και κατά.
Καμία κλήση δικτύου. Αγώνας = (id, "YYYY-MM-DDTHH:MM", comp, home_id, home, hs, away_id, away, as)."""
import math, re
from datetime import datetime

ID, AT, COMP, HID, HOME, HS, AID, AWAY, AS = range(9)
PRIOR = {1: (1.45, 1.2), 2: (81.5, 78.5)}   # αρχικοί μέσοι όροι γηπεδούχου/φιλοξενούμενης, μέχρι να μιλήσει η βάση
MIN_GAMES, MIN_OPP = 10, 8                  # λιγότεροι αγώνες (ή άγνωστοι αντίπαλοι) -> δεν δίνουμε δική μας εκτίμηση
SD_DIFF, SD_SUM, SHRINK, HALFLIFE = 14, 18, 1, {1: 120, 2: 240}   # μπάσκετ: διασπορά διαφοράς και συνόλου, πόσο κρατάμε τις ομάδες κοντά στον μέσο όρο, ημέρες για μισό βάρος
NO_OWN = {7630, 7930}                       # αμερικανικά κολέγια: στον έλεγχο με παλιούς αγώνες η εκτίμηση έβγαινε υπερβολική
VERSION = "3"                               # αλλάζει μαζί με τους υπολογισμούς, ώστε οι έλεγχοι να ξανατρέχουν αμέσως
FIRST_HALF = 0.45                           # μερίδιο γκολ που μπαίνουν στο πρώτο ημίχρονο
day = lambda s: datetime.fromisoformat(s[:16])
gr = lambda x, n=1: (f"{x:.{n}f}").replace(".", ",")
num = lambda x: gr(x, 2 if x * 2 % 1 else 1) if x % 1 else str(int(x))


class Ratings:
    """Επίθεση και άμυνα κάθε ομάδας, διορθωμένες για τη δύναμη των αντιπάλων. Ποδόσφαιρο πολλαπλασιαστικά, μπάσκετ προσθετικά."""
    def __init__(self, sport, games, now, xg=None, w=0):
        self.sport, mul = sport, sport == 1
        gs = [g for g in games if g[HS] is not None and g[HS] >= 0 and g[AS] >= 0 and g[COMP] != 570 and day(g[AT]) < now]
        sums = {}
        for g in gs:
            s = sums.setdefault(g[COMP], [0, 0, 0]); s[0] += g[HS]; s[1] += g[AS]; s[2] += 1
        ph, pa = PRIOR[sport]
        self.base = {c: ((s[0] + 30 * ph) / (s[2] + 30), (s[1] + 30 * pa) / (s[2] + 30)) for c, s in sums.items()}
        self.n, self.nx, rows, scale = {}, {}, {}, {}
        for g in gs if w else ():      # το xG στα μέτρα των γκολ κάθε διοργάνωσης, για να μην αλλάζει το σύνολο
            x = xg.get(g[ID])
            if x: s = scale.setdefault(g[COMP], [30, 30]); s[0] += g[HS] + g[AS]; s[1] += x[0] + x[1]
        mix, w = w, 0
        for g in gs:
            hs, as_, x = g[HS], g[AS], xg.get(g[ID]) if mix else None
            if x:
                k = scale[g[COMP]][0] / scale[g[COMP]][1]; hs, as_ = (1 - mix) * hs + mix * k * x[0], (1 - mix) * as_ + mix * k * x[1]
                for t in (g[HID], g[AID]): self.nx[t] = self.nx.get(t, 0) + 1
            w = .5 ** ((now - day(g[AT])).days / HALFLIFE[sport])
            bh, ba = self.base[g[COMP]]
            for t, o, f, a, bf, bg in ((g[HID], g[AID], hs, as_, bh, ba), (g[AID], g[HID], as_, hs, ba, bh)):
                rows.setdefault(t, []).append((o, f, a, bf, bg, w)); self.n[t] = self.n.get(t, 0) + 1
        z = 1.0 if mul else 0.0
        self.opp = {t: sum(self.n[r[0]] for r in rs) / len(rs) for t, rs in rows.items()}
        self.att, self.dfn = dict.fromkeys(rows, z), dict.fromkeys(rows, z)
        for _ in range(25):
            A, D = {}, {}
            for t, rs in rows.items():
                if mul:
                    A[t] = (sum(w * f for o, f, a, bf, bg, w in rs) + 5) / (sum(w * bf * self.dfn[o] for o, f, a, bf, bg, w in rs) + 5)
                    D[t] = (sum(w * a for o, f, a, bf, bg, w in rs) + 5) / (sum(w * bg * self.att[o] for o, f, a, bf, bg, w in rs) + 5)
                else:
                    k = sum(r[5] for r in rs) + SHRINK
                    A[t] = sum(w * (f - bf - self.dfn[o]) for o, f, a, bf, bg, w in rs) / k
                    D[t] = sum(w * (a - bg - self.att[o]) for o, f, a, bf, bg, w in rs) / k
            self.att, self.dfn = A, D

    def expect(self, comp, h, a):
        if comp in NO_OWN: return None
        if min(self.n.get(h, 0), self.n.get(a, 0)) < MIN_GAMES or min(self.opp[h], self.opp[a]) < MIN_OPP: return None
        bh, ba = self.base.get(comp, PRIOR[self.sport])
        if self.sport == 1: return bh * self.att[h] * self.dfn[a], ba * self.att[a] * self.dfn[h]
        return bh + self.att[h] + self.dfn[a], ba + self.att[a] + self.dfn[h]


class Tennis:
    """Δυναμικότητα παικτών τένις (Elo): κάθε νίκη μετράει ανάλογα με τον αντίπαλο. Οι πρώτοι αγώνες μετακινούν περισσότερο."""
    def __init__(self, games, now):
        self.r, self.n = {}, {}
        for g in sorted((g for g in games if g[HS] != g[AS] and day(g[AT]) < now), key=lambda g: g[AT]):
            h, a = g[HID], g[AID]; p = self.win(h, a); y = g[HS] > g[AS]
            kh, ka = (250 / (self.n.get(t, 0) + 5) ** .4 for t in (h, a))
            self.r[h], self.r[a] = self.r.get(h, 1500) + kh * (y - p), self.r.get(a, 1500) - ka * (y - p)
            for t in (h, a): self.n[t] = self.n.get(t, 0) + 1
    def win(self, h, a): return 1 / (1 + 10 ** ((self.r.get(a, 1500) - self.r.get(h, 1500)) / 400))
    def expect(self, comp, h, a):
        if min(self.n.get(h, 0), self.n.get(a, 0)) < MIN_GAMES: return None
        p = 1 / (1 + (1 / self.win(h, a) - 1) ** .55)      # το σκέτο Elo υπερβάλλει: το .55 βγήκε από 2.923 παλιούς αγώνες και επιβεβαιώθηκε σε άλλους τόσους
        return p, 1 - p

rate = lambda sport, games, now, xg=None, w=0: Tennis(games, now) if sport == 3 else Ratings(sport, games, now, xg, w)

def grid(lh, la, n=11):
    p = lambda l, k: math.exp(-l) * l ** k / math.factorial(k)
    return {(i, j): p(lh, i) * p(la, j) for i in range(n) for j in range(n)}

phi = lambda z: .5 * (1 + math.erf(z / math.sqrt(2)))

def line_of(ln):
    m = re.search(r"\d+(?:[.,]\d+)?", ln.get("opt") or "")
    return float(m[0].replace(",", ".")) if m else None

def asian(g, side, lead):
    """Δίκαιη πιθανότητα χάντικαπ: κερδισμένο μέρος προς κερδισμένο και χαμένο (οι επιστροφές δεν μετράνε)."""
    parts = [lead - .25, lead + .25] if lead * 2 % 1 else [lead]
    win = lose = 0
    for (i, j), p in g.items():
        for l in parts:
            d = (i - j if side == 1 else j - i) + l
            if d > 0: win += p
            elif d < 0: lose += p
    return win / (win + lose)

def goals(e, c=2.9, w=.63, v=.88):
    """Αναμενόμενα γκολ για over/under και G/G. Τα σκέτα υπερβάλλουν στα άκρα: το σύνολο πλησιάζει τον μέσο όρο.
    Οι τρεις αριθμοί βγήκαν από 22.461 αγώνες και επιβεβαιώθηκαν στους επόμενους 11.231. Στο 1Χ2 η ίδια διόρθωση δεν βοηθά."""
    s, r = c * ((e[0] + e[1]) / 2.7) ** w, (e[0] / e[1]) ** v
    return s * r / (1 + r), s / (1 + r)

def own_prob(sport, ln, o, exp):
    """Δική μας πιθανότητα για μια επιλογή· None όπου δεν υπάρχει τίμια βάση υπολογισμού (κόρνερ, κάρτες, πέναλτι...)."""
    if not exp: return None
    t, k = ln["type"], o["num"]
    if sport == 3: return exp[k - 1] if t == 60 else None
    if sport == 2:
        m, s = exp[0] - exp[1], exp[0] + exp[1]
        if t == 33: p = phi(m / SD_DIFF); return p if k == 1 else 1 - p
        if t == 35 and o.get("lead") is not None: return phi(((m if k == 1 else -m) + o["lead"]) / SD_DIFF)
        if t == 34 and line_of(ln): p = phi((s - line_of(ln)) / SD_SUM); return p if k == 2 else 1 - p
        return None
    f = FIRST_HALF if t in (5, 9, 127) else 1
    if t in (3, 9, 12): exp = goals(exp)
    lh, la = exp[0] * f, exp[1] * f
    g = grid(lh, la); P = lambda c: sum(p for (i, j), p in g.items() if c(i, j))
    if t in (1, 5): return P([lambda i, j: i > j, lambda i, j: i == j, lambda i, j: i < j][k - 1])
    if t == 14: return P([lambda i, j: i >= j, lambda i, j: i != j, lambda i, j: i <= j][k - 1])
    if t in (3, 9) and line_of(ln):
        L = line_of(ln)
        if L * 2 % 1 or L % 1 == 0: return None      # μόνο γραμμές μισού γκολ
        return P((lambda i, j: i + j < L) if k == 1 else (lambda i, j: i + j > L))
    if t == 12: p = P(lambda i, j: i and j); return p if k == 1 else 1 - p
    if t == 7:
        none = math.exp(-lh - la)
        return none if k == 2 else (1 - none) * (lh if k == 1 else la) / (lh + la)
    if t == 11 and o.get("lead") is not None: return asian(g, k, o["lead"])
    if t == 15: return asian(g, k, 0)
    if t in (144, 145): p = math.exp(-(la if t == 144 else lh)); return p if k == 1 else 1 - p
    if t in (126, 127):
        m = re.match(r"(\d+)\s*[-:]\s*(\d+)", ln.get("opt") or "")
        return g.get((int(m[1]), int(m[2]))) if m else None
    return None

def market_prob(ln):
    """Πιθανότητα που δείχνει η αγορά, χωρίς το κέρδος της εταιρείας όπου η αγορά είναι πλήρης."""
    inv = [1 / o["odd"] for o in ln["options"]]
    if len(inv) < 2: return inv
    k = (2 if ln["type"] == 14 else 1) / sum(inv)
    return [min(1, x * k) for x in inv]


# ---------- γεγονότα ----------
def of(team, games): return sorted((g for g in games if team in (g[HID], g[AID]) and g[HS] is not None and g[HS] >= 0), key=lambda g: g[AT], reverse=True)
def res(team, g):
    d = (g[HS] - g[AS]) * (1 if g[HID] == team else -1)
    return "Ν" if d > 0 else "Η" if d < 0 else "Ι"
def rec(rs): return ", ".join(f"{rs.count(c)} {one if rs.count(c) == 1 else many}" for c, one, many in (("Ν", "νίκη", "νίκες"), ("Ι", "ισοπαλία", "ισοπαλίες"), ("Η", "ήττα", "ήττες")) if c in rs)
pts = lambda rs: sum({"Ν": 3, "Ι": 1, "Η": 0}[r] for r in rs) / len(rs)

def key_player(info):
    m = re.search(r"Εμφανίσεις \((\d+)/(\d+)\)", info or "")
    ppg = re.search(r"PPG \((\d+(?:\.\d+)?)\)", info or "")      # μπάσκετ: πόντοι ανά αγώνα
    return bool(re.search("σκόρερ|Τοπ |Κορυφαίος", info or "")) or bool(ppg and float(ppg[1]) >= 10) or bool(m and int(m[2]) and int(m[1]) / int(m[2]) >= .6)

def pressure(name, row, table, dest, sport):
    """Βαθμολογική πίεση, μόνο από την πραγματική κατάταξη."""
    if not row or not table: return None
    zones, table = {d["num"]: d["name"] for d in dest}, [r for r in table if r["grp"] == row["grp"]]
    unit = ("νίκη", "νίκες") if sport == 2 else ("βαθμό", "βαθμούς")
    away = lambda n: f"{n} {unit[n != 1]}"
    down = [r for r in table if re.search("relegat|υποβιβ", zones.get(r["dest"], ""), re.I)]
    if len(down) > len(table) / 3: down = []      # μισό πρωτάθλημα σε πλέι άουτ δεν είναι ζώνη υποβιβασμού
    if row["dest"] in zones and row in down: return f"{name}: {row['pos']}η θέση, μέσα στη ζώνη υποβιβασμού"
    if down and row["pts"] is not None:
        gap = row["pts"] - max(r["pts"] for r in down)
        if gap <= 3: return f"{name}: {row['pos']}η θέση, {'μόλις ' + away(gap) + ' πάνω από' if gap else 'ισόβαθμη με'} τη ζώνη υποβιβασμού"
    top = table[0]
    if row["pos"] == 1: return f"{name}: πρώτη στη βαθμολογία, υπερασπίζεται την κορυφή"
    if top["pts"] - row["pts"] <= 3: return f"{name}: {row['pos']}η θέση, " + (f"{away(top['pts'] - row['pts'])} από την κορυφή" if top["pts"] > row["pts"] else "ισόβαθμη με την πρώτη")
    return f"{name}: {row['pos']}η θέση"

def facts(m, games):
    """Λίστα γεγονότων. side: 'h'/'a' = ευνοεί τη μία ομάδα, 'n' = πλαίσιο χωρίς κατεύθυνση."""
    F = []; add = lambda k, t, s="n": F.append({"kind": k, "text": t, "side": s})
    H, A = m["home"], m["away"]; now = day(m["at"])
    past = {s: [g for g in of(t["id"], games) if day(g[AT]) < now] for s, t in (("h", H), ("a", A))}
    f = {s: [res(t["id"], g) for g in past[s][:5]] for s, t in (("h", H), ("a", A))}
    if len(f["h"]) == len(f["a"]) == 5:
        d = pts(f["h"]) - pts(f["a"])
        add("Φόρμα", f"Τελευταίοι 5: {H['name']} {rec(f['h'])}· {A['name']} {rec(f['a'])}", "h" if d >= .6 else "a" if d <= -.6 else "n")
    hv = [res(H["id"], g) for g in past["h"] if g[HID] == H["id"]][:8]; av = [res(A["id"], g) for g in past["a"] if g[AID] == A["id"]][:8]
    if len(hv) >= 4 and len(av) >= 4 and m["sport"] != 3:
        d = pts(hv) - pts(av)
        add("Έδρα", f"{H['name']} εντός: {rec(hv)}· {A['name']} εκτός: {rec(av)}", "h" if d >= .6 else "a" if d <= -.3 else "n")
    R = m.get("rank")
    if R: add("Κατάταξη", f"{H['name']}: {R[0]}η θέση στον κόσμο· {A['name']}: {R[1]}η", "h" if R[0] * 2 <= R[1] else "a" if R[1] * 2 <= R[0] else "n")
    if past["h"] and past["a"]:
        r = {s: (now.date() - day(past[s][0][AT]).date()).days for s in "ha"}
        load = {s: sum((now - day(g[AT])).days < 14 for g in past[s]) for s in "ha"}
        d = r["h"] - r["a"]
        side = "n" if max(r.values()) > 14 else "h" if d >= 2 and r["a"] <= 4 else "a" if d <= -2 and r["h"] <= 4 else "n"
        add("Κούραση", f"Ημέρες από τον προηγούμενο αγώνα: {H['name']} {r['h']}, {A['name']} {r['a']}. Αγώνες σε 14 ημέρες: {load['h']} και {load['a']}", side)
    h2h = sorted((g for g in {g[ID]: g for g in list(games) + m.get("h2h", [])}.values() if {g[HID], g[AID]} == {H["id"], A["id"]} and g[HS] is not None and g[HS] >= 0 and day(g[AT]) < now), key=lambda g: g[AT], reverse=True)[:8]
    if h2h:
        rs = [res(H["id"], g) for g in h2h]; w, l = rs.count("Ν"), rs.count("Η")
        add("Μεταξύ τους", f"{'Τελευταίος αγώνας' if len(rs) == 1 else 'Τελευταίοι ' + str(len(rs))}: {H['name']} {w}, {A['name']} {l}" + (f", ισοπαλίες {rs.count('Ι')}" if m["sport"] == 1 else ""),
            "h" if len(rs) >= 3 and w >= 2 * l + 1 and w > len(rs) / 2 else "a" if len(rs) >= 3 and l >= 2 * w + 1 and l > len(rs) / 2 else "n")
    out = {}
    for s, t in (("h", H), ("a", A)):
        ab = [p for p in m["missing"] if p["team"] == t["id"] and not p["doubt"]]; out[s] = [p for p in ab if key_player(p["info"])]
        db = [p["name"] for p in m["missing"] if p["team"] == t["id"] and p["doubt"]]
        if ab or db: add("Απουσίες", f"{t['name']}: " + "· ".join(x for x in ((f"{len(ab)} εκτός" + (f", βασικοί: {', '.join(p['name'] for p in out[s])}" if out[s] else "")) if ab else "", f"αμφίβολοι: {', '.join(db)}" if db else "") if x),
                        ("a" if s == "h" else "h") if out[s] else "n")
    for t in (H, A):
        p = pressure(t["name"], next((r for r in m["table"] if r["team"] == t["id"]), None), m["table"], m["dest"], m["sport"])
        if p: add("Πίεση", p)
    return F, past, h2h

HOME_WINS, AWAY_WINS = {(1, 1), (5, 1), (7, 1), (15, 1), (11, 1), (33, 1), (60, 1), (17, 1), (18, 1), (35, 1), (14, 1), (144, 1), (145, 2)}, {(1, 3), (5, 3), (7, 3), (15, 2), (11, 2), (33, 2), (60, 2), (17, 2), (18, 2), (35, 2), (14, 3), (145, 1), (144, 2)}

def share(ln, o, past, ids):
    """Πόσοι πρόσφατοι αγώνες κάθε ομάδας θα έβγαζαν την επιλογή (γκολ, πόντοι, να σκοράρουν και οι δύο)."""
    t, L = ln["type"], line_of(ln)
    if t == 12: hit = lambda g: (g[HS] > 0 and g[AS] > 0) == (o["num"] == 1)
    elif t in (3, 34) and L: hit = lambda g: (g[HS] + g[AS] > L) if o["num"] == 2 else (g[HS] + g[AS] < L)
    elif t in (11, 35) and o.get("lead") is not None:
        me = "ha"[o["num"] - 1]
        mg = lambda g, s: (g[HS] - g[AS]) * (1 if g[HID] == ids[s] else -1) * (1 if s == me else -1)
        x = [(sum(mg(g, s) + o["lead"] > 0 for g in past[s][:10]), len(past[s][:10])) for s in "ha"]
        return x if min(n for _, n in x) >= 5 else None
    else: return None
    x = [(sum(map(hit, past[s][:10])), len(past[s][:10])) for s in "ha"]
    return x if min(n for _, n in x) >= 5 else None

def analyse(m, games, ratings, fix=None):
    F, past, h2h = facts(m, games)
    exp = ratings.expect(m["comp"], m["home"]["id"], m["away"]["id"])
    if exp and fix: exp = fix(m, exp)      # απουσίες, μόνο αν πέρασαν τον έλεγχο
    n = [min(ratings.n.get(m[s]["id"], 0), 99) for s in ("home", "away")]
    nm = {"h": m["home"]["name"], "a": m["away"]["name"]}
    for ln in m["lines"]:
        for o, mp in zip(ln["options"], market_prob(ln)):
            pro, con = [], []; k = (ln["type"], o["num"])
            fav = "h" if k in HOME_WINS else "a" if k in AWAY_WINS else None
            if fav:
                for x in F:
                    if x["side"] != "n" and (ln["type"] not in (11, 35) or x["kind"] in ("Κούραση", "Απουσίες")): (pro if x["side"] == fav else con).append(f"{x['kind']}: {x['text']}")
            sh = share(ln, o, past, {"h": m["home"]["id"], "a": m["away"]["id"]})
            if sh:
                r = sum(a for a, _ in sh) / sum(b for _, b in sh)
                t = ("Πρόσφατα: το χάντικαπ θα έβγαινε σε " if ln["type"] in (11, 35) else "Πρόσφατα: βγήκε σε ") + " και ".join(f"{a} από {b} αγώνες ({nm[s]})" for (a, b), s in zip(sh, "ha"))
                (pro if r >= .55 else con if r <= .45 else []).append(t)
            if o.get("open") and abs(o["odd"] / o["open"] - 1) >= .05:
                dn = o["odd"] < o["open"]
                (pro if dn else con).append(f"Κίνηση: η απόδοση {'έπεσε' if dn else 'ανέβηκε'} από {gr(o['open'], 2)} σε {gr(o['odd'], 2)}")
            p = own_prob(m["sport"], ln, o, exp)
            o.update(market=round(mp, 3), own=None if p is None else round(p, 3), pro=pro, con=con)
    if exp and m["sport"] != 3:
        m["expect"] = [round(x, 2 if m["sport"] == 1 else 0) for x in (goals(exp) if m["sport"] == 1 else exp)]
    level = "καλή" if min(n) >= 25 and (m["table"] or m["sport"] == 3) else "μέτρια" if min(n) >= 12 else "μικρή"
    gaps = [t for c, t in ((min(n) < 25, f"λίγοι αγώνες στη βάση ({n[0]} και {n[1]})"), (not h2h, "δεν βρέθηκαν μεταξύ τους αγώνες"), (not m["missing"] and m["sport"] != 3, "η πηγή δεν δίνει απουσίες"), (not m["table"] and m["sport"] != 3, "δεν υπάρχει βαθμολογία")) if c]
    m["facts"], m["data"] = F, {"level": level, "gaps": gaps}
    sc = lambda g: {"d": g[AT][:10], "h": g[HOME], "a": g[AWAY], "hs": g[HS], "as": g[AS]}
    m["recent"] = {"h": [dict(sc(g), r=res(m["home"]["id"], g)) for g in past["h"][:8]], "a": [dict(sc(g), r=res(m["away"]["id"], g)) for g in past["a"][:8]]}
    m["h2h"] = [sc(g) for g in h2h]
    return m
