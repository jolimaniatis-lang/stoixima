import sqlite3,json,collections,books,collect,random
from datetime import datetime,timedelta
g=collect.get
def sh(x,d=0):
    if isinstance(x,dict): return {k:sh(v,d+1) if d<3 else type(v).__name__ for k,v in list(x.items())[:40]}
    if isinstance(x,list): return [len(x)]+[sh(v,d+1) for v in x[:1]]
    return str(x)[:40]
# 1. απουσίες παλιών αγώνων
today=datetime.now(collect.ATH).date()
for sp,comps in ((2,(103,569)),(1,(7,11,17))):
    for back in (2,8,30,90):
        gs=[x for x in collect.day_games(today-timedelta(back),sports=sp)['games'] if x.get('statusGroup')==4 and x['competitionId'] in comps][:3]
        for x in gs:
            try:
                q=g('game/',gameId=x['id'])['game']; m=collect.missing(q)
                mem=(q['homeCompetitor'].get('lineups') or {}).get('members',[])
                print('ABS',sp,back,x['competitionId'],x['id'],'missing',len(m),'members',len(mem),collections.Counter((p.get('status'),p.get('statusText')) for p in mem),m[:1])
            except Exception as e: print('ABS err',e)
# 2. τένις
tn=[]
for i in range(3):
    j=collect.day_games(today+timedelta(i),sports=3,showOdds='true'); cs={c['id']:c['name'] for c in j['competitions']}
    print('TEN',i,len(j['games']),collections.Counter((cs.get(x['competitionId']),bool(x.get('odds'))) for x in j['games']).most_common(15)); tn+=j['games']
for back in (1,20,60,200):
    j=collect.day_games(today-timedelta(back),sports=3); f=[x for x in j['games'] if x.get('statusGroup')==4]
    cs={c['id']:(c['name'],c.get('popularityRank')) for c in j['competitions']}
    print('TENB',back,len(f),collections.Counter(cs.get(x['competitionId']) for x in f).most_common(6)); 
    if f: print(json.dumps(sh(f[0]),ensure_ascii=False)[:2500])
tn=[x for x in tn if x.get('odds')][:3]
for x in tn:
    print('LINES',x['id'],x['homeCompetitor']['name'],x['awayCompetitor']['name'],[(l['type'],l['name'],l['opt'],[(o['num'],o['name'],o.get('lead')) for o in l['options']]) for l in collect.lines(g('bets/lines/',games=x['id']).get('lines') or [])])
if tn:
    x=tn[0]; h=g('games/h2h/',gameId=x['id'])['game']; print('H2H',{s:len(h[s].get('recentGames') or []) for s in ('homeCompetitor','awayCompetitor')},len(h.get('h2hGames') or []))
    q=g('game/',gameId=x['id'])['game']; print('GAME',json.dumps(sh(q),ensure_ascii=False)[:3000])
    print('PRE',json.dumps(sh(g('stats/preGame/',game=x['id'])),ensure_ascii=False)[:1200])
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
# 4. στατιστικά παικτών: ονόματα κατηγοριών
for comp in (103,569,7):
    st=g('stats/',competitions=comp)['stats']; print('PS',comp,[(t['name'],len(t['rows'])) for t in st['athletesStats']['tables']])
