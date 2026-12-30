import sys,numpy as np,json,meshoptimizer as M,time
src=open('uji.py').read().split("R='/home")[0]; exec(src); R='/home/claude/tabalong/data/tiga/'
def muat(n):
    j=json.load(open(R+n+'.json')); b=open(R+n+'.bin','rb').read(); nv,t,l=j['v'],j['t'],j.get('l',0); ps=np.frombuffer(b,'<u2',nv*4).reshape(-1,4); nm=np.frombuffer(b[nv*8:],'i1',nv*4).reshape(-1,4); wn=np.frombuffer(b[nv*12:],'u1',nv*4).reshape(-1,4); bh=np.frombuffer(b[nv*16:],'u1',nv*4).reshape(-1,4); o=nv*20+(nv*8 if l else 0); o+=(-o)%4; T=np.frombuffer(b[o:],'<u4' if (len(b)-o)//(t*3)==4 else '<u2',t*3).reshape(-1,3).astype('u4'); return j,ps[:,:3]/65535*np.array(j['d']),nm,wn,bh,T
def sed(T,P,e,A=None,wt=None,opt=0,tgt=0):
    I=T.reshape(-1).astype('u4').copy(); d=np.zeros_like(I); er=np.zeros(1,'f4'); V=P.astype('f4').copy()
    op=M.SIMPLIFY_ERROR_ABSOLUTE|opt
    k=M.simplify(d,I,V,target_index_count=tgt,target_error=e,options=op,result_error=er) if A is None else M.simplify_with_attributes(d,I,V,A.astype('f4').copy(),np.array(wt,'f4'),target_index_count=tgt,target_error=e,options=op,result_error=er)
    return d[:k].reshape(-1,3),float(er[0])
if __name__=='__main__':
    for n in sys.argv[1:]:
        j,P,nm,wn,bh,T=muat(n); r=np.hypot(j['d'][0],j['d'][1])/2; dk=26+r*2.2; out=[]
        for f in (1,2.5,6):
            s=dk*f/844; c,to,N=lihat(P,T,s,[1,8,22],24); V=T[to>0]; a,e=sed(V,P,s*.7,opt=M.SIMPLIFY_PRUNE); b_,e2=sed(V,P,s*1.2,opt=M.SIMPLIFY_PRUNE); c2,t2,_=lihat(P,b_,s,[1,8,22],24); q=np.sort(t2)[::-1]; cu=np.cumsum(q)/q.sum(); out.append((f,'tampak',len(V),'e.7',len(a),'e1.2',len(b_),'97%',int(np.searchsorted(cu,.97)+1),'99%',int(np.searchsorted(cu,.99)+1)))
        print(n,len(T),j['j'],*out,sep='\n   ')
