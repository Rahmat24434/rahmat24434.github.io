# Menyusun admin/berat.json dari hasil berat.cjs
import json,datetime,sys
d=json.load(open('/home/claude/work/berat_0.json'))
d={k:v for k,v in d.items() if len(v)==5 and v[0]>0}
per={}; K=json.load(open('/home/claude/hub/aset/katalog.json'))
for k,v in d.items(): per.setdefault(k.split('/')[1] or 'depan',[]).append(v)
rt=lambda x:[round(sum(v[0] for v in x)/len(x)),round(sum(v[1] for v in x)/len(x)),round(sum(v[3] for v in x)/len(x))]
mx=[max(v[i] for v in d.values()) for i in (0,1,3)]
skor=lambda v:v[0]/mx[0]+v[1]/mx[1]+v[3]/mx[2]
o={'tgl':datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).strftime('%Y-%m-%dT%H:%M'),'n':len(d),'semua':rt(list(d.values())),'rata':{k:rt(v) for k,v in per.items()},
   'berat':[[k,v[0],v[1],v[3],K.get(k,[''])[0]] for k,v in sorted(d.items(),key=lambda x:-skor(x[1]))[:20]]}
json.dump(o,open('/home/claude/hub/admin/berat.json','w'),separators=(',',':'),ensure_ascii=False)
print(o['n'],o['semua'],o['rata']); [print(x) for x in o['berat'][:14]]
