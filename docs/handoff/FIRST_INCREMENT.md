# Handoff: first-increment

## Goal

Documents of the first increment, phases 1 to 5, in one PR.

## Status

Discover, Plan and Specify are approved; the spec is issue 8. Design is written in that issue, `docs/ARCHITECTURE.md` and `docs/adr/`, and waits for the user's approval.

## Decisions

- Built with React. The user chose it.
- Look inspired by World of Warcraft, with original art only. A simple SVG drawing first; an artist's illustration may replace it.
- First version: character screen with the detail of each item, quests, quick view, PDF, Spanish and English, usable on a phone.
- Left out: 3D, combat, sound and user accounts.
- The quality work is visible: automated tests, accessibility and CI. The page says it was built with Claude Code.
- The repository is public since 2026-12-17, by the user's decision. `main` requires a PR with a green `check`.
- The character is human, with white skin and no beard. The user left the class open.
- Rarities are settled and go into the spec.

## Pending

1. The sketch is in the local folder `sketch/`, which Git ignores because the gate accepts no code before the stack exists. The first Build ticket reuses its drawing.
2. Ask the user for the character's hair and whether it wears glasses.
3. The work history comes from a private profile outside this repository. Ask the user where it is and copy only what the CV publishes.

## How to verify

Read `docs/PRODUCT.md`: every section and every module question has an answer, and what is unknown is listed.
