# Testing and review

## Testing

- Logic and rules are built test first: failing test, make it pass, simplify.
- A bug gets a failing regression test before its fix.
- Test through public interfaces, so a refactor that keeps behavior keeps tests green.
- Tests are deterministic: control time, randomness, network and order. A flaky test is a bug to fix now.
- Mock only what you cannot run: external services and the clock.
- No coverage threshold. The bar is that breaking the behavior breaks a test.
- Keep a few end-to-end tests for the paths that must never break.

## Beyond automated tests

- **User acceptance:** give the user the exact steps to try the result and what they should see. Ask for it together with the merge, and record the answer in the PR. A change nobody can see or run needs no trial; say so.
- **Performance:** when the spec sets a number, measure it with a realistic amount of data and record the result in the PR. Without a number there is nothing to test.
- **Accessibility:** anything with a user interface works with the keyboard alone, has readable contrast and names its controls for screen readers. The target is WCAG 2.2 level AA unless the spec says otherwise.

## Review

An agent other than the author reviews the whole branch diff before merge. It starts without the author's conversation and gets the ticket, the spec and the diff. It reviews on two separate axes:

- **Spec:** does it do what was asked, all of it and nothing more?
- **Quality:** correctness, security, data loss, error paths, untested risk, then anything to delete, merge or simplify.

Each finding names the file, the concrete input or state, and the wrong result. Verify a finding before reporting it.

Before merge, in this order:

1. The independent review above, once per branch.
2. A second pass that looks only for bugs, once per branch that changes code.
3. Fix, rerun `check` and report the results to the user before the merge.

The goal of every review: fewer concepts, fewer branches, fewer lines.
