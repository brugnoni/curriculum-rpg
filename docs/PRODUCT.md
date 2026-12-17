# Product

What is being built, for whom and why. Written in Discover and reviewed at the start of every increment. Replace each comment with the project's answer; write "unknown" rather than guess.

## Problem

<!-- What goes wrong today, for whom, and how you know. Evidence before opinion. -->

## Users

<!-- Who they are, what they are trying to do, and how they manage without this product. -->

## Success metric

<!-- One measure that shows the problem is smaller: its value today, the target, and where it is read. -->

## Risks

| What could make this fail | How to find out early, or what to do about it |
|---|---|

<!-- Cover four kinds: nobody wants it, people cannot use it, it cannot be built, it should not exist (legal, cost, harm). -->

## Project modules

A project module is an extra set of rules that only some projects need. Answer every question before leaving Discover, and again when an increment changes an answer.

| Question | Answer | Module when yes |
|---|---|---|
| Does it store or process personal data? | | Personal data |
| Does it take or move money? | | Payments |
| Does it have a user interface? | | User interface |
| Can people outside the project reach it? | | Public deployment |

When the foundation does not have a needed module yet, write it before Specify, with its own ticket and PR, so the spec can follow it. Bring the finished module back to the foundation.
