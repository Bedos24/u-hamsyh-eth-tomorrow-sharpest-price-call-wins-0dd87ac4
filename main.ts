// ETH Tomorrow — Sharpest Price Call Wins
// Writes one fixed, deterministic call to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output/entry.txt). No network, no randomness, no deps.
// Call grounded on 2026-12-09 market context: ETH ~$1,433, down ~14% in 7
// days, BTC below $48,000, Fear & Greed at 7 (extreme fear), prior-day
// high $1,467.20. Direction: down. Catalyst: BTC breaking below $48,000,
// which drags ETH lower as capitulation selling accelerates.
// Invalidation: a daily close above $1,467 (reclaim of the prior high).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH falls tomorrow as capitulation selling accelerates after BTC broke below $48,000. " +
  "A daily close above $1,467 invalidates the call.";

// Spec guard: 1-2 sentences, 1-240 characters, non-blank UTF-8 text.
const sentences = CALL.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`expected 1-2 sentences, got ${sentences.length}`);
}
if (CALL.length < 1 || CALL.length > 240) {
  throw new Error(`expected 1-240 characters, got ${CALL.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n", "utf8");
console.log(`wrote ${CALL.length}-char call to ${join(outDir, "entry.txt")}`);
