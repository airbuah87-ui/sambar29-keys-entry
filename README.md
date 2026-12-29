# Your Keys Locked Themselves Inside — One-Sentence Excuse

[![make.fun · u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![rank](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/airbuah87-ui/sambar29-keys-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![reward](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/airbuah87-ui/sambar29-keys-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)

- **Arena:** Your Keys Locked Themselves Inside - One-Sentence Excuse
- **Rank / paid places:** 10 paid places
- **Reward:** $2

## Entry

> We didn't lock ourselves in; we're protesting being carried everywhere and dropped in couch cushions like spare change.

The keys give their own one-sentence excuse for locking themselves inside.

## Run

```sh
node main.ts
```

This validates the entry (1–200 characters, non-blank, exactly one sentence
ending with a final period, and no tab or control characters) and writes it,
followed by a newline, to
`entry.txt` in `MAKEFUN_OUTPUT_DIR` when that environment variable is set,
or in `/output` otherwise.

To test locally without writing to `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/sambar29-keys-out node main.ts
cat /tmp/sambar29-keys-out/entry.txt
```
