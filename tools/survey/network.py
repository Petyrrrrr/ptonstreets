"""Optional source preparation for the streets around Nassau.

Run with Python 3, Shapely 2 and Node, passing a directory with the four
.osm extracts in SOURCES.md. Normal builds and tests use the checked-in
output and need neither Python nor network access.
"""
from bisect import bisect_left
import json
from math import ceil, floor
from pathlib import Path
import subprocess
import sys
from xml.etree import ElementTree
import shapely as shp

ROOT = Path(__file__).resolve().parents[2]
DEST = ROOT / 'evidence' / 'network'
GRID = 32
FRONT_GRID = 8
FRONT_NORTH, FRONT_SOUTH = -160, 64
EXTRACTS = ('further', 'nassau', 'bank', 'north')


def visible_region(limit):
    # Carry the next few blocks beyond the outermost playable streets.
    return limit.buffer(314, quad_segs=12).intersection(shp.box(-896, -2688, 1598, 282))


def read_map(folder):
    nodes, ways = {}, {}
    for name in EXTRACTS:
        data = ElementTree.parse(folder / (name + '.osm'))
        for node in data.iter('node'):
            nodes[int(node.get('id'))] = float(node.get('lat')), float(node.get('lon'))
        for way in data.iter('way'):
            refs = [int(p.get('ref')) for p in way.iter('nd')]
            tags = {t.get('k'): t.get('v') for t in way.iter('tag')}
            ways[int(way.get('id'))] = (refs, tags)

    # Same orthogonal axes and Witherspoon origin as the original walk.
    # Remove the lateral offset at each successive point on Nassau.
    def project(lat, lon):
        e, n = (lon + 74.6597517) * 84900, (lat - 40.3496722) * 111047
        return .94 * e + .342 * n, .342 * e - .94 * n

    axis = {i for p, tags in ways.values() if tags.get('name') == 'Nassau Street'
            and tags.get('highway') in ('primary', 'secondary') for i in p}
    knots = sorted(p for p in (project(*nodes[i]) for i in axis) if p[0] <= 1584.26)
    xs = [p[0] for p in knots]

    def local(lat, lon):
        x, z = project(lat, lon)
        j = max(1, min(len(xs)-1, bisect_left(xs, x)))
        (a, b), (c, d) = knots[j-1:j+1]
        t = min(1, max(0, (x-a)/(c-a)))
        return round(x, 2), round(z-((1-t)*b+t*d), 2)

    points = {i: local(*p) for i, p in nodes.items()}
    return ways, points, knots


def bounds(ways, points):
    """Follow the public centerlines, including the eastern of the two
    northbound/southbound carriageways of North Harrison Street."""
    stretches = {}
    for refs, tags in ways.values():
        name = tags.get('name')
        if name not in ('Bayard Lane', 'State Road', 'Ewing Street', 'North Harrison Street'):
            continue
        if tags.get('highway') not in ('trunk', 'tertiary'):
            continue
        path = [points[i] for i in refs]
        if name == 'North Harrison Street' and path[0][1] < path[-1][1] and -1620 < path[0][1] < -850:
            continue
        if path[0][1] < path[-1][1]:
            path.reverse()
        stretches[path[0]] = path

    def chain(start, end):
        path = [start]
        while path[-1] != end:
            if path[-1] not in stretches or len(path) > 1000:
                raise ValueError(f'Check map boundary at {path[-1]}')
            path.extend(stretches[path[-1]][1:])
        return path
    tip = (628.42, -2407.56)
    limit = shp.Polygon(chain((-427.91, 0), tip) + chain((1297.39, 0), tip)[-2::-1])
    assert limit.is_valid
    return limit


def junctions():
    code = "import {junctions} from './site/downtown/nassau-corridor.js'; console.log(JSON.stringify(junctions))"
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', code], cwd=ROOT))


def apron(x):
    return round(13.5-3.9*max(0, min(1, (x-237.74)/(310-237.74))), 3)


def sections(geom):
    if geom.is_empty:
        return
    if hasattr(geom, 'geoms'):
        for child in geom.geoms:
            yield from sections(child)
    else:
        yield geom


