# Next detail pass

Keep the walking boundary fixed. The original Palmer Square route, Nassau Street, North Harrison Street and the other long routes now have continuous review coverage. The remaining **531 m** are on ten short streets or lanes. Start with the longest gap for which dated, permitted views are available.

## Missing views

Run `npm run gaps` for exact endpoints and nearby stations. The lengths below are rounded. Each link opens the nearest useful record, which may be on a different street.

| Route | Gap | Evidence needed |
| --- | ---: | --- |
| [Queenston Place](evidence/sections/queenston.json) | 107.73 m | See through the bend and back toward Nassau beyond the trees. |
| [Willow Street](evidence/sections/willow-x-01.json) | 71.88 m | Find authorized views beyond the private sign. The nearby lot is separate. |
| [195 Nassau service lane](evidence/nassau-195-lane.md) | 60.76 m | Check the bend behind the brick wing and the return to Nassau after construction. |
| [Spruce Lane](evidence/sections/spruce-x-07.json) | 60.01 m | Find a camera inside the lane. The closest result is on Spruce Street. |
| [Maple Terrace](evidence/lane-approaches.md) | 54.69 m | Confirm the continuation beyond the barrier facing Franklin. |
| [Berrien Court](evidence/lane-approaches.md) | 50.57 m | Check the far end and the return past the hedges to Quarry. |
| [Torrey Lane](evidence/lane-approaches.md) | 46.96 m | Verify the far end from outdoors and look back toward Witherspoon. |
| [Humbert Lane](evidence/sections/humbert-lane-x-01.json) | 39.48 m | Check the first gable and fence beyond the truck and construction. |
| [Branch Avenue](evidence/short-approaches.md) | 27.08 m | Distinguish the lane beside the porch from the ivy-covered drive. |
| [Shirley Court](evidence/short-approaches.md) | 11.53 m | Look back from beyond the recessed garage opening. |

Use public or authorized imagery. Keep obstructed stretches unmarked until both directions are supported. Do not widen a neighboring station to fill a gap.

## Make a change

1. Use `npm run brief -- <id>` for the saved views and sources. Check both directions and use a second position for depth. If a gap lacks evidence, choose a `nextReview` from the [index](evidence/README.md) and refine an existing block.
2. Check curbs, grade, setbacks and rooflines before signs and trim. Keep estimates distinct from observations. Update the scene and its section record together.
3. [Rebuild and verify](CONTRIBUTING.md#build-and-test). Compare both cameras in Walk, ride across the join and try adjacent shop jumps. Keep model renders in `workbench/` and external panoramas as links.
