# A static React site with one typed source of data

Date: 2026-12-17
Status: accepted

The user chose React. The CV changes rarely and has no server logic, so it is built with Vite and TypeScript into static files. All its content lives in one typed module where every text requires Spanish and English, so a missing translation does not compile. The character screen, the quick view and the PDF read from it.

Consequences:

- The quick view has its own address through the URL fragment (`#quick`), which needs no router and no rule at the host.
- The PDFs are printed from the quick view during the build by Playwright, which is already there for the tests. No PDF library.
- Plain CSS with named values. No component or style library.
- Biome formats and lints; the TypeScript compiler checks types; Playwright and axe test in a real browser. There is no unit test tool until some logic needs it.
