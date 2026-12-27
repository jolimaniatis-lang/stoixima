import json,collections,collect,traceback,time
from datetime import datetime,timedelta
g=collect.get; today=datetime.now(collect.ATH).date(); T0=time.time()
def sh(x,d=0):
    if isinstance(x,dict): return {k:sh(v,d+1) if d<3 else type(v).__name__ for k,v in list(x.items())[:45]}
    if isinstance(x,list): return [len(x)]+[sh(v,d+1) for v in x[:1]]
    return str(x)[:40]
P=lambda t,x,n=2500: print(t,json.dumps(x,ensure_ascii=False)[:n])
try:
    j=collect.day_games(today-timedelta(2),sports=2); x=[x for x in j['games'] if x['competitionId']==103][0]
    q=g('game/',gameId=x['id'])['game']; mem=q['homeCompetitor']['lineups']['members']
    P('BOXP',next(p for p in mem if p.get('status')==1)); P('BOXM',q['members'][:2],600); P('MISS',[p for p in mem if p.get('status')==3][:1])
except Exception: traceback.print_exc()
ten=[]
try:
    for back in range(12,372,1):
        if time.time()-T0>420: print('όριο τένις',back); break
        try: j=collect.day_games(today-timedelta(back),sports=3)
        except Exception as e: print('T',back,e); continue
        gs=j.get('games') or []; cs={c['id']:c for c in j.get('competitions') or []}
        for x in gs:
            h,a=x.get('homeCompetitor'),x.get('awayCompetitor')
            if not h or not a or x.get('statusGroup')!=4: continue
            c=cs.get(x['competitionId'],{}); ten.append([x['id'],x['startTime'][:16],x['competitionId'],c.get('name'),h.get('id'),h.get('name'),h.get('score'),a.get('id'),a.get('name'),a.get('score'),x.get('statusText'),x.get('winner'),h.get('isWinner')])
        if back in (45,): P('TG',sh(gs[0]) if gs else 0)
    print('TN',len(ten),len({t[4] for t in ten}),collections.Counter(t[10] for t in ten).most_common(12),collections.Counter(t[3] for t in ten).most_common(25))
except Exception: traceback.print_exc()
json.dump(ten,open('ten.json','w'),ensure_ascii=False)
out=[]; bad=0
for back in range(1,80):
    if time.time()-T0>1560: print('όριο',back); break
    for sp,comps in ((2,(103,569)),(1,(7,11,17,25,35))):
        try: gs=collect.day_games(today-timedelta(back),sports=sp).get('games') or []
        except Exception: continue
        for x in gs:
            if x.get('statusGroup')!=4 or x['competitionId'] not in comps: continue
            try:
                q=g('game/',gameId=x['id'])['game']; r=[x['id'],sp]
                for k in ('homeCompetitor','awayCompetitor'):
                    r.append([[p.get('id'),p.get('status'),"; ".join(z.get('text','') for z in p.get('seasonStats') or []),[(s.get('type'),s.get('value')) for s in p.get('stats') or []] if sp==2 else []] for p in (q[k].get('lineups') or {}).get('members',[]) if p.get('status') in (1,2,3,5)])
                out.append(r)
            except Exception as e: bad+=1
json.dump(out,open('abs.json','w'),ensure_ascii=False); print('ABSN',len(out),'bad',bad,collections.Counter(x[1] for x in out))
