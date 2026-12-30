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
assert db.execute("select count(*) from days where d not like 't%'").fetchone()[0] == 10 and len(ix["games"]) == 6 // 3 and all(g["deep"] for g in ix["games"])
# ακυρωμένος αγώνας δεν μπαίνει στη βάση
bad = raw([1, "2026-12-01T10:00", 7, 1, "α", 0, 2, "β", 0], 1); bad["statusText"] = "Αναβλήθηκε"; assert collect.row(bad) is None
row_ = lambda t, pos, pts, dest, grp=None: {"team": t, "pos": pos, "pts": pts, "dest": dest, "grp": grp}
T = [row_(1, 1, 30, None), row_(2, 2, 29, None), row_(3, 3, 12, None), row_(4, 4, 10, 3)]; P = lambda i, t=T, sp=1: model.pressure("Χ", t[i], t, [{"num": 3, "name": "Relegation"}], sp)
assert "κορυφή" in P(0) and "1 βαθμό από" in P(1) and "μόλις 2 βαθμούς πάνω" in P(2) and "μέσα στη ζώνη" in P(3) and "1 νίκη από" in P(1, sp=2)
assert "ζώνη" not in P(3, [dict(r, dest=3) if r["pos"] > 1 else r for r in T])      # πλέι άουτ για το μισό πρωτάθλημα
G2 = [row_(1, 1, 30, None, 2), row_(9, 1, 20, None, 3), row_(8, 2, 18, None, 3)]; assert "2 βαθμούς από την κορυφή" in P(2, G2)      # κορυφή του δικού της ομίλου
assert model.key_player("RPG (4.1); PPG (17.2)") and not model.key_player("PPG (6.0)") and model.key_player("Εμφανίσεις (15/16)") and not model.key_player("")
ix = json.load(open(f"{out}/index.json", encoding="utf8")); assert [l["type"] for g in ix["games"] if g["sport"] == 2 for l in g["ml"]] == [33, 35, 34] and all(g["ml"] and g["ci"] for g in ix["games"])
assert collect.greek({"name": "Mykonos", "competitorNum": 2})["name"] == "Μύκονος"
h1, h2 = opt(b, 35, 1), opt(b, 35, 2); assert not any(t.startswith("Φόρμα") for t in h1["pro"] + h1["con"]) and any("χάντικαπ" in t for t in h1["pro"] + h1["con"])
model.MIN_GAMES, model.MIN_OPP = 10, strict; collect.main(out)      # κανονικά όρια: με τόσο μικρή βάση δεν δίνεται εκτίμηση
f = json.load(open(f"{out}/m/4741940.json", encoding="utf8")); assert "expect" not in f and opt(f, 1, 1)["own"] is None and opt(f, 1, 1)["market"]
# --- εταιρείες: μορφές όπως στα δημοσιευμένα δείγματα της πηγής
import books, json as J
from datetime import timezone, timedelta
ms = 1798380000000; assert datetime.fromtimestamp(ms / 1000, timezone.utc).isoformat() == "2026-12-27T14:00:00+00:00"
SEL = lambda n, p, h=0: {"name": n, "price": p, "handicap": h}
RAW = {("stoiximan", 1): {"data": {"blocks": [{"events": [{"name": "Coventry City - Chelsea", "startTime": ms, "betRadarId": 7, "markets": [
    {"type": "MRES", "name": "Match Result", "selections": [SEL("1", 4.6), SEL("X", 4.3), SEL("2", 1.65)]}, {"type": "HCTG", "name": "O/U", "selections": [SEL("Over 2.5", 1.6, 2.5), SEL("Under 2.5", 2.3, 2.5)]},
    {"type": "BTSC", "name": "BTTS", "selections": [SEL("Yes", 2.3), SEL("No", 1.55)]}, {"type": "DBLC", "name": "DC", "selections": [SEL("1X", 2.2), SEL("X2", 1.18), SEL("12", 1.2)]}]}]}]}},
 ("stoiximan", 2): {"data": {"blocks": [{"events": [{"name": "Olympiacos Piraeus - Mykonos", "startTime": ms - 3 * 3600000, "betRadarId": 8, "sixPackBlocks": [{"columns": [{"type": "FHOT", "name": "Handicap", "selections": [SEL("Olympiacos -21.5", 1.87, -21.5), SEL("Mykonos +21.5", 1.83, 21.5)]}, {"type": "FTH1", "name": "1st Half Total", "selections": [SEL("Over 159.5", 9, 159.5)]}]}]}]}]}},
 ("novibet", 1): [{"betViews": [{"items": [{"startDateTime": "2026-12-27T14:00:00+00:00", "sportradarMatchId": 7, "additionalCaptions": {"competitor1": "Cov.", "competitor2": "CFC"}, "markets": [
    {"betTypeSysname": "SOCCER_MATCH_RESULT", "betItems": [{"code": c, "price": p, "isAvailable": a, "instanceCaption": None} for c, p, a in (("1", 4.7, True), ("X", 4.2, False), ("2", 1.63, True))]},
    {"betTypeSysname": "SOCCER_CORNERS_UNDER_OVER", "betItems": [{"code": "O", "price": 1.75, "isAvailable": True, "instanceCaption": "9.5"}]}]}]}]}],
 ("novibet", 2): [], ("superbet", 1): [],
 ("superbet", 2): [{"fixture": {"event_name": "Olympiacos·Mykonos", "utc_date": "2026-12-27T11:00:00Z", "betradar_id": "8"}, "markets": [{"id": 768, "odds": [{"price": 1.9, "status": 1, "metadata": {"name": "Olympiacos (-21.5)", "code": "1", "special_bet_value": "-21.5"}}, {"price": 1.8, "status": 1, "metadata": {"name": "Mykonos (21.5)", "code": "2", "special_bet_value": "-21.5"}}]}]}]}
