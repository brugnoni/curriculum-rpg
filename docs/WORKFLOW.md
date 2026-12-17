# Workflow

## Phases

Every increment goes through these phases in order. Move to the next one when its condition is met and the user approves. Once the tickets are approved, the approval per ticket is the merge: Build goes on to Verify without asking.

| Phase | Responsible role | Done when | Recorded in |
|---|---|---|---|
| 1. Discover | Product | Problem, users, metric, risks and the list of needed project modules are written | `PRODUCT.md` |
| 2. Plan | Product | The increment has one goal and a milestone | `ROADMAP.md`, GitHub milestone |
| 3. Specify | Product, QA | Scope, exclusions and verifiable criteria are written | Issue labelled `spec` |
| 4. Design | Design, development, security | The solution is decided and every threat has a response | Spec issue; `ARCHITECTURE.md` or an ADR for what outlives the increment |
| 5. Slice | Development | Each ticket is a thin end-to-end change with criteria and dependencies | Issues labelled `ready-for-agent`, in the milestone |
| 6. Build | Development | The ticket's behavior is tested and `check` passes | Draft PR |
| 7. Verify | QA, security | An agent other than the author reviewed it, its findings are fixed or declined by the user, and the user tried the result | PR |
| 8. Deliver | Operations | The user approved, CI is green, `main` is still green after the merge, and the way back is known | Merge, release |
| 9. Operate and learn | Operations, product | The metric was reviewed and the lessons are recorded | `OPERATIONS.md`, new issues |

- Phases 1 to 5 edit documents on one branch named after the increment, merged as one PR before Build starts. Phase 9 records its review in a PR of its own. These PRs have no ticket.
- Build, Verify and the merge repeat for each ticket. The release closes Deliver once the increment's tickets are merged.
- When a phase shows that an earlier decision was wrong, go back, correct it where it is recorded and tell the user.
- From the second increment on, Discover means reviewing `PRODUCT.md` and changing only what is no longer true.

### Short path

A small fix goes straight to Build with a ticket and a PR, without a spec, only when it changes neither stored data, security nor agreed behavior. When in doubt, use the full path. Incidents have their own steps in `OPERATIONS.md`.

### Roles

A role is a responsibility, not a person. The user or an agent fills each one, and one agent may fill several. The author of a change never verifies it.

| Role | Answers for |
|---|---|
| Product | What is built, for whom, why and in which order |
| Design | How product users experience it |
| Development | How it is built and kept simple to change |
| QA | Whether it does what was agreed |
| Security | What could be abused, lost or exposed |
| Operations | How it is delivered, watched and restored |

## Claiming a ticket

- A ticket is a GitHub issue; a spec is not a ticket and nobody claims it. Agents take issues labelled `ready-for-agent` whose blockers are closed or only waiting for their merge.
- An issue with an open PR is taken. Do not start one.
- To claim issue 42: branch `42-short-slug` from `main`, push it and open a draft PR whose body says `Closes #42`, before any other work. GitHub needs a commit to open the PR: use `git commit --allow-empty`.

## Building a ticket

1. Note the starting commit of the branch.
2. Build test first (see `TESTING_AND_REVIEW.md`) until `check` passes.
3. Commit and push the branch. Merging waits for the user.
4. Get the commits since the starting commit reviewed as `TESTING_AND_REVIEW.md` describes.
5. Fix the findings, rerun `check` and commit the fixes separately. Tell the user any finding left unfixed and why.

## When something does not work

1. Try to solve it, up to three attempts with different ideas. Repeating one idea is not a new attempt.
2. Still failing: commit what is worth keeping, label the issue `blocked` and comment what was tried, what each attempt showed and what is needed to continue.
3. Go on with the next ticket that does not depend on it.
4. When the user answers, remove `blocked` and continue on the ticket's own branch.

Watch the usage limit of the user's plan. When little is left, push the work, update the handoff file and stop there instead of starting something new.

## Git

- Trunk-based: `main` is always deployable and changes only through a PR.
- Short-lived branches, squash merge: each PR becomes one commit on `main`.
- One PR, one reason, and one PR per ticket. Building a whole spec on one branch happens only when the user asks for it. A refactor and a behavior change go in separate PRs.
- Waiting for a merge does not stop the work. Branch the next ticket from the waiting branch and use that branch as the base of its PR. After the first one merges, rebase the second onto `main` and change its base.
- Merge one PR at a time. Before merging, update the branch from `main` and let `check` pass again.
- Never force-push `main`.

## Parallel agents

- One ticket = one branch = one worktree = one PR. A chat works on one ticket at a time.
- Before editing, list the files you expect to change and compare them with open branches and PRs. On overlap with a branch that waits for its merge, start from that branch. With one still in progress, take another ticket.
- A cross-cutting rename or move runs alone, merges first, and other branches then update from `main`.
- Delegated agents get explicit file ownership and do not commit; the agent that delegated reviews and commits.
- Anything worth keeping is committed or copied out before a worktree is removed; ignored files vanish with it.

## Handing off

Each branch keeps its own `docs/handoff/<BRANCH_NAME>.md` (branch name in `UPPER_SNAKE_CASE`, `/` becomes `_`), updated in the same commits as the work, so parallel branches never edit the same file. Sections: Goal, Status, Decisions, Pending, How to verify.

Before merge, move what stays true to the document that owns it (`GLOSSARY.md`, `docs/ARCHITECTURE.md`, `docs/OPERATIONS.md`, an ADR), then delete the branch file. If work remains, keep the file and say so in the PR.
