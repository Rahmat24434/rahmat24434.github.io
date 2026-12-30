import sys, math, bpy
sys.path.insert(0, '/home/claude/tabalong/seni')
import alat as A
s = A.bersih()
import tokoh as K, pemeran as P
n = sys.argv[1]; b, r, o, kk = P.buat(n)
A.lantai(-3, -3, 3, 3, 0, A.bahan('l', '#c9b9a2', .8)); A.langit('#bcd9f8', 1.0); A.matahari(4.4, (.4, .34, -1), '#ffe9c4', 4); A.kamera((0, 0, .85), 2.0, 30, 40, px=(300, 330))
from PIL import Image
L = []
for i, (p, z) in enumerate(((lambda: K.langkah(r, .2, *((15, 20, 30) if n in P.PENDEK else (22, 22, 44))), 90), (lambda: K.berdiri(r, 3), 0), (lambda: K.berdiri(r, 5), 200))):
    p(); r.location = (0, 0, 0); r.rotation_euler.z = math.radians(z); bpy.context.view_layer.update(); r.location.z = -K.alas(kk); A.render(f'/tmp/lb_{n}_{i}.png', 10); L.append(Image.open(f'/tmp/lb_{n}_{i}.png').convert('RGB'))
im = Image.new('RGB', (900, 330)); [im.paste(x, (i * 300, 0)) for i, x in enumerate(L)]; im.save(f'/tmp/lb_{n}.png')