def approach(path, x, side):
    """Match each near end to the straight opening in the model. Keep the
    first mapped bend after the transition at the back of the sidewalk."""
    path = list(path)
    edge = apron(x)
    if path[0][1] != 0:
        path.reverse()
    start = edge - .1
    # Vandeventer meets Nassau obliquely in the map, but our theater block
    # has a straight corner. Hold that line briefly before the merge.
    end = {112: 38, 237.74: 27, -299.67: 27, -427.91: 16}.get(x, edge+2)
    if x == 237.74 and side == 1:
        end = edge+1.6
    if x in (-370.12, -354.66):
        end = edge+.15
    if x == -370.12:
        return [(x, start), (x, 16.25), (-366.7, 28.31)]
    if x == -354.66:
        return [(x, start), (x, 16.25), (-356.7, 21.3), (-366.7, 28.31)]
    tail = [(u, z) for u, z in path if side*z > end+1.8]
    if not tail:
        return []
    return [(x, side*start), (x, side*end)] + tail


# These reaches meet the older walk. Preserve its measured curbs and side
# entrances. Align a road only until it clears the corner building.
def downtown(name, coords):
    path = list(coords)
    if name == 'Chambers Street' and coords[0][1] == 0:
        path = [(-242.924, -29), (-242.924, -76), (-243.65, -94), (-243.65, -111), (-242.7, -133)] + [p for p in path if p[1] < -138]
    elif name == 'Witherspoon Street' and coords[0][1] == 0:
        path = [(0, -32), (0, -84), (1.45, -112), path[-1]]
    elif name == 'John Street Alley':
        # The rectified Palmer Square West block extends to x = -169.9.
        # Continue the alley behind its existing rear wall through Hulfish.
        path = [(-177.49, -12.5), (-177.49, -52), (-173.15, -111), (-173.15, -180.61)]
    elif name == 'Hulfish Street':
        return [[path[0], (-173.15, -180.61), (-155, -180), (-152, -180)],
                [(-37, -180), (-25.8, -180), path[-1]]]
    return [path]


