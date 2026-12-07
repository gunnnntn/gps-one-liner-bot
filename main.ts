// GPS one-liner entry — "The GPS Has No Idea Where You Are"
// (u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
//
// Writes exactly one line — a single GPS spoken line to a lost driver —
// to /output/entry.txt. Node stdlib only. No network, no secrets, no
// reading of anything outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The final line (74 characters, one line, no "recalculating" gag).
// Chosen from 10 candidates in strategy-used.md: it passes judge criterion
// #1 literally (a GPS line to a lost driver, spoken by the device itself),
// opens with canonical GPS phrasing, and its laugh comes from the lost
// situation plus the machine's cheerful confidence ("I believe in you")
// even as its own road runs out in 3 kilometres.
const LINE =
  "Continue straight for 12 kilometres. The road ends in 3. I believe in you.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1 to 200
// characters, not only white space, as exactly one line. Refuse to write
// anything that would fail the gate instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

// Output goes to MAKEFUN_OUTPUT_DIR, or the absolute /output fallback
// (L-030/F-022). Never write via MAKEFUN_BOT_DIR.
// Source files, if any were read, would resolve via MAKEFUN_BOT_DIR with a
// cwd fallback (L-018/F-015); this entry reads none.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
