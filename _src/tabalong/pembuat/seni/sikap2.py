"""sikap2.py: sikap tambahan warga untuk mode 3D (duduk, lesehan, mengobrol, menyapu, mencuci, menendang bola, memukul voli, membawa barang, melihat HP, salat).
SIKAP2 = kode huruf -> daftar (alat, fungsi). Tiap fungsi menata rangka r lewat modul tokoh K."""
def buat(K, r, lk=(22, 20, 42)):
    X, Z = K.X, K.Z
    def bk(x, s2=0): K.putar(r, 'spine_01', X, x); s2 and K.putar(r, 'spine_02', X, s2)
    def duduk(b1, b2, s1, s2, kp=(0, 0), cd=0, lb=9): K.berdiri(r, 1, b1, b2, s1, s2, kp); K.kaki(r, 'l', 1, 84, 84, 0, lb); K.kaki(r, 'r', -1, 84, 88, 0, lb); cd and bk(cd)
    def sila(b1, b2, s1, s2, kp=(0, -6), cd=0):
        K.berdiri(r, 1, b1, b2, s1, s2, kp)
        for s, t, y in (('l', 1, -.10), ('r', -1, .16)): K.arahkan(r, 'thigh_' + s, (t * .74, -.66, -.10)); K.arahkan(r, 'calf_' + s, (-t * .95, y, -.13)); K.arahkan(r, 'foot_' + s, (-t * .62, -.62, -.30))
        cd and bk(cd)
    def bawa(i): K.langkah(r, i / 4, lk[0] * .8, lk[1], lk[2]); K.tangan(r, 'l', 1, (6, 26), (-14, 62)); K.tangan(r, 'r', -1, (6, 26), (-14, 62)); bk(-5)
    def lari(i):
        import math; f = i / 4; K.netral(r); w = 2 * math.pi * f
        for s, t, o in (('l', 1, 0), ('r', -1, math.pi)):
            a = w + o; sa, ca = math.sin(a), math.cos(a); K.kaki(r, s, t, sa * 40 + 14 * max(0, ca), 14 + 84 * max(0, ca) ** 1.3 + 26 * max(0, -sa) * (ca < 0), 22 * max(0, -sa) if ca <= 0 else 0, 1.2); K.tangan(r, s, t, (10, -sa * 38), (-6, 84))
        K.jari(r, 40); bk(9); K.putar(r, 'spine_02', Z, 8 * math.sin(w))
    def sujud():
        K.netral(r); K.putar(r, 'pelvis', X, 66); K.putar(r, 'spine_01', X, 26); K.putar(r, 'spine_02', X, 18); K.putar(r, 'spine_03', X, 6); K.kaki(r, 'l', 1, 16, 104, 30, 7); K.kaki(r, 'r', -1, 16, 104, 30, 7); K.tangan(r, 'l', 1, (24, 34), (4, 50)); K.tangan(r, 'r', -1, (24, 34), (4, 50)); K.putar(r, 'neck_01', X, -8); K.putar(r, 'head', X, -10)
    def simpuh(b1, b2, s1, s2, kp=(0, -14), cd=4): K.berdiri(r, 1, b1, b2, s1, s2, kp); K.kaki(r, 'l', 1, 82, 168, 34, 9); K.kaki(r, 'r', -1, 82, 168, 34, 9); bk(cd)
    return {
        'd': [(None, lambda: duduk((6, 30), (6, 30), (-10, 34), (-10, 34))), (None, lambda: duduk((6, 30), (20, 48), (-10, 34), (-44, 100), (0, 2)))],
        'l': [(None, lambda: sila((10, 30), (10, 30), (-10, 42), (-10, 42))), (None, lambda: sila((10, 30), (12, 58), (-10, 42), (-8, 30), (0, -8), 10))],
        'n': [(None, lambda: K.berdiri(r, 1, (8, 6), (12, 20), (2, 18), (14, 70), (8, -2))), (None, lambda: K.berdiri(r, 1, (12, 22), (10, 14), (16, 62), (2, 44), (-6, 0)))],
        'u': [('sapu', lambda: (K.berdiri(r, 1, (10, 52), (18, 18), (-6, 40), (4, 26), (0, 10)), bk(18), K.putar(r, 'spine_02', Z, 16))), ('sapu', lambda: (K.berdiri(r, 1, (10, 46), (4, 30), (-4, 44), (-22, 20), (0, 10)), bk(18), K.putar(r, 'spine_02', Z, -18)))],
        'y': [(None, lambda: (K.berdiri(r, 1, (10, 34), (22, 66), (-4, 38), (14, 20), (0, 2)), K.kaki(r, 'l', 1, 14, 18, 0, 6), K.kaki(r, 'r', -1, -10, 8, 8, 6), bk(30))), (None, lambda: (K.berdiri(r, 1, (10, 34), (2, 56), (-4, 38), (-26, 30), (0, 2)), K.kaki(r, 'l', 1, 14, 18, 0, 6), K.kaki(r, 'r', -1, -10, 8, 8, 6), bk(30)))],
        'o': [(None, lambda: (K.berdiri(r, 1, (34, 40), (30, -34), (20, 20), (16, 30), (0, 12)), K.kaki(r, 'l', 1, 12, 20, 0, 4), K.kaki(r, 'r', -1, -34, 58, 20, 5), bk(8))), (None, lambda: (K.berdiri(r, 1, (30, -30), (36, 34), (20, 24), (20, 18), (0, 12)), K.kaki(r, 'l', 1, -4, 8, 0, 4), K.kaki(r, 'r', -1, 52, 14, 24, 3), bk(-8)))],
        'v': [(None, lambda: (K.berdiri(r, 1, (4, 52), (4, 52), (-12, 6), (-12, 6), (0, 16)), K.kaki(r, 'l', 1, 34, 58, 0, 12), K.kaki(r, 'r', -1, 26, 54, 0, 12), bk(18))), (None, lambda: (K.berdiri(r, 1, (18, 158), (14, 150), (4, 14), (2, 18), (0, 26)), K.kaki(r, 'l', 1, 4, 6, 14, 5), K.kaki(r, 'r', -1, -4, 6, 20, 5), bk(-6)))],
        'g': [(None, lambda i=i: bawa(i)) for i in range(4)],
        'e': [(None, lambda i=i: lari(i)) for i in range(4)],
        'h': [('hp', lambda: K.berdiri(r, 1, (9, 2), (8, 26), (4, 12), (-22, 86), (-4, -26))), ('hp', lambda: K.berdiri(r, 1, (9, 4), (8, 28), (4, 14), (-20, 82), (-2, -22)))],
        'r': [(None, lambda: (K.berdiri(r, 1, (4, 30), (4, 30), (-2, 4), (-2, 4), (0, -4)), bk(62, 18)))],
        'z': [(None, sujud)],
        'q': [(None, lambda: simpuh((6, 26), (6, 26), (-10, 36), (-10, 36)))],
        'a': [('joran', lambda: (duduk((6, 40), (6, 34), (-10, 40), (-12, 40), (0, -6), 6)))],
        'b': [(None, lambda: (K.berdiri(r, 1, (6, 14), (6, 14), (-30, 78), (-34, 76), (0, 10))))],
    }