def roads(ways, points, limit):
    mouths = {(113.01 if x == 112 else x, side): (x, w)
              for x, n, s, *_ in junctions() for side, w in ((-1,n),(1,s)) if w}
    # The one-way exit sits just east of the shared Moore Street node.
    mouths[(491.24,1)] = mouths[(492.10,1)]
    # Public street names used for the locator. A private lane may still be
    # visible from Nassau. Its centreline never opens an extra walking area.
    skipped = {'Nassau Street', 'Dohm Alley', 'Palmer Square East',
               'Palmer Square South', 'Palmer Square West', 'Elm Drive'}
    widths = {'Chambers Street': (9.5, 2.8), 'Witherspoon Street': (8.6, 2.35),
              'Spring Street': (9, 2.4), 'North Tulane Street': (6, 1.9),
              'Hulfish Street': (9.1, 2.11), 'John Street Alley': (4.5, .55),
              'South Tulane Street': (3.6, 1.2), 'Bank Street': (4.6, 1.27),
              'Stockton Street': (9.8, 2.94), 'Mercer Street Link': (4.4, .71),
              'Paul Robeson Place': (10, 2.05), 'Bayard Lane': (12, 1.92),
              'Wiggins Street': (9.5, 2.05), 'Washington Road': (14.4, 2.3),
              'Moore Street': (9, 1.83), 'Vandeventer Avenue': (9, 1.83),
              'Park Place': (7.1, 1.65), 'Hamilton Avenue': (9.7, 2.08),
              'Branch Avenue': (3.6, .61), 'Sylvia Beach Way': (3.6, .46),
              'Witherspoon Lane': (3.6, .53), 'Humbert Lane': (3.6, .44),
              'Humbert Street': (6, 1.25), 'Berrien Court': (4.7, .65),
              'Shirley Court': (4.6, .75), 'Torrey Lane': (4.8, .65),
              'Maple Terrace': (5.2, 1), 'Spruce Lane': (5.2, 1.08)}
    defaults = {'residential': (7, 1.8), 'unclassified': (6.6, 1.6),
                'primary': (11.2, 2), 'secondary': (8.4, 1.85),
                'tertiary': (8.85, 2), 'trunk': (11.5, 2.05),
                'service': (4.4, .45), 'living_street': (5.2, 1.3),
                'secondary_link': (5, .85), 'trunk_link': (6, 1),
                'tertiary_link': (5, 1)}
    public = limit.buffer(2.5)
    scenery = visible_region(limit)
    candidates = []
    for osm_id,(refs,tags) in sorted(ways.items()):
        name, kind = tags.get('name',''), tags.get('highway')
        if kind not in defaults or name in skipped or tags.get('area') == 'yes':
            continue
        if kind == 'service' and not name and osm_id not in (736539048,1311607552):
            continue
        if osm_id in (779579849, 148121623):
            continue  # Mercer fork legs meet at the shared point, below.
        coords = [points[i] for i in refs]
        if len(coords)<2 or not shp.intersects(scenery,shp.LineString(coords)):
            continue
        w, v = widths.get(name, defaults[kind])
        # The two slip roads at Chambers are single lanes separated by
        # a planted island. Neither carries the full two-way section.
        if osm_id in (586584720, 586584721):
            w, v = 4.1, 1.54
        # Several short side lanes pass between buildings less than a
        # standard residential street apart. Keep the continuous carriageway
        # in the gap. Coordinates are fitted to the adjoining outlines.
        if osm_id == 11645680:
            coords = [(388.45, -112.37), (388.42, -116.06), (388.27, -144.65)]
        if osm_id == 148126690:
            coords[3:7] = [(56.72, -222.37), (58.97, -220.71),
                           (62.34, -220), (98.28, -220.45)]
        if osm_id == 11648341:
            coords[2:5] = [(29.74, -649.27), (50.88, -650.68), (120.34, -656.12)]
        if osm_id == 11640270:
            coords[-1] = (49.4, -492.59)
        if osm_id == 690910957:
            w, v = 5.4, 1.05
        if osm_id == 736539048:
            w, v = 3.22, .245
        if osm_id == 11647724:
            coords[-1] = (322.28, -390.49)
        if name == 'Witherspoon Street' and coords[0][1] == 0:
            w, v = 10.6, 3.15
        if name == 'North Harrison Street' and min(p[1] for p in coords) > -1620 and max(p[1] for p in coords) < -810:
            w, v = 6.4, 1.65
        if name == 'Bayard Lane' and kind != 'trunk':
            w, v = 6.4, 1.25
        # Space for a grass utility strip and a separate pedestrian path
        # as seen on the school approach at Walnut Lane and on upper US 206.
        if name == 'Walnut Lane' and min(z for x,z in coords)>-1305:
            v = 3.62
        if osm_id == 365793298: # Moore, between Hamilton and Franklin
            v = 3.84
        if osm_id == 11641596: # Hawthorne, at the 5-bay brick house
            v = 3.68
        if osm_id == 448510076: # parallel parking and walks on Oak
            w, v = 8.85, 3.32
        if osm_id == 357818717: # one lane around Evelyn's planted island
            w, v = 4.57, 1.126
        if name == 'Bayard Lane' and kind == 'trunk' and max(z for x,z in coords)<-340:
            v = 2.76
        if name == 'Mercer Street Link':
            # Service lane directly behind the pavilion on the south side.
            coords = [(-366.7,28.31),(-353.4,25.15),(-322,23),(-306,22),(-299.67,20)]
        if name == 'John Street Alley':
            v = .6
        if name in ('Princeton Cemetery Road','Elm Drive'):
            continue
        opened = (name and tags.get('access') not in ('private','no','customers','residents')
                  and tags.get('foot') not in ('private','no') and kind != 'trunk_link')
        for path in downtown(name, coords):
            if name == 'Stockton Street':
                opened = False
            elif path[0][1] == 0 or path[-1][1] == 0:
                if path[-1][1] == 0:
                    path.reverse()
                side = 1 if path[1][1]>0 else -1
                m = mouths.get((path[0][0],side))
                if not m:
                    continue
                x, w = m
                path = approach(path,x,side)
                if not path:
                    continue
            line = shp.LineString(path)
            # Stop on Stockton at the far end of the public monument walk.
            # The service exit at 195 is shown from both sides of Moore.
            # Include its paved reach in the model. It has no street name.
            direct = osm_id in (497753547,736539048) or bool(opened and public.covers(line) and line.centroid.y < 0)
            parts = [(direct,line.intersection(scenery))]
            if opened and not direct and line.intersection(limit).length > 10:
                parts = [(True, line.intersection(limit)),
                         (False, line.intersection(scenery).difference(limit))]
            for allowed, geometry in parts:
                for piece in sections(geometry):
                    if piece.geom_type != 'LineString' or piece.length < .1:
                        continue
                    points2 = [(round(x,3),round(z,3)) for x,z in piece.coords]
                    candidates.append(dict(id=osm_id, name=name, path=points2, width=w, verge=v,
                        open=allowed, kind=kind, oneWay=osm_id==736539048 or tags.get('oneway') in ('yes','-1')))
    return candidates

