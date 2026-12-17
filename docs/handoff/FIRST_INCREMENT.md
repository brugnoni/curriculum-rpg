# Handoff: first-increment

## Goal

Documents of the first increment, phases 1 to 5, in one PR.

## Status

Phases 1 to 5 are approved. The spec is issue 8 and its tickets are issues 9 to 16. Build started with issue 9, on a branch stacked on this one.

## Decisions

- Built with React. The user chose it.
- Look inspired by World of Warcraft, with original art only. A simple SVG drawing holds the place of the illustration until the user approves publishing it.
- First version: character screen with the detail of each item, quests, quick view, PDF, Spanish and English, usable on a phone.
- Left out: 3D, combat, sound and user accounts.
- The quality work is visible: automated tests, accessibility and CI. The page says it was built with Claude Code.
- The repository is public since 2026-12-17, by the user's decision. `main` requires a PR with a green `check`.
- The character is human, with white skin, brown hair, no beard and no glasses. Its class is Paladin.
- The user made the illustration with an AI generator. The images they showed as references belong to other artists and are never used or copied.
- Rarities are settled and go into the spec.

## Pending

1. The sketch, the illustration and the draft of the texts are in the local folder `sketch/`, kept out of Git because the user has not approved publishing them.
2. The illustration is in `sketch/character.webp`, not pushed. Issue 14 waits for the user's approval of that exact image and for the generator's terms.
3. The work history comes from a private profile outside this repository. Ask the user where it is and copy only what the CV publishes.

## How to verify

Read `docs/PRODUCT.md`: every section and every module question has an answer, and what is unknown is listed.