ncalls = []
books.fetch = lambda b, s: ncalls.append((b, s)) or RAW[b, s]
os.environ["JOJAPI_KEY"] = "δοκιμή"
EN = {4741940: ("Coventry", "Chelsea"), 4861555: ("Olympiacos", "Mykonos")}
def fake_en(path, **q):
    r = fake(path, **{k: v for k, v in q.items() if k != "langId"})
    if q.get("langId") == 1:
        for g in r["games"]: g["homeCompetitor"]["name"], g["awayCompetitor"]["name"] = EN[g["id"]]
    return r
collect.get = fake_en; collect.main(out); collect.main(out); assert len(ncalls) == 6      # ίδια ώρα: καμία δεύτερη χρέωση
f, b = (J.load(open(f"{out}/m/{i}.json", encoding="utf8")) for i in EN); bk = lambda o: {x[0]: x[1] for x in o.get("books", [])}
assert bk(opt(f, 1, 1)) == {"Stoiximan": 4.6, "Novibet": 4.7} and bk(opt(f, 1, 2)) == {"Stoiximan": 4.3}      # κλειδωμένη τιμή δεν δείχνεται, άγνωστο όνομα βρέθηκε από τον κοινό κωδικό
assert bk(opt(f, 3, 1, "2.5 Γκολ")) == {"Stoiximan": 2.3} and bk(opt(f, 14, 2)) == {"Stoiximan": 1.2} and bk(opt(f, 14, 3)) == {"Stoiximan": 1.18}
assert bk(opt(f, 12, 1)) == {}      # τιμή ανάποδη από την ενδεικτική: πετιέται όλη η αγορά
assert bk(opt(f, 137, 2)) == {"Novibet": 1.75} and bk(opt(b, 35, 1)) == {"Stoiximan": 1.87, "Superbet": 1.9} and bk(opt(b, 35, 2)) == {"Stoiximan": 1.83, "Superbet": 1.8} and bk(opt(b, 34, 2)) == {}
t0 = datetime(2026, 12, 27, 14, tzinfo=timezone.utc); G = [(1, t0, "Manchester City", "Arsenal"), (2, t0, "Manchester United", "Arsenal Tula")]
assert books.match(["Manchester City", "Arsenal"], t0, G) == 1 and books.match(["Chelsea", "Leeds"], t0, G) is None and books.match(["Manchester City", "Arsenal"], t0 + timedelta(hours=2), G) is None and books.match(["Manchester City (W)", "Arsenal (W)"], t0, G) is None
assert books.match(["Manchester United", "Arsenal"], t0, G[:1]) is None      # άλλη ομάδα της ίδιας πόλης δεν περνάει
import sqlite3 as Q; d2 = collect.opened(":memory:"); T0 = datetime(2026, 12, 1, 8, 5, tzinfo=books.ATH); k = 0
for h in range(24 * 40):      # 40 ημέρες, έλεγχος κάθε ώρα: ποτέ πάνω από το δωρεάν όριο σε 31 ημέρες
    t = T0 + timedelta(hours=h)
    if books.due(d2, "novibet", t): d2.executemany("insert into calls values(?,?)", [("novibet", t.isoformat())] * 2); d2.execute("insert into done values(?,?)", ("novibet", t.isoformat()))
    k = max(k, d2.execute("select count(*) from calls where at>?", ((t - timedelta(31)).isoformat(),)).fetchone()[0])
