# Host the page on Cloudflare Pages

Date: 2026-12-17
Status: accepted

The PDF can only ask search engines not to list it through the `X-Robots-Tag` header, so the host must let the project set headers. Among the free options read in their official documentation, Cloudflare Pages does, gives every preview a `noindex`, and can return to an earlier deployment.

Considered options, as documented on 2026-12-17:

| Host | Own headers | Way back on the free plan | Previews |
|---|---|---|---|
| Cloudflare Pages | Yes, `_headers` file | Any production deployment still kept (30 days) | Public, with `noindex` by default |
| Netlify | Yes, `_headers` file | Any deployment still kept | Protection not stated for the free plan |
| Vercel | Yes, `vercel.json` | Only the previous one | Login required, free |
| GitHub Pages | Not documented | Not documented | None documented |

Answers to the questions in `docs/modules/PUBLIC_DEPLOYMENT.md`:

1. Cost: free. What happens past the limits and whether a card is needed are not stated in the pages read; check them when creating the account and stop if a card is required.
2. Headers: yes.
3. Way back: from the dashboard, or by building an older tag again.
4. Visitors' data: the host sees their IP address. Where it keeps it is not confirmed; read its privacy terms before the release.
5. Leaving: the result is a folder of static files that any host can serve.
