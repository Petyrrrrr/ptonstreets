"""Optional preprocessing of Nassau's surrounding buildings and vegetation.

The public player needs only the checked-in results. See SOURCES.md for
map extracts and the procedure for producing local point grids. No network
or additional packages are required by the JavaScript build.
"""
from bisect import bisect_left
from collections import Counter
from math import atan2, cos, floor, hypot, sin
from pathlib import Path
import json
import sys
from xml.etree import ElementTree
import numpy as np
from scipy import ndimage
import shapely as shp
from network import EXTRACTS, read_map, bounds, visible_region, sections, rings, format_rows, DEST, GRID
from network import FRONT_GRID, FRONT_NORTH, FRONT_SOUTH
from entries import placement


def building_ways(folder, ways, points, limit):
    # OSM building relations can leave both the outer way and the courtyard
    # untagged. Preserve the interior courtyards e.g. at Princeton High School.
    included, relations = set(), {}
    for name in EXTRACTS:
        data = ElementTree.parse(folder / (name + '.osm'))
        for rel in data.iter('relation'):
            tags = {t.get('k'): t.get('v') for t in rel.iter('tag')}
            if 'building' not in tags:
                continue
            members = [(int(t.get('ref')), t.get('role')) for t in rel.iter('member')
                       if t.get('type') == 'way' and int(t.get('ref')) in ways]
            relations['r' + rel.get('id')] = members, tags
    for key, (members, tags) in sorted(relations.items()):
        outer, inner = [], []
        for ref, role in members:
            path = [points[i] for i in ways[ref][0]]
            if len(path) < 4 or path[0] != path[-1]:
                continue
            (inner if role == 'inner' else outer).append(shp.Polygon(path))
            included.add(ref)
        if not outer:
            continue
        area = shp.union_all(outer).difference(shp.union_all(inner))
        if limit.intersects(area):
            yield key, area, tags
    for key,(nodes,tags) in sorted(ways.items()):
        if key in included or 'building' not in tags or len(nodes) < 4 or tags['building'] == 'no':
            continue
        geom = shp.Polygon([points[i] for i in nodes])
        if not limit.intersects(geom) or geom.area < 3:
            continue
        yield key, geom if geom.is_valid else geom.buffer(0), tags


def other_ways(folder, outlines, knots, limit):
    # Prefer the local OSM outline. In a gap only, accept an independent
    # footprint whose area overlaps the mapped stock by less than 13%.
    tree = shp.STRtree([g for k,g,t in outlines])
    xs = [pt[0] for pt in knots]

    def local(pair):
        e = (pair[0]+74.6597517)*84900
        n = (pair[1]-40.3496722)*111047
        x, z = .94*e+.342*n, .342*e-.94*n
        i = max(1, min(len(xs)-1, bisect_left(xs,x)))
        (a,b),(c,d) = knots[i-1:i+1]
        t = min(1, max(0, (x-a)/(c-a)))
        return round(x,2), round(z-((1-t)*b+t*d),2)

    data = json.loads((folder/'structure-rings.json').read_text())
    for key, loops in sorted(data.items()):
        if key in ('85921858','85998743','87241411'):
            continue  # modeled Witherspoon storefronts and the newer Park Place house
        poly = shp.Polygon([local(p) for p in loops[0]]).buffer(0)
        if poly.area < 16 or not limit.intersects(poly):
            continue
        near = [outlines[n][1] for n in tree.query(poly)]
        if near:
            covered = shp.union_all(near)
            if covered.intersection(poly).area >= poly.area*.13:
                continue
            poly = poly.difference(covered.buffer(.12))
        yield 'f'+key, poly, {}


def oriented(poly):
    # The longest rectangle side usually parallels the ridge. Test both
    # orientations against the returns. Parameterize by actual plan length.
    rect = poly.minimum_rotated_rectangle
    p = np.array(list(rect.exterior.coords)[:4])
    q = np.roll(p,-1,axis=0)-p
    size = np.linalg.norm(q,axis=1)
    k = np.argmax(size)
    angle = atan2(q[k,1],q[k,0])
    cx,cz = p.mean(axis=0)
    return cx,cz,angle,size[k]/2,size[(k+1)%4]/2


