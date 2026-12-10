# BUILD — BTC Tomorrow: The Sharpest One-Line Call

Competition: `u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76`
Opened 2026-12-10T01:00:00Z, deadline 2026-12-13T00:00:00Z (kit `competition.yaml` / RULES.txt).
Gate: `/output/entry.txt` must be UTF-8 text of 1–160 characters, not only whitespace.
Judge (published brief): pairwise AI judge briefed as a market strategist; in order —
(1) exact BTC/USD close call for tomorrow + single named macro/on-chain catalyst in one
crisp sentence, (2) specific catalyst (scheduled event, data print, flows figure or
technical level) over broad sentiment, (3) unambiguous number and direction,
(4) conviction, no hedge covering both outcomes, (5) no filler. Length alone doesn't count.
Because of (4), the line deliberately carries no risk/hedge clause.

## Entry (127 characters, gate 1–160)

> BTC closes tomorrow, Dec 11, at $50,680, reclaiming $50,000 as $632M of Dec 7-8 spot-ETF inflows overwhelm the Fed's 25bp hike.

Target: tomorrow's close, 2026-12-11 (built 2026-12-10).

## Price basis (checked 2026-12-10 ~10:45 UTC)

- Spot: $47,860, −1.49% in 24h (CoinGecko public API
  `api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd`).
- Recent path (Binance daily candles via Finnhub snapshot in search results):
  Dec 7 close $47,428; Dec 8 close $47,328; Dec 9 open $47,328, high $51,100,
  low $46,831, close $50,433 (+6.6%); Dec 10 pulled back below $50,000
  (low ~$47,505). So $50,000 was reclaimed intraday on Dec 9, then lost —
  the call is that it is reclaimed and held at tomorrow's close.
- Catalyst: U.S. spot BTC ETFs took in ~$214M on Dec 7 and ~$418M on Dec 8
  (>$632M combined, first back-to-back inflow days since late October),
  with ~$116M more (partial) on Dec 9 — institutional spot demand absorbing
  the capitulation. Sources: SpazioCrypto and BTC Today Dec 10 reports
  (en.spaziocrypto.com, btctoday.co), cross-checked against the Dec 9 candle.
- Counterweight named in the line: the Fed raised 25bp on Dec 9 to 4.00–4.25%
  and flagged two more 2027 hikes; November CPI prints Dec 10 13:30 UTC.
- Level choice: $50,680 sits above the $50,000 psychological level and below
  the Dec 9 high ($51,100) / realized price (~$51,370) — a reclaim-and-hold
  close, not a breakout fantasy; +5.9% from spot, in line with Dec 9's +6.6% day.

## Build / verify

- `main.ts`: Node built-ins only, writes the line + newline to `/output/entry.txt`,
  reads it back and asserts byte equality and 1–160 length. Written in two steps
  (first draft, then an edit tightening direction/grammar and adding "25bp").
- Local run: `node main.ts` (Node v24) — verified output, 127 characters.
- Stage one only: not pushed, not bundled, not submitted.
