# How the model evolved

This is a reconstruction of the work from the saved model, source data and checks. The first Git commit is a snapshot. Earlier experiments are summarized here so a contributor can see what prompted each change.

| Observation | Decision | How to verify |
|---|---|---|
| The larger flight model gave broad coverage but ground-level walls lacked recognizable details. | Concentrate on a 396 m downtown path with short side trips. Keep the streets walkable and label scenery beyond them. | Check [the route](route.svg) and [walkable samples](../site/downtown/survey/ground.json). |
| A photograph on a flat wall looked plausible from one position and wrong around the corner. | Model doors, display bays, side returns and canopy depth separately. Draw materials from attributed sources. | Review [John Street Alley](README.md#alley), then turn toward campus. Trace the [photographic patches](patches.json). |
| At Hulfish a whole café side was blank. Adding a business name did not fix its shape. | Model both faces, the lower wing, roof seams, recesses and outdoor seating. | Look at the [café records](README.md#soup) and the [long-wall test](../tools/survey/loop.mjs). |
| The Lindt model had a generic upper floor where a low entrance and terrace belong. | Replace the massing with a low canopy, gables, sloped awnings and garden. | Check the [garden views](README.md#lindt) and nine historic reprojection points. The private comparison picture is omitted. |
| The Nassau approach lacked turn lanes and readable curb use. | Fit camera stations to crossings and model pockets, signs, refuge paint and parking separately. | Press 8 then P. Compare [the junction survey](../tools/survey/nassau.mjs) to [the traffic test](../tools/survey/traffic-check.mjs). |
| The inn passage looked acceptable from far away but the walls, doors and ceiling were wrong at walking distance. | Fit two photographs, then check soffit depth, side piers, lighting, both door leaves, garage sign and sidewalk paths. | Press 4 then P and use both angles. Read [the inn record](sections/inn.json) and [clearance tests](../tools/survey/inn-check.mjs). |
| The west garden path had an exposed edge and the opposite gallery was set too far from the curb. | Connect the seven steps and slope, adjust hedges, bring the façades forward and turn parked cars. Moving café tables cleared a collision introduced by that change. | Inspect [both directions](README.md#west), the `westShops` route and the stair assertions in [surfaces.mjs](../tools/survey/surfaces.mjs). |
| Doubling walking speed risks skipping a thin blocker. | Double WASD and Shift movement, keep the arrow controls precise, and subdivide long steps into probes no longer than 9 cm. | Check [simulated movement](../tools/survey/walking-check.mjs) at 15, 30, 60 and 120 frames per second. |

## What to preserve on the next iteration

Keep branch discussions and decisions attached to the relevant section. Record one observed discrepancy, the sources used, the change, its test and what remains uncertain. Update the section file. The next build regenerates the index and the in-app field notes. Use the Git history and linked issue for previous versions.

A useful review distinguishes three different results. The ground can support a walker. A camera can reproduce specific photo landmarks. A streetscape can still need work when viewed from an untested angle. Record each conclusion separately.
