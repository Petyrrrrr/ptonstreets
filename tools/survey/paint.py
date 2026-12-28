"""Fit street markings and roadside equipment to the playable road ribbons.

Optional preprocessing only. Source positions, directions and names come
from the same four OSM extracts as network.py. See evidence/nassau-network.md
for the distinction between tagged positions and visual conventions.
"""
from collections import defaultdict
from math import atan2, ceil, cos, floor, hypot, pi, sin
import json
from pathlib import Path
import sys
from xml.etree import ElementTree

import shapely as shp
from shapely.ops import substring

from network import (DEST, EXTRACTS, bounds, footways, format_rows, paved_areas,
                     pieces, read_map, roads, sections)


def controls(folder):
    result = {}
    for name in EXTRACTS:
        for node in ElementTree.parse(folder / (name + '.osm')).iter('node'):
            tags = {t.get('k'):t.get('v') for t in node.iter('tag')}
            if tags.get('highway') in ('crossing','stop','traffic_signals','bus_stop','give_way'):
                result[int(node.get('id'))] = tags
    return result


def xy(x,z):
    return [round(x,3),round(z,3)]


def belt(line,width):
    return line.buffer(width, quad_segs=3, cap_style='flat')


def frame(line,distance,sign=1):
    """Station, bearing along increasing chainage, and lateral offset to right."""
    a = line.interpolate(max(0,distance-.55))
    b = line.interpolate(distance+.55)
    p = line.interpolate(distance)
    return (p.x,p.y,atan2(sign*(b.y-a.y),sign*(b.x-a.x)))


def shift(origin,along=0,right=0):
    x,z,bearing = origin[:3]
    u,v = cos(bearing),sin(bearing)
    return xy(x+along*u-right*v,z+along*v+right*u)


