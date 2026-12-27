"""python3 tests/backtest.py data/base.sqlite: πόσο καλά προβλέπει η εκτίμηση αγώνες που δεν έχει δει, και αν βοηθούν οι απουσίες. Μικρότερο loss = καλύτερα."""
import os, sqlite3, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import track
db = sqlite3.connect(sys.argv[1])
for s, n in ((1, "ποδόσφαιρο"), (2, "μπάσκετ"), (3, "τένις")):
    print(n, track.check(db, s))
    if s < 3: print("  απουσίες", track.absences(db, s))