# sikap tambahan tiap tokoh; dimuat terpisah saat dibutuhkan, jadi cukup yang memang dipakai
PAKAI = {
    'utuh': 'dlnovgh', 'pemuda2': 'dlnyoeh', 'pakrt': 'dlnuy', 'julak': 'dln', 'julak2': 'dlna', 'petani': 'dnga', 'ojek': 'dlnhyo', 'tambang': 'dlnvgh', 'pns': 'dlnhe', 'pnsw': 'dnhv',
    'acil': 'dlngyv', 'acil2': 'dlnuyv', 'acil3': 'dlnuhv', 'mahasiswi': 'dlnhve', 'anak': 'dloev', 'anak2': 'dloeu', 'pedagang': 'dng', 'bakul': 'dng',
    'siswasmp': 'dlnohe', 'siswismp': 'dlnhv', 'siswasma': 'dlnohv', 'siswisma': 'dlnhvu', 'pramuka': 'dnl', 'pramukap': 'dnl',
    'jamaah': 'dnbrzq', 'jamaah2': 'dnbrzq', 'santri': 'nbrzqo', 'mukena': 'nbrzq', 'mukena2': 'nbrzq',
    'polisi': 'dnh', 'polantas': 'dn', 'polwan': 'dnh', 'damkar': 'dng', 'relawan': 'dngo', 'satpol': 'dn', 'dishub': 'dn', 'tni': 'dng', 'perawat': 'dnh', 'kebersihan': 'dng', 'satpam': 'dnh', 'parkir': 'dn', 'listrik': 'dn', 'bpbd': 'dng', 'operator': 'dn',
    'pemain_l': 'dlnheg', 'pemain_p': 'dlnheg', 'nini': 'dn', 'rudi': 'dny',
}