class Survey:
    def __init__(self,folder):
        self.ways,self.points,_ = read_map(folder)
        self.tags = controls(folder)
        self.bound = bounds(self.ways,self.points)
        self.rows = roads(self.ways,self.points,self.bound)
        self.lines = [shp.LineString(row['path']) for row in self.rows]
        self.footways=footways(self.ways,self.points)
        self.asphalt,self.walk,_,_ = paved_areas(self.rows,self.footways)
        shp.prepare(self.asphalt)
        shp.prepare(self.walk)
        self.nodes = defaultdict(list)
        for i,row in enumerate(self.rows):
            if not row['name'] or row['kind'].endswith('_link'):
                continue
            for k in self.ways[row['id']][0]:
                self.nodes[k].append(i)
        self.out = defaultdict(list)
        self.gaps = defaultdict(list)
        self.breaks = []
        self.names = []
        self.poles = []

    def active(self,i):
        row = self.rows[i]
        return row['open'] and row['name']!='Stockton Street' and row['id']!=736539048

    def pin(self,i,p,sign=1):
        line = self.lines[i]
        return frame(line,line.project(shp.Point(p)),sign)

    def facing(self,i,k):
        row = self.rows[i]
        direction = self.tags[k].get('direction')
        if not direction:
            line = self.lines[i]
            return 1 if line.project(shp.Point(self.points[k])) > line.length/2 else -1
        ref = self.ways[row['id']][0]
        p = shp.Point(self.points[ref[0]])
        flip = p.distance(shp.Point(row['path'][0]))>p.distance(shp.Point(row['path'][-1]))
        return -1 if (direction=='backward')!=flip else 1

    def space(self,p,dist=.95):
        if not self.walk.covers(shp.Point(p)):
            return False
        if any(hypot(p[0]-x,p[1]-z)<dist for x,z in self.poles):
            return False
        self.poles.append(p)
        return True

    def crossing(self,i,key,p,style):
        row = self.rows[i]
        pt = self.pin(i,p)
        x,z,angle = pt
        if p[1]>-21 or hypot(x-p[0],z-p[1])>4.2:
            return
        if row['name']=='Chambers Street' and z>-125:
            pt=self.pin(i,(-243.53,-115.4))
            x,z,angle=pt
        # Original painted crossings from Palmer West to the library.
        if -155<x<-34 and -193<z<-162:
            return
        if any(hypot(x-a,z-b)<4.74 for a,b,*_ in self.out['crossings']):
            return
        width=row['width']
        if not self.asphalt.covers(shp.Point(x,z)):
            return
        self.out['crossings'].append([*xy(x,z),round(angle,5),width,style,key])
        self.gaps[i].append(shp.Point(x,z).buffer(1.91,quad_segs=4))
        a,b = [shift(pt,0,s*(width*.5+row['verge']+.8)) for s in (-1,1)]
        self.breaks.append(belt(shp.LineString([a,b]),1.678))

    def crosswalks(self):
        # Use shared road nodes. They continue to hit the centre of each
        # street even where the adjacent footway has been moved slightly.
        for k,indices in self.nodes.items():
            tags = self.tags.get(k,{})
            if tags.get('highway')!='crossing':
                continue
            mark = tags.get('crossing:markings')
            kind = tags.get('crossing')
            if kind=='unmarked' or mark=='no':
                continue
            for i in indices:
                if not self.active(i):
                    continue
                # June 2026, 103 Oak Lane. Bars cross all three arms
                # despite the absence of a marking type on these nodes.
                stanworth=k in (12417485823,12417485825,12417485826)
                if not mark and not kind and not stanworth and self.rows[i]['name']!='Chambers Street':
                    continue
                self.crossing(i,k,self.points[k],1 if mark=='lines' else 0)
        # Stanworth Lane, looking south from North Stanworth Drive,
        # September 2019. The bars run across the lane, not the main road.
        i=next(i for i,r in enumerate(self.rows) if r['id']==11642030)
        self.crossing(i,103982745,self.lines[i].interpolate(5.72).coords[0],0)

    def stops(self):
        for k,indices in self.nodes.items():
            if self.tags.get(k,{}).get('highway')!='stop':
                continue
            p = self.points[k]
            if p[1]>-27:
                continue
            for i in indices:
                row=self.rows[i]
                if not self.active(i) or self.lines[i].distance(shp.Point(p))>4:
                    continue
                where=self.pin(i,p,self.facing(i,k))
                for d in [0,-.72,-1.41,-2.23,-3.5]:
                    pole=shift(where,d,row['width']*.5+.32)
                    if not self.space(pole):
                        continue
                    self.out['stops'].append([*pole,round(where[2],5),row['width'],int(row['oneWay']),k])
                    break
                break
        # The back of the sign on Stanworth Lane is visible from the
        # north. A second sign faces west in the December 2021 approach.
        for way,d in [(11642030,7.72),(448509235,7.47)]:
            i=next(i for i,r in enumerate(self.rows) if r['id']==way)
            x,z,t=frame(self.lines[i],d,-1)
            pole=shift((x,z,t),0,3.91)
            if not self.space(pole,.48):
                raise ValueError('Missing Stanworth sign landing',way,pole)
            self.out['stops'].append([*pole,round(t,5),7,0,103982745])

    def buses(self):
        ids = [i for i,r in enumerate(self.rows) if self.active(i)]
        for k,tags in sorted(self.tags.items()):
            p=self.points[k]
            if tags['highway']!='bus_stop' or p[1]>-25 or self.bound.distance(shp.Point(p))>15:
                continue
            i=min(ids,key=lambda j:self.lines[j].distance(shp.Point(p)))
            if self.lines[i].distance(shp.Point(p))>12:
                continue
            row=self.rows[i]
            pin=self.pin(i,p)
            if k==11955641762:
                # Keep the station out of the broad stepped entrance.
                pin=frame(self.lines[i],self.lines[i].project(shp.Point(45,-1281.13)))
            side=1 if (p[1]-pin[1])*cos(pin[2])>(p[0]-pin[0])*sin(pin[2]) else -1
            angle=atan2(side*sin(pin[2]),side*cos(pin[2]))
            for a in [0,.83,-.83,1.75,-1.75,3,-3,4.42,-4.42]:
                pole=shift(pin,a,side*(row['width']*.5+.44))
                if not self.space(pole):
                    continue
                # June 2023, west side of Harrison at Spruce Circle.
                shelter=int(tags.get('shelter')=='yes' or k==11952039573)
                self.out['bus'].append([*pole,round(angle,5),shelter,k])
                self.breaks.append(shp.Point(pole).buffer(2.75 if shelter else 1.34))
                break

    def corners(self):
        def rank(i):
            return {'trunk':0,'primary':1,'tertiary':2,'residential':3}.get(self.rows[i]['kind'],4)
        # Include the pair of streets at a T or four-way junction, even
        # if the cross road continues outside the playable side of US 206.
        for k,ids in sorted(self.nodes.items()):
            x,z=self.points[k]
            if z>-42 or not any(self.active(i) for i in ids):
                continue
            ids=[i for i in ids if self.lines[i].distance(shp.Point(x,z))<3.5]
            names={self.rows[i]['name'] for i in ids}
            if len(names)<2:
                continue
            if -157<x<-35 and -195<z<-159:
                continue
            signal=self.tags.get(k,{}).get('highway')=='traffic_signals' or (x,z)==(7.99,-269.22)
            ids.sort(key=lambda i:(rank(i),-self.rows[i]['width']))
            main=ids[0]
            theta=self.pin(main,(x,z))[2]
            # Wiggins continues Robeson under a new street name. Choose
            # the transverse street (Witherspoon) for the second blade.
            other=next((i for i in ids if self.rows[i]['name']!=self.rows[main]['name']
                        and abs(sin(self.pin(i,(x,z))[2]-theta))>.36),None)
            if other is None:
                continue
            for i in ids:
                if not self.active(i):
                    continue
                w=max(self.rows[j]['width'] for j in ids if self.rows[j]['name']!=self.rows[i]['name'])
                r=w/2+.65
                if signal or self.rows[i]['kind']=='residential':
                    self.gaps[i].append(shp.Point(x,z).buffer(r+1.51,quad_segs=5))
                self.breaks.append(shp.Point(x,z).buffer(hypot(w,self.rows[i]['width'])/2+3.32,quad_segs=5))
            # One intersecting pair of blades on a common post. At signals
            # locate hardware in opposing quadrants, set back from asphalt.
            a,b=self.pin(main,(x,z)),self.pin(other,(x,z))
            lo,hi=[self.rows[j]['width']/2 for j in (main,other)]
            if abs(sin(a[2]-b[2]))<.36:
                continue
            if any(hypot(u-x,v-z)<11 for u,v in self.names):
                continue
            self.names.append((x,z))
            key='signals' if signal else 'blades'
            def corner(sa,sb):
                # Intersection of road offsets, including skewed roads.
                cr=sin(b[2]-a[2])
                for e,f in [(.83,.88),(1.22,1.04),(1.51,1.29),(.58,1.48),(2.1,.84),(.57,2.43),(3.1,.7)]:
                    d=(sa*(lo+e)*cos(b[2]-a[2])-sb*(hi+f))/cr
                    if abs(d)>14:
                        continue
                    p=shift(a,d,sa*(lo+e))
                    if self.space(p,1.12):
                        return [*p,sa,sb]
            posts=[]
            # Spring at Vandeventer carries the one-way and entry signs
            # under the blades on the northwest curb in the June view.
            pairs=[(1,1),(-1,-1),(1,-1),(-1,1)]
            if k==104092741:
                pairs=[(-1,-1),(1,1),(1,-1),(-1,1)]
            if k==104060492:
                # Keep the through sidewalk along the gallery open.
                pairs=[(1,-1),(-1,-1),(-1,1),(1,1)]
            for sa,sb in pairs:
                p=corner(sa,sb)
                if p:
                    posts.append(p)
                if posts and not signal:
                    break
            # June 2026. The two corner signs each occupy a different
            # corner from the first geometrically possible placement.
            if k==104082456:  # South Tulane at Lincoln Court
                posts=[[123.48,-106.52,-1,1]]
            if k==104082455:  # Spring at South Tulane
                posts=[[112.84,-134.82,1,-1]]
            if k==104042009:  # Southeast corner opposite Franklin, at the high school
                posts=[[498.89,-697.42,1,-1]]
            # Stanworth uses brown signs. The corner of Henry and Albert
            # has an unmarked apron in both the June 2026 road views.
            if posts and k not in (103982745,5438330041):
                self.out[key].append([x,z,round(a[2],5),round(b[2],5),
                    self.rows[main]['name'],self.rows[other]['name'],posts,k])

    def verges(self):
        # On street sections with residential setbacks, split the paved
        # shoulder between a lawn strip and a through footway. Cut the grass
        # back at driveways, crossing ends and side roads. Where no sidewalk
        # was visible, the same walkable shoulder is surfaced in grass.
        grass=[]
        for i,row in enumerate(self.rows):
            if row['id']==357818717:
                # The center of Evelyn Place is planted right up to a
                # narrow concrete rim. The outer footway stays paved.
                grass.append(shp.Polygon(row['path']).buffer(-row['width']/2-.19))
                continue
            if not self.active(i) or row['verge']<1.62:
                continue
            name,key=row['name'],row['id']
            if name in ('Hulfish Street','Chambers Street','Spring Street','Maple Terrace',
                         'Vandeventer Avenue','Park Place','South Tulane Street',
                         'North Tulane Street','Paul Robeson Place','Humbert Street'):
                continue
            if name=='Witherspoon Street' and max(z for x,z in row['path'])>-310:
                continue
            line=self.lines[i]
            for side in (-1,1):
                width=max(.42,row['verge']-1.38)
                if name=='Bayard Lane' and side<0 and row['kind']=='trunk':
                    width=row['verge']+.01
                if key==586098995 and side==1:
                    width=row['verge']+.01
                if name=='North Harrison Street' and row['oneWay']:
                    # Grass on the central divide and on the west shoulder
                    # past 194, including the lawns opposite the church.
                    if side<0 or key in (966894113,591757885,966894114):
                        width=row['verge']+.01
                if key==505111345 and side==-1:
                    # The west path terminates at the driveway of 194.
                    # Turn the remaining west shoulder over to grass.
                    line=substring(self.lines[i],0,self.lines[i].project(shp.Point(1164,-728)))
                    lawn=substring(self.lines[i],line.length,self.lines[i].length)
                    band=lawn.offset_curve(-row['width']/2-row['verge']/2,quad_segs=3)
                    grass.append(belt(band,row['verge']/2+.035))
                if key==505111345 and side==1:
                    line=self.lines[i]
                if key==365793301 and side==-1:
                    # The walk opposite 299–359 (967417140, 967417131,
                    # 967417127 et al.) curves behind the park trees.
                    # Interrupt the green shoulder for the John St cuts.
                    lawn=substring(line,line.project(shp.Point(32,-994)),
                                   line.project(shp.Point(41.6,-1253)))
                    band=lawn.offset_curve(-row['width']/2-row['verge']/2,quad_segs=3)
                    grass.append(belt(band,row['verge']/2+.035))
                if key==11648343:
                    # Wiggins, east of Sylvia Beach Way, south curb only.
                    if side==-1:
                        continue
                    line=substring(line,52,line.length)
                band=line.offset_curve(side*(row['width']/2+.155+width/2),quad_segs=3)
                if band.is_empty:
                    continue
                grass.append(belt(band,width/2))
        for nodes,tags in self.ways.values():
            service=tags.get('highway')=='service'
            if len(nodes)<2 or not (service or tags.get('footway')=='crossing'):
                continue
            line=shp.LineString([self.points[k] for k in nodes])
            if not self.walk.intersects(line):
                continue
            width=1.361 if not service else 1.972 if tags.get('service')=='driveway' else 2.654
            self.breaks.append(line.buffer(width,quad_segs=3))
        # Driveway aprons reach the curb. Cut both the grass strip and
        # the runs of parking spaces at the studio on Witherspoon and
        # the fire stations on Chestnut and North Harrison.
        self.breaks.extend([shp.box(691.25,-79.33,697.1,-61.73),
                            shp.box(11.4,-614.52,15.1,-607.79), # 190 Witherspoon
                            shp.box(677,-42,692,-17), # pavement at the Chestnut shops
                            shp.box(43.1,-1225.6,47.4,-1203.2), # firehouse on Witherspoon
                            shp.box(42.55,-1187.1,46,-1176.1),
                            shp.box(41.25,-1153.5,44.64,-1142),
                            shp.box(1285.58,-113.28,1298.12,-83.73)])
        for path in self.footways:
            line=shp.LineString(path['path'])
            grass.append(line.buffer(4.25,single_sided=True,quad_segs=4))
            self.breaks.append(line.buffer(path['width']/2,quad_segs=4))
        lawns=shp.union_all(grass,grid_size=.003).intersection(self.walk,grid_size=.003)
        cuts=shp.union_all(self.breaks+[shp.box(-425,-22,1590,0)],grid_size=.003)
        # Discard point and line contacts with the curb before overlay.
        lawns=lawns.buffer(0).difference(cuts,grid_size=.003).simplify(.026)
        areas=[p for p in sections(lawns) if p.geom_type=='Polygon' and p.area>.55]
        self.out['verges']=pieces(shp.union_all(areas,grid_size=.003))

    def markings(self):
        def draw(path,mode):
            pts=[xy(*p) for p in path.coords]
            if len(pts)>1 and path.length>.145:
                self.out['lines'].append([mode,pts])
        for i,row in enumerate(self.rows):
            if not self.active(i):
                continue
            line=self.lines[i]
            key=row['id']
            name=row['name']
            width=row['width']
            tags=self.ways[key][1]
            kind=row['kind']
            if kind not in ('trunk','secondary','primary','tertiary') and name!='Chambers Street':
                continue
            trimmed=line
            if key==11647171: # Chambers paint begins north of the coffee shop.
                trimmed=substring(line,62,line.length-10)
            if key in (11642483,629110985):
                trimmed=substring(line,9 if key==11642483 else 36.6,line.length)
            if self.gaps[i]:
                trimmed=trimmed.difference(shp.union_all(self.gaps[i]))
            for part in sections(trimmed):
                if part.geom_type!='LineString' or part.length<.48:
                    continue
                if row['oneWay']:
                    if tags.get('lanes','1') in ('2','3'):
                        draw(part,'dash')
                elif name!='Bayard Lane':
                    shiftval=0
                    if name=='Witherspoon Street' and key in (1445690230,1274765208,1274765209):
                        shiftval=.94
                    # The short left turn pocket north of the hospital.
                    if key==505111345:
                        for p in sections(part.intersection(shp.box(1100,-695,1400,-400))):
                            if p.geom_type=='LineString':
                                draw(p,'center')
                    else:
                        draw(part.offset_curve(shiftval,quad_segs=3) if shiftval else part,'center')
                else:
                    # Offset transitions for both turn lanes near Robeson,
                    # Cleveland and Stanworth are resolved on the client.
                    draw(part,'bayard')
                if name in ('State Road','North Harrison Street') or name=='Ewing Street' and kind=='tertiary':
                    if not row['oneWay']:
                        for a in (-1,1):
                            draw(part.offset_curve(a*(width*.5-.307)),'white')
                if (tags.get('cycleway')=='shared_lane' or name in ('Hamilton Avenue','Wiggins Street')):
                    n=ceil((part.length-19)/59)
                    if n<1:
                        continue
                    for j in range(n):
                        origin=frame(part,(j+.5)*part.length/n)
                        for side in ((1,) if row['oneWay'] else (1,-1)):
                            # Keep the sharrow in the travel lane next to the
                            # south-side parking on Hamilton.
                            inset=3.735 if side==1 and name=='Hamilton Avenue' else 2.086
                            p=shift(origin,1.27*side,side*(width/2-inset))
                            self.out['bikes'].append([*p,round(origin[2],5),side])

    def curbside(self):
        """Open runs broken at crossing, junction, transit and driveway cuts.

        Side is relative to the playable line direction. The station limits
        below express observed extents, not a parking regulation inventory.
        Each record stores two curb points, the right-facing road bearing,
        marking type, occupancy probability, and supporting road way.
        """
        def runs(r):
            key=r['id']
            name=r['name']
            if key==11647171:
                # Two runs above the Hulfish crossing, ending before the
                # island. South Chambers already has its own parked row.
                for s in (-1,1):
                    yield s,shp.box(-250,-279,-210,-190),1,.66
            elif name=='Witherspoon Street':
                if key==1018454105:
                    yield -1,shp.box(-6,-254,15,-231),1,.53
                elif self.ways[key][1].get('parking:left')=='lane':
                    yield -1,shp.box(-6,-631,99,-328),1,.5
                    yield -1,shp.box(-6,-1308,99,-638),0,.26
                    if key==365793301:
                        # East curb outside the old Valley Road school.
                        yield 1,shp.box(36,-1308,65,-1262),2,.17
            elif name=='Hamilton Avenue':
                yield 1,shp.box(495,-440,1204,-271),0,.34
            elif key==365793298:
                yield 1,shp.box(466,-690,520,-356),0,.26
            elif key==448510076:
                # Both curbs are marked, unlike the unstriped spaces
                # seen in the Moore Street pair. No pay stations here.
                for side in (-1,1):
                    yield side,shp.box(-483,-562,-352,-502),2,.64
            elif name=='Franklin Avenue' and key in (11638684,11639515):
                yield 1,shp.box(780,-857,1159,-625),0,.32
            elif name=='Vandeventer Avenue' and self.ways[key][1].get('parking:right')=='street_side':
                yield 1,shp.box(190,-282,255,-51),0,.43
            elif key==586098995:
                yield -1,shp.box(1110,-548,1188,-460),0,.34
            elif key==369091821:
                # The globe lamps and meters along the residences are
                # separate. Paint the bays and keep the crossings open.
                area=shp.box(-176,-319,-48,-267)
                yield -1,area,2,.77
                yield 1,area.difference(shp.box(-108.25,-319,-101.9,-267)),2,.77

        cuts=shp.union_all(self.breaks,grid_size=.003)
        for i,r in enumerate(self.rows):
            if not self.active(i):
                continue
            line=self.lines[i]
            for side,area,mode,chance in runs(r):
                curb=line.offset_curve(side*(r['width']*.5-.124),quad_segs=4)
                spans=curb.intersection(area).difference(cuts)
                for span in sections(spans):
                    if span.geom_type!='LineString' or span.length<6.35:
                        continue
                    count=max(1,floor((span.length-.53)/6.2))
                    length=min(6.89,(span.length-.25)/count)
                    start=(span.length-count*length)/2
                    def point(j):
                        return frame(span,start+j*length)
                    for j in range(count):
                        a,b=point(j),point(j+1)
                        if abs(sin(a[2]-b[2]))>.138:
                            continue
                        u,v=(a,b) if side==1 else (b,a)
                        t=atan2(v[1]-u[1],v[0]-u[0])
                        # Check the actual kerb. A driveway cut can be
                        # wider than its centreline in the joined network.
                        mid=(*xy((u[0]+v[0])/2,(u[1]+v[1])/2),t)
                        if not all(self.walk.covers(shp.Point(shift(mid,o,.455))) for o in (-2.6,0,2.6)):
                            continue
                        self.out['curbside'].append([*xy(*u[:2]),*xy(*v[:2]),round(t,5),mode,chance,r['id']])

    def wires(self):
        # The side and extent of each run reflect dated street observations.
        # Pole spacing, exact arm locations and line sag are schematic.
        for i,r in enumerate(self.rows):
            if not self.active(i):
                continue
            name=r['name']
            line=self.lines[i]
            if name not in ('Witherspoon Street','Paul Robeson Place','Bayard Lane',
                            'Walnut Lane','Hamilton Avenue','Ewing Street','North Harrison Street',
                            'Franklin Avenue','Moore Street','Oak Lane','Vandeventer Avenue'):
                continue
            if name=='Moore Street' and r['id']!=365793298:
                continue
            if name=='Walnut Lane' and min(z for x,z in r['path'])<-1120:
                continue
            if name=='Ewing Street' and r['id']!=586098995:
                continue
            if name=='North Harrison Street' and r['oneWay']:
                continue
            if name=='Witherspoon Street' and max(z for x,z in r['path'])>-306:
                continue
            if name=='Paul Robeson Place' and (r['oneWay'] or line.length<90):
                continue
            n=max(1,round(line.length/36))
            for j in range(n+1):
                base=line.length*j/n
                for delta in (0,2,-2,5,-5,8,-8,11,-11):
                    d=base+delta
                    if not 0<=d<=line.length:
                        continue
                    point=frame(line,d)
                    x,z,theta=point
                    if z>-28:
                        continue
                    south=name in ('Hamilton Avenue','Franklin Avenue')
                    if name=='Ewing Street':
                        if x<1100:
                            continue
                        south=True
                    side=(1 if cos(theta)>0 else -1) if south else (1 if sin(theta)>0 else -1)
                    if name=='Paul Robeson Place':
                        # The wire run follows the north curb across
                        # from Esther Plaza and Michelle Mews.
                        side=1 if x< -181 else -1
                        # Keep clear of the approach to First Baptist
                        # where the sidewalk becomes a sloping crossing.
                        if -177<x<-173:
                            point=frame(line,line.project(shp.Point(-179,-299)))
                    if name=='Vandeventer Avenue':
                        if z>-42:
                            continue
                        if -85<z<-59:
                            point=frame(line,line.project(shp.Point(232,-69.53)))
                    if name=='Walnut Lane':
                        if -958<z<-944:
                            point=frame(line,line.project(shp.Point(734,-942.72)))
                        if -779<z<-765:
                            point=frame(line,line.project(shp.Point(728,-763.34)))
                    if name=='Walnut Lane' or name=='Bayard Lane' and z>-555:
                        side=-side
                    if name=='Oak Lane':
                        side=1 if cos(theta)<0 else -1
                    if name=='Witherspoon Street' and -1152<z<-1018:
                        # The lines cross the street just south of John.
                        side=1
                        if -1032<z<-1028:
                            point=frame(line,line.project(shp.Point(33.2,-1030.47)))
                        if -1139<z<-1136:
                            point=frame(line,line.project(shp.Point(37.4,-1141.87)))
                    p=shift(point,0,side*(r['width']*.5+min(.713,r['verge']*.34)))
                    if name=='Witherspoon Street' and -785<z<-777:
                        # Keep the pole south of the drive at number 248.
                        p=[18.04,-775.30]
                    if name=='Witherspoon Street' and -1209<z<-1205:
                        # The cable pole is on the far side of the grass
                        # shoulder, just in front of the park path.
                        self.out['poles'].append([31.237,-1218.461,round(theta,5),side,name])
                        break
                    if any(hypot(xp-p[0],zp-p[1])<17 for xp,zp,*_ in self.out['poles']):
                        break
                    if self.space(p,1.33):
                        self.out['poles'].append([*p,round(theta,5),side,name])
                        break

    def save(self):
        self.crosswalks()
        self.stops()
        self.buses()
        self.corners()
        self.markings()
        self.wires()
        self.verges()
        self.curbside()
        chunks=[]
        for name,values in self.out.items():
            print(name,len(values),flush=True)
            chunks.append(json.dumps(name)+': '+format_rows(values))
        text='{\n'+',\n'.join(chunks)+'\n}\n'
        (DEST/'paint.json').write_text(text,encoding='utf8',newline='\n')


if __name__=='__main__':
    Survey(Path(sys.argv[1])).save()
