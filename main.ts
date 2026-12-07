// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast
// Entry: a program that writes one short English analysis of Bitcoin
// ending in a single Christmas Day 2026 price call with a range and a
// stated confidence. The judge weighs, in order: a concrete Christmas
// Day prediction, checkable drivers with figures and dates, one headline
// price plus range plus confidence, named falsifiers, and tight prose.
//
// Market context at build time (7 Dec 2026, ~04:00 UTC): BTC $47,170,
// +6.9% in 24h off the $42,000 low of 4 Dec, after a record $6.2bn
// left US spot bitcoin ETFs in November and $716m more on 3 Dec.
// Glassnode counted a record $4bn of realised losses on 3 Dec, while
// accumulating wallets bought 85,000 BTC in 30 days. Long-term holders'
// average cost sits near $47,926; the market-wide average is $52,462.
// The call: capitulation is thorough and ETF selling looks exhausted,
// so price stabilises into Christmas rather than breaking down again.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 800;

const CALL_HEAD =
  "Christmas Day call: $51,000, range $44,000–$56,000, confidence 55%.";
const CALL_TAIL =
  "Wrong if ETF outflows top $500m in a day again or the weekly close falls below $43,000 — then $40,000 is next. Above $54,000 flips the call toward $60,000.";

const INTRO_PARTS: string[] = [
  "Bitcoin is $47,170 on 7 December, up 6.9% in a day after touching $42,000 on 4 December, but still down more than 60% from its $126,000 record of October 2025.",
  "Damage is measurable: a record $6.2bn left US spot bitcoin ETFs in November, $716m more on 3 December, and Glassnode counted $4bn of realised losses.",
  "The washout looks thorough too: accumulating wallets bought 85,000 BTC in 30 days, the most since December 2022.",
  "ETF selling looks exhausted and long-term holders defend their $47,926 average cost, so the balance points to stabilisation, not a new leg down.",
];

const CALL_PARTS: string[] = [CALL_HEAD, CALL_TAIL];

function render(head: string[], tail: string[]): string {
  return [...head, ...tail].join(" ");
}

function validate(text: string): string {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`entry must be 1-${LIMIT} chars, got ${text.length}`);
  }
  if (!text.includes("Christmas Day") || !text.includes("$51,000")) {
    throw new Error("entry must carry the Christmas Day call and its headline price");
  }
  return text;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = validate(render(INTRO_PARTS, CALL_PARTS));
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
