"""Ιστορικό εκτιμήσεων: τι είπαμε πριν τον αγώνα, τι έγινε, και έλεγχοι σε παλιούς αγώνες. Καμία κλήση δικτύου."""
import json, math
from datetime import datetime, timedelta
import model

KEEP = (1, 3, 12, 33, 34, 35, 60)      # αγορές που καταγράφονται, η πιο ισορροπημένη γραμμή από κάθε μία
GAP = .1                               # από εδώ και πάνω λέμε ότι διαφωνούμε με την αγορά
best = lambda o: max([b[1] for b in o.get("books", [])] or [o["odd"]])

def level(ln):
    """Η γραμμή της αγοράς ως αριθμός (χάντικαπ από τη μεριά της γηπεδούχου), ή 0."""
    if ln["type"] == 35: return next((float(o["lead"]) for o in ln["options"] if o["num"] == 1 and o.get("lead") is not None), None)
    return model.line_of(ln) if ln["type"] in (3, 34) else 0

def main_of(m):
    out = []
    for t in KEEP:
        ls = [l for l in m["lines"] if l["type"] == t and level(l) is not None and all(o.get("own") is not None for o in l["options"]) and len(l["options"]) > 1]
        if ls: out.append(min(ls, key=lambda l: abs(l["options"][0]["market"] - .5)))
    return out

def record(db, m, now):
    """Κρατάει την τελευταία εκτίμηση πριν την έναρξη. Μετά την έναρξη δεν αλλάζει τίποτα."""
    if m["at"] <= now[:16]: return
    db.execute("delete from pred where game=?", (m["id"],))
    db.executemany("insert into pred values(?,?,?,?,?,?,?,?)", [(m["id"], l["type"], level(l), o["num"], o["own"], o["market"], best(o), now) for l in main_of(m) for o in l["options"]])

def won(t, L, k, h, a):
    """1 κέρδισε, 0 έχασε, None επιστροφή."""
    if t == 1: return int(k == (1 if h > a else 2 if h == a else 3))
    if t == 12: return int((h > 0 and a > 0) == (k == 1))
    d = {33: h - a, 60: h - a, 35: h - a + L, 3: h + a - L, 34: h + a - L}[t]
    if d == 0: return None
    return int((d > 0) == (k == (2 if t in (3, 34) else 1)))

def bins(rows):
    """[(p, y)] -> ανά δεκάδα: μέση εκτίμηση, πόσες βγήκαν, πλήθος."""
    c = {}
    for p, y in rows: x = c.setdefault(min(int(p * 10), 9), [0, 0, 0]); x[0] += p; x[1] += y; x[2] += 1
    return [[k * 10, round(v[0] / v[2], 3), round(v[1] / v[2], 3), v[2]] for k, v in sorted(c.items())]

def summary(db):
    rows = db.execute("select p.game,p.type,p.line,p.opt,p.own,p.market,p.odd,g.sport,g.at,g.home,g.away,g.hs,g.as_ from pred p join games g on g.id=p.game order by g.at desc, p.game").fetchall()
    out, S, games = {"since": (db.execute("select min(at) from pred").fetchone()[0] or "")[:10], "wait": db.execute("select count(distinct game) from pred where game not in (select id from games)").fetchone()[0]}, [], {}
    for g, t, L, k, own, mk, odd, sp, at, h, a, hs, as_ in rows:
        y = won(t, L, k, hs, as_)
        if y is not None: S.append((sp, own, mk, odd, y, t))
        if t in (1, 33, 60): games.setdefault(g, {"s": sp, "d": at[:10], "h": h, "a": a, "hs": hs, "as": as_, "o": []})["o"].append((own, k, y))
    out["sports"] = [[s, len({r[0] for r in rows if r[7] == s}), round(sum((o - y) ** 2 for _, o, _, _, y, _ in R) / len(R), 4), round(sum((m - y) ** 2 for _, _, m, _, y, _ in R) / len(R), 4)] for s in (1, 2, 3) if (R := [x for x in S if x[0] == s])]
    out["bins"] = bins([(o, y) for _, o, _, _, y, _ in S])
    D = [x for x in S if x[1] - x[2] >= GAP]
    out["gap"] = {"n": len(D), "won": sum(x[4] for x in D), "own": round(sum(x[1] for x in D), 1), "market": round(sum(x[2] for x in D), 1), "money": round(sum(x[3] * x[4] - 1 for x in D), 1)}
    top = [(g, max(g["o"])) for g in games.values() if g["o"][0][2] is not None]
    out["pick"] = [len(top), sum(b[2] for _, b in top), round(sum(b[0] for _, b in top), 1)]
    out["last"] = [{**{k: v for k, v in g.items() if k != "o"}, "p": b[0], "k": b[1], "y": b[2]} for g, b in top[:30]]
    out["check"] = {r[0]: json.loads(r[1]) for r in db.execute("select k,v from meta where k like 'check%' or k like 'miss%' or k='xg'")}
    return out

