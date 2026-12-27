"""python3 tests/backtest.py data/base.sqlite — πόσο καλά προβλέπει η εκτίμηση αγώνες που δεν έχει δει. Μικρότερο log loss = καλύτερα."""
import math, os, sqlite3, sys
from datetime import datetime, timedelta
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import model
db = sqlite3.connect(sys.argv[1])
def run(sport, weeks=range(4)):
    gs = db.execute("select id,at,comp,hid,home,hs,aid,away,as_ from games where sport=? order by at", (sport,)).fetchall()
    end, P, B, cal = model.day(gs[-1][1]), [], [], {}
    for w in weeks:
        t0 = end - timedelta(7 * (w + 1)); past = [g for g in gs if model.day(g[1]) < t0]
        r = model.Ratings(sport, past, t0)
        n = len(past); b = [sum(g[5] > g[8] for g in past) / n, sum(g[5] == g[8] for g in past) / n, sum(g[5] < g[8] for g in past) / n]
        for g in (g for g in gs if t0 <= model.day(g[1]) < t0 + timedelta(7) and g[2] != 570):
            e = r.expect(g[2], g[3], g[6])
            if not e or (sport == 2 and g[5] == g[8]): continue
            ln = {"type": 1 if sport == 1 else 33}
            p = [model.own_prob(sport, ln, {"num": k}, e) for k in ((1, 2, 3) if sport == 1 else (1, 2))]
            i = 0 if g[5] > g[8] else len(p) - 1 if g[5] < g[8] else 1
            P.append(-math.log(max(p[i], 1e-6))); q = b if sport == 1 else [b[0] / (b[0] + b[2]), b[2] / (b[0] + b[2])]; B.append(-math.log(q[i]))
            c = cal.setdefault(int(p[0] * 10), [0, 0, 0]); c[0] += p[0]; c[1] += i == 0; c[2] += 1
    return len(P), sum(P) / len(P), sum(B) / len(B), {k * 10: (round(v[0] / v[2], 2), round(v[1] / v[2], 2), v[2]) for k, v in sorted(cal.items())}
if __name__ == "__main__":
    for s in (1, 2):
        n, p, b, c = run(s); print({1: "ποδόσφαιρο", 2: "μπάσκετ"}[s], "αγώνες", n, "δικό μας", round(p, 4), "απλός μέσος όρος", round(b, 4)); print("  εκτίμηση -> πραγματικό:", c)
