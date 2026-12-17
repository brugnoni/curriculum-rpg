# Handoff: first-increment

## Goal

Documents of the first increment, phases 1 to 5, in one PR.

## Status

Discover is approved. Plan is written in `docs/ROADMAP.md`, with its milestone, and waits for the user's approval.

## Decisions

- Built with React. The user chose it.
- Look inspired by World of Warcraft, with original art only. A simple SVG drawing first; an artist's illustration may replace it.
- First version: character screen with the detail of each item, quests, quick view, PDF, Spanish and English, usable on a phone.
- Left out: 3D, combat, sound and user accounts.
- The quality work is visible: automated tests, accessibility and CI. The page says it was built with Claude Code.
- The repository becomes public when the page is released, with the user's approval at that moment.

## Pending

1. Merge the three project modules before Specify: personal data, user interface, public deployment. Each has its ticket and PR.
2. Ask the user for the rarity of each item and what the character looks like.
3. The work history comes from a private profile outside this repository. Ask the user where it is and copy only what the CV publishes.

## How to verify

Read `docs/PRODUCT.md`: every section and every module question has an answer, and what is unknown is listed.