def roof_samples(poly, dsm):
    a,b,c,d = poly.bounds
    x = np.arange(max(0,floor(a)+900), min(2500,floor(c)+901))
    z = np.arange(max(0,floor(b)+2700), min(3000,floor(d)+2701))
    u,v = x-899.5,z-2699.5
    mask = shp.contains_xy(poly.buffer(-.74),u,v[:,None])
    h = dsm[z[:,None],x]
    rows,cols = np.nonzero(mask & (h>1.8) & (h<45))
    return u[cols],v[rows],h[rows,cols]


def category(poly, tags):
    kind = tags.get('building')
    if kind in ('shed','garage','garages','storage_tank','roof') or poly.area<45:
        return 'shed'
    if kind in ('church','school','university','dormitory','civic') or tags.get('amenity') in ('school','place_of_worship','library'):
        return 'hall'
    if kind in ('commercial','office','supermarket','retail') or 'shop' in tags:
        return 'shop'
    if kind=='apartments' or poly.area>415:
        return 'block'
    return 'house'


def fit(poly, kind, dsm):
    cx,cz,angle,a,b = oriented(poly)
    x,z,y = roof_samples(poly,dsm)
    small = kind in ('house','shed')
    limit = dict(house=12.6, shed=6.5, shop=18.5, block=28, hall=36)[kind]
    under = dict(house=3.5, shed=2.4, shop=3.5, block=5.8, hall=6)[kind]
    fallback = dict(house=6.35,shed=2.56,shop=7.45,block=9.4,hall=12.7)[kind]
    eave = fallback
    style = 'gable' if small else 'flat'
    rise = min(b*.526,3.25) if small else 0
    source = 'estimate'
    # Tall trees in front of gables and air handling units can bias upper
    # quantiles. Trim outliers and use a median residual on interior returns.
    if y.size >= 9:
        q10,q25,q50,q75,q90 = np.percentile(y,[10,25,50,75,90])
        if q25 <= limit+2 and q50 >= under-.9:
            keep = (y>=q10-1.1)&(y<=min(limit+3,q75+1.75))
            x,z,y = x[keep]-cx,z[keep]-cz,y[keep]
            u = x*cos(angle)+z*sin(angle)
            v = z*cos(angle)-x*sin(angle)
            # A low, level building may have a nearly flat roof, regardless
            # of whether it is tagged as a shop or a detached residence.
            source = 'median'
            style,rise = 'flat',0.
            eave = min(limit, max(under, float(q50)))
            if y.size>8:
                best = np.median(abs(y-eave))*.9
                for rev in (False,True):
                    along,across,l,w = (v,u,b,a) if rev else (u,v,a,b)
                    slope = np.clip(1.-abs(across)/w,0,1)
                    hip = np.minimum(slope,(l-abs(along))/min(w,l*.82))
                    for name,profile in [('gable',slope),('hip',hip)]:
                        ds = profile-profile.mean()
                        h = np.clip(float(ds@(y-y.mean()))/max(.001,ds@ds),0,min(w*.98,8))
                        if h<.86:
                            continue
                        e = float(np.median(y-profile*h))
                        score = np.median(abs(y-profile*h-e)) + .045
                        if score>=best or e<under-.65 or e>limit:
                            continue
                        best,style,rise,eave,source = score,name,h,max(e,under),'slope'
                        axis = rev
                if style!='flat' and axis:
                    a,b,angle = b,a,angle+np.pi/2
            # Leaf-off data can be scattered or a group of wings may not
            # resolve to a single ridge. Preserve the low return and cap an
            # inferred pitch rather than reproducing trees as extra storeys.
            if style=='flat' and small and q75-q25>.86:
                style,rise,source = 'gable',min(b*.59,max(1.25,(q75-q25)*1.46),3.45),'inferred'
                eave = min(limit,max(under,min(q25-.23,q50-rise*.59)))
    return [round(float(eave),2), round(float(rise),2),style,
            round(float(cx),3),round(float(cz),3),round(float(angle),5),
            round(float(a),3),round(float(b),3)], source


