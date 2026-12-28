"""Optional preprocessing from 2015 DVRPC LiDAR, see SOURCES.md.

Read seven public LAZ tiles from <input>/lidar. Write the two arrays
consumed by context.py. Never used by the player or a normal build.
"""
from pathlib import Path
import sys

import laspy
import numpy as np
import pyproj
from scipy.ndimage import distance_transform_edt, gaussian_filter

from network import read_map


def prepare(folder, target):
    ll = pyproj.Transformer.from_crs(6347,4326,always_xy=True)
    _,_,stations = read_map(folder)
    axis = np.asarray(stations)
    # In local model metres with an origin at the lower edge of each cell.
    # The bare-earth grid uses two metre cells, surface peaks one metre.
    peaks = np.zeros((3000,2500),np.float32)
    ground = np.zeros((1500,1250),np.float32)
    counts = np.zeros_like(ground,dtype=np.uint16)
    for code in ('528465','529465','529467','528467','529468','528468','526467'):
        path = folder/'lidar'/('20150419_DelawareValley_HD_18TWK'+code+'.copc.laz')
        with laspy.open(path,laz_backend=laspy.LazBackend.Lazrs) as source:
            print(path.name, source.header.point_count, flush=True)
            for pts in source.chunk_iterator(175000):
                lon,lat = ll.transform(pts.x,pts.y)
                e,n = (lon+74.6597517)*84900, (lat-40.3496722)*111047
                x = .94*e+.342*n
                z = .342*e-.94*n-np.interp(x,axis[:,0],axis[:,1])
                use = (x>=-900)&(x<1600)&(z>=-2700)&(z<300)&(~np.asarray(pts.withheld,dtype=bool))
                if not use.any():
                    continue
                y = np.asarray(pts.z)[use]
                i = (x[use]+900).astype(np.int32)
                j = (z[use]+2700).astype(np.int32)
                cls = pts.classification[use]
                dirt = cls==2
                cells = (j[dirt]//2,i[dirt]//2)
                np.add.at(ground,cells,y[dirt])
                np.add.at(counts,cells,1)
                high = (cls==1)|(cls==6)
                np.maximum.at(peaks,(j[high],i[high]),y[high])
    ground /= np.maximum(1,counts)
    near = distance_transform_edt(ground==0,return_distances=False,return_indices=True)
    ground = gaussian_filter(ground[tuple(near)],1.5)
    for i in range(2):
        for j in range(2):
            peaks[i::2,j::2] -= ground
    target.mkdir(parents=True,exist_ok=True)
    np.save(target/'ground.npy',ground)
    np.save(target/'heights.npy',peaks)


if __name__=='__main__':
    root = Path(sys.argv[1])
    prepare(root,Path(sys.argv[2]) if len(sys.argv)>2 else root)
