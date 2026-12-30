#!/usr/bin/env python3
"""Συλλογή από το 365scores -> βάση SQLite -> αρχεία JSON για την εφαρμογή. Μόνο βασική βιβλιοθήκη, χωρίς κλειδί.
Χρήση: collect.py <φάκελος εξόδου>. Κάθε εκτέλεση: σημερινοί/επόμενοι αγώνες, ανάλυση, και λίγες παλιές ημέρες για να γεμίζει η βάση."""
import json, os, sqlite3, sys, time, urllib.parse, urllib.request
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
import books, daily, model, referee, track, xg

ATH, BASE = ZoneInfo("Europe/Athens"), "https://webws.365scores.com/web/"
DEEP, BACK_DAYS, HISTORY = int(os.environ.get("DEEP", 100)), int(os.environ.get("BACK_DAYS", 30)), 365
# διοργανώσεις με προτεραιότητα στην ανάλυση (μετά τις ελληνικές)· από τις υπόλοιπες έως 4 αγώνες η καθεμία
TOP = [572, 573, 7685, 7, 11, 17, 25, 35, 569, 103, 14, 19, 27, 38]
# διοργανώσεις που η πηγή μεταφράζει λάθος ή ασυνήθιστα
COMP = {569: "Ευρωλίγκα", 11: "Λα Λίγκα", 9: "Λιγκ Καπ"}
NAMES = {3: "Σύνολο γκολ", 7: "Ποιος σκοράρει πρώτος", 12: "Σκοράρουν και οι δύο", 14: "Διπλή ευκαιρία", 9: "Σύνολο γκολ, πρώτο ημίχρονο", 5: "Αποτέλεσμα πρώτου ημιχρόνου", 1: "Τελικό αποτέλεσμα", 11: "Ασιατικό χάντικαπ",
         15: "Νικητής χωρίς ισοπαλία", 137: "Κόρνερ", 126: "Ακριβές σκορ", 127: "Ακριβές σκορ ημιχρόνου", 144: "Ο γηπεδούχος δεν δέχεται γκολ", 145: "Ο φιλοξενούμενος δεν δέχεται γκολ", 143: "Πέναλτι στον αγώνα",
         141: "Κάρτες", 142: "Κόκκινη κάρτα", 139: "Σουτ στην εστία", 140: "Οφσάιντ", 60: "Νικητής", 27: "Σύνολο γκέιμ", 17: "Νικητής πρώτου σετ", 18: "Νικητής δεύτερου σετ", 22: "Γκέιμ στο πρώτο σετ", 23: "Γκέιμ στο δεύτερο σετ", 33: "Νικητής", 34: "Σύνολο πόντων", 35: "Χάντικαπ πόντων"}
