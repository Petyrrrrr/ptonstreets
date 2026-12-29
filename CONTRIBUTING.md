# Contributing to Princeton Walk

Start with [the walk and the checks](README.md). New to the project? A useful first contribution is a dated observation that resolves one **Still to check** item. A maintainer can handle the model edit.

## Work one section at a time

Run `npm run brief` to see all suggested reviews. Check existing issues and PRs for work in progress. Use a [street report](https://github.com/Petyrrrrr/ptonstreets/issues/new?template=street-report.md) to coordinate or include a local report if you cannot post. Use the ID from the [index](evidence/README.md) in the title, for example `[west] Check the gallery setback at Highbar`. Mention the neighboring section if your work crosses a boundary. For the [detail pass](DETAILS.md), start from the latest expanded walk and preserve the original 100 review stations. Keep unrelated formatting, building and traffic changes in separate pull requests.

```sh
git switch -c west/gallery-setback
npm run brief -- west
npm start
```

Use a second terminal for checks. Capture **before** views at `/downtown/?review=west` and `/downtown/?review=west&reverse=1`. Keep viewport, zoom and camera settings the same for the **after** views. Include a sidewalk angle when the change affects depth. Save model renders only. Link to Google Maps separately.

For a ZIP handoff without Git, send the maintainer a [street report](.github/ISSUE_TEMPLATE/street-report.md), section ID and changed files with their paths. A maintainer can apply them on a branch. Keep credentials and unrelated machine files out of the handoff.

## Where changes go

For the expanded street network, read the [survey and field guide](evidence/nassau-network.md) first. The normal build combines the base extract with [network inputs](evidence/network/). The optional Python tools are only for replacing the source surveys. Keep the original route, shop destinations and photo matches intact when changing a junction.

| Change | Edit here |
|---|---|
| Evidence, camera pair, map limits and open questions | One [section JSON](evidence/sections/) per street. Add a new ID to [map.json](evidence/map.json) to extend coverage. |
| Dated survey observations and photographic materials | [frames.json](evidence/frames.json), [patches.json](evidence/patches.json) and [source notes](SOURCES.md) |
| Units, addresses and building bounds | [compile.mjs](tools/survey/compile.mjs), [inn.mjs](tools/survey/inn.mjs), [nassau.mjs](tools/survey/nassau.mjs) |
| Storefronts and street details | The section record's `files` array. [build.js](site/downtown/build.js) provides common helpers and assembles the scene. |
| Street and storefront search | [finder.js](site/downtown/finder.js), [streets.js](site/downtown/streets.js) and [atlas.js](site/downtown/atlas.js). Use a pedestrian viewpoint for a finder jump. Keep the dated station camera separate. |
| Walking, camera and traffic | [main.js](site/downtown/main.js), [walking.js](site/downtown/walking.js), [terrain.js](site/downtown/terrain.js), [traffic.js](site/downtown/traffic.js) and [pedestrians.js](site/downtown/pedestrians.js) |
| Rider and compass | [pelican.js](site/downtown/pelican.js) builds the moving parts. [rider.js](site/downtown/rider.js) handles the camera and ground contact. [bearings.js](site/downtown/bearings.js) converts map orientation to true north. |
| UI and source links | [coverage.js](site/downtown/coverage.js), [bearings.js](site/downtown/bearings.js), [index.html](site/downtown/index.html) and [sources.html](site/downtown/sources.html) |
| Blender props and lighting | [streetscape.py](tools/scene/streetscape.py), [people.py](tools/scene/people.py) and [shading.py](tools/scene/shading.py) |

The included [base extract](site/streets/town.json) is the input to the compilation step. The file under `site/downtown/town.json` is the result. The workflow starts at that extract and the bundled asset library. It does not need the larger aerial project or its working caches.

## What a section record means

Use [west.json](evidence/sections/west.json) as a worked example. Keep existing IDs stable because URLs use them. Choose a short unique lowercase ID with hyphens for a new section. Add its label to [the schematic](tools/diagram.mjs), check for collisions, and extend the routes in [surfaces.mjs](tools/survey/surfaces.mjs) for new walkable ground.

- `segments` follows local street centerlines. `radius` sets how far the map looks for a matching section. Place `marker` and a `pose` or numbered `stop` on that section. The map label `offset` uses display pixels.
- `pair` holds two views from the same point, with opposite headings, a dated observation for each and stable panorama links. Use the existing local axes. The original 17 stations retain their cardinal bearings. Other stations can also use the diagonal labels in [the heading checks](tools/assets.mjs). The numeric heading must match the model pose.
- `photos` holds local review frames with a source link, date and label. Preserve capture IDs and explain any cropping. `changes` records what was modeled. `remaining` lists what a reviewer cannot confirm. Keep precise claims tied to a specific view.
- `nextReview` names one concrete follow-up that a new contributor can check, such as a doorway depth with a useful second angle. Replace a completed task with a remaining question or a specific regression to recheck. The CLI and the generated index both read this field. The live task owner belongs in the issue.
- `partial` means reviewed from photos. `audited` needs a real local image, a named stop and a reproducible camera in `views`. Include landmark checks when claiming a fit. A camera pair alone does not qualify. Use `base` for context. Do not promote a block just because its path tests passed.

## Modeling conventions

Distances use meters. **+X** runs along Nassau toward Witherspoon, **+Z** toward campus and **+Y** upward. A camera is `[x, z, yaw, pitch]` with angles in radians. North in the local grid has yaw 0 and a true heading near 340°. East has yaw −π/2 and a true heading near 70°. The model straightens some streets. For new field observations, start with the approximate transform below and refine against nearby crossings.

```text
east  = (longitude + 74.6597517) × 84900
north = (latitude  − 40.3496722) × 111047
x     = 0.94 × east + 0.342 × north
z     = 0.342 × east − 0.94 × north
```

1. Mark the curb, road width, openings and adjacent roof heights. Compare two directions before setting depth. East/west façades span Z. North/south façades span X.
2. Set the envelope and grade. Continue foundations, paving and corner returns onto the neighboring face. Model arches, recesses and canopies with depth.
3. Add doors, display bays, trim, business names, trees and props. Give a corner business one finder destination even when it has two visible sides. Keep the business name independent of the building geometry.
4. Use `solids` for blocking rectangles and `trunks` for narrow obstacles. Check camera height at 1.63 m and the raised review view near 2.45 m. Keep seeded variation repeatable. Big surfaces behind a wall may be visible from the other side.
5. Keep evidence honest. If a tree hides part of a building, name the hidden feature and the estimate. Distinguish today’s store name from a historical photograph.

## Build and test

| Command | What it does |
|---|---|
| `npm run brief -- west` | Prints the task and cameras directly from the editable record. Use `node tools/brief.mjs west --json` for structured data. |
| `npm start` | Serves only `site/` on loopback. Changes appear on refresh. |
| `npm run build` | Compiles the survey, rebuilds evidence and the shop index, runs simulation and scene checks, and exports geometry. This step allows stale lighting while editing. |
| `npm run bake` | Builds the model, runs Blender Cycles and refreshes the mesh and contact shading files. |
| `npm run props` | Recreates street and pedestrian assets with Blender. Run this after editing the prop generators. |
| `npm test` | Rebuilds in a temporary copy, verifies all gates and checks that the committed outputs are current. No Blender needed. |

After edits to positions or topology, use [the preview](http://127.0.0.1:8788/downtown/?preview=1) for fast checks without baked shading. Then bake, run tests, and check the normal URL. If the prop generators and the mesh both changed, regenerate the props first, then bake. If working without Blender, submit a draft and ask the maintainer to bake before merging.

For a bake, use **CPython 3.13** and [the pinned Blender Python module](tools/scene/requirements.txt). On macOS or Linux, from the repository root run

```sh
python3.13 -m venv .venv
.venv/bin/python -m pip install -r tools/scene/requirements.txt
npm run bake
npm test
```

On Windows, use `py -3.13 -m venv .venv` and `.venv\Scripts\python.exe -m pip install -r tools/scene/requirements.txt`. The optional `BLENDER_PYTHON` environment variable accepts an absolute interpreter path. Blender wheels depend on platform availability. A separate Blender desktop installation is unnecessary for these scripts.

The JavaScript scene and Python generators are authoritative. Inspect regenerated `.blend` files in `workbench/`. Manual edits to these exports are overwritten. Commit changed generated files under `site/downtown/`, plus the refreshed `evidence/README.md`, `route.svg` and `checks.json`. Leave `workbench/` and virtual environments untracked. After merging another contributor’s work, regenerate shared outputs from the combined inputs.

## Review and acceptance

- Use the [PR checklist](.github/pull_request_template.md). Request one reviewer who can reproduce the two views. State any assumptions, dates, blocked views and remaining discrepancies.
- Compare the curb, shop order, number of stories, cornices, glazing, pavement and planting. Walk both directions through the join. Test the shop finder if an entrance moved.
- Read the [automated gates](README.md#what-must-pass). The blank-wall check samples perpendicular rays along nine paths at 1.62 m, every 10 cm out to 26 m. It flags continuous plain runs from 3.5 m. It has two narrow Hulfish exceptions. A new mismatch needs an explanation and review before changing any exception or threshold.
- Test a new section’s entry, opposite heading and connection to existing streets. For a fixed regression, add a check that would have caught it before the fix. Never erase failing samples to make a change pass.
- A maintainer checks attribution and permission to include new assets and accepts the visual review. GitHub branch protection, reviewers and merge requirements must be configured separately by the repository owner.
