# curriculum-rpg

An interactive CV that looks like the character screen of a fantasy MMORPG. Weapons, armor and quests are the skills and experience of Nahuel Brugnoni, QA engineer. Recruiters who do not play get a quick view and a PDF.

## Run it

Needs the Node.js version in `.node-version`, and `gitleaks` for the check.

```sh
npm ci
npx playwright install chromium # once, for the tests
npm run dev                     # open the page while you change it
sh scripts/check                # everything CI runs
```

All rights reserved: the code and the art may be read, not reused.

Work rules are in `AGENTS.md`. Run `sh scripts/setup` once after cloning.
