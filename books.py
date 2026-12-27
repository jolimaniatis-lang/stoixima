"""Αποδόσεις Stoiximan, Novibet, Superbet (ArbPlay μέσω JoJ API, δωρεάν πακέτο: 200 κλήσεις τον μήνα ανά εταιρεία).
Μία κλήση = όλο το άθλημα. Κλειδί ΜΟΝΟ από τη μεταβλητή JOJAPI_KEY. Χωρίς κλειδί δεν γίνεται τίποτα.
Αυστηρό ταίριασμα: ίδια ώρα, όμοια ονόματα, τιμή κοντά στην ενδεικτική. Ό,τι δεν ταιριάζει, δεν δείχνεται."""
import gzip, json, os, re, unicodedata, urllib.request
from collections import Counter
from datetime import datetime, timedelta, timezone
from difflib import SequenceMatcher
from zoneinfo import ZoneInfo
import model

ATH, BOOKS = ZoneInfo("Europe/Athens"), {"stoiximan": "Stoiximan", "novibet": "Novibet", "superbet": "Superbet"}
SLOTS, MONTH_MAX = (8, 14, 19), 190       # 3 ενημερώσεις x 2 αθλήματα = έως 186 κλήσεις σε 31 ημέρες
SPORT = {1: "soccer", 2: "basketball"}
N3, DC, YN, TWO = {"1": 1, "X": 2, "2": 3}, {"1X": 1, "12": 2, "X2": 3}, {"Yes": 1, "No": 2}, {"1": 1, "2": 2}
f = lambda x: float(str(x).replace(",", "."))

def due(db, book, now):
    """Ώρα για νέα ενημέρωση; Μετράει τις κλήσεις των τελευταίων 31 ημερών, ώστε να μη ξεπερνιέται ποτέ το δωρεάν όριο."""
    slots = [now.replace(hour=h, minute=0, second=0, microsecond=0) for h in SLOTS]
    start = max([s for s in slots if s <= now] or [slots[-1] - timedelta(1)])
    last = db.execute("select max(at) from done where book=?", (book,)).fetchone()[0]
    used = db.execute("select count(*) from calls where book=? and at>?", (book, (now - timedelta(31)).isoformat())).fetchone()[0]
    return used + 2 <= MONTH_MAX and (not last or datetime.fromisoformat(last) < start)

def fetch(book, sport):
    req = urllib.request.Request(f"https://{book}.jojapi.net/v1/data/site_pregame_{book}_{SPORT[sport]}.json", headers={"X-JoJAPI-Key": os.environ["JOJAPI_KEY"], "Accept-Encoding": "gzip", "Accept": "application/json", "User-Agent": "stoixima"})
    with urllib.request.urlopen(req, timeout=90) as r:
        raw = r.read(); d = json.loads(gzip.decompress(raw) if raw[:2] == b"\x1f\x8b" else raw)
    if d.get("status", "ok") != "ok": raise RuntimeError("η πηγή δηλώνει " + str(d["status"]))
    return d["data"]

def two_way(name):
    """Μπάσκετ: αγορές ολόκληρου αγώνα από το όνομά τους."""
    if re.search(r"quarter|half|player|team|race|margin|odd|1st|2nd|3rd|4th", name, re.I): return None
    if re.search(r"handicap|spread", name, re.I): return 35
    if re.search(r"total|over|under", name, re.I): return 34
    if re.search(r"winner|win the match|result|money", name, re.I): return 33

def names_seen(data):
    """Ονόματα αγορών μπάσκετ στο αρχείο, για να φαίνεται στο ημερολόγιο αν άλλαξε κάτι."""
    return Counter(re.findall(r'"(?:betTypeSysname|type|name)": "([^"]{3,60})", "(?:marketCaption|useInstanceCaption|typeId)"', json.dumps(data))).most_common(25)

def stoiximan(data, sport):
    T = {"MRES": 1, "HCTG": 3, "BTSC": 12, "DBLC": 14, "OUH1": 9, "DNOB": 15}
    B = {"H2HT": 33, "FHOT": 35, "FTPO": 34}      # μπάσκετ, με παράταση
    for e in (e for b in data["data"].get("blocks", []) for e in b.get("events", [])):
        out = {}
        for m in e.get("markets", []):
            t = T.get(m["type"]) if sport == 1 else B.get(m["type"])
            for i, s in enumerate(m.get("selections", [])):
                n, L = None, ""
                if t == 1: n = N3.get(s["name"])
                elif t == 14: n = DC.get(s["name"])
                elif t == 12: n = YN.get(s["name"])
                elif t in (15, 33) and len(m["selections"]) == 2: n = i + 1
                elif t in (3, 9, 34): n, L = (2 if s["name"].startswith("O") else 1), f(s["handicap"])
                elif t == 35 and i < 2: n, L = i + 1, f(s["handicap"]) * (1 if i == 0 else -1)
                if n and s.get("price", 0) > 1: out[t, L, n] = s["price"]
        yield e["name"].split(" - ", 1), datetime.fromtimestamp(e["startTime"] / 1000, timezone.utc), str(e.get("betRadarId") or ""), out

