# Project module: user interface

For projects that people use through a screen. It adds to the accessibility and performance rules in `docs/TESTING_AND_REVIEW.md`.

## In Design

1. Write what each screen must let a person do before drawing it.
2. The user approves a sketch of every main screen before Build. Changing a sketch is cheap.
3. Design the narrowest screen first. On a web page that is 320 CSS pixels wide.
4. Decide every state of a screen: loading, empty, error and very long text.
5. Colors, sizes and spacing come from one set of named values, not from each component.

## In Build

1. Use the platform's own elements (button, link, heading, list, dialog) before building a control.
2. Everything that appears on hover also appears with keyboard focus and with a tap, stays while it is pointed at, and closes with Escape.
3. Focus is always visible, follows the reading order, and returns to its origin when a dialog closes.
4. Color never carries a meaning alone; add text or a shape.
5. Text stays text, not part of an image. Images that inform have a description; decorative ones are hidden from screen readers.
6. Respect the system's reduced motion setting. Nothing flashes.
7. With several languages, all text lives in one place per language, the page declares its language, and a missing translation fails `check`.

## Verify

Automated checks find only part of the problems, so do both:

- **In `check`:** an accessibility scan of every main screen and state, and the paths that must never break.
- **By hand, before each release:** complete each main task with the keyboard alone, with a screen reader, at 200% zoom, at the narrowest width, and on a real phone.
- **Speed, on a web page:** median of three runs of a lab tool that simulates a mid-range phone on slow 4G. The largest content appears within 2.5 seconds (LCP) and content does not jump (CLS at most 0.1). In the browser's performance panel, with the same simulation, each main action answers within 200 milliseconds.

## This project

- The quick view is reachable from the first screen without using the game, and holds the same facts as the character screen and the PDF. One source of data feeds the three.
- Every item shows its plain name; the game word is an addition, never the only label.
- Rarity uses a color and a word.
- Spanish and English.
