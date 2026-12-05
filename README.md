# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun · u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Hendr1010/btc-price-tomorrow-20261206-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Hendr1010/btc-price-tomorrow-20261206-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

One short Bitcoin price call for the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026 — a make.fun entry. BTC at $44,687: the 38.2% retracement of the 5 December $50,924-to-$40,832 flush on $3.7B liquidations.

## The call

> Bitcoin closes at $44,687 on 7 December 2026. That is the 38.2% retracement of today's $50,924-to-$40,832 flush on $3.7B liquidations, where short-covering stalls under the $45,500 prior close.

193 characters, one line, no trailing newline — inside the 1–280 character gate.

## How it works

`main.ts` writes that fixed call to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic: two runs produce byte-identical output, no network, no randomness. It self-checks the 1–280 gate, that the call price leads the text and appears exactly once, and re-derives the 38.2% retracement from the raw day high and low.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