def street_index():
    network = json.loads((DEST/'streets.json').read_text())
    rows = network['roads']
    rows.append(dict(path=[(-427.91,0),(237.74,0),(310,0),(1595,0)],
                     width=12,verge=3.6,name='Nassau Street'))
    lines = [shp.LineString(d['path']) for d in rows]
    tree = shp.STRtree(lines)
    def nearest(poly):
        i = tree.nearest(poly.centroid)
        line = lines[i]
        row = rows[i]
        width = row['width']*.5+row['verge']
        if row['name']=='Nassau Street':
            width = 13.5-3.9*max(0,min(1,(poly.centroid.x-237.74)/(310-237.74)))
        return line,width
    # The highest-priority custom buildings may intentionally fill an old
    # lot line. Clip only the automatic stock where a width estimate extends
    # past one of the mapped building corners.
    zone = [p.buffer(row['width']/2+row['verge']+.025,quad_segs=3)
            for p,row in zip(lines[:-1],rows[:-1])]
    zone += [shp.Polygon([(-434,13.5),(237.74,13.5),(310,9.6),(1595,9.6),
                          (1595,-9.6),(310,-9.6),(237.74,-13.5),(-434,-13.5)])]
    zone += [shp.LineString(r['path']).buffer(r['width']/2+.025,quad_segs=4)
             for r in network['footways']]
    return nearest,shp.STRtree(zone),zone


def front(ring, line, width):
    # Long, outward-facing walls with a direct line toward a street win.
    # The exterior has positive signed area. Store only the winning edge
    # and the available front yard for the path and entry treatment.
    winners = []
    for j,(x,z) in enumerate(ring):
        u,v = ring[(j+1)%len(ring)]
        l = hypot(u-x,v-z)
        if l<.9:
            continue
        mid = shp.Point((x+u)/2,(z+v)/2)
        foot = line.interpolate(line.project(mid))
        dist = mid.distance(foot)
        facing = ((foot.x-mid.x)*(v-z)-(foot.y-mid.y)*(u-x))/(l*max(.01,dist))
        if facing<.38:
            continue
        score = dist+(1-facing)*15-min(l,11)*.89
        winners.append((score,j,round(max(.0,dist-width),2)))
    return list(min(winners)[1:]) if winners else [-1,0]


def footprints(outlines, dsm, nearest, tree, roads):
    records = []
    for key, geom, tags in outlines:
        nearby = tree.query(geom,predicate='intersects')
        if nearby.size:
            geom = geom.difference(shp.union_all([roads[n] for n in nearby]))
        parts = sorted((p for p in sections(geom) if p.geom_type=='Polygon' and p.area>=5),
                       key=lambda p:-p.area)
        for poly in parts:
            poly = shp.orient_polygons(poly.simplify(.07))
            shape = rings(poly)
            kind = category(poly,tags)
            roof,fit_kind = fit(poly,kind,dsm)
            line,w = nearest(poly)
            records.append(dict(id=key,type=kind,plan=shape,roof=roof,fit=fit_kind,
                                front=front(shape[0],line,w)))
    return records


def woodland(outlines, roads, region, dsm):
    # Find broad crowns in leaf-off returns. This is canopy context, not
    # a tree inventory. Suppress roofs before smoothing. A crown may lean
    # over the public way but a trunk cannot sit in the travel lane.
    dsm = np.where((dsm>2)&(dsm<41), dsm, 0.).astype('float32')
    for _,poly,_ in outlines:
        a,b,c,d = poly.bounds
        x0,x1 = max(0,floor(a)+898), min(2500,floor(c)+903)
        z0,z1 = max(0,floor(b)+2698), min(3000,floor(d)+2703)
        if x1<=x0 or z1<=z0:
            continue
        x,z = np.arange(x0,x1)-899.5,np.arange(z0,z1)-2699.5
        mask = shp.contains_xy(poly.buffer(.86,quad_segs=2),x,z[:,None])
        dsm[z0:z1,x0:x1][mask] = 0
    high = ndimage.maximum_filter(dsm, size=3)
    smooth = ndimage.gaussian_filter(high, 1.75)
    peak = ndimage.maximum_filter(smooth, size=9)
    rows,cols = np.nonzero((smooth==peak)&(smooth>3.44))
    shapetree = shp.STRtree([g for _,g,_ in outlines])
    highway = shp.STRtree(roads)
    masked = shp.union_all([
        shp.box(-314,-205,23.95,91), # Palmer Square tree inventory
        shp.box(-431,-40,1306,18),  # hand placed Nassau sidewalk trees
        shp.box(-427,0,-246,46),    # memorial garden
        shp.box(-342,-178,-280,-30)])
    shp.prepare(masked)
    result = []
    for r,c in zip(rows.tolist(),cols.tolist()):
        x,z = c-899.5,r-2699.5
        p = shp.Point(x,z)
        if not region.contains(p) or masked.contains(p):
            continue
        if shapetree.query(p,predicate='dwithin',distance=1.38).size:
            continue
        if highway.query(p,predicate='dwithin',distance=.36).size:
            continue
        height = min(29.,float(high[r,c])*.46+float(smooth[r,c])*.54)
        y0,y1 = max(0,r-4),min(dsm.shape[0],r+5)
        x0,x1 = max(0,c-4),min(dsm.shape[1],c+5)
        density = np.mean(high[y0:y1,x0:x1]>height*.48)
        if density<.17 or height<4.3:
            continue
        radius = min(7.8, height*.32, 1.68+density*5.92)
        result.append([x,z,round(height,1),round(float(radius),1)])
    return result


