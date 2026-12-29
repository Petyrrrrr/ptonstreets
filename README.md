# Princeton Walk

Ride through downtown Princeton with a cycling pelican or switch to a pedestrian’s view. Explore Nassau Street from Bayard Lane to North Harrison Street, the neighborhood to the north and the original 396 m Palmer Square route.

## Walk it locally

Run `npm start` from this folder with **Node.js 24** and npm. Open [the player](http://127.0.0.1:8788/downtown/) in a WebGL 2 browser. All assets and baked lighting are included. No install, API key or Blender setup is needed to explore or run tests. Use `npm start -- 8790` for another port and Ctrl+C to stop.

| Action | Controls |
| --- | --- |
| Move and look | WASD or tap the ground. Drag to look around. North stays up on the dial. The gold hand points where you’re looking. |
| Change speed | − and + set the pace from 0.25× to 2×. X or a tap on the speed readout toggles between 1× and your chosen pace (initially 0.5×). Hold Shift for a boost. |
| Switch views | V toggles Ride and [Walk](http://127.0.0.1:8788/downtown/?view=walk). Photo reviews use their saved cameras. |
| Explore | G opens the street map. M searches 282 shops and landmarks. Keys 1–8 jump to stops. H hides the controls. |
| Take a tour | Space starts or pauses the original route. Choose either direction on Nassau from the map. |
| Check the model | C opens the audit map. Pick a direction and expand Field notes. Esc returns to the street. Try [North Harrison at Valley](http://127.0.0.1:8788/downtown/?review=harrison-x-08). |
| Compare photos | Press 4 then P at the inn or 8 then P on Nassau. Drag the divider. |

## How much is verified?

The walk preserves the original 17 Palmer Square sections and the first 100 review stations. The latest pass added **293 stations**, bringing the total to **393 stations and 786 dated views**. It refined the shopping center, library, neighborhood streets and crossings. North Harrison and Valley now share one set of signals across the divided intersection. Their placement is estimated and the lights show a fixed phase.

| Review along the 95 mapped routes | Distance | Share |
| --- | ---: | ---: |
| Yellow stations | 39.739 km | 98.40% |
| All reviewed stations, including two with calibrated views | 39.855 km | 98.69% |
| Total route length | 40.385 km | 100% |

Yellow means a visual check against dated photos. Green applies only near a matched camera. Individual facades, trees and setbacks may still be estimates.

`npm run coverage` samples route centerlines at intervals of at most 1 cm, counting each point once. `npm run gaps` computes uncovered stretches directly from station boundaries. **85 routes have continuous review coverage.** The [next steps](DETAILS.md) list the ten gaps and the evidence still needed.

[Review index](evidence/README.md) · [Route diagram](evidence/route.svg) · [Survey and terrain](evidence/nassau-network.md) · [History](evidence/HISTORY.md) · [Source credits](SOURCES.md)

## What must pass?

Run `npm test` offline. The [same checks](.github/workflows/check.yml) rebuild the data in a temporary folder and verify the original stations, dated evidence, local assets, movement, bicycle, traffic, terrain, routes, shop access, camera alignment and lighting fingerprints. See the [baseline counts](evidence/checks.json). Compare both directions at eye level and walk the join before approving a visual change.

## Contribute

[Report a discrepancy](https://github.com/Petyrrrrr/ptonstreets/issues/new?template=street-report.md) with its section, direction, date and landmark. Run `npm run brief -- library` with any section ID for cameras, sources and files. See the [contributor guide](CONTRIBUTING.md), [agent instructions](AGENTS.md), [coordination notes](MAINTAINERS.md) and [pull request checklist](.github/pull_request_template.md).

The original code license is undecided. This is a collaboration snapshot. Coordinate code contributions with the maintainer before redistributing or reusing the code. The [scene, photos, data and dependencies](SOURCES.md) have their own terms.