# ελληνικά ονόματα όπου η πηγή δίνει λατινικά (μόνο βέβαιες αντιστοιχίες)
GR = {"Olympiacos": "Ολυμπιακός", "Olympiakos": "Ολυμπιακός", "Panathinaikos": "Παναθηναϊκός", "PAOK": "ΠΑΟΚ", "AEK": "ΑΕΚ", "AEK Athens": "ΑΕΚ", "Aris": "Άρης", "AS Aris": "Άρης",
      "Crvena Zvezda": "Ερυθρός Αστέρας", "Valencia": "Βαλένθια", "Fenerbahçe": "Φενέρμπαχτσε", "BC Dubai": "Ντουμπάι", "Barcelona": "Μπαρτσελόνα", "Real Madrid": "Ρεάλ Μαδρίτης",
      "Hapoel Tel Aviv": "Χάποελ Τελ Αβίβ", "Zalgiris Kaunas": "Ζαλγκίρις Κάουνας", "KK Partizan": "Παρτιζάν", "Efes": "Αναντολού Εφές", "Besiktas": "Μπεσίκτας", "Paris": "Παρί",
      "Bologna": "Βίρτους Μπολόνια", "ASVEL Villeurbanne": "Βιλερμπάν", "Bayern Munich": "Μπάγερν Μονάχου", "Maccabi Tel Aviv": "Μακάμπι Τελ Αβίβ", "Milano": "Αρμάνι Μιλάνο",
      "Baskonia Vitoria": "Μπασκόνια", "Monaco": "Μονακό", "As Karditsas": "Καρδίτσα", "Kolossos Rhodes": "Κολοσσός Ρόδου", "Peristeri": "Περιστέρι", "Iraklis": "Ηρακλής",
      "Maroussi Honda": "Μαρούσι", "Mykonos": "Μύκονος", "Promitheas Patras": "Προμηθέας Πάτρας", "Panionios Betsson": "Πανιώνιος", "Πανιώνιος Betsson": "Πανιώνιος", "Thira": "Θήρα",
      "Zaon Kifisias": "ΖΑΟΝ Κηφισιάς", "Markopoulos": "Μαρκόπουλο", "OFA Apollonios": "Απολλώνιος", "Παναθηναϊκός Α.Ο.": "Παναθηναϊκός", "Π.Α.Ο.Κ.": "ΠΑΟΚ", "Ο.Φ.Η": "ΟΦΗ",
      "Kifisia": "Κηφισιά", "Kalamata": "Καλαμάτα", "Volos NFC": "Βόλος", "St. Gilloise": "Ουνιόν Σεν Ζιλουάζ", "Torreense": "Τορεένσε", "Celje": "Τσέλιε", "Viktoria Plzen": "Βικτόρια Πλζεν",
      "FC Ararat-Armenia": "Αραράτ-Αρμενία", "ASP Thetis": "Θέτις",
      "Α.Ο.Φλοίσβος": "Φλοίσβος", "Α.Ο.Φοίνικας Σύρου": "Φοίνικας Σύρου", "Α.Ο.Π. Κηφισιάς": "Κηφισιά", "Α.Ο.Καλαμάτα": "Καλαμάτα", "Α.Σ.Άρης": "Άρης"}
# διοργανώσεις όπου κρατάμε συνθέσεις και επιδόσεις παικτών ανά αγώνα
LOGC = {103: 2, 569: 2, 7: 1, 11: 1, 17: 1, 25: 1, 35: 1}
RETURN = {"Early": "αρχές", "Mid": "μέσα", "Late": "τέλη"}
MONTH = dict(zip("January February March April May June July August September October November December".split(), "Ιανουαρίου Φεβρουαρίου Μαρτίου Απριλίου Μαΐου Ιουνίου Ιουλίου Αυγούστου Σεπτεμβρίου Οκτωβρίου Νοεμβρίου Δεκεμβρίου".split()))

def greek(o):
    if "competitorNum" in o or "mainCompetitionId" in o: o["name"] = GR.get(o.get("name"), o.get("name"))
    return o

