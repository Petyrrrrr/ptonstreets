"""Build the optional paths, fields and service courts from the same map.

This is a scenery layer. A drive, pool, yard or informal path does not
add any walking privileges. Parking bay directions, occupancy, landscape
colours and infield markings are estimates, independent of the street
and building surveys. See SOURCES.md for the extract boundaries.
"""
import json
from collections import Counter, defaultdict
from math import atan2, ceil, cos, floor, hypot, pi, sin
from pathlib import Path
import sys

import shapely as shp
from context import oriented, street_index
from network import DEST, bounds, format_rows, pieces, read_map, sections, visible_region

# Individually modeled streets, forecourts, parks and campus edges.
# The small Griggs court is fitted separately on the west of Witherspoon.
CUSTOM = [
    (-288,-185.9,9.8,82), (-208,-80,-182,-45), (-271,-148,-248,-130),
    (8.4,-93.7,113,-82), (117.9,-63.1,135.14,-38.37), (118.2,-89,146.44,-63.1),
    (15.6,-203.5,45.1,-170.9), (9.6,-90,118,-13.4), (23.95,13.5,491,90),
    (488,-246,621,-72), (1061,-328,1166,-175), (719,-360,837,-317),
    (828,-184,847,-166), (491,9.55,955,46)
]
CUSTOM_WAYS = {
    1337614862, 1337614863, 1337614864, 1337614865, # Griggs Lot
    966570594, 1328149124, # the alley behind Palmer Square East
    1419702476, # Campus gate closed in the June 2026 view just east of the garden
    1020280598, 1020280607,  # Bayard Lane has separately fitted walks
    966624251, # south Hamilton walk already in the verge
    1342267388, 1342267389, 966618096, 966618094, # Oak to South Stanworth
    1167643088,  # Modelled utility fence on Wiggins
    11643840, 1020280596, 1188319099, 1502491082, 1502491083,
    1312897561, 1312897560, 741654451,
    966580668, 966538797, 966538798, 1341100436, 1313868285  # Stockton and Robeson
}


def merge(geoms):
    return shp.union_all(geoms, grid_size=.002)


def clean(geom):
    return geom if geom.is_valid else geom.buffer(0)


def rounded(x):
    return round(float(x), 3)


def xy(x, z):
    return [rounded(x), rounded(z)]


def local_box(x, z, c, s, a, b):
    return shp.Polygon([(x+c*i-s*j,z+s*i+c*j) for i,j in
                        [(-a,-b),(a,-b),(a,b),(-a,b)]])


def bays(area, routes, trees, obstacles):
    """Generate perpendicular bays inside a lot, using the adjacent aisles.
    For a large court with no mapped aisle, span the long axis of the lot.
    Require clear access and suppress conflicts around bends and ends.
    """
    rows = []
    if area.area < 56:
        return rows
    legs = []
    for line in routes:
        for part in sections(line.intersection(area.buffer(1.8))):
            if part.geom_type != 'LineString':
                continue
            for (x,z),(u,v) in zip(part.coords, list(part.coords)[1:]):
                length = hypot(u-x,v-z)
                if length>4.7:
                    legs.append((length,x,z,u,v))
    if not legs:
        x,z,t,a,b = oriented(area)
        if b<4.64:
            return rows
        c,s = cos(t),sin(t)
        n = max(1,round(b*2/16.92))
        for j in range(n):
            shift = -b+(j+.5)*b*2/n
            if b*2/n < 15.8:
                shift -= 2.65
            ux,uz = x-s*shift,z+c*shift
            legs.append((2*a,ux-a*c,uz-a*s,ux+a*c,uz+a*s))
    lanes = merge([shp.LineString([(x,z),(u,v)]).buffer(2.39,quad_segs=2)
                   for _,x,z,u,v in legs])
    boundary = area.buffer(.18).difference(lanes)
    shp.prepare(boundary)
    centers = []
    for length,x,z,u,v in sorted(legs, reverse=True):
        c,s = (u-x)/length,(v-z)/length
        angle = rounded(atan2(s,c))
        n = max(1,floor((length+.18)/2.71))
        gap = min(2.96,length/n)
        for side in (-1,1):
            for j in range(n):
                a = length*.5+(j-(n-1)*.5)*gap
                px,pz = x+a*c-side*5.35*s,z+a*s+side*5.35*c
                pt = shp.Point(px,pz)
                if not boundary.contains(pt) or any((m-px)**2+(k-pz)**2<2.49**2 for m,k in centers):
                    continue
                rect = local_box(px,pz,c,s,1.24,2.5)
                if not boundary.covers(rect):
                    continue
                if trees.query(rect,predicate='dwithin',distance=.47).size:
                    continue
                if obstacles.query(rect,predicate='dwithin',distance=.26).size:
                    continue
                centers.append((px,pz))
                rows.append([*xy(px,pz),angle,rounded(gap),side])
    return rows


