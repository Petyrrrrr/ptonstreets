# Wiggins from the library to North Tulane

The [station](sections/wiggins-west.json) keeps its original two June 2026 directions and partial rating. The [east view](https://www.google.com/maps/@?api=1&map_action=pano&heading=70&pitch=4&fov=90&pano=VcyeANzOHPra2hl2GEjU-g) looks past a timber pole and an ivy-covered tree toward the crossing. In the [west view](https://www.google.com/maps/@?api=1&map_action=pano&heading=250&pitch=4&fov=90&pano=VcyeANzOHPra2hl2GEjU-g), the upper windows on the east wall of 15 Wiggins have light keys and sills. A metal cover flanks each side of the wood pole. The [view from across the street](https://www.google.com/maps/@?api=1&map_action=pano&heading=160&pitch=8&fov=90&pano=87IwjBp3rDp2_esS7VxmWA) shows the blind brick panels, three low grilles, round tablet, pediment and outward-turned iron tips. The yard is scenery. Pole spacing, wire sag, signs and the order of the side windows are visual estimates.

## Cemetery frontage

The [view north from the station](https://www.google.com/maps/@?api=1&map_action=pano&heading=340&pitch=5&fov=90&pano=VcyeANzOHPra2hl2GEjU-g) puts a gate to the right of center. From [near North Tulane](https://www.google.com/maps/@?api=1&map_action=pano&heading=298&pitch=-3&fov=88&pano=AzHp5DAiH1DHavy9W-9SPw), the second opening comes into view downhill. Each has two leaves with crossed lower braces, a center spear and scrolls. Dark ball finials stand over stone pads. A [closer view](https://www.google.com/maps/@?api=1&map_action=pano&heading=290&pitch=0&fov=42&pano=AzHp5DAiH1DHavy9W-9SPw) separates capped square posts and one rail from the parallel slab tops on a shallow raised bank. The former solid wall hid the slabs.

Intersecting the first two post bearings in these two views puts the western opening near x = 106.26–109.41 m. The eastern opening spans about 118.52–121.59 m along the same line. The grades come from the existing ground model with a short sloped turf patch behind the fence. The bank height, rear stones and extent of the openings behind the gates are estimates. The [cemetery model](../site/downtown/nassau-cemetery.js) keeps the gates closed and the monuments anonymous.

## House and rear lot at 21

The [municipal staff report](https://www.princetonnj.gov/DocumentCenter/View/19661/21-Wiggins---Staff-Reports-PDF#page=4) identifies the masonry house to retain, an existing 15.2 ft front setback and a separate one-story structure to remove. [April 2026 reporting](https://centraljersey.com/2026/04/08/construction-begins-on-wiggins-street-apartment-development/) describes the fenced site and clearing behind the house. The [June view facing the porch](https://www.google.com/maps/@?api=1&map_action=pano&heading=158&pitch=8&fov=87&pano=AzHp5DAiH1DHavy9W-9SPw) shows blue walls, a short east wing, three shuttered upper sashes, paired lower lights and a pale pediment. The [oblique view](https://www.google.com/maps/@?api=1&map_action=pano&heading=200&pitch=7&fov=80&pano=AzHp5DAiH1DHavy9W-9SPw) shows chain link with orange mesh and a dark skirt.

The [New Jersey parcel outline](https://services2.arcgis.com/XVOqAjTOJ5P6ngMu/arcgis/rest/services/Parcels_Composite_NJ_WM/FeatureServer/0) for block 27.02 lot 78, checked 28 December 2026, gives about 28.1 m of frontage. The work fence follows its approximate limits. The [house](../site/downtown/nassau-wiggins.js) retains the mapped dimensions of way 491157343. Way 491157342 is the former separate office. Its outline remains in the historical data.

[From Sylvia Beach Way](https://www.google.com/maps/@?api=1&map_action=pano&heading=90&pitch=0&fov=90&pano=7NByqJc_uqwg6PEIUsSBdQ) a concrete wall runs off the rear gable. A [turn toward the open bays](https://www.google.com/maps/@?api=1&map_action=pano&heading=155&pitch=0&fov=75&pano=7NByqJc_uqwg6PEIUsSBdQ) and the [opposite view on Tulane](https://www.google.com/maps/@?api=1&map_action=pano&heading=295&pitch=0&fov=75&pano=z3dGwNpGxomNbJx4ZooLvQ) show supports, formwork and scaffolding. The model depicts the single exposed level visible in June. A level deck ties the two side walls together across the slope. The inner columns and south edge are inferred.

## Library return

The library counts [one full and two partial Wiggins columns](https://princetonlibrary.org/a-few-fun-facts/) and describes [second-floor windows overlooking the cemetery](https://princetonlibrary.org/space-the-final-frontier/). The [June view of the windows](https://www.google.com/maps/@?api=1&map_action=pano&heading=175&pitch=18&fov=84&pano=9aalAoh2zRim2y1nDxE8qw) shows three broad glazed bays, two round brick piers between them, a tall Sands Library Building tablet and another pier by the corner glazing. Six separate upper windows replace the continuous gray band. The [east corner](https://www.google.com/maps/@?api=1&map_action=pano&heading=120&pitch=14&fov=90&pano=9aalAoh2zRim2y1nDxE8qw) and [approach from 15 Wiggins](https://www.google.com/maps/@?api=1&map_action=pano&heading=242&pitch=4&fov=87&pano=87IwjBp3rDp2_esS7VxmWA) show the glass returning onto Sylvia Beach Way. The service elevation beyond these three lights remains schematic.

## Camera checks

The [regression](../tools/survey/nassau-central-check.mjs) uses pixels picked in 1187 × 1209 views, scaling offsets by frame height for the 1280 × 720 model. The second gate camera uses the original station’s local offset of about −0.65 m in Z. These point checks constrain the public-facing geometry. They do not establish independent camera matches.

| June view | Estimated local X, Z in meters | Approximate source pixels |
| --- | --- | --- |
| North, 340° | 101.94, −270.15 | West posts 770, 896 and enclosure 843, 1086 |
| Northwest, 298° | 121.673, −277.072 | Posts 343, 423, 853, 1143 and slab edges 550, 637 |
| House, 158° | 121.673, −277.072 | Upper sash centers 587, 755, 919 |
| Sylvia, 90° | 101.882, −256.356 | Top corners (442, 545), (1061, 557) |
| Tulane, 295° | 137.575, −232.377 | Top corners (535, 397), (782, 467) |
| Library, 175° | 29.395, −268.970 | Piers 10, 300, 743 and three upper windows 251, 494, 674 |
