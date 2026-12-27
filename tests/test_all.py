"""python3 tests/test_all.py [φάκελος εξόδου] — πραγματικό δείγμα της πηγής (26/12/2026), χωρίς δίκτυο."""
import json, os, sys, tempfile
from datetime import datetime
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import collect, model
FX = json.load(open(os.path.join(os.path.dirname(__file__), "fixture.json"), encoding="utf8"))
class Clock(datetime):
    @classmethod
    def now(cls, tz=None): return cls(2026, 12, 26, 14, 0, tzinfo=tz)
collect.datetime = Clock
team = lambda i, n, s=-1: collect.greek({"id": i, "name": n, "score": s, "competitorNum": 1})
raw = lambda g, sp: {"id": g[0], "sportId": sp, "startTime": g[1] + ":00+02:00", "competitionId": g[2], "statusGroup": 4, "statusText": "Τελικό", "homeCompetitor": team(*g[3:6]), "awayCompetitor": team(*g[6:9])}
rate = lambda x: {"decimal": x}
def lines(x): return [{"lineTypeId": t, "lineType": {"name": n}, "internalOption": o, "options": [{"num": a, "name": b, "rate": rate(c), "originalRate": rate(d), "lead": e} for a, b, c, d, e in os_]} for t, n, o, os_ in x["lines"]]
def fake(path, **q):
    if path == "games/allscores/":
        gs = [{"id": int(i), "sportId": x["sport"], "startTime": x["at"] + ":00+02:00", "competitionId": x["comp"], "competitionDisplayName": x["cn"].split(", ")[1], "statusGroup": 2, "homeCompetitor": team(*x["h"]), "awayCompetitor": team(*x["a"]), "odds": lines(x)[0]} for i, x in FX.items()] if q["startDate"] == "27/12/2026" else []
        return {"games": gs, "sports": [{"id": 1, "name": "Ποδόσφαιρο"}, {"id": 2, "name": "Μπάσκετ"}], "competitions": [{"id": 7, "countryId": 1, "popularityRank": 9}, {"id": 85, "countryId": 13, "popularityRank": 5}]}
    if path == "standings/":
        x = next(x for x in FX.values() if x["comp"] == q["competitions"])
        return {"standings": [{"rows": [{"competitor": {"id": t, "name": n}, "position": p, "gamePlayed": g, "points": s, "gamesWon": s, "destinationNum": d} for p, t, n, g, s, d in x["st"]], "destinations": x["dest"]}]}
    if path == "stats/": return {"stats": {"athletesStats": {"tables": [{"name": "Γκολ", "rows": [{"entity": {"id": 65760, "name": "Erling Haaland", "competitorId": 110}, "stats": [{"value": "15"}]}]}]}}} if q["competitions"] == 7 else {}
    x = FX[str(q.get("gameId") or q.get("games") or q.get("game"))]
    if path == "games/h2h/":
        r = [raw(g, x["sport"]) for g in x["games"]]
        return {"game": {"homeCompetitor": {"recentGames": r}, "awayCompetitor": {"recentGames": []}, "h2hGames": [raw(g, x["sport"]) for g in x["h2h"]]}}
    if path == "bets/lines/": return {"lines": lines(x)}
    if path == "stats/preGame/": return {"statistics": [{"name": n, "competitorId": x[s][0], "value": v[k]} for n, *v in x["pre"] for k, s in enumerate("ha")]}
    if path == "game/":
        mem, side = [], []
        for k in (0, 1):
            ps = [dict(id=1000 * k + i, status=p[1], injury={"reason": p[2], "expectedReturn": p[3]} if p[2] else None, seasonStats=[{"text": t} for t in p[4].split("|") if t]) for i, p in enumerate(x["miss"][k])]
            for p in ps:
                if not p["injury"]: del p["injury"]
            mem += [{"id": 1000 * k + i, "name": p[0]} for i, p in enumerate(x["miss"][k])]; side.append({"id": x["ha"[k]][0], "lineups": {"members": ps}})
        return {"game": {"homeCompetitor": side[0], "awayCompetitor": side[1], "members": mem, "competitionDisplayName": x["cn"], "venue": {"name": x["venue"]}}}
    raise AssertionError(path)
