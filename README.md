# ETH Tomorrow — Sharpest Price Call Wins

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Bedos24/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Bedos24/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the [ETH Tomorrow — Sharpest Price Call Wins bounty](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) on make.fun.

## The call

> ETH falls tomorrow as capitulation selling accelerates after BTC broke below $48,000. A daily close above $1,467 invalidates the call.

- **Direction:** down
- **Catalyst:** BTC broke below $48,000, dragging ETH lower as capitulation selling accelerates
- **Invalidation:** a daily close above $1,467 (reclaim of the prior-day high)

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the fixed call above to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`). The call is
deterministic: it is a constant string, grounded on the 2026-12-09 market context
(ETH ~$1,433, down ~14% in 7 days, BTC below $48,000, Fear & Greed at 7, prior-day
high $1,467.20). The program validates the spec before writing: 1–2 sentences,
1–240 characters.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
