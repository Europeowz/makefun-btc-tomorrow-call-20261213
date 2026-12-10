// BTC Tomorrow: The Sharpest One-Line Call — entry program.
// Writes one sentence (gate: 1-160 UTF-8 characters) to /output/entry.txt:
// an exact BTC/USD close call for tomorrow and the catalyst behind it.
// Node built-ins only; no dependencies, no network, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The call: an exact Dec 11 close above the reclaimed $50,000 level,
// driven by the named $632M Dec 7-8 spot-ETF inflow figure — stated
// with conviction and no hedge, per the published judge brief.
const LINE =
  "BTC closes tomorrow, Dec 11, at $50,680, reclaiming $50,000 as $632M of Dec 7-8 spot-ETF inflows overwhelm the Fed's 25bp hike.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

// Verify the written file matches the intended line and fits the gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE + "\n" || LINE.length < 1 || LINE.length > 160) {
  console.error("verification failed: /output/entry.txt is not the intended in-gate line");
  process.exit(1);
}
console.log(`verified: /output/entry.txt (${LINE.length} characters, gate 1-160)`);
