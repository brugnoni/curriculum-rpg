# Project module: public deployment

For projects that people outside can reach. It adds to `docs/OPERATIONS.md`, `docs/CI_CD.md` and `docs/SECURITY.md`.

## Before choosing a host

Write in an ADR how each option answers these:

1. Cost today, and what happens when the free limit is passed. Set a spending limit or an alert.
2. Can it send the HTTP headers the project needs? Some static hosts do not let you set them.
3. How is the previous version restored, and how long does it take?
4. Where are the visitors' data kept?
5. How does the project leave it?

## Rules

1. HTTPS only.
2. Everything sent to a browser or an app is public, including its configuration. No secret goes there.
3. On a web page, send a content security policy that allows only the sources in use, and the headers that stop content sniffing, framing by other sites and leaking the full address to other sites.
4. Each change can be seen in a preview before it reaches the public address. A preview is not public by accident: protect it or keep it free of private facts.
5. The domain, its renewal and the host belong to the user's accounts, not to an agent.
6. Every third-party file (font, icon, image, sound, code) has a license that allows this use, recorded next to it.

## Search engines

- Asking not to be listed uses `noindex`, in the page or in the `X-Robots-Tag` header. A file that is not a page, such as a PDF, needs the header.
- Do not block that same address in `robots.txt`: the search engine would never read the `noindex`.
- Not being listed is not privacy. Whoever has the link can open and share it.

## Before making a repository public

This cannot be undone: copies may remain.

1. Scan the whole history for secrets, and read it for private facts. Squashed branches stay visible in their PRs.
2. Read every issue, PR, comment and commit message.
3. Check the email in the commits.
4. Add a license, or say that all rights are reserved.
5. The user approves after seeing the result of the four points.

## Verify

From another network and without a session, the product works at its public address over HTTPS. On a web page, it also sends the expected headers and shows no error in the console.

## This project

- The preview of a change is the built page run locally with `npm run preview`. Nothing but `main` is deployed, so no other branch needs the deployment token.
- The page and the PDF ask not to be listed, so the host must be able to send the `X-Robots-Tag` header.
- The link's preview in chats and social networks shows the name and the profession, nothing else.
- The repository is already public, so a draft of the CV's text is public when it is pushed. The user approves the text before that.
