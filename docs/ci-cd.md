# CI and releases

Code moves `feature -> dev -> release/x.x.x -> Prod`. Feature PRs merge into
`dev` automatically once checks pass. Prod is always merged by a person.
Nothing deploys: a merge into `Prod` only produces a tag and a GitHub Release.

| Workflow | Does |
| --- | --- |
| `checks.yml` | Install, lint, build and a placeholder test in `web/` (Node 22) on every PR into `dev`, `release/*`, `hotfix/*` and `Prod`. |
| `merge-to-dev.yml` | Squash merges a PR into `dev` after its checks pass, pinned to the checked commit, and deletes the branch. |
| `release.yml` | Run by hand. Cuts `release/x.x.x` from `dev` and opens the PR into `Prod`, or cuts `hotfix/x.x.x` from `Prod`. |
| `open-hotfix-pr.yml` | Opens the hotfix PR into `Prod` on the first push to a `hotfix/*` branch. |
| `publish-release.yml` | Tags `vx.x.x` and publishes a GitHub Release when a release or hotfix PR merges into `Prod`. |
| `hotfix-backmerge.yml` | Merges `Prod` into `dev` after a hotfix. On a conflict it opens a `Prod` into `dev` PR and fails the run. |

## Branch rules

- Feature branches start from `dev` and open their PR into `dev`. Do not merge
  them by hand.
- Merge release and hotfix PRs into `Prod` with a merge commit.
- Releases are not back-merged into `dev`. Hotfixes are.

## Releasing

Run **Release** (`release.yml`) from the Actions tab and pick a type.

- **Release** (default): cuts `release/x.x.x` from `dev` and opens the PR into
  `Prod`. Merge it once checks pass.
- **Hotfix**: cuts `hotfix/x.x.x` from `Prod` with no PR, because a branch with
  no commits cannot have one. Push the fix and the PR opens.

## Versions

Tags are `vX.X.X`. The current version is the latest tag, the patch goes up by
one, and the first release is `0.0.1`. Give a version when running the workflow
to override it.

## GitHub App

The workflows use a GitHub App token so the PRs and branches they create
trigger other workflows. Install the App on the repository with Contents and
Pull requests read and write. Set the variable `AVIATION_ANALYTICS_APP_CLIENT_ID`
and the secret `AVIATION_ANALYTICS_APP_PRIVATE_KEY`.

A manually run workflow only shows a Run button once its file is on the default
branch, `Prod`.

## Not set up yet

- Branch protection on `dev` and `Prod`.
- A real test suite; the `test` job only prints a message.