assert 180 <= k <= 190, k
# --- ιστορικό εκτιμήσεων
import track
W = track.won
assert [W(1, 0, k, 1, 1) for k in (1, 2, 3)] == [0, 1, 0] and W(12, 0, 1, 2, 1) == 1 and W(12, 0, 2, 2, 1) == 0 and W(3, 2.5, 2, 2, 1) == 1 and W(3, 2.5, 1, 2, 1) == 0
assert W(35, -5.5, 1, 90, 84) == 1 and W(35, -6.5, 1, 90, 84) == 0 and W(35, -6.5, 2, 90, 84) == 1 and W(34, 174, 2, 90, 84) is None and W(60, 0, 2, 1, 2) == 1
d = collect.opened(":memory:"); o_ = lambda k, own, mk, odd: {"num": k, "own": own, "market": mk, "odd": odd, "name": str(k)}
M1 = lambda i, at: {"id": i, "sport": 2, "at": at, "home": {"id": 1}, "away": {"id": 2}, "missing": [], "data": {"level": "καλή"}, "lines": [{"type": 33, "name": "Νικητής", "opt": None, "options": [o_(1, .7, .59, 1.6), o_(2, .3, .41, 2.4)]}]}
track.record(d, M1(5, "2026-12-26T20:00"), "2026-12-26T14:00+02:00"); track.record(d, M1(5, "2026-12-26T20:00"), "2026-12-26T17:00+02:00"); track.record(d, M1(6, "2026-12-26T12:00"), "2026-12-26T14:00+02:00")
assert d.execute("select count(*), min(at) from pred").fetchone() == (2, "2026-12-26T17:00+02:00")      # μένει μόνο η τελευταία πριν την έναρξη, ποτέ μετά
assert track.summary(d)["wait"] == 1 and track.summary(d)["last"] == []
d.execute("insert into games values(5,2,'2026-12-26T20:00',103,1,'Α',90,2,'Β',80)"); S = track.summary(d)
assert S["wait"] == 0 and S["gap"] == {"n": 1, "won": 1, "own": .7, "market": .6, "money": .6} and S["pick"] == [1, 1, .7] and S["last"][0]["y"] == 1 and S["sports"] == [[2, 1, .09, .1681]]
g_ = track.gaps([M1(5, "2026-12-26T20:00")]); assert len(g_) == 1 and g_[0]["o"]["num"] == 1
# τένις: ο ισχυρότερος έχει μεγαλύτερη πιθανότητα, άθροισμα 1, λίγοι αγώνες = καμία εκτίμηση
tg = [(i, f"2026-11-{i+1:02d}T10:00", 9, 1, "α", 2, 2, "β", i % 4 == 0) for i in range(20)]; T3 = model.rate(3, tg, datetime(2026, 12, 1)); e3 = T3.expect(9, 1, 2)
assert e3[0] > .6 and near(sum(e3), 1) and T3.expect(9, 1, 7) is None and model.own_prob(3, {"type": 60}, {"num": 2}, e3) == e3[1] and model.own_prob(3, {"type": 27}, {"num": 2}, e3) is None
dbl = raw([1, "2026-12-01T10:00", 7, 1, "Α./Β.", 2, 2, "Γ./Δ.", 0], 3); assert collect.row(dbl) is None
# απουσίες: μετράει μόνο ό,τι λείπει παραπάνω από το συνηθισμένο
d = collect.opened(":memory:")
for i in range(10):
    d.execute("insert into games values(?,2,?,103,1,'Α',90,2,'Β',80)", (i, f"2026-12-{i+1:02d}T20:00"))
    for p_, mins in ((11, 30), (12, 0 if i >= 5 else 30)): d.execute("insert into logs values(?,?,1,?,?,?,30,5,5,1)", (i, p_, f"Π{p_}", 1 if mins else 3, mins or None))
