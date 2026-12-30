"""Φάκελος διαιτητών: τι έδωσε ο καθένας στους αγώνες που σφύριξε, σε σύγκριση με το συνηθισμένο της ίδιας διοργάνωσης. Μόνο ποδόσφαιρο."""
import collections, re

PEN = re.compile("π[εέ]ναλτι|penalty", re.I)
def parse(game):
    """Στοιχεία ενός τελειωμένου αγώνα -> (id, όνομα, κίτρινες γηπ., φιλ., κόκκινες γηπ., φιλ., φάουλ γηπ., φιλ., πέναλτι). None αν η πηγή δεν κατέγραψε φάσεις."""
    o = next((x for x in game.get("officials") or [] if x.get("id") and x.get("name")), None)
    ev, T = game.get("events") or [], [game["homeCompetitor"]["id"], game["awayCompetitor"]["id"]]
    if not o or not ev: return None
    n = lambda kind: [sum((e.get("eventType") or {}).get("id") == kind and e.get("competitorId") == t for e in ev) for t in T]
    def fouls(s):
        v = [x.get("value") for p in (game[s].get("lineups") or {}).get("members", []) for x in p.get("stats") or [] if x.get("type") == 42]
        return sum(int(float(x)) for x in v if str(x).replace(".", "", 1).isdigit()) if len(v) >= 9 else None
    pen = sum(bool(PEN.search(f"{(e.get('eventType') or {}).get('name')} {(e.get('eventType') or {}).get('subTypeName')}")) for e in ev if e.get("statusId") != 11 and (e.get("eventType") or {}).get("id") != 1000)
    return (o["id"], o["name"], *n(2), *n(3), fouls("homeCompetitor"), fouls("awayCompetitor"), pen)

def save(db, gid, game):
    r = parse(game)
    db.execute("insert or replace into refs values(?,?,?,?,?,?,?,?,?,?)", (gid, *(r or (0, None, 0, 0, 0, 0, None, None, 0))))

ROWS = "select r.ref,r.name,r.y1,r.y2,r.r1,r.r2,r.f1,r.f2,r.pen,g.comp,g.at,g.hid,g.aid,g.hs,g.as_ from refs r join games g on g.id=r.game where r.ref>0 order by g.at"
mean = lambda v: sum(v) / len(v) if v else None
MIN = 5
class Book:
    def __init__(self, db):
        self.by, C = {}, {}
        rows = db.execute(ROWS).fetchall()
        for x in rows: C.setdefault(x[9], []).append(x)
        C = {c: v for c, v in C.items() if mean([x[2] + x[3] for x in v]) >= 1.5}      # λιγότερες σημαίνει ότι η πηγή δεν τις καταγράφει εκεί
        for x in rows:
            if x[9] in C: self.by.setdefault(x[0], []).append(x)
        self.C = {c: self.sums(v) for c, v in C.items() if len(v) >= 20}
        self.teams = {}
        for v in C.values():
            for x in v: self.teams.setdefault(x[11], []).append((x[10], x[2])); self.teams.setdefault(x[12], []).append((x[10], x[3]))
    @staticmethod
    def sums(v): return {"y": mean([x[2] + x[3] for x in v]), "r": mean([x[4] + x[5] for x in v]), "f": mean([x[6] + x[7] for x in v if x[6] is not None and x[7] is not None]), "p": mean([x[8] for x in v]), "h": mean([x[13] > x[14] for x in v])}
    def of(self, rid):
        """Μέσοι όροι του διαιτητή και τι θα έδινε ένας μέσος διαιτητής στις ίδιες διοργανώσεις."""
        v = self.by.get(rid)
        if not v: return None
        s, base = self.sums(v), {}
        for k in s:
            b = [self.C[x[9]][k] for x in v if x[9] in self.C and self.C[x[9]][k] is not None]
            base[k] = mean(b) if len(b) == len(v) else None
        cut = lambda d: {k: None if x is None else round(x, 2) for k, x in d.items()}
        return {"id": rid, "name": v[-1][1], "n": len(v), "avg": cut(s), "base": cut(base)}
    def match(self, o, at, hid, aid):
        """Ό,τι δείχνει η σελίδα του αγώνα· και για διαιτητή που δεν έχουμε ξαναδεί, μόνο το όνομα."""
        r = self.of(o["id"]) or {"id": o["id"], "name": o["name"], "n": 0}
        r["name"] = o["name"]; T = []
        for t in (hid, aid):
            g = [x for x in self.by.get(o["id"], []) if t in (x[11], x[12]) and x[10] < at]
            res = collections.Counter("d" if x[13] == x[14] else "w" if (x[13] > x[14]) == (x[11] == t) else "l" for x in g)
            y = [c for a, c in sorted(self.teams.get(t, [])) if a < at][-10:]
            T.append({"n": len(g), "w": res["w"], "d": res["d"], "l": res["l"], "y": round(mean(y), 1) if len(y) >= 5 else None})
        r["teams"] = T; return r
    def all(self): return {r: {k: x for k, x in self.of(r).items() if k != "id"} for r, v in self.by.items() if len(v) >= MIN}

def check(db, K=12):
    """Βοηθά ο διαιτητής να προβλέψουμε τις κίτρινες; Κάθε αγώνας κρίνεται μόνο με όσα ήταν γνωστά πριν από αυτόν, στο νεότερο μισό."""
    R, C, E = {}, {}, []; rows = db.execute(ROWS).fetchall()
    for i, x in enumerate(rows):
        y, c, r = x[2] + x[3], C.setdefault(x[9], []), R.setdefault(x[0], [])
        if len(c) >= 40 and len(r) >= MIN and i > len(rows) / 2:
            m = mean(c[-400:]); E.append(((y - m) ** 2, (y - m - sum(r) / (len(r) + K)) ** 2))
        if len(c) >= 20: r.append(y - mean(c[-400:]))
        c.append(y)
    if len(E) < 150: return None
    a, b = mean([e[0] for e in E]), mean([e[1] for e in E])
    return {"n": len(E), "was": round(a, 3), "now": round(b, 3), "on": b < a}