def features(ways, points, limit, roads):
    # Pave only mapped paths. The continuous sidewalks in network.py
    # replace any duplicate OSM footways near their outer edges.
    areas, lots, drives, courts, fences = defaultdict(list), [], [], [], []
    streetways = {r['id'] for r in roads}
    for key,(nodes,tags) in sorted(ways.items()):
        if len(nodes)<2 or key in CUSTOM_WAYS or key in streetways or 'building' in tags:
            continue
        if not any(k in tags for k in ('highway','amenity','landuse','natural','leisure','barrier')):
            continue
        path = [points[i] for i in nodes]
        line = shp.LineString(path)
        if not limit.intersects(line) or line.length<.05:
            continue
        if tags.get('layer','0') not in ('0','+0') or tags.get('tunnel')=='yes':
            continue
        surface = tags.get('surface','')
        use,kind = tags.get('leisure',''),tags.get('highway','')
        if tags.get('barrier') in ('wall','fence'):
            fences.append((key,line,tags.get('barrier')))
        if path[0]==path[-1] and len(path)>=4:
            poly = clean(shp.Polygon(path))
            if tags.get('amenity')=='parking' and tags.get('parking') not in ('underground','multi-storey'):
                areas['lot'].append(poly)
                lots.append((key,poly))
                continue
            if use=='pitch':
                sport=tags.get('sport','')
                key2 = dict(tennis='tennis',basketball='court',beachvolleyball='sand',
                            american_football='turf',soccer='turf',baseball='field').get(sport,'field')
                areas[key2].append(poly)
                courts.append((key,poly,sport))
                continue
            if use=='swimming_pool' or tags.get('natural')=='water':
                areas['pool' if use else 'water'].append(poly)
                if use:
                    areas['pad'].append(poly.buffer(.68,quad_segs=2))
                continue
            if use=='playground':
                areas['sand'].append(poly)
                continue
            if use=='park' or tags.get('landuse') in ('grass','village_green','recreation_ground','cemetery'):
                areas['park'].append(poly)
                continue
            if tags.get('natural')=='wood':
                areas['wood'].append(poly)
                continue
            if tags.get('area')=='yes':
                if kind in ('footway','pedestrian'):
                    areas['pavers'].append(poly)
                continue
        if kind=='service':
            service = tags.get('service','')
            one = service=='driveway' or tags.get('oneway') in ('yes','-1')
            width = 5.35 if service=='parking_aisle' else 3.45 if one else 4.75
            if key in (297186656,297186657,297186658):
                width = 5.63 if key!=297186657 else 3.86
            paint='dust' if surface in ('gravel','dirt','ground','unpaved') else 'drive'
            areas[paint].append(line.buffer(width/2,quad_segs=3))
            drives.append(line)
        elif kind in ('footway','cycleway','path','steps','pedestrian'):
            if tags.get('footway') in ('crossing','traffic_island'):
                continue
            edge=tags.get('footway')=='sidewalk'
            width = 2.66 if kind in ('cycleway','pedestrian') else 1.52 if edge else 1.27
            paint = 'path'
            if surface in ('fine_gravel','gravel','unpaved','ground','sand') or kind=='path':
                paint = 'dust'
            elif surface in ('asphalt','paved') or kind=='cycleway':
                paint = 'trail'
            elif surface in ('paving_stones','brick','sett'):
                paint = 'pavers'
            # A slight overlap of the concrete and the back of the
            # sidewalk is harmless. Avoid spurious double sidewalk strips.
            areas['walk' if edge else paint].append(line.buffer(width*.5,quad_segs=2))
    return areas,lots,drives,courts,fences


