# Product

What is being built, for whom and why. Written in Discover and reviewed at the start of every increment. Replace each comment with the project's answer; write "unknown" rather than guess.

## Problem

A QA engineer's CV looks like every other one. A list of tools does not show how the person works, and nobody can check it.

Evidence: unknown. It is an assumption that a distinctive, verifiable CV gets more replies; see Risks.

## Users

1. **Recruiter** (main). Decides in a short time whether the profile fits a vacancy. May never have played a game and may need a file to forward. Today: reads a PDF.
2. **Technical lead.** Wants proof of how the person works. Today: asks in the interview.
3. **Nahuel Brugnoni**, the QA engineer the CV describes. Shares the link and answers for every part of it.

## Success metric

Conversations started per 10 times the link is shared.

- Target: 1 of 10, and more than when a plain CV is shared.
- Today: kept outside this repository.
- Read from: Nahuel's own private notes. The page itself tracks nobody.

## Risks

| What could make this fail | How to find out early, or what to do about it |
|---|---|
| Nobody wants it: recruiters see a toy, not a candidate | Show the first version to a few recruiters or colleagues before sending it widely. The quick view and the PDF work without the game |
| Nobody wants it: the CV format is not what limits replies | Compare replies with and without the link before investing in a second increment |
| People cannot use it: the game idea confuses whoever does not play | Every item has a plain name; the quick view is one click away from the first screen |
| People cannot use it: phone, keyboard or screen reader | Accessibility and mobile are acceptance criteria, not later improvements |
| It cannot be built: the drawn character looks amateur | Judge a drawing in Design, before building. The art can be replaced without touching the rest |
| It should not exist as built: it copies World of Warcraft | Take the mood and the idea of a character screen; draw everything. No Blizzard names, logos, icons, fonts, sounds or artwork |
| It should not exist as built: it exposes personal data | Only name, email, LinkedIn and GitHub. No phone, address or birth date. Nothing private enters this repository, which is public and can be found by search |
| It is not credible: anyone can claim a skill | No percentages. Each rarity has an example behind it |
| It is not credible: the way it was built is unclear | Say it was built with Claude Code and show the process: tickets, reviews and tests |

Still unknown: the character's hair and whether it wears glasses, where the page is hosted, and who will test the first version.

## Project modules

A project module is an extra set of rules that only some projects need. Answer every question before leaving Discover, and again when an increment changes an answer.

| Question | Answer | Module when yes |
|---|---|---|
| Does it store or process personal data? | Yes: it publishes Nahuel's name, contact and work history. Nothing from visitors | Personal data |
| Does it take or move money? | No | Payments |
| Does it have a user interface? | Yes | User interface |
| Can people outside the project reach it? | Yes: anyone with the link. Search engines are asked not to list the page; this repository can be found | Public deployment |

When the foundation does not have a needed module yet, write it before Specify, with its own ticket and PR, so the spec can follow it. Bring the finished module back to the foundation.
