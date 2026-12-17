# Project rules

An interactive CV built with React that looks like the character screen of a fantasy MMORPG: weapons, armor and quests are the skills and experience of a QA engineer. It is for recruiters first and technical leads second. This repository is public: keep private facts out of files, issues, PRs and commits.

## Always

- **The user steers.** Ask until the intent is clear before changing anything. The user approves the move to each phase.
- **Keep moving.** Solve failures and technical choices yourself and report them afterwards. Stop for the user only when a decision changes what is built, affects the whole project or needs approval, and ask for what is pending in one go. While something waits, continue with the work that does not depend on the answer.
- **Start each session with what is blocked.** List the open issues labelled `blocked` and show them to the user. `docs/WORKFLOW.md` says when to use the label.
- **Ask for approval, each time, before** push to `main`, merge, deploy, release, deleting data or files you did not create, and adding a paid or remote service. Local commits are fine once `check` passes. Pushing your own branch and opening or updating its draft PR need no approval. During an incident, `docs/OPERATIONS.md` says what may be merged or deployed without it.
- **`check` is the gate.** Run `sh scripts/setup` once in a new clone; `sh scripts/check` passes before every commit. Fix the cause of a failure; hooks and tests stay on.
- **Never merge a PR whose CI `check` is not green.** This holds even where the plan cannot enforce it.
- **Smallest complete change.** Reuse the codebase, then the standard library, then the platform, then an installed dependency, then write new code.
- **Evidence over claims.** Report what you ran and what it printed. Say what you skipped.
- **Use the glossary.** Names in code, docs and replies follow `GLOSSARY.md`.
- **Markdown file names** are `UPPER_SNAKE_CASE.md` (for example `CI_CD.md`), including files a skill generates. Exceptions: ADRs are `NNNN-slug.md`, and a name a tool reads by path stays as the tool expects (for example `docs/agents/*.md`).
- **Keep secrets out of the repository.**
- **Commits:** a brief subject and a short description. No `Co-Authored-By` or other attribution lines.

## Read before you

| When you are about to | Read |
|---|---|
| decide what to build, for whom or in which order | `docs/PRODUCT.md`, `docs/ROADMAP.md` |
| write or change code | `docs/CODING_STANDARDS.md` |
| add a module, dependency or boundary, or restructure | `docs/ARCHITECTURE.md` |
| create, move or name files and folders | `docs/ORGANIZATION.md` |
| start or finish a phase, branch, commit, open a PR or run agents in parallel | `docs/WORKFLOW.md` |
| write tests, fix a bug or review a change | `docs/TESTING_AND_REVIEW.md` |
| touch the gate, CI or releases | `docs/CI_CD.md` |
| deploy | `docs/CI_CD.md`, `docs/OPERATIONS.md` |
| change stored data or respond to an incident | `docs/OPERATIONS.md` |
| handle secrets, user input, dependencies, permissions or a vulnerability | `docs/SECURITY.md` |
| specify, design, build, verify, deploy or publish anything | every file in `docs/modules/` |
| pick a skill for a task | `docs/SKILLS.md` |

Past decisions live in `docs/adr/`. Check it before reopening one.

## Agent skills

### Issue tracker

Tickets are GitHub Issues, handled with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The skills' five default labels, plus `spec` and `blocked`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the root. See `docs/agents/domain.md`.

## Keeping these documents true

One fact lives in one place. Change a document in the same commit that changes the behavior it describes. When the code or config already says it, do not repeat it here. Delete rules that stopped changing what anyone does.
