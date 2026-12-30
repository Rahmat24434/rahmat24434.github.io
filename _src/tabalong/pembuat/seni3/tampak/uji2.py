import sys; sys.argv=[sys.argv[0]]+sys.argv[1:]
import numpy as np,json
src=open('uji.py').read().split("R='/home")[0]; exec(src); R='/home/claude/tabalong/data/tiga/'
for n in sys.argv[1:]:
    j=json.load(open(R+n+'.json')); b=open(R+n+'.bin','rb').read(); nv,t,l=j['v'],j['t'],j.get('l',0); ps=np.frombuffer(b,'<u2',nv*4).reshape(-1,4); o=nv*4*2+nv*4*3+(nv*8 if l else 0); o+=(-o)%4; T=np.frombuffer(b[o:],'<u4' if (len(b)-o)//(t*3)==4 else '<u2',t*3).reshape(-1,3); P=ps[:,:3]/65535*np.array(j['d']); r=np.hypot(j['d'][0],j['d'][1])/2; dk=26+r*2.2; k=[]
    for f in (1,2.5,6): 
        c,to,N=lihat(P,T,dk*f/844,[1,8,22],24); s=np.sort(to)[::-1]; cu=np.cumsum(s)/s.sum(); k.append((f,[int(np.searchsorted(cu,q)+1) for q in (.9,.95,.97,.98,.99)],'px/arah',round(s.sum()/72)))
    print(n,'t',t,'j lama',j['j'],k)
