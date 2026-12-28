"""Derive room for the schematic porches and footpaths of background houses.

A plan is authoritative for its outline only. A door bay and a clear path
towards the nearest street are estimates. Never connect the path through
another house, a re-entrant part of its own plan or an intervening road.
"""
from math import floor, hypot
import shapely as shp


def placement(records, streets, nearest):
    outlines = [shp.Polygon(p['plan'][0], p['plan'][1:]).buffer(0) for p in records]
    buildings = shp.STRtree(outlines)
    roads = shp.STRtree(streets)
    for row, poly in zip(records, outlines):
        if row['type']=='shed' or row['front'][0]<0:
            continue
        edges = row['plan'][0]
        i, yard = row['front']
        a,b = edges[i]
        c,d = edges[(i+1)%len(edges)]
        length = hypot(c-a,d-b)
        if length < 1.8:
            continue
        pitch = 3.07 if row['type']=='hall' else 2.79
        n = max(1, floor(length/pitch+.33))
        shift = length/(2*n) if n%2==0 else 0.
        dx,dz = (c-a)/length, (d-b)/length
        x,z = (a+c)/2+shift*dx, (b+d)/2+shift*dz

        def point(u,s):
            return x-u*dx+s*dz, z-u*dz-s*dx

        def band(l,r,near,far):
            return shp.Polygon([point(l,near),point(r,near),point(r,far),point(l,far)])

        # Only test a small rectangle near the doorstep for clearance.
        # Start just off the wall, so concave returns can exclude a deck.
        probe = band(-5.65,5.65,.025,3.65)
        obstacles = [index.geometries[j] for index in (buildings,roads)
                     for j in index.query(probe,predicate='intersects')]
        reach = min(3.64,yard)
        if obstacles:
            test = band(-.811,.811,.025,3.65)
            for g in obstacles:
                chunk = test.intersection(g)
                if not chunk.is_empty:
                    reach = min(reach, min((a-x)*dz-(b-z)*dx for a,b in
                                           shp.get_coordinates(chunk))-.035)
        depth = min(.71, max(0,reach*.58))
        width = min(1.62, length/n*.78)
        center = 0.
        if row['type']=='house' and length>4.8 and reach>3.36:
            # Set the wide deck back into the lot on skewed streets.
            # Narrow side wings can still have an ordinary short stoop.
            lo,hi = max(-5.62,shift-length/2+.11), min(5.62,shift+length/2-.11)
            test = band(lo,hi,.025,2.54)
            for g in obstacles:
                chunk = test.intersection(g)
                if chunk.is_empty:
                    continue
                span = [(x-a)*dx+(z-b)*dz for a,b in shp.get_coordinates(chunk)]
                if max(span)<0:
                    lo = max(lo,max(span)+.14)
                elif min(span)>0:
                    hi = min(hi,min(span)-.14)
                else:
                    lo=hi=0
            if min(-lo,hi)>=1.23 and hi-lo>3.11:
                depth=1.66
                width = min(hi-lo, length*.84, 8.22)
                # Leave room on both sides of an off-center door for the
                # steps, the post itself and its wider foot.
                center = min(hi-width/2,width/2-1.23,
                             max(lo+width/2,1.23-width/2,shift))

        spec = [n, round(depth,3), round(width,3), round(center,3)]
        row['entry'] = spec
        if yard>35 or yard-depth<.43:
            continue
        start = shp.Point(point(0,depth+(.66 if depth>1 else .05)))
        line,_ = nearest(poly)
        end = line.interpolate(line.project(start))
        route = shp.LineString([start,end])
        if route.length<.25:
            continue
        near = roads.query(route,predicate='intersects')
        if not near.size:
            continue
        # The first road margin (including the set-back Bayard footway)
        # wins. No crossing of another paved street on the way there.
        run = min(start.distance(streets[j].intersection(route)) for j in near)
        if run<.18 or run>34:
            continue
        end = route.interpolate(run+.074)
        if (end.x-x)*dz-(end.y-z)*dx < depth+.25:
            continue
        ribbon = shp.LineString([start,end]).buffer(.582,cap_style='flat')
        if buildings.query(ribbon,predicate='intersects').size:
            continue
        spec.extend([round(end.x,3),round(end.y,3)])
