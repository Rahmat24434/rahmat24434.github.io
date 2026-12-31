"""Mengisi data contoh lima aplikasi usaha (riwayat 60 hari) di atas data contoh bawaan aplikasinya.
python3 contoh.py  -> contoh/<aplikasi>.db ; semua nama dan nomor karangan (0800-0000-xxxx bukan nomor HP siapa pun)."""
import sqlite3, random, datetime as T, json, shutil, os, re
A='/home/claude/etalase/'; D0=T.date(2026,12,31); HARI=60
f=lambda d,h=0,m=0,s=0: T.datetime.combine(d,T.time(h,m,s)).strftime('%Y-%m-%d %H:%M:%S')
LAKI='Andi Bagus Dedi Eko Gilang Indra Lukman Oki Surya Umar Wahyu Zaki Arif Chandra Fauzan Galih Irfan Rizky Hendri Yoga'.split(); PEREMPUAN='Citra Farida Kartika Mega Novi Putri Rahma Tari Vina Yanti Bella Dian Erna Juwita Laila Mira Nanda Wulan Ayu Salma'.split()
AKHIR_L='Saputra Wijaya Santoso Hidayat Nugroho Pratama Setiawan Kurniawan Susanto Ramadhan'.split(); AKHIR_P='Lestari Wulandari Rahayu Handayani Safitri Anggraini Permata Puspita Maharani Oktaviani'.split()
telp=lambda i: f'0800-0000-{i:04d}'
class B:
    def __init__(s,n,bibit):
        s.n=n; shutil.copy(f'{A}uji/{n}_awal.db',f'{A}contoh/{n}.db'); s.d=sqlite3.connect(f'{A}contoh/{n}.db'); s.d.row_factory=sqlite3.Row; s.r=random.Random(bibit); s.no={}
        # data bawaan dibuat hari ini oleh aplikasinya; semua waktunya dipindah ke hari dasar pukul yang sama
        x=s.d.execute('select created_at from users').fetchone()[0][:10]; assert x==str(D0),x
    def q(s,*a): return s.d.execute(*a)
    def ins(s,t,**k):
        c=s.d.execute(f"insert into {t}({','.join(k)}) values({','.join('?'*len(k))})",list(k.values())); return c.lastrowid
    def nomor(s,aw,d):
        k=(aw,d); s.no[k]=s.no.get(k,s.mulai(aw,d))+1; return f"{aw}-{d:%y%m%d}-{s.no[k]:03d}"
    def mulai(s,aw,d):
        n=0
        for t,c in(('sales','trx_no'),('jobs','no'),('bills','no')):
            for (x,) in s.d.execute(f"select {c} from {t} where {c} like ?",(f'{aw}-{d:%y%m%d}-%',)): n=max(n,int(x.split('-')[2]))
        return n
    def set(s,**k):
        for a,b in k.items(): s.q('insert or replace into settings(key,value) values(?,?)',(a,str(b)))
    def jual(s,d,items,metode,cust=None,no=None,job=None,bill=None,dp=0,disc=0,info='',aw='TRX',bayar=None,due=None):
        r=s.r; sub=sum(round(i['price']*i['qty']) for i in items); tot=sub-disc; sisa=tot-dp; no=no or s.nomor(aw,T.date.fromisoformat(d[:10])); cn=cust or {}
        if metode=='tunai': p=bayar or next((x for x in(sisa,-(-sisa//5000)*5000,-(-sisa//10000)*10000,-(-sisa//50000)*50000) if x>=sisa and r.random()<.45),-(-sisa//50000)*50000 if sisa%50000 else sisa)
        elif metode=='kasbon': p=0
        else: p=sisa
        i=s.ins('sales',trx_no=no,dt=d,user_id=1,user_name='Admin',customer_id=cn.get('id'),customer_name=cn.get('name',''),customer_phone=cn.get('phone',''),item_count=round(sum(x['qty'] for x in items),2),subtotal=sub,disc_type='rp',disc_value=disc,discount=disc,total=tot,cost_total=round(sum(x.get('cost',0)*x['qty'] for x in items)),method=metode,paid=p+dp,change=max(0,p+dp-tot),status='selesai',note='',job_id=job,bill_id=bill,dp=dp,info=info)
        for x in items:
            s.ins('sale_items',sale_id=i,product_id=x.get('id'),name=x['name'],size=x.get('size',''),unit=x.get('unit','pcs'),qty=x['qty'],price=x['price'],cost=x.get('cost',0),subtotal=round(x['price']*x['qty']),worker_id=x.get('worker_id'),worker_name=x.get('worker_name',''),fee=round(x.get('fee_rp',0)))
            if x.get('track'):
                s.stok[x['id']]=round(s.stok[x['id']]-x['qty'],3); s.ins('stock_moves',product_id=x['id'],dt=d,type='jual',qty=-x['qty'],after=s.stok[x['id']],cost=x.get('cost',0),reason='',ref=no,note='',user_name='Admin')
        if metode=='kasbon': s.ins('debts',kind='piutang',party_id=cn.get('id'),party_name=cn['name'],phone=cn.get('phone',''),dt=d,due=due,amount=tot-dp,paid=0,status='belum',sale_id=i,ref=no,note='')
        return i,no
    def pelanggan(s,n,mulai=1,tetap=('Bu','Hana')):
        o=[]; satu=[(p,x) for x in LAKI for p in (s.r.choice(['Pak','Mas','']),)]+[(p,x) for x in PEREMPUAN for p in (s.r.choice(['Bu','Mbak','']),)]; dua=[('',f'{a} {b}') for a in LAKI for b in AKHIR_L]+[('',f'{a} {b}') for a in PEREMPUAN for b in AKHIR_P]
        k1=min(len(satu),(n-1)//2 if n>30 else n-1); nm=s.r.sample(satu,k1)+s.r.sample(dua,n-1-k1); s.r.shuffle(nm); nm=[tetap]+nm
        for k,(p,x) in enumerate(nm):
            x=(p+' '+x).strip(); ph=telp(mulai+k) if k==0 or s.r.random()<.75 else ''
            o.append({'id':s.ins('customers',name=x,phone=ph,address='',note='',active=1,created_at=f(D0-T.timedelta(HARI-s.r.randrange(30)),9,s.r.randrange(60))),'name':x,'phone':ph})
        return o
    def barang(s,di="track=1"): return [dict(x) for x in s.q(f'select id,name,size,unit,price,cost,stock,min_stock,track,kind,hours,min_qty,fee,category_id from products where active=1 and {di}')]
    def stokawal(s,kali=1.0):
        # stok awal digeser ke hari pertama riwayat; stok berjalan dihitung ulang supaya pas di akhir
        s.stok={}; s.akhir={}; a=f(D0-T.timedelta(HARI+1),7,30)
        for x in s.barang(): s.akhir[x['id']]=x['stock']; s.stok[x['id']]=round(x['stock']*kali)
        for k,v in s.stok.items(): s.q("update stock_moves set dt=?,qty=?,after=? where product_id=? and type='awal'",(a,v,v,k)); s.q('update products set created_at=?,updated_at=? where id=?',(a,a,k))
    def masuk(s,d,isi,sup):
        tot=0
        for p,q in isi: s.stok[p['id']]=round(s.stok[p['id']]+q,3); tot+=q*p['cost']; s.ins('stock_moves',product_id=p['id'],dt=d,type='masuk',qty=q,after=s.stok[p['id']],cost=p['cost'],supplier_id=sup['id'],reason='',ref='',note='',user_name='Admin')
        return tot
    def biaya(s,d,k,ket,n,w=None): s.ins('expenses',dt=d,category=k,description=ket,amount=n,user_name='Admin',worker_id=w)
    def lunasi(s,umur=9,peluang=.8):
        for x in s.q("select * from debts where status='belum' order by dt").fetchall():
            d=T.date.fromisoformat(x['dt'][:10])+T.timedelta(s.r.randrange(3,umur+6))
            if d<D0 and s.r.random()<peluang:
                n=x['amount']; dd=f(d,s.r.randrange(9,19),s.r.randrange(60)); s.ins('debt_payments',debt_id=x['id'],dt=dd,amount=n,method='tunai',user_name='Admin'); s.q("update debts set paid=?,status='lunas' where id=?",(n,x['id']))
            elif d<D0 and x['amount']>40000 and s.r.random()<.5:
                n=round(x['amount']*.5/5000)*5000; s.ins('debt_payments',debt_id=x['id'],dt=f(d,s.r.randrange(9,19),s.r.randrange(60)),amount=n,method='tunai',user_name='Admin'); s.q('update debts set paid=? where id=?',(n,x['id']))
    def tutup(s):
        for k,(i,x) in enumerate(s.q("select id,name from customers where note='Contoh' order by id").fetchall()): s.q('update customers set phone=? where id=?',(telp(950+k),i)); s.q('update jobs set customer_phone=? where customer_id=?',(telp(950+k),i))
        for k,v in getattr(s,'stok',{}).items(): s.q('update products set stock=? where id=?',(v,k))
        P=json.dumps({'type':'bt','address':'CO:BA:58','name':'Printer contoh 58 mm'}); s.set(printer=P,last_backup=f(D0,7,0),last_auto_backup=f(D0,7,0),auto_backup=0,setup_done=1,qris_dynamic=1)
        s.d.commit(); s.q('vacuum'); s.d.commit()
        c=lambda t: s.q(f'select count(*) from {t}').fetchone()[0]; print(s.n,{t:c(t) for t in('products','customers','sales','sale_items','stock_moves','jobs','expenses','debts','bills')},'omzet 30 hari',s.q("select sum(total) from sales where dt>=?",(str(D0-T.timedelta(30)),)).fetchone()[0],os.path.getsize(f'{A}contoh/{s.n}.db')//1024,'KB', 'stok minus',s.q('select count(*) from products where stock<0').fetchone()[0]); s.d.close()
def hari(): return [D0-T.timedelta(HARI-i) for i in range(HARI+1)]
def ramai(r,d,dasar): return max(1,round(dasar*(1.28 if d.weekday()>=5 else 1)*(1.12 if d.day<=5 or d.day>=26 else .95)*r.uniform(.75,1.25)))
def jam(r,n,a=7,b=20): return sorted((r.choice([a,a+1,a+2,a+3,11,12,15,16,16,17,17,18,18,19,b]),r.randrange(60),r.randrange(60)) for _ in range(n))

# ---------- Kasira: warung ----------
b=B('kasira',7); r=b.r; kat={x[1]:x[0] for x in b.q('select id,name from categories')}
for n,z,kd,k,c,p,s_,mn,u in [('Beras Pulen','5 kg','SBK-001','Sembako',68000,74000,22,5,'karung'),('Minyak Goreng','1 liter','SBK-002','Sembako',17500,20000,40,10,'pcs'),('Gula Pasir','1 kg','SBK-003','Sembako',16000,18000,35,8,'pcs'),('Telur Ayam','1 kg','SBK-004','Sembako',27000,30000,26,6,'kg'),('Mie Instan Goreng','85 g','SBK-005','Sembako',2900,3500,160,40,'pcs'),('Mie Instan Kuah','75 g','SBK-006','Sembako',2800,3500,140,40,'pcs'),('Tepung Terigu','1 kg','SBK-007','Sembako',11000,13000,24,6,'pcs'),('Kecap Manis','220 ml','SBK-008','Sembako',9500,12000,20,5,'pcs'),
    ('Air Mineral','600 ml','MNM-001','Minuman',2400,4000,96,24,'botol'),('Teh Botol','350 ml','MNM-002','Minuman',3600,5000,60,12,'botol'),('Kopi Sachet','20 g','MNM-003','Minuman',1400,2000,180,50,'pcs'),('Susu UHT Coklat','250 ml','MNM-004','Minuman',5200,6500,48,12,'pcs'),('Roti Tawar','370 g','MKN-001','Makanan',14000,17000,12,4,'pcs'),('Keripik Singkong','100 g','MKN-002','Makanan',7000,10000,30,8,'pcs'),('Wafer Coklat','150 g','MKN-003','Makanan',6800,9000,32,8,'pcs'),('Sabun Mandi','85 g','LLN-001','Lainnya',3200,4500,40,10,'pcs'),('Deterjen Bubuk','800 g','LLN-002','Lainnya',18500,22000,18,5,'pcs'),('Gas LPG','3 kg','LLN-003','Lainnya',19500,23000,14,4,'tabung')]:
    i=b.ins('products',name=n,size=z,code=kd,barcode='',category_id=kat[k],cost=c,price=p,stock=s_,min_stock=mn,track=1,unit=u,active=1,created_at=f(D0),updated_at=f(D0)); b.ins('stock_moves',product_id=i,dt=f(D0),type='awal',qty=s_,after=s_,cost=c,reason='Stok awal',ref='',note='',user_name='Admin')
b.stokawal(2.2); P=b.barang(); C=b.pelanggan(12); W={x['id']:(9 if x['price']<6000 else 5 if x['price']<21000 else 3 if x['price']<35000 else 1.6) for x in P}
SUP=[{'id':b.ins('suppliers',name=n,phone=telp(900+i),address='',note='',active=1,created_at=f(D0-T.timedelta(HARI+1))),'name':n} for i,n in enumerate(['Agen Sembako Makmur','Distributor Beku Segar','Grosir Minuman Tirta'])]
for d in hari():
    n=ramai(r,d,13); J=jam(r,n) if d<D0 else [(7,12+9*i,r.randrange(60)) if i<5 else (8,5+7*(i-5),r.randrange(60)) for i in range(9)]
    for g,isi in enumerate([[p for p in P if p['name'].split()[0] in('Beras','Minyak','Gula','Telur','Mie','Tepung','Kecap','Sabun','Deterjen','Gas','Roti','Keripik','Wafer')],[p for p in P if p['id']<=8],[p for p in P if p['name'].split()[0] in('Air','Teh','Kopi','Susu')]]):
        if d.toordinal()%5==g+1 or d==D0-T.timedelta(1):
            L=[(p,round(b.akhir[p['id']]*1.9-b.stok[p['id']])) for p in isi if b.stok[p['id']]<b.akhir[p['id']]*1.05]; L=[x for x in L if x[1]>0]
            if L and d<D0:
                t=b.masuk(f(d,6,30+g*7),L,SUP[g])
                if r.random()<.2: b.ins('debts',kind='hutang',party_id=SUP[g]['id'],party_name=SUP[g]['name'],phone=telp(900+g),dt=f(d,6,30+g*7),due=str(d+T.timedelta(14)),amount=t,paid=0,status='belum',ref='',note='Belanja stok')
    for h in J:
        k=r.choices([1,2,3,4,5,6],[24,28,21,13,9,5])[0]; pilih=[]
        while len(pilih)<k:
            p=r.choices(P,[W[x['id']] for x in P])[0]
            if p in pilih or b.stok[p['id']]<4: k-=.2; continue
            pilih.append(p)
        if not pilih: continue
        it=[{**p,'qty':r.choices([1,2,3,5],[62,24,9,5])[0] if p['price']<25000 else 1} for p in pilih]; it=[x if b.stok[x['id']]>=x['qty'] else {**x,'qty':1} for x in it]
        m=r.choices(['tunai','qris','transfer','kasbon'],[61,30,3,6])[0]; c=r.choice(C) if m=='kasbon' or r.random()<.12 else None
        b.jual(f(d,*h),it,m,c,disc=1000 if r.random()<.03 and sum(x['price']*x['qty'] for x in it)>40000 else 0,due=str(d+T.timedelta(7)))
    if d.weekday()==0 and d<D0: b.biaya(f(d,8,10),'Plastik & kemasan','Kantong plastik',r.choice([25000,30000,35000]))
    if d.weekday()==4 and d<D0: b.biaya(f(d,17,5),'Transportasi','Bensin belanja',r.choice([30000,40000,50000]))
    if d.day==3: b.biaya(f(d,10,0),'Listrik & air','Token listrik',250000)
    if d.day==5: b.biaya(f(d,10,20),'Pulsa & internet','Paket internet warung',150000)
b.lunasi(); b.tutup()

# ---------- Cucira: laundry ----------
b=B('cucira',11); r=b.r; P={x['name']+('|'+x['size'] if x['size'] else ''):x for x in b.barang('1=1')}; L=list(P.values()); kilo=[x for x in L if x['unit']=='kg']; sat=[x for x in L if x['unit']!='kg']; C=b.pelanggan(72); b.set(parfum='Tanpa parfum, Lavender, Sakura, Ocean, Vanilla')
ST={'antre':'Diterima','kerja':'Dikerjakan','selesai':'Siap diambil','ambil':'Diambil'}
def rinci(it): return ', '.join(f"{('%g'%x['qty']).replace('.',',')} {x['unit']} {x['name']}{' '+x['size'].lower() if x['size'] and '(' not in x['size'] else ''}" for x in it)[:160]
for d in hari():
    for h in (jam(r,ramai(r,d,9),7,19) if d<D0 else [(7,15,0),(7,40,0),(8,5,0)]):
        it=[]
        if r.random()<.82: x=r.choices(kilo,[7 if 'Reguler' in y['size'] else 3 if 'Express' in y['size'] else 1.2 for y in kilo])[0]; it.append({**x,'qty':max(x['min_qty'] or 1,round(r.uniform(2,8.5)*2)/2)})
        if not it or r.random()<.2: x=r.choice(sat); it.append({**x,'qty':r.choice([1,1,1,2])})
        c=r.choice(C); dt=f(d,*h); lama=max((x['hours'] or 48) for x in it); due=T.datetime.combine(d,T.time(h[0]))+T.timedelta(hours=lama); usia=(D0-d).days
        st='ambil' if usia>=4 or (usia>=2 and r.random()<.7) else 'selesai' if usia>=2 else 'kerja' if usia==1 and r.random()<.7 else 'antre' if usia==0 else 'selesai'
        tot=sum(round(x['price']*x['qty']) for x in it); inf={'potong':round(sum(x['qty']*(5 if x['unit']=='kg' else 1) for x in it)),'parfum':r.choice(['Lavender','Sakura','Ocean','Vanilla'])}
        if st=='selesai': inf['rak']=r.choice(['A1','A2','A3','B1','B2','B3'])
        no=b.nomor('LDR',d); rampung=T.datetime.combine(d,T.time(h[0]))+T.timedelta(hours=lama*.8); ambil=min(due+T.timedelta(hours=r.choice([1,3,20,26]),minutes=r.randrange(60)),T.datetime.combine(D0,T.time(7,30))+T.timedelta(minutes=r.randrange(70)))
        j=b.ins('jobs',no=no,dt=dt,status=st,customer_id=c['id'],customer_name=c['name'],customer_phone=c['phone'],title=rinci(it),info=json.dumps(inf,ensure_ascii=False),worker_name='',due=f'{due:%Y-%m-%d %H:00:00}',done_at=f'{rampung:%Y-%m-%d %H:%M:00}' if st in('selesai','ambil') else None,out_at=f'{ambil:%Y-%m-%d %H:%M:00}' if st=='ambil' else None,disc_type='rp',disc_value=0,total=tot,dp=0,note='',user_name='Admin',updated_at=dt)
        for x in it: b.ins('job_items',job_id=j,product_id=x['id'],kind='jasa',name=x['name'],size=x['size'],unit=x['unit'],qty=x['qty'],price=x['price'],cost=0,worker_name='',fee=0)
        b.ins('job_logs',job_id=j,dt=dt,text='Diterima',user_name='Admin')
        if st!='antre': b.ins('job_logs',job_id=j,dt=f(d,min(20,h[0]+1),h[1]),text='Dikerjakan',user_name='Admin')
        if st in('selesai','ambil'): b.ins('job_logs',job_id=j,dt=f'{rampung:%Y-%m-%d %H:%M:00}',text='Siap diambil',user_name='Admin')
        if st=='ambil' or r.random()<.25:
            dd=f'{ambil:%Y-%m-%d %H:%M:%S}' if st=='ambil' else dt; m=r.choices(['tunai','qris','transfer','kasbon'],[58,32,6,4])[0]
            i,_=b.jual(dd,it,m,c,no=no,job=j,info=json.dumps({'info':[['Jumlah',f"{inf['potong']} potong"],['Parfum',inf['parfum']]],'kaki':[],'syarat':[]},ensure_ascii=False),due=str(T.date.fromisoformat(dd[:10])+T.timedelta(7))); b.q('update jobs set sale_id=? where id=?',(i,j)); b.ins('job_logs',job_id=j,dt=dd,text=f'Dibayar Rp {tot:,}'.replace(',','.'),user_name='Admin')
        if st=='ambil': b.ins('job_logs',job_id=j,dt=f'{ambil:%Y-%m-%d %H:%M:00}',text='Diambil',user_name='Admin')
    if d.weekday()==1 and d<D0: b.biaya(f(d,9,15),'Deterjen & parfum','Deterjen cair 20 liter dan parfum',r.choice([185000,210000,240000]))
    if d.weekday()==4 and d<D0: b.biaya(f(d,9,40),'Gas','Isi ulang gas pengering',r.choice([46000,69000]))
    if d.day==2: b.biaya(f(d,10,0),'Listrik & air','Token listrik dan air',650000)
    if d.day==1: b.biaya(f(d,16,0),'Gaji karyawan','Gaji 2 orang',2600000)
b.lunasi(); b.tutup()

# ---------- Montira & Servira ----------
MOTOR=['Matic 110','Matic 125','Matic 150','Bebek 110','Bebek 125','Sport 150','Sport 250']; HUR='ABCDEFGHJKLMNPRSTUVWXYZ'
def bengkel(n,bibit,aw,per,plat):
    b=B(n,bibit); r=b.r; b.stokawal(2.0); J=b.barang("kind='jasa'"); G=b.barang("kind!='jasa' and track=1"); C=b.pelanggan(80 if plat else 150); K=[dict(x) for x in b.q('select * from workers')]
    SUP=[{'id':b.ins('suppliers',name=x,phone=telp(910+i),address='',note='',active=1,created_at=f(D0-T.timedelta(HARI+1))),'name':x} for i,x in enumerate(['Grosir Sparepart Utama','Toko Komponen Jaya'])]
    U=[]
    if plat:
        for c in C+[{'id':None,'name':'','phone':''}]*70:
            pl='DA 4512 LK' if not U else f"{r.choice(['DA','DA','DA','KT','KH'])} {r.randrange(1000,9999)} {r.choice(HUR)}{r.choice(HUR)}"; br=r.choice(MOTOR); km=r.randrange(4,52)*1000
            U.append({'id':b.ins('units',plate=pl,brand=br,year=str(r.randrange(2015,2026)),customer_id=c['id'],km=km,note='',active=1,created_at=f(D0-T.timedelta(HARI-5),9)),'plate':pl,'brand':br,'km':km,'c':c})
    KEL=(['Ganti oli','Rem bunyi','Servis rutin','Tarikan berat','Rantai kendur','Lampu mati','Susah hidup','Ban bocor'] if plat else ['Layar pecah','Baterai cepat habis','Tidak bisa dicas','Mati total','Lambat','Layar bergaris','Speaker pecah','Minta ganti SSD'])
    ALAT=[('HP',x) for x in ('Samsung A15','Samsung A52','Xiaomi Redmi 12','Oppo A78','Vivo Y27','Realme C53','Infinix Note 30')]+[('Laptop',x) for x in ('Asus X441','Lenovo Ideapad 3','Acer Aspire 5','HP 14s')]+[('TV','Polytron 32 inci')]
    for d in hari():
        if d.toordinal()%6==2 and d<D0:
            L=[(p,round(b.akhir[p['id']]*1.7-b.stok[p['id']])) for p in G if b.stok[p['id']]<b.akhir[p['id']]*.95]; L=[x for x in L if x[1]>0]
            if L:
                s=SUP[d.toordinal()%2]; t=b.masuk(f(d,8,10),L,s)
                if r.random()<.3: b.ins('debts',kind='hutang',party_id=s['id'],party_name=s['name'],phone='',dt=f(d,8,10),due=str(d+T.timedelta(21)),amount=t,paid=0,status='belum',ref='',note='Belanja stok')
        HH=jam(r,ramai(r,d,per),8,17) if d<D0 else [(7,50,0)]; H0=HH[0]
        for h in HH:
            w=r.choice(K); js=r.sample(J,r.choices([1,2],[70,30])[0]); pt=[p for p in r.sample(G,min(len(G),r.choices([0,1,2],[22,56,22])[0])) if b.stok[p['id']]>=2]
            it=[{**x,'qty':1,'worker_id':w['id'],'worker_name':w['name'],'fee_rp':x['price']*w['fee']/100} for x in js]+[{**p,'qty':1} for p in pt]; tot=sum(x['price'] for x in it); kl=r.sample(KEL,r.choice([1,1,2]))
            if plat: u=U[0] if d.toordinal()%16==3 and h is H0 else r.choice(sorted(U[1:],key=lambda x:x.get('t',0))[:35]); u['t']=d.toordinal(); u['km']+=r.randrange(100,900); c=u['c']; judul=u['plate']; inf={'motor':u['brand'],'km':u['km'],'keluhan':kl}; inota=[['Plat',u['plate']],['Motor',u['brand']],['Kilometer',f"{u['km']:,}".replace(',','.')]]
            else: jn,judul=r.choice(ALAT); c=r.choice(C); inf={'jenis':jn,'keluhan':kl,'lengkap':['Unit saja'] if jn!='Laptop' else ['Charger'],'garansi':30}; inota=[['Barang',judul],['Keluhan',', '.join(kl)]]
            usia=(D0-d).days; st='ambil' if usia>=2 or r.random()<.5 else 'selesai'; no=b.nomor(aw,d); lama=1 if plat else r.choice([1,1,2,3]); sel=min(T.datetime.combine(d,T.time(min(17,h[0]+lama),h[1])),T.datetime.combine(D0,T.time(7,40))+T.timedelta(minutes=r.randrange(60))) if plat else min(T.datetime.combine(d+T.timedelta(lama-1),T.time(17,h[1])),T.datetime.combine(D0,T.time(7,40))+T.timedelta(minutes=r.randrange(60))); dt=f(d,*h); ss=f'{sel:%Y-%m-%d %H:%M:%S}'
            if d==D0: st='antre'; it=[]; tot=0
            j=b.ins('jobs',no=no,dt=dt,status=st,customer_id=c['id'],customer_name=c['name'],customer_phone=c['phone'],unit_id=u['id'] if plat else None,title=judul,info=json.dumps(inf,ensure_ascii=False),worker_id=w['id'] if st!='antre' else None,worker_name=w['name'] if st!='antre' else '',due=None if plat else f"{d+T.timedelta(lama)} 17:00:00",done_at=ss if st!='antre' else None,out_at=ss if st=='ambil' else None,disc_type='rp',disc_value=0,total=tot,dp=0,note='',user_name='Admin',updated_at=dt)
            for x in it: b.ins('job_items',job_id=j,product_id=x['id'],kind='jasa' if x['kind']=='jasa' else 'barang',name=x['name'],size=x['size'],unit=x['unit'],qty=1,price=x['price'],cost=x['cost'],worker_id=x.get('worker_id'),worker_name=x.get('worker_name',''),fee=w['fee'] if x['kind']=='jasa' else 0)
            b.ins('job_logs',job_id=j,dt=dt,text='Antre' if plat else 'Masuk',user_name='Admin')
            if st!='antre': b.ins('job_logs',job_id=j,dt=f(d,h[0],min(59,h[1]+5)),text='Dikerjakan',user_name='Admin'); b.ins('job_logs',job_id=j,dt=ss,text='Selesai',user_name='Admin')
            if st=='ambil':
                m=r.choices(['tunai','qris','transfer','kasbon'],[60,28,8,4])[0]; i,_=b.jual(ss,it,m,c,no=no,job=j,info=json.dumps({'info':inota,'kaki':[],'syarat':[]},ensure_ascii=False),due=str(sel.date()+T.timedelta(10))); b.q('update jobs set sale_id=?,warranty_until=? where id=?',(i,str(sel.date()+T.timedelta(7 if plat else 30)),j)); b.ins('job_logs',job_id=j,dt=ss,text=f'Dibayar Rp {tot:,}'.replace(',','.'),user_name='Admin'); b.ins('job_logs',job_id=j,dt=ss,text='Diserahkan' if plat else 'Diambil',user_name='Admin')
            if plat: b.q('update units set km=?,next_dt=? where id=?',(u['km'],str(d+T.timedelta(60)),u['id']))
        for h in jam(r,r.choice([1,2,2,3,4]),8,17) if d<D0 else [(7,35,0),(8,2,0)]:
            pt=[p for p in r.sample(G,r.choice([1,1,2])) if b.stok[p['id']]>=2]
            if pt: b.jual(f(d,*h),[{**p,'qty':1} for p in pt],r.choices(['tunai','qris'],[70,30])[0])
        if d.weekday()==5:
            for w in K:
                sd=b.q("select coalesce(sum(i.fee),0) from sale_items i join sales s on s.id=i.sale_id where i.worker_id=?",(w['id'],)).fetchone()[0]-b.q('select coalesce(sum(amount),0) from expenses where worker_id=?',(w['id'],)).fetchone()[0]
                if sd>0: b.biaya(f(d,17,30),'Komisi',f"Komisi {w['name']}",int(sd),w['id'])
        if d.day==4: b.biaya(f(d,10,0),'Listrik & air','Token listrik',350000)
        if d.weekday()==2 and d<D0: b.biaya(f(d,9,0),'Perbaikan & alat' if not plat else 'Lain-lain','Majun, lem, dan alat kecil',r.choice([20000,35000,45000]))
    b.lunasi(12); b.tutup()
bengkel('montira',13,'SRV',6,True); bengkel('servira',17,'SRV',4,False)

# ---------- Kosira: kos ----------
b=B('kosira',19); r=b.r
from calendar import monthrange
def tambah(d,n): y,m=divmod(d.year*12+d.month-1+n,12); return T.date(y,m+1,min(d.day,monthrange(y,m+1)[1]))
BL='Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(); tg=lambda d,y=True: f'{d.day} {BL[d.month-1]}'+(f' {d.year}' if y else '')
def per(a,z): return f'{tg(a,False)} - {tg(z)}' if a.year==z.year else f'{tg(a)} - {tg(z)}'
for k,x in enumerate(b.q('select * from tenants where active=1').fetchall()):
    b.q('update tenants set phone=? where id=?',(telp(700+k),x['id'])); b.q('update bills set phone=? where tenant_id=?',(telp(700+k),x['id'])); st=T.date.fromisoformat(x['start']); ex=json.loads(x['extras'])
    for i in range(x['periode']):
        a=tambah(st,i); z=tambah(st,i+1)-T.timedelta(1)
        if b.q('select 1 from bills where tenant_id=? and p_from=?',(x['id'],str(a))).fetchone(): continue
        if a>D0: continue
        isi=[{'n':f"Sewa {x['room_name']}",'q':1,'p':x['price']}]+[{'n':e['n'],'q':1,'p':e['p']} for e in ex]
        if x['room_name']=='A1': kw=r.randrange(38,66); isi.append({'n':'Listrik','q':kw,'p':1700})
        tot=sum(e['q']*e['p'] for e in isi); no=b.nomor('TGH',a-T.timedelta(7)); bi=b.ins('bills',no=no,tenant_id=x['id'],room_id=x['room_id'],room_name=x['room_name'],tenant_name=x['name'],phone=telp(700+k),p_from=str(a),p_to=str(z),due=str(a),items=json.dumps(isi,ensure_ascii=False),total=tot,paid=tot,status='lunas',note='',created_at=f(a-T.timedelta(7),7))
        by=min(a+T.timedelta(r.choice([-2,-1,0,0,1,3])),D0); m=r.choices(['transfer','tunai','qris'],[62,26,12])[0]
        b.jual(f(by,7 if by==D0 else r.randrange(8,20),r.randrange(60)),[{'name':e['n'],'unit':'kali' if e['q']==1 else 'kWh','qty':e['q'],'price':e['p']} for e in isi],m,{'name':x['name'],'phone':telp(700+k)},bill=bi,aw='KWT',info=json.dumps({'info':[['Kamar',x['room_name']],['Periode',per(a,z)]],'kaki':['LUNAS']},ensure_ascii=False),bayar=tot)
for i in range(4):
    a=tambah(T.date(D0.year,D0.month,1),-3+i)
    for h,k,t,n in((3,'Listrik','Token listrik lorong dan kamar',420000),(4,'Air','PDAM',r.choice([145000,160000,172000])),(5,'Internet','Wifi kos',385000),(8,'Kebersihan','Petugas kebersihan',300000),(17,'Perbaikan',r.choice(['Ganti kran kamar mandi','Lampu lorong','Servis pompa air']),r.choice([65000,120000,185000]))):
        d=a.replace(day=h)
        if d<D0: b.biaya(f(d,9,10),k,t,n)
b.set(rekening='Bank contoh 0000-0000-00 a.n. Kos Melati'); b.tutup()
