"""Δελτίο ημέρας: τρία δελτία κάθε πρωί (χαμηλό, μέτριο, υψηλό ρίσκο). Μόλις βγουν δεν αλλάζουν, ώστε το αποτέλεσμα να κρίνεται τίμια."""
import itertools, json, math
from datetime import datetime, timedelta
import track

HOUR = 8                                      # βγαίνουν μετά την πρωινή ανανέωση των τιμών
# ρίσκο: πόσες επιλογές, τιμή ανά επιλογή, συνολική απόδοση
RISK = {"low": ((2, 3), (1.12, 1.45), (1.5, 2.05)), "mid": ((3, 4), (1.35, 2.0), (3.6, 7.0)), "high": ((5, 6), (1.45, 2.3), (12, 30))}
TYPES = (1, 3, 12, 14, 33, 34, 35)
OWN, MAXGAP = .3, .1                          # πόσο μετράει η δική μας εκτίμηση· πάνω από MAXGAP διαφωνία, η επιλογή μένει έξω
# πρώτα από εδώ, για να είναι αγώνες που ξέρεις· αν δεν φτάνουν, από παντού
KNOWN = ("Ελλάδα", "Ευρώπη", "Αγγλία", "Ισπανία", "Ιταλία", "Γερμανία", "Γαλλία", "Πορτογαλία", "Ολλανδία", "Βέλγιο", "Σκωτία", "Τουρκία", "ΗΠΑ", "Αυστρία", "Ελβετία", "Δανία", "Κύπρος", "Διεθνές", "Κόσμος")
FAR = ("friendl", "φιλικ", "women", "γυναικ", "u19", "u20", "u21", "u23", "reserve")

def fair(l, k):
    """Πιθανότητα από τις τιμές των ίδιων των εταιρειών, χωρίς το κέρδος τους. Η ενδεικτική πηγή μπορεί να έχει μείνει πίσω."""
    tot, v = sum(o["market"] for o in l["options"]), []
    B = [{b[0]: b[1] for b in o.get("books") or []} for o in l["options"]]
    for name in B[0]:
        if all(name in b for b in B): v.append(tot / B[k][name] / sum(1 / b[name] for b in B))
    return sum(v) / len(v) if len(v) >= 2 else None

def options(m):
    """Οι παίξιμες επιλογές ενός αγώνα, με την πιθανότητά τους και τις τιμές ανά εταιρεία."""
    for l in m["lines"]:
        if l["type"] not in TYPES or track.level(l) is None: continue
        for k, o in enumerate(l["options"]):
            if o.get("own") is None or not o.get("pro") or len(o["pro"]) < len(o.get("con") or []): continue
            f = fair(l, k)
            if f is None or abs(o["own"] - f) > MAXGAP or abs(o["market"] - f) > .05: continue      # οι πηγές διαφωνούν: κάτι δεν έχουμε δει
            yield {"id": m["id"], "sport": m["sport"], "at": m["at"], "comp": m["compName"], "h": m["home"]["name"], "a": m["away"]["name"], "hc": m["home"]["colors"], "ac": m["away"]["colors"],
                   "type": l["type"], "name": l["name"], "opt": l["opt"], "line": track.level(l), "o": {k: o[k] for k in ("num", "name", "lead") if o.get(k) is not None},
                   "p": (1 - OWN) * f + OWN * o["own"], "books": {b[0]: b[1] for b in o["books"]}, "why": (o.get("pro") or [])[:2], "but": (o.get("con") or [])[:1]}

