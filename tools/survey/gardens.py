"""Optional front gardens for the residential context outside the survey.

Only plan boundaries, mapped drives, road edges and the older height
returns are observations. Garden boundaries, foliage type and any extra
parking strips are scenery. They never change where it is possible to walk.
Read the compiled map extracts first, so a hand-built replacement can
suppress its lot at the same time as the corresponding automatic house.
"""
import json
import sys
from collections import Counter
from math import cos, floor, hypot, sin
from pathlib import Path

import numpy as np
import shapely as shp

from context import street_index
from network import DEST, format_rows, pieces


def read(name):
    return json.loads((DEST/(name+'.json')).read_text(encoding='utf8'))


def pad(x,z):
    return round(x,3), round(z,3)


class Frontage:
    """Use the same central bay and outward normal as the generated porch."""

    def __init__(self, row):
        ring = row['plan'][0]
        i,self.yard = row['front']
        a,b = ring[i]
        c,d = ring[(i+1)%len(ring)]
        n,self.depth,self.width,self.offset,*end = row['entry']
        w = hypot(c-a,d-b)
        self.dx,self.dz = (c-a)/w,(d-b)/w
        center = w/(2*n) if n%2==0 else 0
        self.x = (a+c)/2+center*self.dx
        self.z = (b+d)/2+center*self.dz
        self.l,self.r = center-w/2,center+w/2
        self.seed = int(str(row['id']).lstrip('rf'))
        self.row = row
        self.end = end
        self.toe = self.depth+(1.153 if self.seed==496762400 else .664) if self.depth>1 else self.depth

    def point(self,u,s):
        return self.x-u*self.dx+s*self.dz,self.z-u*self.dz-s*self.dx

    def reserved(self):
        l,r = self.offset-self.width/2-.14,self.offset+self.width/2+.14
        yield shp.Polygon([self.point(u,s) for u,s in
                          [(l,0),(r,0),(r,self.depth+.08),(l,self.depth+.08)]])
        if self.end:
            yield shp.LineString([self.point(0,0),self.point(0,self.toe),self.end]).buffer(.85)


def make_drive(f, streets, built, trees, paving, chosen):
    """Fit a short strip to the side of a house facing the road.

    Skip narrow lots, severe angles, intersections, mapped paving and
    occupied gaps. Cast the two sides separately to end at a skew curb.
    """
    if f.r-f.l<4.42 or f.yard>17.84:
        return None
    if f.seed%5==0 and f.seed!=496762400:
        return None
    options = []
    signs = (-1,1) if (f.seed%2==0 or f.seed==496762400) else (1,-1)
    for side in signs:
        end = f.l if side<0 else f.r
        for gap in (.49,1.27,2.11):
            center = end+side*(gap+1.34)
            # A long frontage may have an existing drive just inside
            # the outer corner rather than in the adjacent side yard.
            start = shp.Point(f.point(center,0))
            if paving.query(start,predicate='dwithin',distance=4.1).size:
                continue
            edge = []
            for u in (center-1.34,center+1.34):
                pt = shp.Point(f.point(u,0))
                ray = shp.LineString([pt,f.point(u,f.yard+8.5)])
                hits = streets.query(ray,predicate='intersects')
                run = min((pt.distance(ray.intersection(streets.geometries[j]))
                           for j in hits),default=0)
                edge.append(run)
            if min(edge)<2.52 or max(edge)>19 or abs(edge[0]-edge[1])>1.03:
                continue
            # Extend to a usable depth on the side of the house.
            for back in (7.67,3.83,1.13):
                if min(edge)+back<6.15:
                    continue
                footprint = shp.Polygon([f.point(center-1.34,-back),
                     f.point(center+1.34,-back),f.point(center+1.34,edge[1]-.035),
                     f.point(center-1.34,edge[0]-.035)])
                if any(index.query(footprint,predicate='dwithin',distance=distance).size
                       for index,distance in [(built,.198),(trees,.469),(paving,1.66)]):
                    continue
                if streets.query(footprint,predicate='intersects').size:
                    continue
                # A gap shared by two properties needs just one strip.
                if any(shape.distance(footprint)<2.04 for shape in chosen.close(footprint)):
                    continue
                last = f.point(center,-back)
                road = f.point(center,sum(edge)/2)
                options.append((back*.27-gap,footprint,(*road,*last)))
                break
            if options and options[-1][0]>=1.51:
                break
        if options and options[-1][0]>=1.51:
            break
    if not options:
        return None
    _,area,axis = max(options,key=lambda k:k[0])
    chosen.insert(area)
    return [pieces(area),[round(v,3) for v in axis]]


