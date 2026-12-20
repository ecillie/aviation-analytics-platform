# aviation-analytics-platform
Full-stack aviation analytics platform integrating U.S. airline pricing, route competition, flight delay prediction, and operational data into a unified interface.

## Branch flow

Feature work moves through four kinds of branch:

```
feature -> dev -> release/x.x.x -> Prod
```

- **Feature branches** are cut from `dev`. Open a PR into `dev`. The `checks.yml` workflow (install, lint, build and a placeholder test job, all on Node 22 in `web/`) runs on every PR into `dev`, `release/*`, `hotfix/*` and `Prod`.
- **Merging into `dev` is automatic.** `merge-to-dev.yml` waits for the checks to pass, then squash merges the PR and deletes the feature branch. Nothing else merges it, so do not merge feature PRs by hand.
- **`release/x.x.x`** is cut from `dev` by the Release workflow, which also opens the PR into `Prod`. A person reviews and merges that PR with a **merge commit**. Releases are not back-merged into `dev`, because they came from it.
- **`Prod`** is the production branch. Nothing deploys: merging into `Prod` only produces a tag and a GitHub Release.

## Releasing

Start both kinds from the Actions tab: run the **Release** workflow (`release.yml`) and choose the type and, optionally, a version.

**Normal release** (type `release`, the default)

1. The workflow cuts `release/x.x.x` from `dev` and opens a PR from it into `Prod`.
2. Checks run on the PR. Merge it with a merge commit once they pass.
3. `publish-release.yml` creates the tag `vx.x.x` and a GitHub Release with generated notes.

**Hotfix** (type `hotfix`)

1. The workflow cuts `hotfix/x.x.x` from `Prod`. It creates the branch only, because a branch with no commits cannot have a PR.
2. Push your fix to the branch. `open-hotfix-pr.yml` opens the PR into `Prod` on that first push.
3. Merge the PR once the checks pass. `publish-release.yml` tags and publishes the release.
4. `hotfix-backmerge.yml` then merges `Prod` into `dev`. If that conflicts, it opens a PR from `Prod` into `dev` for you to resolve and fails the run with a notice.

## Version rules

- Versions are `x.x.x` (digits only). Tags are `vX.X.X`.
- The current version is the latest `vX.X.X` git tag.
- With no version given, the patch goes up by one (`0.0.1` becomes `0.0.2`). With no tags yet, the first release is `0.0.1`.
- Give a version when running the Release workflow to override this, for example to bump the minor or major number.

## GitHub App setup

The workflows authenticate with a GitHub App, so that the PRs and branches they create trigger other workflows (the default `GITHUB_TOKEN` would not). The App must be installed on this repository with these permissions:

- Contents: read and write
- Pull requests: read and write

The repository needs:

| Kind | Name |
| --- | --- |
| Variable | `AVIATION_ANALYTICS_APP_CLIENT_ID` |
| Secret | `AVIATION_ANALYTICS_APP_PRIVATE_KEY` |

Manually dispatched workflows only show a Run button once the workflow file exists on the default branch (`Prod`).

## Follow-up work

- **Branch protection** on `dev` and `Prod` is not set up yet. Until it is, nothing stops a direct push or a merge that skips the flow above.
- **A real test suite.** The `Test` job in `checks.yml` is a placeholder that only prints a message.