Q_ = track.Squads(d, 2); at_ = "2026-12-12T20:00"
assert near(Q_.lost(1, at_, {11: 1, 12: 1}), 22.5) and near(Q_.lost(1, at_, {12: 1}), 7.5) and near(Q_.lost(1, at_, {}), -7.5) and Q_.lost(2, at_, {}) is None
assert track.adjust(2, (100, 90), .2, 10, 0) == (98, 90) and track.adjust(1, (1.5, 1.2), .1, 2, 0)[0] < 1.5 < 1.5 + track.adjust(1, (1.5, 1.2), .1, 2, 0)[1] - 1.2
# στοιχήματα παικτών
sel = lambda n, p, **x: {"price": p, "status": 1, "metadata": {"name": n, "specifiers": x}}
ev = {"markets": [{"id": 233565, "odds": [sel("Boozer, Cameron - Over 11.5", 1.5, player="Boozer, Cameron", total="11.5"), sel("Boozer, Cameron - Under 11.5", 2.5, player="Boozer, Cameron", total="11.5"), sel("Boozer, Cameron - Over 14.5", 1.9, player="Boozer, Cameron", total="14.5"), sel("Boozer, Cameron - Under 14.5", 1.85, player="Boozer, Cameron", total="14.5")]}, {"id": 236226, "odds": [sel("Erling Haaland", 1.7, player="Erling Haaland")]}, {"id": 1, "odds": [sel("x", 2)]}]}
assert books.props(ev) == [("Cameron Boozer", "Πόντοι", 14.5, 1.9, 1.85), ("Erling Haaland", "Σκοράρει", .5, 1.7, None)]
d.execute("insert into props values(50,'2026-12-12T14:00',?)", (J.dumps([["Π12", "Πόντοι", 14.5, 1.9, 1.85], ["Π11", "Ασίστ", 4.5, 1.9, 1.85], ["Ξένος", "Πόντοι", 9.5, 1.9, 1.85]]),)); m_ = {"id": 50, "sport": 2, "at": at_, "home": {"id": 1}, "away": {"id": 2}, "missing": [{"name": "Π12", "doubt": False}]}
books.people(d, m_); assert [(x["p"], x["t"], x["v"]) for x in m_["props"]] == [("Π11", 0, [5] * 10), ("Ξένος", None, [])]      # όποιος λείπει δεν δείχνεται
assert os.path.exists(out + "/track.json") and os.path.exists(out + "/gaps.json")
# --- διαιτητές
import referee
E_ = lambda k, t, name="", sub="": {"eventType": {"id": k, "name": name, "subTypeName": sub}, "competitorId": t, "statusId": 8}
fg = {"officials": [{"id": 5, "name": "Chris Kavanagh"}], "homeCompetitor": {"id": 1}, "awayCompetitor": {"id": 2, "lineups": {"members": [{"stats": [{"type": 42, "value": "1"}]}] * 11}}, "events": [E_(2, 1), E_(2, 2), E_(2, 2), E_(3, 1), E_(1, 1, "Γκολ", "Πέναλτι"), E_(1000, 1)]}
assert referee.parse(fg) == (5, "Chris Kavanagh", 1, 2, 1, 0, None, 11, 1) and referee.parse({**fg, "events": []}) is None and referee.parse({**fg, "officials": []}) is None
d = collect.opened(":memory:")
for i in range(60):      # ο 5 δείχνει 6 κίτρινες, οι άλλοι 3
    rid = 5 if i % 3 == 0 else 7; d.execute("insert into games values(?,1,?,7,1,'Α',?,2,'Β',1)", (i, f"2026-{i//28+9:02d}-{i%28+1:02d}T20:00", i % 3)); d.execute("insert into refs values(?,?,?,?,?,0,0,10,12,0)", (i, rid, "Χ", 3 if rid == 5 else 2, 3 if rid == 5 else 1))
