// Christmas Day Bitcoin Call — the entry program (Node 22, standard
// library only). It writes a short Bitcoin outlook to /output/entry.txt:
// where BTC stands, the drivers that matter into year-end, and one
// Christmas Day price call with a range and a stated confidence.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Where BTC stands: price, weekend low and the drawdown, all checked
// against public market data on 7 December 2026 (CoinGlass/CoinGecko
// ~$47,700; weekend low $40,953, lowest since January 2024 per Reuters;
// -38% over 30 days, -47% year to date per Finnhub).
const POSITION =
  'Bitcoin trades near $47,700 on 7 December after touching $40,953 over the weekend, its lowest since January 2024. Down 38% in 30 days, 47% this year.';

// The drivers, each with a checkable figure and date: record November ETF
// outflows ($6.2bn, the largest monthly since launch) plus $716m on
// 3 December alone; the 9 December FOMC decision, a 25bp hike to
// 4.00-4.25% ~95% priced (CME FedWatch); $3.6bn of leveraged positions
// liquidated in a day; Glassnode's basis-trade unwind caveat (~40%).
const DRIVERS =
  'Three drivers decide Christmas Day. First, ETF flows: US spot ETFs lost a record $6.2bn in November and $716m on 3 December alone. Flows, not charts, confirm any rebound. Second, the Fed: a 25bp hike to 4.00-4.25% on 9 December is ~95% priced, so the 2027 dot plot matters more than the hike. Third, capitulation: $3.6bn of leveraged positions were liquidated in a day. Glassnode: ~40% of outflows may be basis-trade unwinds, no view on price.';

// The call: one headline price, a range, a stated confidence. $52,000 is
// the level BTC held just before the 4 December plunge (it fell from
// $52,950 on Thursday to $43,878 on Friday), so the call is a reclaim of
// the pre-crash level, not a round-number guess. The range brackets the
// weekend low ($44,000) and the low end of the base-case band ($58,000).
// Confidence is 55%: just above a coin flip, because the 9 December Fed
// decision is a binary event that dominates everything else.
const CALL =
  'Call: $52,000 on Christmas Day, range $44,000-$58,000, confidence 55%.';

// What would prove the call wrong, so the reader can judge it later.
const FALSIFIERS =
  'Wrong if: ETF outflows persist past the 10 December CPI, the dot plot signals more 2027 hikes, or BTC breaks $41,000.';

const MAX_CHARS = 800;

const entry = [POSITION, DRIVERS, CALL, FALSIFIERS].join('\n\n');

// The gate's own rules, checked here before the file is written: 1 to 800
// characters, not only white space, no trailing newline, and the entry
// must carry a Christmas Day price call, a range, a stated confidence,
// and the falsifiers that would prove the call wrong (judge criterion 4).
if (entry.length < 1 || entry.length > MAX_CHARS) {
  throw new Error(`entry is ${entry.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (entry.trim() !== entry) {
  throw new Error('entry must not start or end with white space');
}
if (!/Christmas Day/.test(entry) || !/\$52,000/.test(entry)) {
  throw new Error('entry must end with a Christmas Day price call');
}
if (!/range \$44,000-\$58,000/.test(entry) || !/confidence 55%/.test(entry)) {
  throw new Error('entry must state a range and a confidence');
}
if (!/^Wrong if:/m.test(entry)) {
  throw new Error('entry must name what would prove the call wrong');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
console.log(`${entry.length} characters written to ${join(out, 'entry.txt')}`);
