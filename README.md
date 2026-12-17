# Boost X — 17 December 2026 edition

[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/alfarelbimaa/boost-x-20261217-nabilavip/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/alfarelbimaa/boost-x-20261217-nabilavip/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

Entry for the daily Boost X bounty on
[make.fun](https://make.fun/bounty/boost-x-daily-20261217-2000),
entered by @nabilavip with posts from the X account @nabilavip.

## What was posted

Four quote posts, each quoting a different post from the bounty
pool, each written fresh for the post it answers, and each
carrying the entrant play code plus a make.fun reference. They
went up spaced about fifteen minutes apart rather than in one
burst, and every quoted pool post was liked from the same
account before submission. Their addresses live in `POSTS.json`,
the file the grader reads.

## How it runs

`main.ts` uses only the Node 22 standard library. It reads
`POSTS.json`, checks that it names exactly four distinct X
status URLs belonging to @nabilavip, then copies the file byte
for byte into the output directory. The copy is exact on every
run: no timestamps, no network, no randomness.

Run it locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Scoring note

The house scores the public counts on the listed posts, so this
entry stands or falls on genuine outside engagement. No held or
team accounts were used to engage with these posts.
