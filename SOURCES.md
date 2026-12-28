# Source and rights register

The original viewer and build code has **no open-source license selected**. Coordinate use of that code with the maintainer. No repository-wide license replaces the separate terms below. The project is a visual interpretation of different capture dates. It does not establish current tenants, property boundaries, parking rules or accessibility.

| Material | Where to trace it | Credit and treatment |
|---|---|---|
| Street frames and adapted imagery | [Camera and map input](site/streets/town.json), [survey frames](evidence/frames.json), [capture index in the running viewer](http://127.0.0.1:8788/streets/sources.html) | © Grab and KartaView Contributors. [KartaView terms](https://kartaview.org/terms) and [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The street photos, adapted surfaces, relative depth images and adapted 3D scene retain the project’s CC BY-SA 4.0 notice. |
| Vector extract | [Local data](site/streets/town.json) and [Overture attribution](https://overturemaps.org/attribution/) | © OpenStreetMap contributors and Overture Maps Foundation. The OpenStreetMap-derived database is provided under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) with [OSM attribution](https://www.openstreetmap.org/copyright). Coordinates were rotated and clipped. |
| Heights and planting | [Field notes](site/streets/sources.html) | Building height estimates include DVRPC 2015 LiDAR via NJOGIS. Background tree samples use the [Meta and World Resources Institute canopy height map](https://registry.opendata.aws/dataforgood-fb-forests/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Placement and height are adjusted for the modeled street. |
| Material maps | [Material directory](site/downtown/materials/) | [Poly Haven CC0](https://polyhaven.com/license). [Asphalt 02](https://polyhaven.com/a/asphalt_02), [Asphalt 06](https://polyhaven.com/a/asphalt_06), [brick pavement](https://polyhaven.com/a/brick_pavement_02), [brown brick](https://polyhaven.com/a/brown_brick_02), [red brick](https://polyhaven.com/a/red_bricks_04), [white plaster](https://polyhaven.com/a/white_plaster_02). |
| Software | [Three.js notice](site/streets/LICENSES.txt), [flyaroundbkk notice](site/streets/FLY-LICENSE.txt) | The bundled Three.js module and the upstream [flyaroundbkk](https://github.com/pk-code-pk/flyaroundbkk) project carry their own MIT notices. Blender and the original depth model weights are external tools. |
| Business identities and references | [Survey sources](site/downtown/survey/frontages.json), [Palmer Square shops](https://palmersquare.com/shop/), [dining](https://palmersquare.com/dine/), [Experience Princeton](https://www.experienceprinceton.org/directory) | Printed addresses and names anchor estimated storefront divisions. No endorsement is implied. Verify changes with a dated business or property source. |

## Following an image back to its source

The 362 image and depth pairs in `site/streets/` use a lens letter and sequence index. F is forward, B left rear, R right rear, E eastbound and W westbound. The first three sequences date from July 2024 and the latter two from January 2020. There are 18 additional review photographs in `site/downtown/survey/`. [The section index](evidence/README.md) links to the original captures. Some survey observations are metadata only.

Example — [F1514](https://kartaview.org/details/9194681/1514) is [the local approach photo](site/streets/img/F1514.jpg) with [a depth map](site/streets/depth/F1514.png). Its annotated points live in [inn.mjs](tools/survey/inn.mjs). The [inn check](tools/survey/inn-check.mjs) reprojects modeled landmarks against those points. The index after the slash is the sequence index rather than the global photo ID. Four forward route entries reuse E images to span a gap.

[Patch records](evidence/patches.json) give the source frame and four corner pairs on a 640 × 480 reference grid, ordered top left, top right, bottom right, bottom left. The photo surfaces were perspective-corrected and resampled to the recorded width and height. [The runtime manifest](site/streets/surfaces/sources.json) maps each of the 34 named patches to a capture. Asphalt, brickwork, concrete and grass in the same folder were generated procedurally. Material maps and lighting are applied in the renderer.

The [Depth Anything V2 Small model](https://huggingface.co/onnx-community/depth-anything-v2-small) produced relative depth from individual frames. The original pass resized the RGB input to 392 × 294 and the result to 192 × 144. Each map was scaled between its 1st and 99.8th percentiles. It is suitable for small camera shifts. Do not infer metric building depths from it.

## External references and new submissions

Street View informed visual reviews. [Section records](evidence/sections/) contain external panorama links, dates, camera estimates and observations. Google imagery is outside the asset licenses. No Google panoramas, screenshots, browser sessions, credentials or API keys are bundled. Stop 7 retains historic framing measurements. Its original private reference picture is excluded. A link may change or stop resolving. Replace stale links with a dated, reviewed source.

For contributions, use field measurements, images you have permission to distribute and appropriately licensed source data. Record the creator, source URL, capture date, permitted uses and changes. Keep private or unlicensed pictures out of commits, issues and pull requests. Check faces, plates, EXIF and location details before contributing an image. Use external links to reference Google imagery and review [Google’s terms](https://www.google.com/help/terms_maps/) and [geographic content guidance](https://about.google/brand-resource-center/products-and-services/geo-guidelines/) before any additional use. A passing check does not establish redistribution rights.

## Expanded neighborhood

The [survey guide](evidence/nassau-network.md) describes the processing, limitations and optional rebuild. The expanded edition uses the following separate inputs.

- Streets, building outlines, driveways, footpaths and land use in [network data](evidence/network/) and the compiled [town](site/downtown/town.json) include **© OpenStreetMap contributors**. The derived database is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). See [OpenStreetMap attribution and terms](https://www.openstreetmap.org/copyright). Local coordinates follow Nassau and the original walking model. Widths, sidewalk offsets and lane markings may be estimated.
- Additional footprint rings in gaps come from [FEMA USA Structures](https://www.arcgis.com/home/item.html?id=ce0adecb9bc3495babfed7e831e01b45), through the [public feature layer](https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0). An `f` prefix on an automatic outline identifies this source. An `r` prefix denotes an OpenStreetMap relation. The [NJOGIS composite parcels](https://www.nj.gov/njgin/edata/parcels/) supplied a separate check on site boundaries and street numbers. No owner records are needed.
- Ground, roof and tree estimates use [DVRPC 2015 LiDAR via NOAA](https://www.fisheries.noaa.gov/inport/item/60138), [LAZ tile index](https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9119/index.html). This older surface survey can retain construction or earlier buildings. The survey guide lists exceptions and smoothing.
- Dated Google Street View panoramas open on Google Maps. The [section records](evidence/sections/), [Witherspoon notes](evidence/witherspoon.md) and [neighborhood notes](evidence/nassau-network.md) give viewing positions and the limits of the visual estimates. The project includes no panorama downloads, imagery tiles or screenshots of third-party maps. Check business names against the date in the relevant note.

### Optional local survey inputs

The bounded OpenStreetMap XML extracts use the [map API](https://api.openstreetmap.org/api/0.6/map) with the following `bbox` values in west, south, east, north order. The downloaded XML, LAZ and intermediate raster files stay outside the tracked tree. The portable data for normal builds are already included.

| Local file | Bounds in degrees |
|---|---|
| `nassau.osm` | -74.666,40.346,-74.644,40.357 |
| `north.osm` | -74.672,40.357,-74.644,40.378 |
| `bank.osm` | -74.672,40.346,-74.666,40.357 |
| `further.osm` | -74.644,40.348,-74.639,40.376 |

For `structure-rings.json`, use the public feature layer above with an intersecting envelope of `-74.671,40.345,-74.641,40.374`. Input and output are EPSG 4326 at seven decimal places. Page in ascending OBJECTID order. Store an object keyed by the decimal OBJECTID with each value equal to its geometry's rings array. No other attributes are required.

Under `lidar/`, use the seven tiles named `20150419_DelawareValley_HD_18TWK<code>.copc.laz` with codes 526467, 528465, 528467, 528468, 529465, 529467 and 529468. The source coordinates used by the converter are EPSG 6347. A newer map extract may change centerline nodes, break fixed joins or change exclusions. Recheck these against the dated field records before adopting new inputs.