class LocalIndex:
    """Small moving index of already issued strips and planting."""

    def __init__(self):
        self.cells = {}

    def keys(self,shape):
        a,b,c,d = shape.bounds
        for i in range(floor((a-2.6)/20),floor((c+2.6)/20)+1):
            for j in range(floor((b-2.6)/20),floor((d+2.6)/20)+1):
                yield i,j

    def insert(self,shape):
        for k in self.keys(shape):
            self.cells.setdefault(k,[]).append(shape)

    def close(self,shape):
        for k in self.keys(shape):
            yield from self.cells.get(k,())


def gardens(folder):
    rows = read('footprints')
    streets = street_index()[1]
    landscape = read('landscape')
    def poly(p):
        return shp.Polygon(p[0],p[1:]).buffer(0)
    paving = shp.STRtree([poly(p) for kind,group in landscape['patches'].items()
                         if kind not in ('wood','park') for p in group]+
                        [shp.LineString(xy) for _,xy in landscape['fences']])
    trees = shp.STRtree([shp.Point(x,z) for x,z,*_ in read('canopy')])
    fronts = [Frontage(r) for r in rows if r.get('entry')]
    built = shp.STRtree([poly(r['plan']) for r in rows]+
                        [p for f in fronts for p in f.reserved()])
    # Stay outside the original study, shopping district, campus,
    # commercial forecourts, sports grounds and churches.
    def eligible(f):
        x,z = f.x,f.z
        return (f.row['type']=='house' and f.end and f.yard>3.28 and f.yard<28
                and z< -41 and not (-420<x<388 and z> -285)
                and not (428<x<956 and -946<z< -513)
                and not (x< -472 and z> -648))
    fronts = [f for f in fronts if eligible(f)]
    chosen = LocalIndex()
    result = {}
    for f in fronts:
        drive = make_drive(f,streets,built,trees,paving,chosen)
        result[f] = [f.row['id'],f.row['roof'][3],f.row['roof'][4],drive,[]]
    print(len(fronts),'lots',sum(1 for row in result.values() if row[3]),'possible side drives',flush=True)
    dsm = np.load(folder/'heights.npy')
    plants = LocalIndex()
    for f in fronts:
        out = result[f][4]
        def shrub(u,s,wide,tall,mode):
            x,z = f.point(u,s)
            pt = shp.Point(x,z)
            if any(index.query(pt,predicate='dwithin',distance=w).size for index,w in
                   [(streets,wide+.11),(built,wide+.08),(paving,wide+.082),(trees,.48)]):
                return
            if any(p.distance(pt)<wide+.12 for p in chosen.close(pt)):
                return
            if any(p.distance(pt)<wide*.73 for p in plants.close(pt)):
                return
            plants.insert(pt)
            out.append([*pad(x,z),round(wide,2),round(tall,2),mode])

        # Where a 1 m surface patch contains several low or intermediate
        # returns, suggest small crowns and shrubs. The older canopy is
        # only a guide. A single return could easily be a parked car.
        for side in (-1,1):
            offset = f.l if side<0 else f.r
            phase = f.seed*.527+side
            for i in range(-3,1+int(f.yard/2.23)):
                s = i*2.23+.65+.47*sin(phase+2.8*i)
                for j in range(3):
                    u = offset+side*(1.17+2.54*j+.62*cos(phase+i*1.7+j))
                    x,z = f.point(u,s)
                    a,b = floor(x)+900,floor(z)+2700
                    if a<2 or b<2 or a+2>=dsm.shape[1] or b+2>=dsm.shape[0]:
                        continue
                    sample = dsm[b-1:b+2,a-1:a+2]
                    if np.count_nonzero((sample>1.08)&(sample<26))<5:
                        continue
                    ht = float(sample.mean())
                    v = sin(phase+i*3.06+j*2.11)
                    if ht<.97 or v<-.56:
                        continue
                    height = min(4.38,.93+ht*.36)*(1+.144*v)
                    radius = min(1.81,height*.456+.384)
                    shrub(u,s,radius,height,2 if height>3.13 else 1)
        # A few clipped hedges along the walk split otherwise unbroken
        # lawns. Keep entries open and stop at the public sidewalk.
        for side in (-1,1):
            if (f.seed+side)%4==1 or f.r-f.l<5.2:
                continue
            offset = f.l if side<0 else f.r
            for i in range(min(9,int((f.yard-f.toe)/1.24))):
                r = .594+.127*cos(f.seed+i*.5)
                shrub(offset-side*.914,f.toe+1.39+i*.898,r,
                      1.014+.283*sin(f.seed)+.093*cos(i*1.6),0)
    print(Counter(t[4] for row in result.values() for t in row[4]),flush=True)
    records = [r for r in result.values() if r[3] or r[4]]
    (DEST/'gardens.json').write_text(format_rows(records)+'\n',encoding='utf8',newline='\n')


if __name__=='__main__':
    gardens(Path(sys.argv[1]))