def get(path, **q):
    q = {"appTypeId": 5, "langId": 39, "timezoneName": "Europe/Athens", "userCountryId": 21, **q}
    req = urllib.request.Request(BASE + path + "?" + urllib.parse.urlencode(q), headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"})
    for left in (1, 0):
        time.sleep(.35 if left else 3)
        try:
            with urllib.request.urlopen(req, timeout=25) as r: return json.load(r, object_hook=greek if q["langId"] == 39 else None)
        except (TimeoutError, OSError):
            if not left: raise

def opened(path):
    db = sqlite3.connect(path)
    db.executescript("""
    create table if not exists games(id integer primary key, sport int, at text, comp int, hid int, home text, hs int, aid int, away text, as_ int);
    create index if not exists g_at on games(sport, at);
    create table if not exists odds(game int, line text, opt int, at text, odd real);
    create index if not exists o_g on odds(game, line, opt);
    create table if not exists players(comp int, player int, team int, name text, stat text, value text, at text, primary key(comp, player, stat));
    create table if not exists absences(game int, player int, team int, name text, reason text, primary key(game, player));
    create table if not exists days(d text primary key);
    create table if not exists calls(book text, at text);
    create table if not exists done(book text, at text);
    create table if not exists books(game int, book text, at text, lines text, primary key(game, book));
    create table if not exists pred(game int, type int, line real, opt int, own real, market real, odd real, at text);
    create index if not exists p_g on pred(game);
    create table if not exists props(game int primary key, at text, data text);
    create table if not exists logs(game int, player int, team int, name text, st int, mins real, a real, b real, c real, d real, primary key(game, player)) without rowid;
    create index if not exists l_t on logs(team);
    create table if not exists refs(game integer primary key, ref int, name text, y1 int, y2 int, r1 int, r2 int, f1 int, f2 int, pen int);
    create table if not exists xg(game integer primary key, hx real, ax real, hs real, as_ real, ht real, at_ real);
    create table if not exists daily(day text primary key, at text, data text);
    create table if not exists logged(game integer primary key);
    create table if not exists meta(k text primary key, v text, at text);
    create table if not exists radar(id text primary key, game int);""")
    return db

def row(g):
    """Τελειωμένος αγώνας -> γραμμή βάσης· None αν δεν παίχτηκε κανονικά."""
    h, a = g["homeCompetitor"], g["awayCompetitor"]
    if g.get("statusGroup") != 4 or h.get("score", -1) < 0 or a.get("score", -1) < 0 or g.get("statusText") in ("Ακυρώθηκε", "Αναβλήθηκε", "Επιδικάζω", "Διακόπηκε", "Νίκη χωρίς αντίπαλο", "Διακοπτόμενο") or "Ret" in (g.get("statusText") or ""): return None
    if g["sportId"] == 3 and "/" in h["name"] + a["name"]: return None      # διπλά
    return (g["id"], g["sportId"], g["startTime"][:16], g["competitionId"], h["id"], h["name"], int(h["score"]), a["id"], a["name"], int(a["score"]))

def save(db, games): db.executemany("insert or replace into games values(?,?,?,?,?,?,?,?,?,?)", [r for r in map(row, games) if r and r[1] in (1, 2, 3)])

def lines(raw):
    out = []
    for l in raw:
        os_ = [{"num": o["num"], "name": o["name"], "odd": o["rate"]["decimal"], "open": (o.get("originalRate") or {}).get("decimal"), "lead": o.get("lead")} for o in l.get("options", []) if (o.get("rate") or {}).get("decimal", 0) > 1]
        if not os_ or len(os_) != len(l["options"]): continue
        x = {"type": l["lineTypeId"], "name": NAMES.get(l["lineTypeId"], l["lineType"]["name"]), "opt": l.get("internalOption"), "options": os_}
        L = model.line_of(x)
        for o in os_:
            if o["name"] in ("Κάτω από", "Πάνω από") and L is not None: o["name"] += " " + model.num(L)
            if o["name"] == "V": o["name"] = x["opt"]
            if o["name"] == "Οχι": o["name"] = "Όχι"
        out.append(x)
    return out

def missing(game):
    names, out = {p["id"]: p.get("name") for p in game.get("members", [])}, []
    for s in ("homeCompetitor", "awayCompetitor"):
        for p in (game[s].get("lineups") or {}).get("members", []):
            if p.get("status") not in (3, 5) or not names.get(p["id"]): continue
            i = p.get("injury") or p.get("suspension") or {}
            back = (i.get("expectedReturn") or "").split()
            out.append({"id": p["id"], "team": game[s]["id"], "name": names[p["id"]], "doubt": p["status"] == 5, "reason": i.get("reason") or "",
                        "back": f"{RETURN[back[0]]} {MONTH[back[1]]}" if len(back) == 3 and back[0] in RETURN and back[1] in MONTH else "",
                        "info": "; ".join(x["text"] for x in p.get("seasonStats", []))})
    return out

def leaders(game):
    out = []
    for c in (game.get("topPerformers") or {}).get("categories", []):
        v = lambda p: p and {"name": p["name"], "stats": [f"{x.get('shortName') or x['name']} {x['value']}" for x in p.get("stats", [])]}
        if c.get("homePlayer") and c.get("awayPlayer"): out.append({"cat": "Πόντοι" if c["name"] == "PPG" else c["name"], "h": v(c["homePlayer"]), "a": v(c["awayPlayer"])})
    return out

def standing(comp, team, sport):
    for s in get("standings/", competitions=comp).get("standings", []):
        t = [{"team": r["competitor"]["id"], "name": r["competitor"]["name"], "pos": r["position"], "gp": r["gamePlayed"], "grp": r.get("groupNum"), "pts": r.get("gamesWon") if sport == 2 else r.get("points"), "dest": r.get("destinationNum")} for r in s.get("rows", [])]
        if any(r["team"] == team for r in t):
            return ([], []) if any(r["pts"] is None or not r["pos"] for r in t) else (sorted(({**r, "pts": int(r["pts"])} for r in t), key=lambda r: r["pos"]), s.get("destinations") or [])
    return [], []

def follow(db, gid, ls, now):
    """Ιστορικό αποδόσεων: γράφει μόνο όταν αλλάζει η τιμή."""
    for l in ls:
        key = f"{l['type']}|{l['opt'] or ''}"
        for o in l["options"]:
            last = db.execute("select odd from odds where game=? and line=? and opt=? order by at desc limit 1", (gid, key, o["num"])).fetchone()
            if not last or last[0] != o["odd"]: db.execute("insert into odds values(?,?,?,?,?)", (gid, key, o["num"], now, o["odd"]))
            h = [list(r) for r in db.execute("select at, odd from odds where game=? and line=? and opt=? order by at", (gid, key, o["num"]))][-24:]
            if len(h) > 1: o["hist"] = h

def log(db, gid, sport):
    """Σύνθεση και επιδόσεις ενός τελειωμένου αγώνα. a-d: πόντοι, ριμπάουντ, ασίστ, τρίποντα ή γκολ, ασίστ, σουτ."""
    game = get("game/", gameId=gid)["game"]; names = {p.get("id"): p.get("name") for p in game.get("members", [])}
    def val(st, t):
        v = str(st.get(t) or ""); n = v.replace("'", "").replace(":", "/").split("/")[0]
        return float(n) if n.replace(".", "", 1).isdigit() else None
    for s in ("homeCompetitor", "awayCompetitor"):
        for p in (game[s].get("lineups") or {}).get("members", []):
            if p.get("status") not in (1, 2, 3, 5) or not names.get(p.get("id")): continue
            st = {x.get("type"): x.get("value") for x in p.get("stats") or []}
            v = [val(st, t) for t in ((1, 2, 17, 18, 9) if sport == 2 else (30, 27, 26, 3, -1))]
            db.execute("insert or replace into logs values(?,?,?,?,?,?,?,?,?,?)", (gid, p["id"], game[s]["id"], names[p["id"]], p["status"], *v))
    if sport == 1: referee.save(db, gid, game)
    db.execute("insert or ignore into logged values(?)", (gid,))

def detail(db, g, now, tables):
    gid, sp = g["id"], g["sportId"]
    h2h = get("games/h2h/", gameId=gid)["game"]
    hist = [x for s in ("homeCompetitor", "awayCompetitor") for x in h2h[s].get("recentGames") or []] + (h2h.get("h2hGames") or [])
    save(db, hist)
    game = get("game/", gameId=gid)["game"]
    if sp == 3: tables[g["competitionId"]] = ([], [])
    if g["competitionId"] not in tables: tables[g["competitionId"]] = standing(g["competitionId"], g["homeCompetitor"]["id"], sp)
    ls = lines(get("bets/lines/", games=gid).get("lines") or [])
    follow(db, gid, ls, now)
    miss = missing(game)
    db.executemany("insert or replace into absences values(?,?,?,?,?)", [(gid, p["id"], p["team"], p["name"], p["reason"]) for p in miss])
    st = get("stats/preGame/", game=gid).get("statistics") or [] if sp == 1 else []
    h, a = g["homeCompetitor"], g["awayCompetitor"]
    cols = {s: {x["name"]: x["value"] for x in st if x["competitorId"] == t} for s, t in (("h", h["id"]), ("a", a["id"]))}
    table, dest = tables[g["competitionId"]]
    return {"id": gid, "sport": sp, "at": g["startTime"][:16], "comp": g["competitionId"], "compName": ", ".join((game.get("competitionDisplayName") or g["competitionDisplayName"]).split(", ")[:-1] + [COMP[g["competitionId"]]]) if g["competitionId"] in COMP else game.get("competitionDisplayName") or g["competitionDisplayName"], "venue": (game.get("venue") or {}).get("name"),
            "home": {"id": h["id"], "name": h["name"], "colors": colors(h)}, "away": {"id": a["id"], "name": a["name"], "colors": colors(a)}, "lines": ls, "missing": miss, "leaders": leaders(game), "table": table, "dest": dest,
            "h2h": [r[:1] + r[2:] for r in map(row, h2h.get("h2hGames") or []) if r],
            "official": next(({"id": x["id"], "name": x["name"]} for x in game.get("officials") or [] if x.get("id") and x.get("name")), None) if sp == 1 else None, "rank": rank(game), "stats": [[k, v, cols["a"][k]] for k, v in cols["h"].items() if k in cols["a"]], "book": "365Scores", "updated": now}

def rank(game):
    """Παγκόσμια κατάταξη των δύο παικτών (τένις), αν είναι στην ίδια λίστα."""
    r = [{x["name"]: x["position"] for x in game[s].get("rankings") or []} for s in ("homeCompetitor", "awayCompetitor")]
    return next(([r[0][k], r[1][k]] for k in r[0] if k in r[1]), None) if game.get("sportId") == 3 else None

def players(db, comp, now):
    st = get("stats/", competitions=comp).get("stats")
    ath = st.get("athletesStats") if isinstance(st, dict) else None
    for t in (ath.get("tables") or []) if isinstance(ath, dict) else []:      # κάποιες διοργανώσεις δεν έχουν στατιστικά παικτών
        db.executemany("insert or replace into players values(?,?,?,?,?,?,?)", [(comp, r["entity"]["id"], r["entity"]["competitorId"], r["entity"]["name"], t["name"], r["stats"][0]["value"], now) for r in t["rows"] if r.get("stats")])

def dump(path, x):
    with open(path + ".tmp", "w", encoding="utf8") as f: json.dump(x, f, ensure_ascii=False, separators=(",", ":"))
    os.replace(path + ".tmp", path)

def colors(t): return [t.get("color"), t.get("awayColor")]

def day_games(d, **q): return get("games/allscores/", startDate=d.strftime("%d/%m/%Y"), endDate=d.strftime("%d/%m/%Y"), **q)

def main_lines(m):
    """Οι κύριες αγορές για τη λίστα: τελικό αποτέλεσμα, ή νικητής/χάντικαπ/σύνολο. Από κάθε αγορά η γραμμή με τις περισσότερες εταιρείες και τις πιο ισορροπημένες τιμές."""
    out = []
    for t in {1: (1,), 2: (33, 35, 34), 3: (60,)}[m["sport"]]:
        ls = [l for l in m["lines"] if l["type"] == t and len(l["options"]) > 1]
        if ls:
            l = max(ls, key=lambda l: (min(len(o.get("books", [])) for o in l["options"]), -abs(l["options"][0]["market"] - .5)))
            out.append({"type": t, "name": l["name"], "opt": l["opt"], "options": [{k: o[k] for k in ("num", "name", "lead", "odd", "market", "books") if o.get(k) is not None} for o in l["options"]]})
    return out

def main(out):
    os.makedirs(out + "/m", exist_ok=True)
    db, now = opened(out + "/base.sqlite"), datetime.now(ATH)
    stamp, today, errors = now.isoformat(timespec="minutes"), now.date(), []
    index, todo, comps, lands = [], [], {}, {}
    for i in range(3):
        j = day_games(today + timedelta(i), showOdds="true")
        sports = {s["id"]: s["name"] for s in j["sports"]}
        comps.update({c["id"]: c for c in j["competitions"]}); lands.update({c["id"]: c for c in j.get("countries", [])})
        for g in j["games"]:
            h, a = g["homeCompetitor"], g["awayCompetitor"]
            od, c = g.get("odds") or {}, comps[g["competitionId"]]
            land = lands.get(c.get("countryId")) or {}
            index.append({"id": g["id"], "sport": g["sportId"], "sn": sports.get(g["sportId"], ""), "at": g["startTime"][:16], "comp": COMP.get(c["id"]) or c.get("name") or g["competitionDisplayName"], "ci": c["id"], "cn": land.get("name", ""), "cs": land.get("nameForURL", ""), "tp": -1 if c.get("countryId") == 13 else TOP.index(c["id"]) if c["id"] in TOP else 99, "rank": comps[g["competitionId"]].get("popularityRank", 0), "gr": comps[g["competitionId"]].get("countryId") == 13,
                          "hi": h["id"], "ai": a["id"], "h": h["name"], "a": a["name"], "hc": colors(h), "ac": colors(a), "hs": h.get("score"), "as": a.get("score"), "st": g.get("statusGroup"), "odds": [o["rate"]["decimal"] for o in od.get("options", []) if o.get("rate")]})
            if g["sportId"] in (1, 2, 3) and g.get("statusGroup") == 2 and od and not (g["sportId"] == 3 and "/" in h["name"] + a["name"]): todo.append(g)
        save(db, j["games"])
    def prio(g):
        c = comps[g["competitionId"]]
        return (c.get("countryId") != 13, TOP.index(c["id"]) if c["id"] in TOP else 99, -c.get("popularityRank", 0), g["startTime"])
    todo.sort(key=prio); seen = {}
    for g in todo: seen[g["competitionId"]] = g["nth"] = seen.get(g["competitionId"], 0) + 1
    todo = [g for g in todo if g["competitionId"] in TOP or comps[g["competitionId"]].get("countryId") == 13 or g["nth"] <= (8 if g["sportId"] == 3 else 4)]
    # μισά ποδόσφαιρο, μισά μπάσκετ, ώστε καμία μέρα να μη χάνεται το ένα άθλημα
    picked = [g for s in (1, 2, 3) for g in [g for g in todo if g["sportId"] == s][:DEEP // (5 if s == 3 else 2)]]
    if os.environ.get("REFRESH"): db.execute("delete from done where book=?", (os.environ["REFRESH"],))      # χειροκίνητη ανανέωση μιας εταιρείας
    if os.environ.get("JOJAPI_KEY") and any(books.due(db, b, now) for b in books.BOOKS):
        want = {g["id"]: g["sportId"] for g in picked if g["sportId"] != 3}; en = {1: [], 2: []}      # οι εταιρείες γράφουν αγγλικά ονόματα
        for i in range(3):
            for g in day_games(today + timedelta(i), sports="1,2", langId=1)["games"]:
                if g["id"] in want: en[want[g["id"]]].append((g["id"], datetime.fromisoformat(g["startTime"]), g["homeCompetitor"]["name"], g["awayCompetitor"]["name"]))
        books.update(db, en, now, errors)
    for t in ("books", "props"): db.execute(f"delete from {t} where at<?", ((now - timedelta(4)).isoformat(),))
    tables, deep = {}, []
    start = time.monotonic(); late = lambda minutes: time.monotonic() - start > minutes * 60      # αργή πηγή: κρατάμε ό,τι προλάβαμε
    for g in picked:
        if late(12): errors.append("όριο χρόνου στις αναλύσεις"); break
        try: deep.append(detail(db, g, stamp, tables))
        except Exception as e: errors.append(f"{g['id']}: {type(e).__name__} {str(e)[:80]}")
    old = {r[0] for r in db.execute("select d from days")}
    todo_days = [d for d in (today - timedelta(i) for i in range(1, HISTORY)) if d.isoformat() not in old][:BACK_DAYS]
    for d in todo_days:
        if late(16): errors.append("όριο χρόνου στις παλιές ημέρες"); break
        try:
            save(db, day_games(d, sports="1,2").get("games", []))
            if d < today - timedelta(1): db.execute("insert or ignore into days values(?)", (d.isoformat(),))   # το χθες ξαναδιαβάζεται, για αγώνες που τέλειωσαν αργά
        except Exception as e: errors.append(f"{d}: {type(e).__name__}")
    for d in [d for d in (today - timedelta(i) for i in range(1, HISTORY)) if "t" + d.isoformat() not in old][:BACK_DAYS * 4]:      # το τένις μπήκε αργότερα, έχει δικό του ημερολόγιο
        if late(18): errors.append("όριο χρόνου στο τένις"); break
        try:
            save(db, day_games(d, sports=3).get("games", []))
            if d < today - timedelta(1): db.execute("insert or ignore into days values(?)", ("t" + d.isoformat(),))
        except Exception as e: errors.append(f"τένις {d}: {type(e).__name__}")
    for c in sorted({g["competitionId"] for g in picked if g["sportId"] != 3}, key=lambda c: db.execute("select coalesce(max(at),'') from players where comp=?", (c,)).fetchone()[0])[:8]:
        try: players(db, c, stamp)
        except Exception as e: errors.append(f"παίκτες {c}: {type(e).__name__} {e} γραμμή {e.__traceback__.tb_next.tb_lineno}")
    have_props = {r[0] for r in db.execute("select game from props")}
    want_logs = LOGC | {g["competitionId"]: g["sportId"] for g in picked if g["id"] in have_props}      # και όπου η Superbet δίνει παίκτες
    todo_logs = db.execute(f"select id, comp from games where comp in ({','.join(map(str, want_logs))}) and at>? and id not in (select game from logged) order by at desc limit ?", ((now - timedelta(80)).isoformat()[:16], int(os.environ.get("LOGS", 700)))).fetchall()
    for gid, c in todo_logs:
        if late(22): errors.append("όριο χρόνου στις συνθέσεις"); break
        try: log(db, gid, want_logs[c])
        except Exception as e: errors.append(f"σύνθεση {gid}: {type(e).__name__} {str(e)[:60]}")
    # διαιτητές: όλη η χρονιά, στις κορυφαίες διοργανώσεις και όπου έχει ήδη οριστεί διαιτητής σε επόμενο αγώνα
    comps = {c for c in TOP if c not in (569, 103, 14, 19, 27, 38)} | {c for c, s in want_logs.items() if s == 1} | {m["comp"] for m in deep if m.get("official")}
    old_refs = db.execute(f"select id from games where sport=1 and comp in ({','.join(map(str, comps))}) and at>? and id not in (select game from refs) order by at desc limit ?", ((now - timedelta(HISTORY)).isoformat()[:16], int(os.environ.get("LOGS", 1800)))).fetchall()
    for (gid,) in old_refs:
        if late(24): errors.append("όριο χρόνου στους διαιτητές"); break
        try: referee.save(db, gid, get("game/", gameId=gid)["game"])
        except Exception as e: errors.append(f"διαιτητής {gid}: {type(e).__name__} {str(e)[:60]}")
    # xG: πρώτα οι κορυφαίες, μετά όσες έχουν αγώνες αυτές τις ημέρες
    soccer = [c for c in TOP if c not in (569, 103, 14, 19, 27, 38)]; soccer += sorted({m["comp"] for m in deep if m["sport"] == 1} - set(soccer)) + sorted(comps - set(soccer) - {m["comp"] for m in deep})
    got = xg.collect(db, get, soccer, (now - timedelta(HISTORY)).isoformat()[:16], int(os.environ.get("XG", 1500)), lambda: late(30), errors)
    print("xG: νέοι", got, "σύνολο", db.execute("select count(hx) from xg").fetchone()[0], "διοργανώσεις", db.execute("select count(distinct g.comp) from xg x join games g on g.id=x.game where x.hx is not null").fetchone()[0])
    book = referee.Book(db)
    for m in deep:
        o = m.pop("official", None)
        if o: m["ref"] = book.match(o, m["at"], m["home"]["id"], m["away"]["id"])
    dump(out + "/refs.json", book.all())
    # ποιος παίζει πού, για δελτία που γράφουν μόνο τον παίκτη
    who, plays = {}, {t for g in index for t in (g["hi"], g["ai"])}
    for t, n in db.execute("select distinct l.team, l.name from logs l join games g on g.id=l.game where g.at>? and l.name is not null", ((now - timedelta(60)).isoformat()[:16],)):
        if t in plays: who.setdefault(t, []).append(n)
    dump(out + "/who.json", who)
    print("διαιτητές:", len(book.by), "αγώνες:", sum(map(len, book.by.values())), "ορισμένοι σήμερα:", sum("ref" in m for m in deep), "από", sum(m["sport"] == 1 for m in deep), "έλεγχος:", referee.check(db))
    db.execute("delete from logs where game in (select id from games where at<?)", ((now - timedelta(200)).isoformat()[:16],))
    db.commit()
    # έλεγχοι σε παλιούς αγώνες, μία φορά την εβδομάδα (ή κάθε φορά όσο μαζεύονται ακόμη οι συνθέσεις)
    fresh = (now - timedelta(7)).isoformat()
    if db.execute("select v from meta where k='version'").fetchone() != (model.VERSION,):
        db.execute("delete from meta"); db.execute("insert into meta values('version',?,?)", (model.VERSION, now.isoformat()))
    for s in (1, 2, 3):
        for k, fn in ((f"check{s}", track.check), (f"miss{s}", track.absences)):
            r = db.execute("select at from meta where k=?", (k,)).fetchone()
            if s == 3 and fn is track.absences or r and r[0] > fresh and not (fn is track.absences and len(todo_logs) > 50): continue
            v = fn(db, s)
            if v: db.execute("insert or replace into meta values(?,?,?)", (k, json.dumps(v), now.isoformat())); print(k, {a: b for a, b in v.items() if a != "bins"})
    r = db.execute("select v,at from meta where k='xg'").fetchone(); have = db.execute("select count(hx) from xg").fetchone()[0]
    if not r or r[1] < fresh or have > json.loads(r[0])["all"] + 800:      # ξανά κάθε εβδομάδα ή όταν μαζευτούν αρκετοί καινούριοι
        v = track.xg_help(db)
        if v: db.execute("insert or replace into meta values('xg',?,?)", (json.dumps(v), now.isoformat())); print("xG έλεγχος", v); r = (json.dumps(v),)
    use = json.loads(r[0]) if r else {}
    done, ready = set(), []
    for s in (1, 2, 3):
        gs = db.execute("select id,at,comp,hid,home,hs,aid,away,as_ from games where sport=? and at>?", (s, (now - timedelta(HISTORY)).isoformat()[:16])).fetchall()
        rt, by = model.rate(s, gs, now.replace(tzinfo=None), *((track.xgs(db), use["w"]) if s == 1 and use.get("on") else ())), {}
        for g in gs: by.setdefault(g[3], []).append(g); by.setdefault(g[6], []).append(g)
        r = db.execute("select v from meta where k=?", (f"miss{s}",)).fetchone(); r = json.loads(r[0]) if r else {}
        squads = track.Squads(db, s) if r.get("on") else None
        def fix(m, exp):
            L = [squads.lost(m[t]["id"], m["at"], {p["id"]: .5 if p["doubt"] else 1 for p in m["missing"] if p["team"] == m[t]["id"]}) for t in ("home", "away")]
            if None in L: return exp
            m["adj"] = True; return track.adjust(s, exp, r["beta"], *L)
        for m in (m for m in deep if m["sport"] == s):
            model.analyse(m, list({g[0]: g for t in ("home", "away") for g in by.get(m[t]["id"], [])}.values()), rt, fix if squads else None)
            books.attach(db, m); books.people(db, m); track.record(db, m, stamp); ready.append(m)
            m["table"] = [r for r in m["table"] if r["team"] in (m["home"]["id"], m["away"]["id"])]; m.pop("dest")
            dump(f"{out}/m/{m['id']}.json", m); done.add(m["id"])
    db.commit()
    daily.make(db, ready, now); db.commit(); dump(out + "/daily.json", daily.export(db, now))
    dump(out + "/track.json", track.summary(db)); dump(out + "/gaps.json", track.gaps(ready))
    live = {g["id"] for g in index}
    for f in os.listdir(out + "/m"):
        if int(f.split(".")[0]) not in live: os.remove(f"{out}/m/{f}")
    have = {int(f.split(".")[0]) for f in os.listdir(out + "/m")}
    for g in index:
        g["deep"] = g["id"] in have
        if g["deep"]:
            with open(f"{out}/m/{g['id']}.json", encoding="utf8") as fp: g["ml"] = main_lines(json.load(fp))
    q = lambda s: db.execute(s).fetchone()[0]
    base = {"games": q("select count(*) from games"), "teams": q("select count(*) from (select hid from games where sport<3 union select aid from games where sport<3)"), "players": q("select count(distinct player) from logs"), "odds": q("select count(*) from odds"), "days": q("select count(*) from days where d not like 't%'"), "tennis": q("select count(*) from days where d like 't%'"), "logs": q("select count(*) from logged"), "target": HISTORY - 1}
    if picked and not done: sys.exit("Καμία ανάλυση: " + "; ".join(errors[:5]))      # κρατάμε τα προηγούμενα αρχεία
    dump(out + "/index.json", {"updated": stamp, "base": base, "games": sorted(index, key=lambda g: (g["at"], g["id"]))})
    print(base, "αναλύσεις:", len(done), "σφάλματα:", errors[:10])

if __name__ == "__main__": main(sys.argv[1])
