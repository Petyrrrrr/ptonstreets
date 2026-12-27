# Sharing the project

Use a single GitHub repository for the walk and its review history. Start with a private repository for invited collaborators while the original code license remains undecided. This snapshot has no remote. Its initial commit does not include private references or historical chat logs.

## First push

1. Create an empty repository under the intended account or organization. Leave the README, .gitignore and license options unchecked. Use GitHub’s copy button for its remote URL.
2. From the local Git repository, run the commands below. Replace `REMOTE_URL` with the copied URL. If you started with a ZIP, initialize Git first using `git init -b main`, `git add .` and `git commit -m "Import Princeton Walk"`.
3. Verify the first workflow run, then invite contributors. Give each contributor the repository URL. A GitHub ZIP download alone omits history and the remote.

```sh
npm test
git status --short
git remote add origin REMOTE_URL
git push -u origin main
```

## Review policy

- Invite a first reviewer to try the README from a fresh clone. Open one issue per section. Suggested first tasks are the hidden garden grade at Palmer West and newer evidence for the Arhaus approach.
- Where available, require the **walk** status check and one approval on `main`. Confirm the job name in the first Actions run. These settings are outside the repository.
- Ask maintainers to handle Blender for contributors who only supply evidence. Resolve conflicts in section files first, rebuild generated files, then run the checks again.
- Before public distribution, decide on code licensing and review the [source register](SOURCES.md). Confirm that the intended use is compatible with each source. Do not assume the adapted scene license applies to the viewer code.
- For an occasional Drive handoff, create a single snapshot with `git archive --format=zip --prefix=princeton-walk/ -o ../princeton-walk.zip HEAD`. Include a commit ID in the accompanying description. Bring feedback into the same issue history.

## Invitation text

> We’re refining a short walk through downtown Princeton. Pick one section from the review index and check the model in both directions. If a storefront, staircase or road marking looks wrong, open a street report with the section ID, direction and dated evidence. You can help without writing code.
