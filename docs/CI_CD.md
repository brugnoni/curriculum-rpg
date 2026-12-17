# CI/CD

## One gate

`scripts/check` is the only definition of "passing". The pre-commit hook and CI both call it, so a check added there applies everywhere. Its steps run fastest first.

Git never activates a hook by itself. Run `sh scripts/setup` once in every new copy or clone; `check` warns while the hook is inactive, and CI runs the gate either way.

What static analysis and the dependency audit must reject is in `SECURITY.md`.

It scans for secrets with `gitleaks` (staged changes on a local run, the whole history in CI; installed in both) and checks relative Markdown links. It sees new files before they are added to Git, except ignored ones; the local secret scan covers what is staged.

When a full run takes more than about 30 seconds, give it a `fast` mode (secrets, links, format, lint, types, unit tests): the hook runs `sh scripts/check fast` and CI runs the full check.

## CI

- Runs on every PR and on `main`. A red `main` is fixed or reverted before anything else.
- Installs from the lockfile, on a pinned runtime version.
- Pins third-party actions and tools to a commit SHA or checksum, and grants the least permissions per job.
- Dependabot keeps action pins current. Tools installed by URL and checksum (gitleaks in `ci.yml`) are bumped by hand at each foundation release.
- Make the `check` job required on `main` when the GitHub plan allows it. GitHub Free cannot enforce this on private repositories; the merge rule in `AGENTS.md` holds either way.

## CD

- Deploy only from `main`, only after the gate passes, only to the environments listed in `OPERATIONS.md`.
- Build once and deploy that artifact.
- Know how to roll back before the first deploy; the steps are in `OPERATIONS.md`.

## Releases

- Versions follow SemVer and are annotated git tags (`v1.2.0`): MAJOR breaks something for users, MINOR adds, PATCH fixes.
- `CHANGELOG.md` (Keep a Changelog format) is written at release time from `git log <last tag>..HEAD`, never by each PR, so parallel PRs do not conflict. The tag message repeats that version's section.
- A project creates `CHANGELOG.md` with its first release.

## This project

<!-- Release steps beyond the ones above. Environments and rollback are in OPERATIONS.md. -->
