# Princeton Walk · Next detail pass

**Keep the current walking area fixed.** Improve what a pedestrian sees. Start with the busiest commercial areas, especially **Princeton Shopping Center** and **Princeton Public Library / Hinds Plaza**. Then spread improvements across other business districts, side streets and quieter blocks. Choose the fixes yourself based on visible impact and reliable evidence.

## Get started

Use the [expanded branch](https://github.com/Petyrrrrr/ptonstreets/tree/nassau/walk-network) with 100 review stations and 237 finder entries. Read [AGENTS.md](AGENTS.md), check for local changes and work on your own branch from that version. Use Node 24. No install is needed to run the player or tests.

```sh
git status --short --branch
npm run brief -- library --port 8793
npm start -- 8793
```

- [Shopping center approach](http://127.0.0.1:8793/downtown/?street=North%20Harrison%20Street) — Turn right across the median toward the shops behind the parking lot. The center is visible from the street and has no dedicated review station.
- [Library facing north](http://127.0.0.1:8793/downtown/?review=library) · [Hinds Plaza facing south](http://127.0.0.1:8793/downtown/?review=library&reverse=1) — Use **Street View** for each direction, then walk through the plaza toward Spring Street.
- **G** opens the street map, **M** finds shops and **C** opens the audit map. Run `npm run brief` to list sections, then substitute an ID for `library` to see its files and views.

## Work one block at a time

1. Compare both directions with dated references. Use a second position to judge depth. Save model-only before and after views in `workbench/`. Keep external images as links.
2. Fix the buildings and street edges before trim. Preserve readable shop names, business order, finder access and walking routes. Update the source files and [section record](evidence/sections/). For unmarked scenery, keep a dated note in `evidence/`. Separate observations from estimates.
3. Run `npm run build`. Use `&preview=1` for quick checks. If prop generators changed, run `npm run props`, then [bake geometry or shading changes](CONTRIBUTING.md#build-and-test) with `npm run bake`. Flag any missing bake.
4. Run `npm test` and `git diff --check`. Reopen the normal views, walk both ways and try nearby shop jumps. Report remaining uncertainty, then move to another block.