def prepare(folder):
    ways,points,_ = read_map(folder)
    region = visible_region(bounds(ways,points))
    roads = json.loads((DEST/'streets.json').read_text())['roads']
    _,_,zone = street_index()
    street = merge(zone)
    mask = merge([shp.box(*bounds) for bounds in CUSTOM]+[
        shp.LineString([(-434,-3.7),(-542.26,-2.02)]).buffer(2.36,cap_style='flat')])
    available = region.difference(mask,grid_size=.003).difference(street,grid_size=.003)
    shp.prepare(region)
    areas,lots,drives,courts,fences = features(ways,points,region,roads)
    print('Mapped surfaces',Counter({k:len(v) for k,v in areas.items()}),flush=True)
    outlines = [clean(shp.Polygon(d['plan'][0], d['plan'][1:])) for d in
                json.loads((DEST/'footprints.json').read_text())]
    built = shp.STRtree(outlines)
    trees = shp.STRtree([shp.Point(x,z) for x,z,*_ in json.loads((DEST/'canopy.json').read_text())])
    # Never issue a second, slightly offset sidewalk beside the modeled one.
    walk = merge(areas.pop('walk',[]))
    # The mapped sidewalk may be beyond a grassy strip. The public walk
    # already spans that verge in the street layer. Drawing both creates
    # a second parallel ribbon through lawns and front gardens.
    areas['path'].append(walk.difference(street.buffer(4.2,quad_segs=2)))
    # Preserve the access roads in the tarmac while emitting one surface
    # for each car park. The markings later follow the mapped aisle bearing.
    route_index=shp.STRtree(drives)
    parking=[]
    count=0
    for key,poly in lots:
        if key==1020009966:
            # Albert Way's parking structure has its own decks and bays.
            continue
        lot=poly.intersection(available,grid_size=.003)
        if lot.area<5:
            continue
        nearby=sorted(route_index.query(lot,predicate='dwithin',distance=1.65))
        slots=bays(lot,[drives[i] for i in nearby],trees,built)
        if slots:
            count+=1
            parking.extend(slots)
    # Resolve crossing rows at an angled end and adjacent lot boundaries.
    rects=[local_box(x,z,cos(t),sin(t),1.25,2.47) for x,z,t,*_ in parking]
    index=shp.STRtree(rects)
    kept=set()
    for i,rect in enumerate(rects):
        if kept.isdisjoint(index.query(rect,predicate='intersects')):
            kept.add(i)
    parking=[parking[i] for i in sorted(kept)]
    print('Parking courts',count,'bays',len(parking),flush=True)

    patches={}
    # Clip at grade changes once, in preprocessing. Small numerical debris
    # can be discarded here instead of producing subpixel geometry in WebGL.
    priority=['pool','pad','water','court','tennis','sand','field','turf',
              'pavers','path','trail','dust','lot','drive','park','wood']
    occupied=[]
    for paint in priority:
        if not areas[paint]:
            continue
        surface=merge(areas[paint]).intersection(available,grid_size=.003)
        if occupied:
            surface=surface.difference(merge(occupied),grid_size=.003)
        surface=surface.simplify(.048)
        parts=[p for p in sections(surface) if p.geom_type=='Polygon' and p.area>.36]
        if not parts:
            continue
        surface=merge(parts)
        patches[paint]=pieces(surface)
        occupied.append(surface)
        print(paint,round(surface.area),'m2,',len(patches[paint]),'patches',flush=True)

    fields=[]
    for key,poly,sport in courts:
        if not available.covers(poly) or poly.area<120:
            continue
        if sport not in ('tennis','soccer','basketball','baseball','american_football'):
            continue
        fields.append([sport,*map(rounded,oriented(poly))])
    rails=[]
    for key,line,kind in fences:
        for part in sections(line.intersection(available)):
            if part.geom_type=='LineString' and part.length>1.4:
                rails.append([kind,[xy(*p) for p in part.coords]])
    # A strong return on the older height grid is sometimes a light pole,
    # a parked bus or a backstop. Keep the mapped paths clear.
    clear=merge([g for k,group in areas.items() if k not in ('wood','park','lot') for g in group])
    omitted=[xy(pt.x,pt.y) for pt in trees.geometries[sorted(trees.query(clear,predicate='contains'))]]
    rim=[xy(x,z) for x,z in region.exterior.coords]
    result={'patches':patches,'bays':parking,'courts':fields,'fences':rails,'omit':omitted,'rim':rim}
    print('Courts',len(fields),'fences',len(rails),flush=True)
    rows=[]
    for key,group in result.items():
        if key=='patches':
            block=',\n'.join(json.dumps(name)+': '+format_rows(seq) for name,seq in group.items())
            item='{\n'+block+'\n}'
        else:
            item=format_rows(group)
        rows.append(json.dumps(key)+': '+item)
    (DEST/'landscape.json').write_text('{\n'+',\n'.join(rows)+'\n}\n',encoding='utf8',newline='\n')


if __name__=='__main__':
    prepare(Path(sys.argv[1]))