B_ = referee.Book(d); r_ = B_.match({"id": 5, "name": "Χ Ψ"}, "2026-12-30T20:00", 1, 2)
assert r_["n"] == 20 and r_["avg"]["y"] == 6 and r_["base"]["y"] == 4 and r_["avg"]["f"] == 22 and r_["teams"][0] == {"n": 20, "w": 0, "d": 0, "l": 20, "y": 2.3}, r_
assert B_.match({"id": 9, "name": "Νέος"}, "2026-12-30T20:00", 1, 2)["n"] == 0 and set(B_.all()) == {5, 7} and referee.check(d) is None
assert os.path.exists(out + "/refs.json")
# --- γκολ: λιγότερο ακραίες εκτιμήσεις, ίδια σειρά, το 1Χ2 μένει ως έχει
P_ = lambda t, k, e, opt=None: model.own_prob(1, {"type": t, "opt": opt}, {"num": k}, e); hi_, lo_ = (2.6, 1.9), (.9, .8)
raw_ = lambda e: sum(p for (i, j), p in model.grid(*e).items() if i + j > 2.5)
assert P_(3, 2, hi_, "2.5") < raw_(hi_) and P_(3, 2, lo_, "2.5") > raw_(lo_) and P_(3, 2, hi_, "2.5") > P_(3, 2, lo_, "2.5") and near(P_(3, 1, hi_, "2.5") + P_(3, 2, hi_, "2.5"), 1)
assert P_(3, 2, hi_, "1.5") > P_(3, 2, hi_, "2.5") > P_(3, 2, hi_, "3.5") and P_(12, 1, hi_) > P_(12, 1, lo_) and near(P_(1, 1, hi_), sum(p for (i, j), p in model.grid(*hi_).items() if i > j), .001) and model.goals(hi_)[0] > model.goals(hi_)[1]
# --- xG
import xg
st_ = lambda h, a, *x: [{"id": i, "competitorId": t, "value": v} for i, p in x for t, v in zip((h, a), p)]
assert xg.parse(st_(1, 2, (76, ("2.29", "1.39")), (3, ("11", "15"))), 1, 2) == (2.29, 1.39, 11, 15, None, None) and xg.parse(None, 1, 2) == (None,) * 6 and xg.parse(st_(1, 2, (76, ("-", "1.1"))), 1, 2)[0] is None
d = collect.opened(":memory:")
for i in range(40): d.execute("insert into games values(?,1,?,?,1,'Α',1,2,'Β',0)", (i, f"2026-12-{i % 20 + 1:02d}T20:00", 7 if i < 20 else 99))
calls_ = []; fake_ = lambda p, games: calls_.append(games) or {"statistics": st_(1, 2, (76, ("1.2", "0.4"))) if games < 20 else []}
assert xg.collect(d, fake_, [7, 99], "2026-01-01", 100, lambda: False, []) == 28 and calls_[0] == 19      # νεότεροι πρώτα, και στοπ μετά από 8 αγώνες χωρίς xG
assert xg.collect(d, fake_, [7, 99], "2026-01-01", 100, lambda: False, []) == 0 and d.execute("select count(hx) from xg").fetchone()[0] == 20
# ο έλεγχος ανάβει μόνο όταν το xG πραγματικά βοηθά: φτιαχτό πρωτάθλημα, μία με αληθινό xG και μία με άσχετο
import random
def league_(real):
    rnd = random.Random(4); d = collect.opened(":memory:"); S_ = [rnd.gauss(0, .55) for _ in range(60)]; i = 0
    for k in range(40):
        for _ in range(1):
            T_ = rnd.sample(range(60), 60)
            for h, a in zip(T_[::2], T_[1::2]):
                x, y = 1.5 * math.exp(S_[h] - S_[a]), 1.2 * math.exp(S_[a] - S_[h]); po = lambda l: sum(rnd.random() < l / 40 for _ in range(40)); i += 1
                d.execute("insert into games values(?,1,?,7,?,'Α',?,?,'Β',?)", (i, (datetime(2026, 1, 1, 20) + timedelta(7 * k + _)).isoformat()[:16], h, po(x), a, po(y)))
                d.execute("insert into xg values(?,?,?,null,null,null,null)", (i, *((x, y) if real else (rnd.uniform(.3, 3), rnd.uniform(.3, 3)))))
    return d
