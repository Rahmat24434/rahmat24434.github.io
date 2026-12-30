# benda kejadian di jalan
@daftar
def kerucut():
    o = A.bahan('krc', '#ff6a1f', .5); p = A.bahan('krcp', '#f6f4ee', .45); h = A.bahan('krch', '#2a2a2c', .8); A.kotak((.42, .42, .04), (0, 0, .02), h, .01)
    for z0, z1, m in ((.04, .26, o), (.26, .38, p), (.38, .5, o), (.5, .6, p), (.6, .72, o)): f = lambda z: .165 - .19 * z; A.bubut([(f(z0), z0), (f(z1), z1)], 20, m, 'krc', tutup=False)
    return 40
@daftar
def barikade():
    m, p, k = A.bahan('brk', '#e8441f', .5), A.bahan('brkp', '#f8f6f0', .5), A.bahan('brkk', '#3a3c40', .6)
    for x in (-.8, .8): A.kotak((.06, .5, .05), (x, 0, .03), k, 0); A.kotak((.05, .05, 1.0), (x, 0, .5), k, 0)
    for z in (.55, .88):
        for i in range(8): A.kotak((.225, .04, .2), (-.79 + i * .225, -.03, z), m if i % 2 else p, 0)
    for x in (-.7, .7): A.tabung(.07, .1, (x, 0, 1.02), A.bahan('lblt_lampu', '#ffb020', .3, nyala=2))
    return 40
@daftar
def segitiga():
    m = A.bahan('sgt', '#e8241a', .35); P = [(-.26, 0, .04), (.26, 0, .04), (0, 0, .49)]
    for i in range(3): A.pipa([P[i], P[(i + 1) % 3]], .03, m)
    A.kotak((.34, .2, .02), (0, 0, .01), A.bahan('sgtk', '#333333', .7), 0); return 44
@daftar
def gundukan():
    g = random.Random(4); m = A.bahan('krkl', '#8a8178', .95, bercak=.5, warna2='#5e574f', skala=9, benjol=.6)
    A.bubut([(1.0, 0), (.8, .22), (.42, .5), (0, .62)], 18, m, 'gdk')
    for i in range(46): a = g.uniform(0, 6.28); q = g.uniform(.5, 1.35); A.kotak((g.uniform(.06, .16),) * 3, (q * cos(a), q * sin(a), .05), m, .02, putar=(g.random(), g.random(), g.random()))
    return 38
if os.path.exists(os.path.join(A.SINI, 'duniaseni10.py')): exec(open(os.path.join(A.SINI, 'duniaseni10.py')).read())