def pick(C, risk, used):
    """Ο συνδυασμός με την καλύτερη αναμενόμενη επιστροφή μέσα στα όρια του ρίσκου, σε όποια εταιρεία τον δίνει ολόκληρο."""
    (lo, hi), (a, b), (t0, t1) = RISK[risk]; best = None
    for book in ("Stoiximan", "Novibet", "Superbet"):
        top = {}
        for c in C:
            q = c["books"].get(book)
            if c["id"] in used or not q or not a <= q <= b: continue
            v = math.log(c["p"] * q) + .012 * len(c["why"])      # ίδια αξία: προτίμησε αυτή που στηρίζουν και τα στοιχεία
            if c["id"] not in top or v > top[c["id"]][0]: top[c["id"]] = (v, q, c)
        top = sorted(top.values(), key=lambda x: -x[0])[:13]
        for n in range(lo, hi + 1):
            for S in itertools.combinations(top, n):
                odd = math.prod(x[1] for x in S)
                if not t0 <= odd <= t1: continue
                v = sum(x[0] for x in S) / n - .01 * (n - len({x[2]["comp"] for x in S}))
                if best is None or v > best[0]: best = (v, book, odd, S)
    if not best: return None
    _, book, odd, S = best; S = sorted(S, key=lambda x: (x[2]["at"], x[2]["id"]))
    return {"risk": risk, "book": book, "odd": round(odd, 2), "p": round(math.prod(x[2]["p"] for x in S), 4), "legs": [{**{k: v for k, v in x[2].items() if k not in ("books", "p")}, "p": round(x[2]["p"], 3), "odd": x[1]} for x in S]}

def make(db, ms, now):
    """Φτιάχνει τα δελτία της ημέρας, μία φορά. now: ώρα Ελλάδας."""
    day = now.date().isoformat()
    if now.hour < HOUR or db.execute("select 1 from daily where day=?", (day,)).fetchone(): return
    start, end = (now + timedelta(minutes=75)).isoformat()[:16], (now.date() + timedelta(1)).isoformat() + "T06:00"
    C = [c for m in ms if start <= m["at"] < end and m["data"]["level"] == "καλή" and not any(w in m["compName"].lower() for w in FAR) for c in options(m)]
    used, out = set(), []
    for r in RISK:
        K = [c for c in C if c["comp"].startswith(KNOWN)]
        s = pick(K, r, used) or pick(C, r, used) or pick(C, r, set())      # λίγοι αγώνες: επιτρέπεται ίδιος αγώνας σε δύο δελτία
        if s: out.append(s); used |= {l["id"] for l in s["legs"]}
    if out: db.execute("insert into daily values(?,?,?)", (day, now.isoformat(timespec="minutes"), json.dumps(out, ensure_ascii=False)))

def won(l, h, a):
    if l["type"] == 14: return int({1: h >= a, 2: h != a, 3: h <= a}[l["o"]["num"]])
    return track.won(l["type"], l["line"], l["o"]["num"], h, a)

def settle(db, s, today):
    """Αποτέλεσμα δελτίου: won, lost ή None όσο περιμένει. Επιστροφή ή αγώνας που δεν έγινε: η επιλογή μετράει 1,00."""
    odd, wait = 1, False
    for l in s["legs"]:
        g = db.execute("select hs,as_ from games where id=?", (l["id"],)).fetchone()
        if g: l["y"] = won(l, *g); l["score"] = list(g); odd *= l["odd"] if l["y"] else 1
        elif l["at"][:10] < (today - timedelta(3)).isoformat(): l["y"] = None; l["score"] = None
        else: wait = True
    s["res"] = "lost" if any(l.get("y") == 0 for l in s["legs"]) else None if wait else "won"; s["pays"] = round(odd, 2) if s["res"] == "won" else 0
    return s

def export(db, now):
    rows = [(d, at, [settle(db, s, now.date()) for s in json.loads(x)]) for d, at, x in db.execute("select day,at,data from daily order by day desc")]
    T = {r: {"n": len(v), "won": sum(s["res"] == "won" for s in v), "due": round(sum(s["p"] for s in v), 1), "money": round(sum(s["pays"] - 1 for s in v), 2)} for r in RISK for v in [[s for _, _, S in rows for s in S if s["risk"] == r and s["res"]]]}
    return {"days": [{"day": d, "at": at, "slips": S} for d, at, S in rows[:8]], "total": T}
