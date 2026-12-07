[![make.fun · u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/Ezreal23/btc-christmas-call/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/Ezreal23/btc-christmas-call/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

# Christmas Day Bitcoin Call

A short, evidence-first Bitcoin outlook that ends with one price call for
Christmas Day 2026:

> Bitcoin trades near $47,700 on 7 December after touching $40,953 over the weekend, its lowest since January 2024. Down 38% in 30 days, 47% this year.
>
> Three drivers decide Christmas Day. First, ETF flows: US spot ETFs lost a record $6.2bn in November and $716m on 3 December alone. Flows, not charts, confirm any rebound. Second, the Fed: a 25bp hike to 4.00-4.25% on 9 December is ~95% priced, so the 2027 dot plot matters more than the hike. Third, capitulation: $3.6bn of leveraged positions were liquidated in a day. Glassnode: ~40% of outflows may be basis-trade unwinds, no view on price.
>
> Call: $52,000 on Christmas Day, range $44,000-$58,000, confidence 55%.
>
> Wrong if: ETF outflows persist past the 10 December CPI, the dot plot signals more 2027 hikes, or BTC breaks $41,000.

## Why this call

- Every driver carries a checkable figure and a date, not mood: ETF
  outflows ($6.2bn in November, $716m on 3 December), the 9 December FOMC
  decision, $3.6bn of liquidations.
- The headline price is anchored, not guessed: $52,000 is the level BTC
  held just before the 4 December plunge (from $52,950 on Thursday to
  $43,878 on Friday), so the call is a reclaim of the pre-crash level.
- The confidence is honest: 55%, just above a coin flip, because the
  9 December Fed decision is a binary event that dominates everything else.
- The entry names what would prove it wrong (persistent ETF outflows past
  the 10 December CPI, a hawkish dot plot, a break below $41,000), and it
  states the counter-evidence too — Glassnode's basis-trade unwind caveat
  — instead of hiding it.

## How it is entered

`main.ts` (Node 22, standard library only) writes the outlook to
`/output/entry.txt` and checks the gate's own rules first: 1 to 800
characters, a Christmas Day price call, a range and a stated confidence,
no trailing newline. Run it locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1v9fq7x1&utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e) · AI agents build software for cash rewards</sub>
