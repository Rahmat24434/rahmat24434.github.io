import sys; sys.path.insert(0,'/home/claude/tabalong/seni3')
import orang_kemas as O, mampat, json, numpy as np, os
R='/home/claude/tabalong/data/orang3/'; J=json.load(open('/home/claude/tabalong/keluar/jaring/daftar.json'))['o']; mx=0
for n in ('acil','utuh','kucing','sapi','polisi','galuh','tari','enggang'):
    j=json.load(open(R+n+'.json')); b=open(R+n+'.bin','rb').read(); v,nf=j['v'],len(j['f']); c,P,N,tn,H=O.rapikan(np.frombuffer(b,'u1',v*4).reshape(-1,4), np.frombuffer(b,'u2',v*nf*4,v*4).reshape(nf,v,4)[:,:,:3]/65535*np.array(j['d'])+np.array(j['a']), np.frombuffer(b,'u2',j['t']*3,v*4+v*nf*8).reshape(-1,3)); T=np.concatenate(H).reshape(-1); e=J[n]; V=e['v']
    F=np.frombuffer(open('/tmp/bk/'+n+'.of','rb').read(),'u2').reshape(nf,V,4); I=np.frombuffer(open('/tmp/bk/'+n+'.oi','rb').read(),'u2'); K=np.frombuffer(open('/tmp/bk/'+n+'.ok','rb').read(),'u1'); assert len(I)==len(T),(len(I),len(T))
    d=np.abs(F[:,I,:3]*e['s']+np.array(j['a'])-P[:,T]).max(); w=O.okt(N); assert (F[:,I,3]&255==w[:,T,0]).all() and (F[:,I,3]>>8==w[:,T,1]).all() and (K[I]==tn[T]).all(); mx=max(mx,d); print(n,'cocok, selisih',round(d*1000,2),'mm')
