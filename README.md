[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/xpingan407-pixel/bounty-best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/xpingan407-pixel/bounty-best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard)

# LOW TIDE

A small fishing game for desktop Chrome: cast with a power meter, wait for the bite, hook it, then hold to reel while the tension bar stays out of the red. Each catch lands in the creel with a species, a weight and points, and the day closes on a ledger of what the tide paid.

Static canvas files under `game/` (no libraries, no network), `main.ts` copies `game/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`.

Run: `MAKEFUN_OUTPUT_DIR=out node main.ts`
