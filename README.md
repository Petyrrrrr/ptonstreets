# Princeton Walk

[![Verify Princeton Walk](https://github.com/Petyrrrrr/ptonstreets/actions/workflows/check.yml/badge.svg?branch=nassau%2Fwalk-network)](https://github.com/Petyrrrrr/ptonstreets/actions/workflows/check.yml)

Walk **Nassau Street from Bayard Lane to North Harrison Street** in either direction. Explore the streets to the north, from US 206 across the Witherspoon neighborhood and school grounds toward Ewing Street. Palmer Square retains the original 396 m route and 17 review stations. All 57 original finder names remain searchable. Morning Glory and Milk & Cookies now lead to Pink Little Cake, and PROOF leads to Ooika. The expanded walk has 237 finder entries and 100 review stations with two views apiece.

The [field guide](evidence/nassau-network.md) explains the different levels of detail, the terrain, how to reproduce the survey and where the estimates begin. Nassau and its first side streets have individual storefronts. Farther blocks combine mapped footprints with height estimates and repeated architectural features.

**Next phase · [Detail pass](DETAILS.md)** covers priorities, starting views and the workflow for improving the existing streets.

**Agents start in [AGENTS.md](AGENTS.md).** Run `npm run brief` to see a suggested task for each section. Run `npm run brief -- library` to get one task with its model cameras, dated sources, local images, editable files and overlaps. Replace `library` with any section ID. Check [open issues](https://github.com/Petyrrrrr/ptonstreets/issues) and [pull requests](https://github.com/Petyrrrrr/ptonstreets/pulls) before starting.

[Choose a section](evidence/README.md) · [Contributor guide](CONTRIBUTING.md) · [How the model evolved](evidence/HISTORY.md) · [Latest checks](evidence/checks.json) · [Source credits](SOURCES.md) · [Assign work](MAINTAINERS.md)

[![Palmer Square in detail and an overview of the expanded review stations](evidence/route.svg)](evidence/README.md)

## Walk it locally

Use **Node.js 24** with npm. The viewer, images and baked lighting are included. There are no npm dependencies, API keys or Blender setup steps for a first walk. If you already have the project, run only `npm start` from its root.

```sh
npm start
```

Open [the walk](http://127.0.0.1:8788/downtown/) in a WebGL 2 browser. Use `npm start -- 8790` if port 8788 is taken. Stop the server with `Ctrl+C`. These links point to your running copy. A ZIP recipient should extract the folder first.

**Running both editions locally?** Keep the original on 8788. Open the [expanded map on 8790](http://127.0.0.1:8790/downtown/?map=1) and use `npm run brief -- garden --port 8790` for links to that copy. The index links assume the standalone default port. Use this checkout or its archive for the expanded walk.

| To do this | Use |
|---|---|
| Move and look | WASD and drag. Shift runs. Arrow keys give finer control. |
| Explore the neighborhood | G opens the street map. Search by street or choose a point on the map. |
| Tour Nassau | Open Map and choose Eastbound or Westbound. Pause with Space, drag the progress bar or skip to a crossing. |
| Start at a shop | Add `?shop=` and the name, as in [Princeton Violins](http://127.0.0.1:8790/downtown/?shop=Princeton%20Violins). The example uses the separate expanded player above. |
| Get oriented | Space follows the route. M finds a shop. Keys 1–8 jump to stops. |
| Review a street | C opens the audit map. Choose a section and a direction. Expand **Field notes**. |
| Check the other side | Switch direction. **Street View ↗** opens the linked panorama in a new tab. Esc resumes walking. |
| Compare matched photos | Press 4 then P at the inn or 8 then P on Nassau. Drag the split or use the arrows. |

**Try your first review** at [Palmer West facing north](http://127.0.0.1:8788/downtown/?review=west). Look for the arch opposite the garden steps. [Turn south](http://127.0.0.1:8788/downtown/?review=west&reverse=1) and follow the white gallery above the shops. Look again from the sidewalk. A sign can line up from the road while the whole storefront sits too far back.

## What can I contribute?

- **Local knowledge** — Open a [street report](https://github.com/Petyrrrrr/ptonstreets/issues/new?template=street-report.md). Give the section ID, direction, nearest landmark, date and one visible discrepancy. A source link or a photo you can share is useful. No coding required.
- **Photo review** — Find an open question in the [section index](evidence/README.md). Check both views and say what is visible, what is obscured and how sure you are. Capture dates matter. A former tenant may be correct for an older photograph.
- **Model work** — Coordinate one section in an issue, update its geometry and evidence, and submit one focused pull request. The [contributor guide](CONTRIBUTING.md) covers file ownership, units, Blender and review conventions.

The original code license is undecided. This is a collaboration snapshot. Coordinate code contributions with the maintainer before redistributing or reusing the code. The [scene, photos, data and dependencies](SOURCES.md) have their own terms.

## From observation to pull request

1. **Claim a small change.** Choose one [section record](evidence/sections/) and describe the problem. Share work on a branch such as `west/gallery-setback`. Flag cross-section changes early.
2. **Collect evidence.** Record the date and the two directions. Start from the camera positions in the record. Use a second angle to test depth. Link external panoramas and keep private screenshots out of Git.
3. **Build from the ground up.** Fix curb position, grade, building footprint, height and roofline before doors, lettering, plants or props. Check visible corners and neighboring façades. Preserve the walking route.
4. **Update the record.** Record observations for each direction, the change, the uncertainty that remains and a specific next review. Keep evidence and estimates separate. Regenerate the site data with `npm run build`. Geometry changes also need `npm run bake`.
5. **Verify and submit.** Run `npm test`. Attach before and after renders from both saved directions and describe a continuous walk across the changed area. Use the [pull request checklist](.github/pull_request_template.md).

## What must pass?

Run `npm test` from a clean checkout. It works offline with the included assets. The same command is configured for [GitHub Actions](.github/workflows/check.yml). The test rebuilds in a temporary directory and leaves your checkout untouched.

| Gate | Pass condition |
|---|---|
| [Coverage](tools/survey/coverage-check.mjs) and [assets](tools/assets.mjs) | Every section has two opposite walkable views, dated notes and valid reference metadata. Local assets resolve. Existing coverage stays at or above 17 sections, 57 destinations and 362 photo/depth pairs. |
| [Movement](tools/survey/walking-check.mjs) and [access](tools/survey/checkshops.mjs) | Normal WASD covers 5.46 m in one simulated second. Sprint covers 14.2 m. No blocked route, loop or finder destinations. |
| [Ground](tools/survey/surfaces.mjs) | Zero unsupported samples on a 15 cm grid, zero failed route samples, all seven west steps and the adjoining slope pass. |
| [Architecture](tools/survey/inn-check.mjs) and [street walls](tools/survey/loop.mjs) | Inn landmarks stay within 15 px in each test frame. Doors, sign and overhead clearances pass. The Lindt regression stays within 25 px. No new unexplained long blank wall runs. |
| [Traffic](tools/survey/traffic-check.mjs) | A 150-second simulation checks lane use, stopping, parking and reset. Following distance exceeds 6.6 m and pedestrian clearance exceeds 4 m in this scenario. |
| [Build integrity](tools/run.mjs) | The generated files match a fresh build. The mesh and its shading match the saved fingerprints. Prop files and generators agree with their recorded versions. |

**Maintain a separate visual review.** A reviewer should open both directions, compare the street edges, roofline, sign positions and planting, and walk into the next section. Check at eye height for hovering props, a missing curb, an exposed wall or a blocked path. A green test run cannot decide whether a building looks like Princeton.

## How much is verified?

Every section has two directional review records. The two green markers indicate specific photo matches on Nassau and at the inn. The other 98 stations have visual reviews. Unmarked scenery is approximate. A match applies only near the recorded camera and direction. Of the 100 pairs, 87 use June 2026 panoramas. The other views span August 2011 to July 2023. Arhaus and Palmer Square South use December 2021 views with newer supporting imagery. The route photos also include January 2020 and July 2024.

See the [recorded baseline](evidence/checks.json) for the exact sample counts. The counts can change with the walkable area. Investigate a reduction even when tests still pass.
