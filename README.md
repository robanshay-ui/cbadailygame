# CBA Daily

A 91-day retro-arcade course on the 2023 NBA CBA: 78 lessons + 13 boss battles, spaced review, XP/levels, collectible pixel cards and a friends league.

- **Content:** `content/day-XX.json` (one lesson per day), written from and fact-checked against [cbaguide.com](https://cbaguide.com). Change logs in `plan/factcheck-*.md`.
- **Plan:** `plan/curriculum.json` (13-week sequence), `plan/design-spec.md` (learning science + game design), `plan/schema.md`, `plan/amounts.json` (2026-27 figures).
- **App:** `index.html`, `app.js`, `pixel.js` (vanilla JS, no build step). `data.js` is generated: run `python3 build.py` after editing content; `python3 plan/validate.py` checks lessons.
- **Backend:** Supabase (auth, per-user progress, `league(wk)` leaderboard RPC). Inside Claude, progress syncs through the artifact database instead.
- `v1/` holds the original one-file version.