def footways(ways,points):
    """Independent public walks set well back from the curb.

    At the Bayard churches the mapped path sits behind a grass strip.
    Follow it through the marked side-road crossings to the junction
    at Robeson Place. The ends join the narrow shared verge.
    """
    path=[(-439.45,-7.83),(-439.09,-16.63)]
    for k in [966580668,1020280597,1020280598,1020280606,1020280607,1231789656,
              1231789657,1231789658]:
        coords=[points[j] for j in ways[k][0]]
        if k==966580668:
            coords=coords[:2]
        if k==1231789656:
            coords=coords[:2]
        path.extend(p for p in reversed(coords) if p!=path[-1])
    path.append((-480.66,-361.67))
    return [{'path':path,'width':1.55,'name':'Bayard Lane'}]


def paved_areas(rows,walks=()):
    """Clip the complete union once, then tile it for stable triangulation
    and relief interpolation. No dozens of superimposed quads at junctions."""
    fork = -417.75

    def belt(extra):
        ribbons = []
        for row in rows:
            w = row['width'] * .5 + extra*row['verge']
            p = row['path']
            if row['id']==448509235 and not extra:
                # North Stanworth. The perpendicular stalls enter directly
                # from the road on either side. Keep both margins supported
                # at carriageway level, with the raised ends at the next bay.
                (x,z),(u,v) = p[:2]
                for a,b,side in [(-441.,-387.35,-1),(-427.94,-394.45,1)]:
                    stops = [(t,z+(t-x)*(v-z)/(u-x)) for t in [a,b]]
                    pad = shp.LineString(stops).buffer(side*(w+row['verge']),single_sided=True)
                    ribbons.append(pad)
            if row['id'] == 11647171:
                # Coffee shop and church return. The extra shoulder tapers
                # beyond the exposed grate, never through the raised kerb.
                head = 4.024 + extra * row['verge']
                ribbons.append(shp.Polygon([(-242.924-head,-75.8),(-242.924+head,-75.8),
                                             (-243.65+w,-94.1),(-243.65-w,-94.1)]))
                p = p[2:]
                ribbons.append(shp.LineString(p).buffer(w, quad_segs=4, cap_style='flat'))
            else:
                ribbons.append(shp.LineString(p).buffer(w, quad_segs=4))
        # The two branches of US 206 and the west end of Nassau form
        # a single oblique junction. Cut the split into the whole belt so
        # there is no curved kerb through the middle of the carriageway.
        if extra:
            for walk in walks:
                line=shp.LineString(walk['path'])
                ribbons.append(line.buffer(walk['width']/2,quad_segs=4))
                # Join the back walk to the street pavement. This inner
                # strip is grass, except across the driveway cuts.
                ribbons.append(line.buffer(4.25,single_sided=True,quad_segs=4))
            outline = [(fork+.1, -13.5), (fork+.1, 13.5), (-432.3, 13.5),
                       (-438.4,17.91), (-448.4,3.2), (-441.36,-5.59),
                       (-436.29,-13.5)]
        else:
            outline = [(fork+.1,-8.5), (fork+.1,8.5), (-432.58,8.5),
                       (-434.4,9.14), (-436.11,10.57), (-441.28,15.21),
                       (-446.51,6.81), (-439.04,1.52), (-435.84,-1.38),
                       (-434.45,-4.37), (-433.91,-7.54), (-433.91,-13.51),
                       (-421.91,-13.51), (-421.91,-10.74), (-421.61,-9.62),
                       (-420.79,-8.8), (-419.67,-8.5)]
        ribbons.append(shp.Polygon(outline))
        # Slight rounding at inside kerb corners.
        area = shp.union_all(ribbons, grid_size=.001)
        return area.buffer(1.04, quad_segs=3).buffer(-1.04, quad_segs=3).simplify(.024)
    # The original Hulfish curbs continue to each side street. Cut the
    # two matching reaches away and leave the central paving untouched.
    def keep_out():
        line = [(fork, 13.5), (237.74, 13.5), (310, 9.6), (1595, 9.6)]
        shapes = [shp.Polygon(line+[(x,-z) for x,z in reversed(line)]),
                  shp.box(-253,-76,-234,0), shp.box(-182,-31,-173,0),
                  shp.box(-11.2,-85,11,0), shp.box(-155,-190,-35.14,-168)]
        return shp.unary_union(shapes)

    asphalt = belt(0)
    outer = belt(1)
    # Moore opposite Franklin. At the high school exit the marked
    # crossing is on asphalt between two concrete returns. The mapped
    # one-way drive behind it is scenery, outside the public street.
    exit_lane = shp.Polygon([
        (497.8,-709.81),(498.51,-709.81),(498.81,-709.08),
        (499.27,-708.52),(499.9,-708.12),(500.54,-707.96),
        (503.69,-707.75),(506.4,-706.92),(506.4,-700.35),
        (502.04,-700.97),(500.48,-701.05),(499.64,-700.92),
        (499.01,-700.69),(498.42,-700.12),(498.01,-699.17),
        (497.8,-699.17)])
    opening = exit_lane.intersection(outer)
    asphalt = asphalt.union(opening)
    # The footway around Evelyn Place follows the outside of the loop.
    # Inside it a narrow raised curb surrounds one continuous planted bed.
    island = next(r for r in rows if r['id']==357818717)
    center = shp.Polygon(island['path']).buffer(-island['width']/2)
    outer = outer.union(center.buffer(.23))
    mask = keep_out()
    # June 2026 returns. Asphalt runs up to the west wall in Bank Street
    # and to both walls in John Street Alley. Clip only the raised apron.
    flush = shp.union_all([shp.Polygon([(-307,-49),(-303,-49),(-299.67,-27),
                                    (-299.67,-13.5),(-307,-13.5)]),
                           shp.box(-182,-52,-173,-31)])
    bitumen = asphalt.difference(mask)
    paths = outer.difference(asphalt).difference(mask).difference(flush)
    # Faces only at walk edges. Clipping an already cut polygon's boundary
    # would put a vertical sill across the open ends of the street.
    edge = asphalt.boundary.difference(mask).difference(flush)
    # At the rear of the crossing the apron continues into the drive.
    edge = edge.difference(opening.boundary.intersection(outer.boundary.buffer(.001)))
    outside = outer.boundary.difference(mask).difference(flush).difference(exit_lane)
    return bitumen, paths, edge, outside