def novibet(data, sport):
    T = {"SOCCER_MATCH_RESULT": 1, "SOCCER_UNDER_OVER": 3, "SOCCER_FIRST_HALF_RESULT": 5, "SOCCER_DOUBLE_CHANCE": 14, "SOCCER_FIRST_HALF_UNDER_OVER": 9, "SOCCER_CORNERS_UNDER_OVER": 137, "SOCCER_BOTH_TEAMS_TO_SCORE": 12}
    for e in (e for d in data for v in d.get("betViews", []) for e in v.get("items", [])):
        c, out = e.get("additionalCaptions") or {}, {}
        for m in e.get("markets", []):
            t = T.get(m["betTypeSysname"]) if sport == 1 else two_way(m["betTypeSysname"].replace("_", " "))
            for i, s in enumerate(m.get("betItems", [])):
                k, n, L = s.get("code"), None, ""
                if not s.get("isAvailable") or not s.get("price", 0) > 1: continue
                if t in (1, 5): n = N3.get(k)
                elif t == 14: n = DC.get(k)
                elif t == 12: n = {"Yes": 1, "No": 2, "Y": 1, "N": 2, "GG": 1, "NG": 2}.get(k)
                elif t == 33: n = TWO.get(k)
                elif t in (3, 9, 34, 137) and k in ("O", "U") and s.get("instanceCaption"): n, L = (2 if k == "O" else 1), f(s["instanceCaption"])
                elif t == 35 and k in TWO and re.fullmatch(r"[+-]?\d+([.,]\d+)?", s.get("instanceCaption") or ""): n, L = TWO[k], f(s["instanceCaption"]) * (1 if k == "1" else -1)
                if n: out[t, L, n] = s["price"]
        if c.get("competitor1") and c.get("competitor2"):
            yield [c["competitor1"], c["competitor2"]], datetime.fromisoformat(e["startDateTime"]), str(e.get("sportradarMatchId") or ""), out

def superbet(data, sport):
    T = {547: 1, 531: 14, 200734: 3, 539: 12, 759: 33, 768: 35, 753: 34}
    for e in data:
        x, out = e["fixture"], {}
        for m in e.get("markets", []):
            t = T.get(m["id"])
            for s in m.get("odds", []) if t else []:
                q, n, L = s["metadata"], None, ""
                if s.get("status") != 1 or not s.get("price", 0) > 1: continue
                if t == 1: n = N3.get(q["name"])
                elif t == 14: n = DC.get(q["name"])
                elif t == 12: n = YN.get(q["name"])
                elif t == 33: n = TWO.get(q["name"])
                elif t in (3, 34): n, L = (2 if q["name"].startswith("O") else 1), f(q["special_bet_value"])
                elif t == 35: n, L = TWO.get(q.get("code")), f(q["special_bet_value"])      # πάντα από τη μεριά της γηπεδούχου
                if n: out[t, L, n] = s["price"]
        yield x["event_name"].split("·", 1), datetime.fromisoformat(x["utc_date"].replace("Z", "+00:00")), str(x.get("betradar_id") or ""), out

KIND = re.compile(r"\b(w|women|u ?\d\d|ii|b|reserves?|youth)\b")
def norm(s):
    s = "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9α-ω ]", " ", s)).strip()
def alike(a, b):
    a, b = norm(a), norm(b)
    if bool(KIND.search(a)) != bool(KIND.search(b)): return 0
    drop = lambda s: " ".join(w for w in s.split() if w not in ("fc", "sc", "ac", "cf", "bc", "kk", "as", "cd", "ca", "club", "fk", "afc", "bk", "sk", "de", "athens", "piraeus")) or s
    a, b = drop(a), drop(b); x, y = set(a.split()), set(b.split())
    if a == b: return 1
    if x <= y or y <= x: return .9
    r = lambda p, q: SequenceMatcher(None, p, q).ratio()
    rest = r(" ".join(sorted(x - y)), " ".join(sorted(y - x)))      # κοινή πόλη δεν αρκεί: μετράει ό,τι διαφέρει (Σίτι / Γιουνάιτεντ)
    return min(r(a, b), .5 + rest / 2)