collect.get = fake
out = sys.argv[1] if len(sys.argv) > 1 else tempfile.mkdtemp()
collect.BACK_DAYS = 6
strict = model.MIN_OPP; model.MIN_GAMES, model.MIN_OPP = 6, 0      # το δείγμα έχει λίγους αγώνες· χαλαρώνουμε μόνο για τον έλεγχο των πράξεων
collect.main(out); collect.main(out)
f, b, ix = (json.load(open(f"{out}/{p}", encoding="utf8")) for p in ("m/4741940.json", "m/4861555.json", "index.json"))
opt = lambda m, t, n, o=None: next(x for l in m["lines"] if l["type"] == t and (o is None or l["opt"] == o) for x in l["options"] if x["num"] == n)
near = lambda a, b, e=.011: abs(a - b) < e
# συνέπεια πιθανοτήτων
assert near(sum(opt(f, 1, n)["own"] for n in (1, 2, 3)), 1); assert near(sum(opt(f, 1, n)["market"] for n in (1, 2, 3)), 1)
assert near(opt(f, 14, 1)["own"], opt(f, 1, 1)["own"] + opt(f, 1, 2)["own"]); assert near(sum(opt(f, 14, n)["market"] for n in (1, 2, 3)), 2)
assert opt(f, 3, 2, "1.5 Γκολ")["own"] > opt(f, 3, 2, "2.5 Γκολ")["own"] > opt(f, 3, 2, "3.5 Γκολ")["own"]
assert near(opt(f, 11, 1)["own"] + opt(f, 11, 2)["own"], 1); assert near(opt(f, 7, 1)["own"] + opt(f, 7, 2)["own"] + opt(f, 7, 3)["own"], 1)
assert near(opt(b, 35, 1)["own"] + opt(b, 35, 2)["own"], 1); assert opt(b, 33, 1)["own"] > .8
assert opt(f, 137, 1)["own"] is None and opt(f, 143, 1)["own"] is None      # χωρίς βάση υπολογισμού δεν βγάζουμε νούμερο
# χάντικαπ με ελεγμένο αποτέλεσμα: ένα σίγουρο 1-0 στο -0,75 κερδίζει μισό, δεν χάνει τίποτα· στο -1,25 χάνει μισό
assert model.asian({(1, 0): 1}, 1, -.75) == 1 and model.asian({(1, 0): 1}, 1, -1.25) == 0 and near(model.asian({(1, 0): .5, (0, 0): .5}, 1, -.75), 1 / 3)
# δυναμικότητα: η ομάδα που κερδίζει πάντα βαθμολογείται ψηλότερα· με λίγους αγώνες δεν υπάρχει εκτίμηση
gs = [(i, f"2026-12-{i+1:02d}T18:00", 1, 1 + i % 2, "", (3, 0)[i % 2], 2 - i % 2, "", (0, 3)[i % 2]) for i in range(10)]
r = model.Ratings(1, gs, datetime(2026, 12, 26)); assert r.att[1] > r.att[2] and r.expect(1, 1, 2)[0] > r.expect(1, 1, 2)[1] and r.expect(1, 1, 99) is None
# στοιχεία
names = [p["name"] for p in f["missing"]]; assert "Frank Lampard" not in names and "Levi Colwill" in names      # προπονητής δεν είναι απουσία
assert next(p for p in f["missing"] if p["name"] == "Emmanuel Emegha")["back"] == "μέσα Ιανουαρίου"
assert opt(b, 34, 2)["name"] == "Πάνω από 159,5" and any("από 18" not in t for t in opt(b, 34, 2)["pro"] + opt(b, 34, 2)["con"])
assert len(b["h2h"]) == 2 and any(x["kind"] == "Κούραση" for x in b["facts"])
import sqlite3; db = sqlite3.connect(out + "/base.sqlite")
assert db.execute("select count(*) from odds where game=4741940 and line='1|'").fetchone()[0] == 3      # δεύτερη εκτέλεση χωρίς αλλαγή δεν ξαναγράφει
assert db.execute("select count(*) from days").fetchone()[0] == 10 and len(ix["games"]) == 6 // 3 and all(g["deep"] for g in ix["games"])
# ακυρωμένος αγώνας δεν μπαίνει στη βάση
bad = raw([1, "2026-12-01T10:00", 7, 1, "α", 0, 2, "β", 0], 1); bad["statusText"] = "Αναβλήθηκε"; assert collect.row(bad) is None
row_ = lambda t, pos, pts, dest, grp=None: {"team": t, "pos": pos, "pts": pts, "dest": dest, "grp": grp}
T = [row_(1, 1, 30, None), row_(2, 2, 29, None), row_(3, 3, 12, None), row_(4, 4, 10, 3)]; P = lambda i, t=T, sp=1: model.pressure("Χ", t[i], t, [{"num": 3, "name": "Relegation"}], sp)
assert "κορυφή" in P(0) and "1 βαθμό από" in P(1) and "μόλις 2 βαθμούς πάνω" in P(2) and "μέσα στη ζώνη" in P(3) and "1 νίκη από" in P(1, sp=2)
assert "ζώνη" not in P(3, [dict(r, dest=3) if r["pos"] > 1 else r for r in T])      # πλέι άουτ για το μισό πρωτάθλημα
G2 = [row_(1, 1, 30, None, 2), row_(9, 1, 20, None, 3), row_(8, 2, 18, None, 3)]; assert "2 βαθμούς από την κορυφή" in P(2, G2)      # κορυφή του δικού της ομίλου
assert collect.greek({"name": "Mykonos", "competitorNum": 2})["name"] == "Μύκονος"
h1, h2 = opt(b, 35, 1), opt(b, 35, 2); assert not any(t.startswith("Φόρμα") for t in h1["pro"] + h1["con"]) and any("χάντικαπ" in t for t in h1["pro"] + h1["con"])
model.MIN_GAMES, model.MIN_OPP = 10, strict; collect.main(out)      # κανονικά όρια: με τόσο μικρή βάση δεν δίνεται εκτίμηση
f = json.load(open(f"{out}/m/4741940.json", encoding="utf8")); assert "expect" not in f and opt(f, 1, 1)["own"] is None and opt(f, 1, 1)["market"]
print("ΟΛΑ ΣΩΣΤΑ")