def rings(poly):
    def coords(ring):
        return [[round(x,4), round(z,4)] for x,z in list(ring.coords)[:-1]]
    return [coords(r) for r in (poly.exterior, *poly.interiors)]


def pieces(geom):
    import numpy as np
    # A diagonal through each cell fixes the local slope, including at
    # junctions where several sidewalks meet one road. Output only touched
    # cells, and keep interior ground as holes.
    x0,z0,x1,z1 = geom.bounds
    clipped = []
    z = floor(z0/GRID)*GRID
    while z < z1:
        g = FRONT_GRID if FRONT_NORTH <= z < FRONT_SOUTH else GRID
        for x in range(floor(x0/g)*g,ceil(x1/g)*g,g):
            patch = shp.clip_by_rect(geom,x,z,x+g,z+g)
            if patch.is_empty:
                continue
            if not patch.is_valid:
                patch = shp.make_valid(patch)
            corners = np.array([(x,z),(x+g,z),(x+g,z+g),(x,z+g)])
            for half in [[0,1,2],[0,2,3]]:
                for p in sections(patch.intersection(shp.Polygon(corners[half]))):
                    if p.geom_type=='Polygon' and p.area>.000001:
                        clipped.append(rings(p))
        z += g
    return clipped


def format_rows(rows):
    def dump(obj):
        return json.dumps(obj,ensure_ascii=False,separators=(',', ':'),allow_nan=False)
    return '[\n' + ',\n'.join(dump(obj) for obj in rows) + '\n]'


def save_streets(folder):
    ways, nodes, _ = read_map(folder)
    limit = bounds(ways, nodes)
    rows = roads(ways, nodes, limit)
    walks = footways(ways,nodes)
    asphalt, walk, edge, rim = paved_areas(rows,walks)
    def lines(geometry):
        return [[[round(x,4), round(z,4)] for x,z in p.coords]
                for p in sections(geometry) if p.length>.008]
    print('Tracing', len(rows), 'street reaches', flush=True)
    groups = {'roads':rows, 'asphalt':pieces(asphalt), 'paths':pieces(walk),
              'curbs':lines(edge), 'rims':lines(rim), 'footways':walks}
    for name, items in groups.items():
        print(name, len(items), flush=True)
    DEST.mkdir(parents=True,exist_ok=True)
    text = ',\n'.join(json.dumps(key)+': '+format_rows(seq) for key,seq in groups.items())
    (DEST/'streets.json').write_text('{\n'+text+'\n}\n',encoding='utf8',newline='\n')


if __name__ == '__main__':
    save_streets(Path(sys.argv[1]))