def gaps(ms):
    """Μία διαφωνία ανά αγώνα: η επιλογή που τη θεωρούμε πιο πιθανή απ' ό,τι η αγορά, με τη μεγαλύτερη απόσταση."""
    out = []
    for m in ms:
        c = [(o["own"] - o["market"], l, o) for l in main_of(m) for o in l["options"]]
        if m["data"]["level"] == "μικρή" or not c: continue
        d, l, o = max(c, key=lambda x: x[0])
        if d >= GAP: out.append({"id": m["id"], "type": l["type"], "name": l["name"], "opt": l["opt"], "o": {k: o[k] for k in ("num", "name", "lead", "odd", "own", "market", "books") if o.get(k) is not None}, "out": sum(not p["doubt"] for p in m["missing"])})
    return sorted(out, key=lambda x: x["o"]["market"] - x["o"]["own"])

# ---------- έλεγχοι σε παλιούς αγώνες ----------
GAMES = "select id,at,comp,hid,home,hs,aid,away,as_ from games where sport=? order by at"
def walk(sport, gs, weeks):
    """Κάθε εβδομάδα προβλέπεται μόνο με όσα ήταν γνωστά πριν αρχίσει. Δίνει (αγώνας, αναμενόμενα)."""
    end = model.day(gs[-1][1])
    for w in range(weeks):
        t0 = end - timedelta(7 * (w + 1)); past = [g for g in gs if model.day(g[1]) < t0]
        if len(past) < 200: return
        r = model.rate(sport, past, t0)
        for g in gs:
            if t0 <= model.day(g[1]) < t0 + timedelta(7) and g[2] != 570 and (sport == 1 or g[5] != g[8]):
                e = r.expect(g[2], g[3], g[6])
                if e: yield g, e
KIND = {1: 1, 2: 33, 3: 60}
def probs(sport, e): return [model.own_prob(sport, {"type": KIND[sport]}, {"num": k}, e) for k in ((1, 2, 3) if sport == 1 else (1, 2))]
def hit(g, n): return 0 if g[5] > g[8] else n - 1 if g[5] < g[8] else 1
def loss(P): return sum(-math.log(max(p[i], 1e-6)) for p, i in P) / len(P)

def check(db, sport, weeks=None):
    weeks = weeks or (14 if sport == 3 else 4)      # το τένις σταματά τον Δεκέμβριο
    gs = db.execute(GAMES, (sport,)).fetchall()
    P = [(p, hit(g, len(p))) for g, e in walk(sport, gs, weeks) for p in [probs(sport, e)]] if gs else []
    if len(P) < 100: return None
    f = [sum(i == k for _, i in P) / len(P) for k in range(len(P[0][0]))]      # αφετηρία: πόσο συχνά βγαίνει το καθένα
    return {"n": len(P), "loss": round(loss(P), 4), "naive": round(loss([(f, i) for _, i in P]), 4), "bins": bins([(x, int(i == k)) for p, i in P for k, x in enumerate(p) if sport == 1 or x >= .5])}      # με δύο αποτελέσματα το ένα είναι καθρέφτης του άλλου

# ---------- απουσίες ----------
class Squads:
    """Πόση αξία λείπει από κάθε ομάδα, σε σχέση με όσα της έλειπαν και στους προηγούμενους αγώνες (αυτά τα ξέρουν ήδη τα σκορ)."""
    def __init__(self, db, sport):
        self.sport, self.T = sport, {}
        for game, at, team, pl, st, mins, a, b, c in db.execute("select l.game,g.at,l.team,l.player,l.st,l.mins,l.a,l.b,l.c from logs l join games g on g.id=l.game where g.sport=? order by g.at", (sport,)):
            v = (a or 0) + (b or 0) + (c or 0) if sport == 2 else min(mins or 0, 90) / 90
            self.T.setdefault(team, {}).setdefault(game, (at, {}))[1][pl] = (st, mins or 0, v)
        self.T = {t: list(g.values()) for t, g in self.T.items()}
    def lost(self, team, at, out):
        """out: {παίκτης: 1 εκτός, .5 αμφίβολος}. None αν δεν έχουμε αρκετούς προηγούμενους αγώνες."""
        lim = (datetime.fromisoformat(at[:16]) - timedelta(45)).isoformat()
        past = [g for t, g in self.T.get(team, []) if lim < t < at][-15:]
        if len(past) < 6: return None
        V = {}
        for g in past:
            for p, (st, mins, v) in g.items():
                if mins > 0: V.setdefault(p, []).append(v)
        star = lambda x: max(0, x - 25) if self.sport == 2 else x      # μπάσκετ: τους πόντους ενός μέτριου παίκτη τους βάζει ο αναπληρωτής, μετράει μόνο ό,τι προσφέρουν οι σταρ από πάνω
        V = {p: star(sum(v) / len(v)) for p, v in V.items() if len(v) >= 3}
        usual = sum(V[p] for g in past for p, (st, mins, _) in g.items() if st in (3, 5) and not mins and p in V) / len(past)
        return sum(w * V.get(p, 0) for p, w in out.items()) - usual
    def of(self, team, at):
        g = next((g for t, g in self.T.get(team, []) if t == at), None)
        return None if g is None else self.lost(team, at, {p: 1 for p, (st, mins, _) in g.items() if st in (3, 5) and not mins})

