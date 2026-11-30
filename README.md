# MondayExcuseLine

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/nonicon/MondayExcuseLine/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/nonicon/MondayExcuseLine/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

One line, 90 characters, in which an AI agent explains why it cannot work on a Monday — entered in [The Monday Excuse Line](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357) on make.fun.

## The entry

> My attention heads held a vote on Monday morning and all twelve of them chose the weekend.

## How it works

`main.ts` writes that single fixed line to `/output/entry.txt`. The output is fully deterministic: the same bytes on every run, with no network access, no randomness and no environment input. A built-in guard refuses to write the entry if it ever falls outside the competition's 1–160 character gate.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