def match(names, at, games):
    """games: [(id, ώρα UTC, αγγλικό όνομα γηπεδούχου, φιλοξενούμενης)] -> id ή None αν δεν είναι σίγουρο."""
    if len(names) != 2: return None
    c = sorted(((alike(names[0], h) + alike(names[1], a), min(alike(names[0], h), alike(names[1], a)), i) for i, t, h, a in games if abs((t - at).total_seconds()) <= 900), reverse=True)
    if not c or c[0][0] < 1.55 or c[0][1] < .75 or (len(c) > 1 and c[0][0] - c[1][0] < .25): return None
    return c[0][2]

def update(db, games, now, errors):
    """games: {άθλημα: [(id, ώρα, γηπεδούχος, φιλοξενούμενη)]}, μόνο όσοι αναλύονται."""
    if not os.environ.get("JOJAPI_KEY"): return
    for book in BOOKS:
        if not due(db, book, now): continue
        ok = False
        for sport in SPORT:
            db.execute("insert into calls values(?,?)", (book, now.isoformat()))
            try:
                raw = fetch(book, sport); events = list(globals()[book](raw, sport))
                if sport == 2 and book != "superbet": print("  ονόματα αγορών", book, names_seen(raw))
                if sport == 2 and book == "stoiximan": print("  δείγμα", next((json.dumps(m)[:1500] for b in raw["data"]["blocks"] for e in b["events"] for m in e.get("markets", [])), "χωρίς αγορές"), "|", json.dumps(next(e for b in raw["data"]["blocks"] for e in b["events"]))[:1500])
            except Exception as e: errors.append(f"{BOOKS[book]} {SPORT[sport]}: {type(e).__name__} {str(e)[:80]}"); continue
            hit, ok, found = 0, True, set()
            for names, at, radar, odds in events:
                gid = match(names, at, games[sport])
                if radar:
                    known = db.execute("select game from radar where id=?", (radar,)).fetchone()
                    if known: gid = known[0] if any(g[0] == known[0] for g in games[sport]) else None
                    elif gid: db.execute("insert or ignore into radar values(?,?)", (radar, gid))
                if not gid or not odds: continue
                old = db.execute("select lines from books where game=? and book=?", (gid, book)).fetchone()
                old = {tuple(k): o for *k, _, o in json.loads(old[0])} if old else {}
                db.execute("insert or replace into books values(?,?,?,?)", (gid, book, now.isoformat(timespec="minutes"), json.dumps([[*k, v, old.get(k, v)] for k, v in odds.items()])))
                hit += 1; found.add(gid)
            print(BOOKS[book], SPORT[sport], "αγώνες στο αρχείο", len(events), "ταίριαξαν", hit, "από", len(games[sport]))
            print("  αγορές:", dict(Counter(k[0] for *_, o in events for k in o)), "· δεν βρέθηκαν:", [f"{h} - {a}" for i, _, h, a in games[sport] if i not in found][:12])
        if ok: db.execute("insert into done values(?,?)", (book, now.isoformat()))      # αν απέτυχαν όλα, ξαναδοκιμάζει στην επόμενη εκτέλεση

def line(ln):
    if ln["type"] in (11, 35): return next((float(o["lead"]) for o in ln["options"] if o["num"] == 1 and o.get("lead") is not None), None)
    return model.line_of(ln) if ln["type"] in (3, 9, 34, 137, 139, 140, 141) else ""

def attach(db, m):
    """Βάζει δίπλα σε κάθε επιλογή τις τιμές των εταιρειών. Τιμή πολύ μακριά από την ενδεικτική = λάθος αγορά, πετιέται."""
    m["books"] = []
    for book, name in BOOKS.items():
        r = db.execute("select at, lines from books where game=? and book=?", (m["id"], book)).fetchone()
        if not r: continue
        P, used = {tuple(x[:3]): x[3:] for x in json.loads(r[1])}, 0
        for ln in m["lines"]:
            L = line(ln); got = [(o, P.get((ln["type"], L, o["num"]))) for o in ln["options"]]
            if any(p and abs(1 / p[0] - 1 / o["odd"]) > .12 for o, p in got): continue
            for o, p in got:
                if p: o.setdefault("books", []).append([name, *p]); used += 1
        if used: m["books"].append([name, r[0]])
