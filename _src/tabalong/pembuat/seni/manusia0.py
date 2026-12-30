import sys, os, bpy
sys.path.insert(0, '/home/claude/tabalong/luar/mpfb2/src'); sys.path.insert(0, '/home/claude/tabalong/seni')
bpy.ops.wm.read_factory_settings(use_empty=True)
import addon_utils
print(sys.version)
m = None
bpy.utils.extension_path_user = lambda package, path='', create=False: '/home/claude/tabalong/mpfbdata'
try:
    bpy.utils.script_path_user()
    import mpfb
    a = bpy.context.preferences.addons.new(); a.module = 'mpfb'
    mpfb.register()
    print('terdaftar')
except Exception as e:
    import traceback; traceback.print_exc()
from mpfb.services.humanservice import HumanService
from mpfb.services.locationservice import LocationService
print(LocationService.get_user_data(), LocationService.get_mpfb_data())
b = HumanService.create_human(); print(b, len(b.data.vertices), b.dimensions)
