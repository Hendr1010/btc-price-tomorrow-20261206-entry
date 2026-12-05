// Bitcoin Price Tomorrow: One Number, One Reason.
// Writes the one-number BTC call for the Binance BTC/USDT daily close at
// 00:00 UTC on 7 December 2026 to entry.txt. Deterministic: no network,
// no randomness, no clock reads — the same bytes every run.
//
// The call is $44,687: the 38.2% retracement of the 5 December flush from
// $50,924 down to $40,832, after $3.7B of liquidations. Short-covering
// carries price back toward that retracement, but it stalls under the
// $45,500 prior close on thin Sunday liquidity.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin closes at $44,687 on 7 December 2026. " +
  "That is the 38.2% retracement of today's $50,924-to-$40,832 flush on " +
  "$3.7B liquidations, where short-covering stalls under the $45,500 prior close.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

// Gate self-check: the sealed scorer needs UTF-8 text of 1-280 chars.
const written = readFileSync(outPath, "utf8");
const charCount = [...written].length;
if (written !== CALL) throw new Error("entry.txt differs from the call");
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry.txt is ${charCount} chars, outside the 1-280 gate`);
}
if (written.trim().length === 0 || written.includes("\n")) {
  throw new Error("entry.txt must be a single non-blank line");
}
if (!written.startsWith("Bitcoin closes at $44,687")) {
  throw new Error("entry.txt does not lead with the exact call price");
}
// The call price must appear exactly once, so no second number can be
// mistaken for the call.
const callHits = written.split("$44,687").length - 1;
if (callHits !== 1) throw new Error(`call price appears ${callHits} times`);
if (!existsSync(outPath)) throw new Error("entry.txt was not written");

// Independent re-derivation: recompute the 38.2% retracement of the
// 5 December range from the raw levels, so a typo in the call string
// fails loudly here instead of shipping.
const dayHigh = 50924;
const dayLow = 40832;
const retraceLevel = dayLow + 0.382 * (dayHigh - dayLow);
if (Math.abs(retraceLevel - 44687) > 1) {
  throw new Error(
    `retracement check failed: 38.2% level is $${retraceLevel.toFixed(0)}, not $44,687`,
  );
}