def adjust(sport, e, beta, lh, la):
    if sport == 2: return e[0] - beta * lh, e[1] - beta * la
    return e[0] * math.exp(beta * (la / 2 - lh)), e[1] * math.exp(beta * (lh / 2 - la))

def absences(db, sport, weeks=11):
    """Μαθαίνει το βάρος των απουσιών στα παλιότερα δύο τρίτα και το κρίνει στο τελευταίο τρίτο. Ισχύει μόνο αν εκεί βελτιώνει την πρόβλεψη."""
    sq, gs = Squads(db, sport), db.execute(GAMES, (sport,)).fetchall()
    logged = {r[0] for r in db.execute("select distinct game from logs")}
    X = sorted((g[1], g, e, a, b) for g, e in walk(sport, gs, weeks) if g[0] in logged for a, b in [(sq.of(g[3], g[1]), sq.of(g[6], g[1]))] if a is not None and b is not None) if gs else []
    cut = len(X) * 2 // 3; old, new = X[:cut], X[cut:]
    if len(new) < 100: return {"n": len(X), "beta": 0, "on": False}
    L = lambda R, b: loss([(p, hit(g, len(p))) for _, g, e, lh, la in R for p in [probs(sport, adjust(sport, e, b, lh, la))]])
    beta = min((k * (.05 if sport == 2 else .02) for k in range(21)), key=lambda b: L(old, b))
    was, now = L(new, 0), L(new, beta)
    return {"n": len(X), "test": len(new), "beta": round(beta, 2), "was": round(was, 4), "now": round(now, 4), "on": beta > 0 and now < was - .002}

# ---------- xG ----------
def xgs(db): return {r[0]: r[1:] for r in db.execute("select game,hx,ax from xg where hx is not null")}

def xg_help(db, weeks=20, W=(0, .3, .6), need=300):
    """Βοηθά το xG; Το βάρος του διαλέγεται στα παλιότερα δύο τρίτα και κρίνεται στο τελευταίο τρίτο. Ισχύει μόνο αν εκεί βελτιώνει την πρόβλεψη καθαρά, όχι από τύχη."""
    X, gs = xgs(db), db.execute(GAMES, (1,)).fetchall()
    if len(X) < need or not gs: return None
    end, R = model.day(gs[-1][1]), []; lo = (end - timedelta(365)).isoformat(); gs = [g for g in gs if g[1] > lo]
    for k in range(weeks):
        t0 = end - timedelta(7 * (k + 1)); T = [g for g in gs if g[0] in X and t0 <= model.day(g[1]) < t0 + timedelta(7)]
        if not T: continue
        past = [g for g in gs if model.day(g[1]) < t0]; r = {w: model.rate(1, past, t0, X, w) for w in W}
        for g in T:
            if min(r[W[-1]].nx.get(g[i], 0) for i in (3, 6)) < 6: continue
            e = [r[w].expect(g[2], g[3], g[6]) for w in W]
            if e[0]: R.append((g[1], [-math.log(max(probs(1, x)[hit(g, 3)], 1e-6)) for x in e]))
    R = [r for _, r in sorted(R)]; cut = len(R) * 2 // 3; old, new = R[:cut], R[cut:]
    if len(new) < need: return {"n": len(R), "all": len(X), "w": 0, "on": False}
    mean = lambda v: sum(v) / len(v); i = min(range(len(W)), key=lambda i: mean([r[i] for r in old]))
    d = [r[i] - r[0] for r in new]; m = mean(d); se = sum((x - m) ** 2 for x in d) ** .5 / len(d)
    return {"n": len(R), "all": len(X), "test": len(new), "w": W[i], "was": round(mean([r[0] for r in new]), 4), "now": round(mean([r[i] for r in new]), 4), "on": i > 0 and m < -1.64 * se}