import math; v_ = track.xg_help(league_(True), need=150); assert v_["on"] and v_["now"] < v_["was"], v_
v_ = track.xg_help(league_(False), need=150); assert not v_["on"], v_
# --- δελτίο ημέρας
import daily
def dm_(i, q, own=None, comp="Αγγλία, Πρεμιέρ Λίγκ", at="2026-12-30T20:00"):
    p = 1 / q * .96; O = lambda n, q, p, own, pro: {"num": n, "name": str(n), "odd": q, "market": p, "own": own, "pro": pro, "con": [], "books": [["Stoiximan", q, q], ["Novibet", round(q - .02, 2), q]]}
    return {"id": i, "sport": 2, "at": at, "compName": comp, "home": {"name": f"Γ{i}", "colors": []}, "away": {"name": f"Φ{i}", "colors": []}, "data": {"level": "καλή"}, "missing": [], "lines": [{"type": 33, "name": "Νικητής", "opt": None, "options": [O(1, q, p, own or p, ["Φόρμα"]), O(2, round(1 / (1.04 - 1 / q), 2), 1 - p, 1 - (own or p), [])]}]}
DM = [dm_(i, q) for i, q in enumerate([1.2, 1.25, 1.3, 1.35, 1.4, 1.5, 1.55, 1.6, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2.0, 1.72, 1.66])] + [dm_(90, 1.3, .5), dm_(91, 1.3, at="2026-12-30T10:00"), dm_(92, 1.3, comp="Διεθνές, Club Friendlies"), dm_(93, 1.3, at="2026-12-31T07:00")]
d = collect.opened(":memory:"); t_ = lambda h, dd=30: datetime(2026, 12, dd, h, 30)
daily.make(d, DM, t_(7)); assert d.execute("select count(*) from daily").fetchone()[0] == 0      # πριν τις 8 τίποτα
daily.make(d, DM, t_(9)); X_ = daily.export(d, t_(9))["days"][0]; ids_ = [l["id"] for s in X_["slips"] for l in s["legs"]]
assert [s["risk"] for s in X_["slips"]] == ["low", "mid", "high"] and len(ids_) == len(set(ids_)) and not {90, 91, 92, 93} & set(ids_)      # μεγάλη διαφωνία, έχει αρχίσει, φιλικό, άλλη μέρα
for s in X_["slips"]:
    lim = daily.RISK[s["risk"]]; assert lim[2][0] <= s["odd"] <= lim[2][1] and lim[0][0] <= len(s["legs"]) <= lim[0][1] and s["p"] * s["odd"] < 1.02 and s["res"] is None
daily.make(d, DM[:3], t_(15)); assert daily.export(d, t_(15))["days"][0]["slips"][0]["legs"] == X_["slips"][0]["legs"]      # δεν ξαναγράφεται
L_ = X_["slips"][0]["legs"]
for l in L_: d.execute("insert into games values(?,2,?,1,1,'Α',90,2,'Β',80)", (l["id"], l["at"]))
E_ = daily.export(d, t_(23)); assert E_["days"][0]["slips"][0]["res"] == "won" and E_["total"]["low"]["won"] == 1 and near(E_["total"]["low"]["money"], X_["slips"][0]["odd"] - 1, .02)
d.execute("update games set hs=70 where id=?", (L_[0]["id"],)); assert daily.export(d, t_(23))["days"][0]["slips"][0]["res"] == "lost" and daily.export(d, t_(23))["total"]["low"]["money"] == -1
d.execute("delete from games where id=?", (L_[0]["id"],)); assert daily.export(d, t_(23))["days"][0]["slips"][0]["res"] is None and daily.export(d, datetime(2027, 1, 4, 9))["days"][0]["slips"][0]["res"] == "won"      # δεν έγινε: μετράει 1,00
assert daily.won({"type": 14, "o": {"num": 1}}, 1, 1) == 1 and daily.won({"type": 14, "o": {"num": 2}}, 1, 1) == 0
print("ΟΛΑ ΣΩΣΤΑ")
