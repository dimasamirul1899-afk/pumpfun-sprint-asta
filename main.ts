// Asta Flip: a launch sniper for the pump.fun bonding-curve replay (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim is the
// kit's sdk/ts/makefun-bot.ts, vendored byte for byte in vendor/. Buys only strong openings in
// their first 5 slots and flips them within 10 slots (see strategy.ts for the measured design).

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
