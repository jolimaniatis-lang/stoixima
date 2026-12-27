import sqlite3,json,collections,books,collect,random
from datetime import datetime,timedelta
g=collect.get
def sh(x,d=0):
    if isinstance(x,dict): return {k:sh(v,d+1) if d<3 else type(v).__name__ for k,v in list(x.items())[:40]}
    if isinstance(x,list): return [len(x)]+[sh(v,d+1) for v in x[:1]]
    return str(x)[:40]
today=datetime.now(collect.ATH).date()
import traceback
try:
    # 2. τένις
    tn=[]
    for i in range(3):
        j=collect.day_games(today+timedelta(i),sports=3,showOdds='true'); cs={c['id']:c['name'] for c in j['competitions']}
        print('TEN',i,len(j['games']),collections.Counter((cs.get(x['competitionId']),bool(x.get('odds'))) for x in j['games']).most_common(15)); tn+=j['games']
    for back in (15,45,60,110,200):
        j=collect.day_games(today-timedelta(back),sports=3)
        if 'games' not in j: print('TENB κενό',back,list(j)); continue
        f=[x for x in j['games'] if x.get('statusGroup')==4]
        cs={c['id']:(c['name'],c.get('popularityRank')) for c in j['competitions']}
        print('TENB',back,len(f),collections.Counter(cs.get(x['competitionId']) for x in f).most_common(6)); 
        if f: print(json.dumps(sh(f[0]),ensure_ascii=False)[:2500])
    tn=[x for x in tn if x.get('odds')][:3]
    for x in tn:
        print('LINES',x['id'],x['homeCompetitor']['name'],x['awayCompetitor']['name'],[(l['type'],l['name'],l['opt'],[(o['num'],o['name'],o.get('lead')) for o in l['options']]) for l in collect.lines(g('bets/lines/',games=x['id']).get('lines') or [])])
    if tn:
        x=tn[0]; print('ODDS παλιό',0); h=g('games/h2h/',gameId=x['id'])['game']; print('H2H',{s:len(h[s].get('recentGames') or []) for s in ('homeCompetitor','awayCompetitor')},len(h.get('h2hGames') or []))
        q=g('game/',gameId=x['id'])['game']; print('GAME',json.dumps(sh(q),ensure_ascii=False)[:3000])
        print('PRE',json.dumps(sh(g('stats/preGame/',game=x['id'])),ensure_ascii=False)[:1200])

except Exception: traceback.print_exc()
try:
    # 3. αγορές παικτών: μόνο δομή, χωρίς τιμές
    for sp in (2,1):
        d=books.fetch('superbet',sp); c=collections.Counter(); ex={}
        for e in d:
            for m in e.get('markets',[]):
                k=(m['id'],m.get('name')); c[k]+=1
                if k not in ex and m.get('odds'): s=m['odds'][0]; ex[k]=({a:b for a,b in s.items() if a not in('price','metadata')},s['metadata'],len(m['odds']))
        print('SB',sp,len(d),'keys',list(d[0]),list(d[0]['fixture']),list(d[0]['markets'][0]))
        for k,n in c.most_common(400):
            t=str(k)+json.dumps(ex.get(k),ensure_ascii=False)
            print('MK',n,k); 
            if any(w in t.lower() for w in ('player','scor','παίκτ','σκόρ','point','rebound','assist')): print('   EX',str(ex.get(k))[:600])

except Exception: traceback.print_exc()
try:
    # 4. στατιστικά παικτών: ονόματα κατηγοριών
    for comp in (103,569,7):
        st=g('stats/',competitions=comp)['stats']; print('PS',comp,[(t['name'],len(t['rows'])) for t in st['athletesStats']['tables']])


except Exception: traceback.print_exc()
try:
    print('--- συλλογή απουσιών'); out=[]
    import time; t0=time.time()
    for back in range(1,75):
        for sp,comps in ((2,(103,569)),(1,(7,11,17,25,35))):
            if time.time()-t0>1300: break
            try: gs=collect.day_games(today-timedelta(back),sports=sp).get('games',[])
            except Exception: continue
            for x in gs:
                if x.get('statusGroup')!=4 or x['competitionId'] not in comps: continue
                try: q=g('game/',gameId=x['id'])['game']
                except Exception: continue
                names={p['id']:p.get('name') for p in q.get('members',[])}
                out.append([x['id'],sp]+[[[p['id'],p.get('status'),"; ".join(z['text'] for z in p.get('seasonStats',[]))] for p in (q[k].get('lineups') or {}).get('members',[]) if p.get('status') in (1,2,3,5)] for k in ('homeCompetitor','awayCompetitor')])
    json.dump(out,open('abs.json','w'),ensure_ascii=False); print('ABSN',len(out),collections.Counter(x[1] for x in out))

except Exception: traceback.print_exc()
