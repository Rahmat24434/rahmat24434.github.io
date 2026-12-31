"""hewan5.py <folder> <nama>: potret kecil hewan peliharaan untuk papan beli ternak"""
import sys, os; KE = sys.argv[1]; NM = sys.argv[2]; os.makedirs(KE, exist_ok=True); D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D); sys.argv = ['satwa.py', NM, '/tmp/hw5']
src = open(D + '/satwa.py').read().split("for c in [x for x in bpy.data.objects if x.type == 'CAMERA']")[0]; NS = {'__name__': 'satwa', '__file__': D + '/satwa.py'}; exec(compile(src, 'satwa', 'exec'), NS)
import bpy, math, ikon as I, alat as A
NS['f_'](None, 0); g = bpy.data.objects.new('g', None); bpy.context.scene.collection.objects.link(g)
for o in NS['OB']: o.parent = g
g.rotation_euler.z = math.radians(-52); s = NS['s']; bpy.data.objects.remove(NS['al']); s.view_settings.exposure = .2; bpy.context.view_layer.update()
u0, u1, v0, v1, kn, at = I.kotak_layar(18, 10); w = max(u1 - u0, v1 - v0) * 1.06; c = kn * ((u0 + u1) / 2) + at * ((v0 + v1) / 2); A.kamera(tuple(c), w, 18, 10, 9, (320, 320)); A.render(f'{KE}/{NM}.png', 40)
