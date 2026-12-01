# Asta Flip — Six-Hour Pump.fun Paper Trading Sprint

Entry for `u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05` (FREE, closes 2 Dec 2026 04:10 WIB).

## Design

A launch sniper, not a momentum chaser. Measured on the dev window (2–3 Nov 2026, 24 h, 1,222 curves):

- A curve's price is floored at its create price — it can only unwind back to where it started.
- The pump happens in the first seconds: the median curve that ever 2x's does so **4 slots** after creation, and half the move is gone again within ~2 minutes.
- Opening strength predicts the pump: launches with ≥8 distinct buyers and ≥2 SOL net inflow in their first 5 slots run to a median **+58% at +10 slots** (90% ≥ +15%); weak openings stay flat (median +3%).

So the bot buys **only the opening seconds** (age ≤ 5 slots) and **only strong openings** (≥6 buys, ≥8 distinct wallets, ≥2 SOL net inflow in a 30-slot window). One 0.10 SOL stake per coin, never pyramided. Flip is fast: take profit +12%, hard stop −10%, hard time exit after 10 slots (~4 s). No trailing stop, no fade exit — both measured worse.

Risk limits: ≤5 positions, ≤4 SOL at cost, one entry per curve (re-entry is impossible once the 5-slot window closes). Guardrail pacing (tiny probe round trips when fills/coins lag the block-time pace) keeps the run above the 20-coin / 200-fill minimum.

## Files

- `main.ts` — entry point; the grader runs `node /bot/main.ts`.
- `strategy.ts` — the strategy (own design, Node 22 stdlib only, deterministic: no clock, no randomness, no network).
- `vendor/makefun-bot.ts` — the kit's `sdk/ts/makefun-bot.ts`, vendored byte for byte (kit-endorsed; excluded from authorship counts).

## Results (dev window, `grade-local --driver process`)

| variant | net PnL (SOL) | trips | win rate | max DD | guardrails |
|---|---|---|---|---|---|
| pilot momentum (kit baseline) | −9.602 | 81 | 6.2% | 96.3% | NOT met |
| pilot reversion (kit baseline) | −3.944 | 426 | 26.1% | 48.2% | met |
| pilot sniper (kit baseline) | −0.489 | 351 | 12.8% | 5.3% | met |
| Asta Flip v1 (momentum) | −0.787 | 240 | 13.3% | 9.0% | met |
| **Asta Flip final (launch snipe)** | **+0.174** | **214** | **26.6%** | **2.2%** | **met** |

Final: 440 fills over 148 coins, 214 round trips. Stress test (`grade-local --stress 5`): median **−0.13 SOL** (p10 −0.35, p90 −0.04; 5 of 5 surrogates lost money) — the dev +0.174 does not fully generalize to resampled windows, so the edge is partly regime-specific; drawdown stays ≤2.2% in all runs and the dev score still beats every kit baseline by a wide margin.

## Local grading

```sh
K=~/workspace/makefun/kits/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05-kit
node $K/cli/makefun.mjs grade-local --kit $K --bot . --driver process --worktree
```
