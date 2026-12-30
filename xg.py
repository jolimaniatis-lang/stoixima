"""Αναμενόμενα γκολ (xG) και σουτ παλιών αγώνων ποδοσφαίρου. Μαζεύονται σταδιακά, από τις κορυφαίες διοργανώσεις προς τις υπόλοιπες."""
IDS, TRY = (76, 3, 4), 8      # xG, σουτ, σουτ στην εστία· μετά από 8 αγώνες χωρίς xG η διοργάνωση θεωρείται ότι δεν το έχει

def parse(st, h, a):
    """Απάντηση game/stats -> (xG γηπ., φιλ., σουτ γηπ., φιλ., στην εστία γηπ., φιλ.), None όπου λείπει."""
    V = {(x.get("id"), x.get("competitorId")): x.get("value") for x in st or []}
    def n(v):
        try: v = float(str(v).replace(",", ".")); return v if 0 <= v < 100 else None
        except ValueError: return None
    out = []
    for i in IDS:
        p = n(V.get((i, h))), n(V.get((i, a))); out += p if None not in p else (None, None)
    return tuple(out)

def todo(db, comps, since, limit):
    """Οι νεότεροι αγώνες που δεν έχουμε, με τη σειρά των διοργανώσεων. Όσες δεν δίνουν xG μένουν έξω."""
    none = {c for c, n, k in db.execute("select g.comp,count(*),count(x.hx) from xg x join games g on g.id=x.game group by g.comp") if n >= TRY and not k}
    out = []
    for c in comps:
        if c in none or len(out) >= limit: continue
        out += db.execute("select id,comp,hid,aid from games where sport=1 and comp=? and at>? and id not in (select game from xg) order by at desc limit ?", (c, since, limit - len(out))).fetchall()
    return out

def collect(db, get, comps, since, limit, late, errors):
    bad, n = {}, 0
    for gid, c, h, a in todo(db, comps, since, limit):
        if bad.get(c, 0) >= TRY: continue
        if late(): errors.append("όριο χρόνου στα xG"); break
        try: v = parse(get("game/stats/", games=gid).get("statistics"), h, a)
        except Exception as e: errors.append(f"xG {gid}: {type(e).__name__} {str(e)[:60]}"); continue
        db.execute("insert or replace into xg values(?,?,?,?,?,?,?)", (gid, *v)); n += 1
        bad[c] = bad.get(c, 0) + 1 if v[0] is None else -10 ** 6
        if n % 200 == 0: db.commit()
    return n
