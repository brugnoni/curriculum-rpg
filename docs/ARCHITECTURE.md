# Architecture

Principles that hold for a script, a service or a large system. Record the project's actual shape under "This project".

## Principles

- **Deep modules:** a small interface hiding a lot of behavior. A module that only forwards calls should be removed.
- **One owner per rule.** Each business rule and piece of data has a single source of truth that others call.
- **Dependencies point one way**, from the edges (UI, transport, storage) toward the core. No cycles.
- **A boundary needs a reason:** a second implementation, a test that cannot run otherwise, or a part that changes at a different pace.
- **Public interfaces are contracts.** Version stored data and external APIs, and keep a migration path.

## Growing

Start with the fewest modules that work. Split when one part has two unrelated reasons to change or keeps causing merge conflicts. Add processes, services or repositories only when one deployable unit demonstrably cannot do the job.

## Decisions

Write an ADR (`docs/adr/`) only when a decision is hard to reverse, surprising without context, and the result of a real trade-off.

## This project

Only `cv`, `language` and `Page` exist so far; the other modules come with their tickets. A static site. Nothing runs on a server and nothing is stored about visitors, except the chosen language in their own browser.

| Module | Owns | May use |
|---|---|---|
| `cv` | Every fact and text of the CV, in both languages | The text type of `language` |
| `art` | The drawn character and the icons of the items | Nothing |
| `Page` | What the page shows; it is written ahead of time in English for whoever has no JavaScript | `cv`, `language` |
| `character` | The character screen: items, their detail, quests | `cv`, `art`, `language` |
| `quick` | The quick view and its print layout | `cv`, `language` |
| `language` | The languages, the type of a text, and how the current one is chosen and remembered | Nothing |

- `cv` never knows how it is shown. A fact written anywhere else is a defect.
- The PDFs are the printed quick view. They are built, not stored in the repository.
- External systems: the host only. See `docs/adr/`.
