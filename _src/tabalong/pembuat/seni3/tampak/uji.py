import ctypes,json,numpy as np,sys,time
Lb=ctypes.CDLL('./tampak.so'); f32=np.ctypeslib.ndpointer('f4',flags='C'); u32=np.ctypeslib.ndpointer('u4',flags='C'); i32=np.ctypeslib.ndpointer('i4',flags='C'); f64=np.ctypeslib.ndpointer('f8',flags='C'); Lb.tampak.argtypes=[f32,ctypes.c_int,u32,ctypes.c_int,ctypes.c_double,f64,ctypes.c_int,ctypes.c_int,i32,i32]
def lihat(P,T,s,el,naz):
    c=np.zeros(len(T),'i4'); t=np.zeros(len(T),'i4'); N=Lb.tampak(P.astype('f4').copy(),len(P),T.astype('u4').copy(),len(T),s,np.radians(np.array(el,'f8')),len(el),naz,c,t); return c,t,N
R='/home/claude/tabalong/data/tiga/'
for n in sys.argv[1:]:
    j=json.load(open(R+n+'.json')); b=open(R+n+'.bin','rb').read(); nv,t,l=j['v'],j['t'],j.get('l',0); ps=np.frombuffer(b,'<u2',nv*4).reshape(-1,4); o=nv*4*2+nv*4*3+(nv*8 if l else 0); o+=(-o)%4; T=np.frombuffer(b[o:],'<u4' if (len(b)-o)//(t*3)==4 else '<u2',t*3).reshape(-1,3); P=ps[:,:3]/65535*np.array(j['d']); r=np.hypot(j['d'][0],j['d'][1])/2; dk=26+r*2.2; k=[]; t0=time.time()
    c0,_,N0=lihat(P,T,.022,[-14,0,9,24,50],24); k.append(int((c0>0).sum()))
    for f,th in ((1,1),(1,2),(2.5,1),(2.5,2),(6,1),(6,2)): c,_,N=lihat(P,T,dk*f/844,[1,8,22],24); k.append((f,th,int((c>=th).sum())))
    print(n,'t',t,'j lama',j['j'],'| terlihat dari luar',k[0],'|',k[1:],round(time.time()-t0,2),'s')
