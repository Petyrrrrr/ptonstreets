# Coordinating Princeton Walk

Share **https://github.com/Petyrrrrr/ptonstreets**. Keep the repository as the source of truth for the viewer, review history and checks. The initial commit is a curated snapshot. [Project history](evidence/HISTORY.md) explains the earlier experiments.

## Assign a task

For the current phase, share [the detail pass on the expanded branch](https://github.com/Petyrrrrr/ptonstreets/blob/nassau/walk-network/DETAILS.md) with this prompt.

> Read DETAILS.md and get to work on the existing walk. Start with Princeton Shopping Center and the Public Library / Hinds Plaza area, then improve a range of other places. Choose the details that matter most at street level. Keep the walking area fixed and verify your changes.

To divide work, assign a specific area or section ID. Use `npm run brief` to see all proposed reviews. Check the shared files listed by each brief. Each agent needs a separate checkout or worktree and local port. The repository does not start agents or assign issues automatically.

For local reviewers, send this invitation.

> We’re refining a short walk through downtown Princeton. Pick a section in the review index. If a storefront, staircase or road marking looks wrong, open a street report with the section ID, direction and dated evidence. You can help without writing code.

## Review and merge

- Use one [street report](https://github.com/Petyrrrrr/ptonstreets/issues/new?template=street-report.md) per change. Put the ID in brackets in the title and record the owner. Check [open pull requests](https://github.com/Petyrrrrr/ptonstreets/pulls) for overlapping files. An agent without write access can return a local patch or work through a fork.
- Ask for before and after model views and evidence for each direction. Check neighboring corners and the walking route. Return unsupported claims to the contributor for clarification. The [source register](SOURCES.md) distinguishes imagery, data, dependencies and original code. The code license remains undecided.
- Where available, require one approval and the **walk** status check on `main`. Branch rules are separate repository settings. Check [Actions](https://github.com/Petyrrrrr/ptonstreets/actions/workflows/check.yml) for the current run. Review workflow changes before approving a run.
- Merge one change at a time. After integrating other work, resolve section records and source code first, then regenerate the shared outputs and run `npm test` again. A maintainer can do the Blender bake for someone supplying evidence or a draft patch.
- Close the issue with the result and leave the next question in the section record. Keep private supporting material out of commits, comments and public logs.

For an occasional offline snapshot, run `git archive --format=zip --prefix=princeton-walk/ -o ../princeton-walk.zip HEAD` from the repository root. Include the commit ID with the handoff. Bring feedback back into the same issue history.