def relief(ground):
    """Match each of the street triangles and preserve the original datum.

    A 32 m span can run from Nassau across the whole front yard and out
    the back of a house. Use closer samples here to keep the actual change
    in direction at the verge, especially from Linden to Harrison.
    """
    x0,z0 = -960,-2752
    def sample(step, north, south, sigma):
        # First cell center in the 2 m bare ground raster is (-899,-2699).
        x,z = np.meshgrid(np.arange(x0,1665,step),np.arange(north,south+1,step))
        smooth = ndimage.gaussian_filter(ground,sigma)
        h = ndimage.map_coordinates(smooth,[(z+2699)*.5,(x+899)*.5],
                                    order=1,mode='nearest')
        edge = np.maximum.reduce([-288-x,x-32,-224-z,z-64])
        t = np.clip(edge/145.,0.,1.)
        return np.round((h-63.)*t*t*(3-2*t),3)

    grid = sample(GRID,z0,384,5.)
    # The 2015 ground classification still contains a mound in the
    # Avalon construction yard. Interpolate the single affected node
    # between its unaltered neighbours under the later apartments.
    i,j = (-768-z0)//GRID,(64-x0)//GRID
    grid[i,j] = round((grid[i,j-1]+grid[i,j+1]+grid[i-1,j]+grid[i+1,j])/4,3)
    fine = sample(FRONT_GRID,FRONT_NORTH,FRONT_SOUTH,1.)
    # The Firestone terrace has its own retaining wall and raised lawn.
    # The raster smooths that abrupt step back onto the public walk. Hold
    # the 16 m verge level to the next row under the authored terrace,
    # blending back into the campus on either side and at the 32 m row.
    xs = np.arange(x0,1665,FRONT_GRID)
    terrace = np.interp(xs,[136,152,224,240],[0.,1.,1.,0.])
    row = (24-FRONT_NORTH)//FRONT_GRID
    fine[row] = np.round(fine[row]*(1-terrace)+fine[row-1]*terrace,3)
    for row,z in [(0,FRONT_NORTH),(-1,FRONT_SOUTH)]:
        # Continuous with the neighboring 32 m triangles along the seam.
        fine[row] = np.interp(np.arange(x0,1665,FRONT_GRID),
                              np.arange(x0,1665,GRID),grid[(z-z0)//GRID])
    front = dict(step=FRONT_GRID,x=x0,z=FRONT_NORTH,heights=fine.tolist())
    return dict(step=GRID,x=x0,z=z0,datum=63,heights=grid.tolist(),front=front)


def prepare(folder):
    ways,points,knots = read_map(folder)
    limit = bounds(ways,points)
    region = visible_region(limit)
    shp.prepare(region)
    outlines = list(building_ways(folder,ways,points,region))
    additions = list(other_ways(folder,outlines,knots,region))
    print('Map polygons',len(outlines),'supplementary',len(additions),flush=True)
    outlines.extend(additions)
    dsm = np.load(folder/'heights.npy')
    streets,tree,roads = street_index()
    records = footprints(outlines,dsm,streets,tree,roads)
    placement(records,roads,streets)
    print('Approaches',sum(len(q.get('entry',()))==6 for q in records),flush=True)
    print('Roof estimates',Counter(q['fit'] for q in records),flush=True)
    print('Shapes',Counter(q['roof'][2] for q in records),flush=True)
    print('Uses',Counter(q['type'] for q in records),flush=True)
    trees = woodland(outlines,roads,region,dsm)
    print('Canopy peaks',len(trees),flush=True)
    height = relief(np.load(folder/'ground.npy'))
    (DEST/'heights.json').write_text(json.dumps(height,separators=(',',':'))+'\n',encoding='utf8',newline='\n')
    for name,rows in [('footprints',records),('canopy',trees)]:
        (DEST/(name+'.json')).write_text(format_rows(rows)+'\n',encoding='utf8',newline='\n')


if __name__=='__main__':
    prepare(Path(sys.argv[1]))
