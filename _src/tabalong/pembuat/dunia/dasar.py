"""Sistem koordinat dan data bersama. x = timur (m), y = utara (m) dari pusat kota Tanjung."""
import math, pickle, numpy as np
from shapely.geometry import Polygon, Point, LineString, box
from shapely.prepared import prep
LON0, LAT0 = 115.385, -2.168; KX, KY = 111320 * math.cos(math.radians(LAT0)), 110574
xy = lambda lon, lat: ((lon - LON0) * KX, (lat - LAT0) * KY)
ll = lambda x, y: (x / KX + LON0, y / KY + LAT0)
D = '/home/claude/tabalong/data/'
W, N, AR = pickle.load(open(D + 'osm.pkl', 'rb'))
T = Polygon([xy(*p) for p in [o[0][0] for i, t, o in AR if t.get('boundary') == 'administrative' and t.get('name') == 'Tabalong'][0]]).buffer(0)
CH = 4000; X0, Y0 = -32000, -24000; NX, NY = 19, 30          # petak 4 km
KELAS = {'trunk': 0, 'trunk_link': 0, 'primary': 1, 'primary_link': 1, 'secondary': 2, 'secondary_link': 2, 'tertiary': 3, 'tertiary_link': 3, 'unclassified': 4, 'residential': 4, 'living_street': 4, 'service': 5, 'track': 6, 'raceway': 5, 'path': 7, 'footway': 7, 'pedestrian': 7}
LEBAR = [8, 7.4, 6.6, 6, 4.8, 3.4, 3, 1.8]
